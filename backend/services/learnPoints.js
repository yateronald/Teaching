/**
 * The points program: earning, holding, spending.
 *
 *   - every change of points is one line of learn_points_ledger, with a unique
 *     event_key (the same reward can never be given twice, even by two
 *     processes at once)
 *   - the spendable balance (learn_points_wallets) only ever changes in the
 *     same SQL statement as the ledger line that explains it, so both always
 *     agree; the admin overview checks it
 *   - points are decided here, on the server, from saved data: the browser
 *     never sends an amount
 *   - invitation points wait on hold (holdDays, paymentHoldDays for payments);
 *     a refund, a deleted or rejected friend cancels them, or takes them back
 *     once counted
 *   - a friend signing in from the same network as the inviter, or a burst of
 *     sign-ups, sends the points to an administrator's review queue
 *
 * runPass() is called by the timer of learnReminders (every 10 minutes) and
 * by the administrator's "Process now" button.
 */
const crypto = require('node:crypto');
const { ensurePointsTables } = require('./learnPointsSchema');
const { getPolicy, programStart } = require('./learnPointsPolicy');
const { getMode } = require('./learnMode');
const { logAccess } = require('./learnAccess');
const { hasTable } = require('./schemaFeatures');
const { notifyPoints } = require('./learnEvents');

const DAY = 864e5;
const STAFF = new Set(['admin', 'teacher']);
/** Points that belong to an invitation (cancelled when it closes). */
const REF_KINDS = ['invite_signup', 'invite_lessons', 'invite_module', 'invite_paid', 'invite_renewal', 'welcome'];
const INVITE_KINDS = ['invite_signup', 'invite_lessons', 'invite_module', 'invite_paid', 'invite_renewal'];
const LEARN_KINDS = ['learn_goal', 'learn_streak', 'learn_module', 'learn_certificate'];
/** Loopback, private, link-local and carrier-grade NAT (100.64/10) addresses, IPv4 and IPv6. */
const SHARED_IP_RE = '^(127\\.|10\\.|192\\.168\\.|172\\.(1[6-9]|2[0-9]|3[01])\\.|169\\.254\\.|100\\.(6[4-9]|[7-9][0-9]|1[01][0-9]|12[0-7])\\.|::1$|f[cd][0-9a-f]{2}:|fe80:)';

const fail = (status, code, extra = {}) => Object.assign(new Error(code), { status, code, ...extra });
const clip = (s, n = 200) => (s == null ? null : String(s).replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, n) || null);
const dayKey = (t) => new Date(t).toISOString().slice(0, 10);

// One exchange at a time per person in this process (the SQL guards across processes).
const locks = new Map();
async function withUserLock(userId, fn) {
    const prev = locks.get(userId) || Promise.resolve();
    let release;
    const mine = new Promise(r => { release = r; });
    const chain = prev.then(() => mine);
    locks.set(userId, chain);
    await prev;
    try { return await fn(); } finally {
        release();
        if (locks.get(userId) === chain) locks.delete(userId);
    }
}

// ── Ledger primitives ─────────────────────────────────────────────────────

const LEDGER_COLS = 'user_id, delta, kind, status, event_key, referral_id, friend_id, ref_id, days, note, actor_id, policy_id, available_at';

function lineParams(e) {
    return [
        e.userId, Math.trunc(e.delta), e.kind, e.status || 'pending', e.eventKey,
        e.referralId ?? null, e.friendId ?? null, e.refId ?? null, e.days ?? null,
        clip(e.note), e.actorId ?? null, e.policyId ?? null, e.availableAt ?? null,
    ];
}

/**
 * Writes one line (once per event_key). A line "available" at once moves the
 * balance in the same statement. Returns { id, balance? } or null when the
 * event was already recorded.
 */
async function credit(db, e) {
    if (!Math.trunc(e.delta)) return null;
    const params = lineParams(e);
    if ((e.status || 'pending') !== 'available') {
        return db.get(
            `INSERT INTO learn_points_ledger (${LEDGER_COLS})
             VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)
             ON CONFLICT (event_key) DO NOTHING RETURNING id`, params);
    }
    params[12] = params[12] || new Date().toISOString();
    return db.get(
        `WITH e AS (
            INSERT INTO learn_points_ledger (${LEDGER_COLS}, settled_at)
            VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, now())
            ON CONFLICT (event_key) DO NOTHING RETURNING id, user_id, delta
         ), w AS (
            INSERT INTO learn_points_wallets (user_id, balance) SELECT user_id, delta FROM e
            ON CONFLICT (user_id) DO UPDATE SET balance = learn_points_wallets.balance + EXCLUDED.balance, updated_at = now()
            RETURNING balance
         )
         SELECT e.id, (SELECT balance FROM w) AS balance FROM e`, params);
}

/** Lines whose hold is over become spendable (frozen wallets and closed invitations wait). */
async function settleDue(db) {
    const rows = await db.all(
        `WITH due AS (
            UPDATE learn_points_ledger l SET status = 'available', settled_at = now()
             WHERE l.status = 'pending' AND l.available_at IS NOT NULL AND l.available_at <= now()
               AND NOT EXISTS (SELECT 1 FROM learn_points_wallets w WHERE w.user_id = l.user_id AND w.frozen)
               AND (l.kind <> ALL($1::text[]) OR EXISTS (
                    SELECT 1 FROM learn_referrals r JOIN users f ON f.id = r.referred_id
                     WHERE r.id = l.referral_id AND r.status <> 'rejected' AND f.is_active))
             RETURNING l.user_id, l.delta
         ), s AS (SELECT user_id, SUM(delta)::int AS d FROM due GROUP BY user_id)
         INSERT INTO learn_points_wallets (user_id, balance) SELECT user_id, d FROM s
         ON CONFLICT (user_id) DO UPDATE SET balance = learn_points_wallets.balance + EXCLUDED.balance, updated_at = now()
         RETURNING user_id`, [REF_KINDS]);
    for (const row of rows) notifyPoints(row.user_id);
    return rows.length;
}

/** A line on hold or in review is dropped (it never counted). */
async function cancelEntry(db, id, { note = null, actorId = null } = {}) {
    const row = await db.get(
        `UPDATE learn_points_ledger SET status = 'cancelled', closed_at = now(),
                note = COALESCE($2, note), actor_id = COALESCE($3, actor_id)
          WHERE id = $1 AND status IN ('pending', 'review') RETURNING id, user_id, delta`,
        [id, clip(note), actorId]);
    return row || null;
}

/** A counted reward is taken back by a new negative line (the balance may go below zero). */
async function reverseEntry(db, id, { note = null, actorId = null } = {}) {
    const row = await db.get(
        `WITH src AS (
            SELECT id, user_id, delta, referral_id, friend_id FROM learn_points_ledger
             WHERE id = $1 AND status = 'available' AND delta > 0 AND kind NOT IN ('redeem', 'reversal', 'expiry')
         ), e AS (
            INSERT INTO learn_points_ledger (user_id, delta, kind, status, event_key, referral_id, friend_id, ref_id, note, actor_id, available_at, settled_at)
            SELECT user_id, -delta, 'reversal', 'available', 'reverse:' || id, referral_id, friend_id, id, $2, $3, now(), now() FROM src
            ON CONFLICT (event_key) DO NOTHING RETURNING id, user_id, delta
         ), w AS (
            UPDATE learn_points_wallets w SET balance = w.balance + e.delta, updated_at = now()
              FROM e WHERE w.user_id = e.user_id RETURNING w.balance
         )
         SELECT e.id, e.user_id, e.delta, (SELECT balance FROM w) AS balance FROM e`,
        [id, clip(note) || 'Reward taken back', actorId]);
    return row || null;
}

// ── Helpers of the pass ───────────────────────────────────────────────────

/** A Premium plan that counts for the multiplier: paid or granted, not bought with points. */
async function isPremiumMember(db, userId) {
    const row = await db.get(
        `SELECT 1 FROM learn_licenses
          WHERE user_id = $1 AND tier = 'premium' AND revoked_at IS NULL AND starts_at <= now()
            AND (ends_at IS NULL OR ends_at > now()) AND source NOT IN ('points', 'referral')
          LIMIT 1`, [userId]);
    return !!row;
}

/** Invitation points this person may still receive this month. */
async function inviteRoom(db, userId, policy) {
    const row = await db.get(
        `SELECT COALESCE(SUM(delta), 0)::int AS n FROM learn_points_ledger
          WHERE user_id = $1 AND kind = ANY($2::text[]) AND delta > 0 AND status <> 'cancelled'
            AND created_at >= date_trunc('month', now())`, [userId, INVITE_KINDS]);
    return Math.max(0, policy.inviteMonthlyCap - (Number(row?.n) || 0));
}

async function learnRoom(db, userId, policy) {
    const row = await db.get(
        `SELECT COALESCE(SUM(delta), 0)::int AS n FROM learn_points_ledger
          WHERE user_id = $1 AND kind = ANY($2::text[]) AND delta > 0 AND status <> 'cancelled'
            AND created_at >= date_trunc('month', now())`, [userId, LEARN_KINDS]);
    return Math.max(0, policy.learning.monthlyCap - (Number(row?.n) || 0));
}

/** Why an invitation looks suspicious, or null. */
async function fraudFlag(db, r, policy) {
    if (r.reviewed_at) return null;
    if (policy.fraud.sameNetwork) {
        // Internal, proxy and mobile-carrier shared addresses say nothing about who is behind them.
        const same = await db.get(
            `SELECT 1 FROM user_sessions a JOIN user_sessions b ON a.ip = b.ip
              WHERE a.user_id = $1 AND b.user_id = $2 AND a.ip IS NOT NULL AND a.ip <> ''
                AND a.ip !~* $3
                AND a.created_at > now() - INTERVAL '60 days' AND b.created_at > now() - INTERVAL '60 days'
              LIMIT 1`, [r.referred_id, r.referrer_id, SHARED_IP_RE]);
        if (same) return 'same_network';
    }
    if (policy.fraud.burstPerDay > 0) {
        const burst = await db.get(
            `SELECT COUNT(*)::int AS n FROM learn_referrals
              WHERE referrer_id = $1 AND created_at BETWEEN $2::timestamptz - INTERVAL '24 hours' AND $2::timestamptz + INTERVAL '24 hours'`,
            [r.referrer_id, r.created_at]);
        if ((Number(burst?.n) || 0) > policy.fraud.burstPerDay) return 'burst';
    }
    return null;
}

const periodOf = (offerPeriod, days) => (['monthly', 'quarterly', 'yearly'].includes(offerPeriod)
    ? offerPeriod
    : Number(days) <= 45 ? 'monthly' : Number(days) <= 120 ? 'quarterly' : 'yearly');

function qualifies(r, q) {
    const days = Array.isArray(r.days) ? new Set(r.days.filter(d => typeof d === 'string')) : new Set();
    const time = r.time && typeof r.time === 'object' ? r.time : {};
    const seconds = Object.values(time).reduce((a, v) => a + (Number(v) > 0 ? Number(v) : 0), 0);
    return (Number(r.lessons) || 0) >= q.lessons && days.size >= q.days && seconds / 60 >= q.minutes;
}

// ── Invitations ───────────────────────────────────────────────────────────

async function processInvitations(db, policy) {
    const hasMastery = await hasTable(db, 'learn_module_mastery');
    const hasPayments = (await hasTable(db, 'learn_payments')) && (await hasTable(db, 'learn_offers'));
    const now = Date.now();
    const hold = new Date(now + policy.holdDays * DAY).toISOString();
    const payHold = new Date(now + policy.paymentHoldDays * DAY).toISOString();
    const premiumCache = new Map();
    const roomCache = new Map();
    const touched = new Set();

    const multiplier = async (userId) => {
        if (!premiumCache.has(userId)) premiumCache.set(userId, await isPremiumMember(db, userId));
        return premiumCache.get(userId) ? policy.premiumMultiplier : 1;
    };
    // Invitation points for the inviter: multiplied, then cut to this month's room.
    const inviterPoints = async (userId, base) => {
        if (!base) return 0;
        if (!roomCache.has(userId)) roomCache.set(userId, await inviteRoom(db, userId, policy));
        const pts = Math.min(Math.round(base * (await multiplier(userId))), roomCache.get(userId));
        roomCache.set(userId, roomCache.get(userId) - pts);
        return pts;
    };

    let lastId = 0;
    for (;;) {
        const rows = await db.all(
            `SELECT r.id, r.referrer_id, r.referred_id, r.status, r.created_at, r.signup_at, r.lessons_at, r.module_at, r.paid_at,
                    r.flag, r.reviewed_at,
                    f.is_active AS f_active, f.email_verified_at, f.signup_source,
                    a.is_active AS a_active, a.role AS a_role,
                    p.progress->'days' AS days, p.progress->'time' AS time,
                    (SELECT COUNT(*) FROM jsonb_object_keys(COALESCE(p.progress->'lessons', '{}'::jsonb)))::int AS lessons,
                    ${hasMastery ? 'EXISTS (SELECT 1 FROM learn_module_mastery m WHERE m.user_id = r.referred_id AND m.passed)' : 'FALSE'} AS module_passed
               FROM learn_referrals r
               JOIN users f ON f.id = r.referred_id
               JOIN users a ON a.id = r.referrer_id
               LEFT JOIN learn_user_progress p ON p.user_id = r.referred_id
              WHERE r.id > $1 AND r.status <> 'rejected'
                AND (r.signup_at IS NULL OR r.lessons_at IS NULL OR r.module_at IS NULL OR r.paid_at IS NULL OR $2::boolean)
              ORDER BY r.id LIMIT 300`,
            [lastId, policy.renewal.enabled]);
        if (!rows.length) break;
        lastId = rows[rows.length - 1].id;

        const payments = new Map();
        if (hasPayments) {
            const list = await db.all(
                `SELECT p.id, p.user_id, p.days, p.paid_at, o.plan_tier, o.billing_period
                   FROM learn_payments p LEFT JOIN learn_offers o ON o.id = p.offer_id
                  WHERE p.user_id = ANY($1::int[]) AND p.status = 'success' AND p.paid_at IS NOT NULL
                  ORDER BY p.paid_at, p.id`, [rows.map(r => r.referred_id)]);
            for (const p of list) {
                if (!payments.has(p.user_id)) payments.set(p.user_id, []);
                payments.get(p.user_id).push(p);
            }
        }

        for (const r of rows) {
            try {
                await processOne(db, r, policy, { hold, payHold, inviterPoints, payments: payments.get(r.referred_id) || [], touched });
            } catch (err) {
                console.error(`[learn-points] invitation #${r.id} failed:`, err.message);
            }
        }
    }
    await processBonuses(db, policy, hold);
    return touched.size;
}

async function processOne(db, r, policy, { hold, payHold, inviterPoints, payments, touched }) {
    if (!r.a_active || STAFF.has(r.a_role)) return;
    const base = { referralId: r.id, policyId: policy.id };
    const verified = r.signup_source == null || !!r.email_verified_at;
    let flag = r.reviewed_at ? null : r.flag;

    // A friend that never reached the lessons step in time: the invitation closes.
    if (!r.lessons_at && Date.now() - new Date(r.created_at).getTime() > policy.qualify.expireDays * DAY) {
        await db.run(`UPDATE learn_referrals SET status = 'rejected', note = 'expired' WHERE id = $1 AND status <> 'rejected'`, [r.id]);
        return;
    }
    if (!r.f_active) return;

    // 1. Sign-up with a verified email: on hold until the friend's lessons step.
    if (!r.signup_at && verified) {
        const pts = await inviterPoints(r.referrer_id, policy.invite.signup);
        if (pts > 0) {
            await credit(db, { ...base, userId: r.referrer_id, friendId: r.referred_id, delta: pts, kind: 'invite_signup', status: 'pending', availableAt: null, eventKey: `ref:${r.id}:signup` });
        }
        await db.run('UPDATE learn_referrals SET signup_at = now() WHERE id = $1 AND signup_at IS NULL', [r.id]);
        r.signup_at = new Date();
        touched.add(r.referrer_id);
    }

    // 2. The friend really learns (lessons, distinct days, minutes).
    if (!r.lessons_at && verified && qualifies(r, policy.qualify)) {
        flag = await fraudFlag(db, r, policy);
        if (flag) await db.run('UPDATE learn_referrals SET flag = $2, flagged_at = now() WHERE id = $1', [r.id, flag]);
        const status = flag ? 'review' : 'pending';
        const pts = await inviterPoints(r.referrer_id, policy.invite.lessons);
        if (pts > 0) {
            await credit(db, { ...base, userId: r.referrer_id, friendId: r.referred_id, delta: pts, kind: 'invite_lessons', status, availableAt: hold, eventKey: `ref:${r.id}:lessons` });
        }
        if (policy.invite.welcome > 0) {
            await credit(db, { ...base, userId: r.referred_id, friendId: r.referrer_id, delta: policy.invite.welcome, kind: 'welcome', status, availableAt: hold, eventKey: `ref:${r.id}:welcome` });
        }
        // The sign-up points now have a date (and follow the review if any).
        await db.run(
            `UPDATE learn_points_ledger SET available_at = $2, status = CASE WHEN $3::boolean THEN 'review' ELSE status END
              WHERE referral_id = $1 AND kind = 'invite_signup' AND status = 'pending' AND available_at IS NULL`,
            [r.id, hold, !!flag]);
        await db.run(
            `UPDATE learn_referrals SET lessons_at = now(), qualified_at = COALESCE(qualified_at, now()),
                    status = CASE WHEN status = 'pending' THEN 'qualified' ELSE status END
              WHERE id = $1 AND lessons_at IS NULL`, [r.id]);
        r.lessons_at = new Date();
        touched.add(r.referrer_id);
    }

    // 3. First module quiz passed (after the lessons step).
    if (r.lessons_at && !r.module_at && r.module_passed) {
        const pts = await inviterPoints(r.referrer_id, policy.invite.module);
        if (pts > 0) {
            await credit(db, { ...base, userId: r.referrer_id, friendId: r.referred_id, delta: pts, kind: 'invite_module', status: flag ? 'review' : 'pending', availableAt: hold, eventKey: `ref:${r.id}:module` });
        }
        await db.run('UPDATE learn_referrals SET module_at = now() WHERE id = $1 AND module_at IS NULL', [r.id]);
        touched.add(r.referrer_id);
    }

    // 4. Payments made after the invitation: the first one, then renewals.
    const mine = payments.filter(p => new Date(p.paid_at) >= new Date(r.created_at));
    const first = mine[0];
    if (first && !r.paid_at) {
        const tier = first.plan_tier === 'standard' ? 'standard' : 'premium';
        const pts = await inviterPoints(r.referrer_id, policy.paid[tier][periodOf(first.billing_period, first.days)]);
        if (pts > 0) {
            await credit(db, { ...base, userId: r.referrer_id, friendId: r.referred_id, delta: pts, kind: 'invite_paid', status: flag ? 'review' : 'pending', availableAt: payHold, refId: first.id, eventKey: `pay:${first.id}`, note: `${tier} ${periodOf(first.billing_period, first.days)}` });
        }
        await db.run('UPDATE learn_referrals SET paid_at = $2 WHERE id = $1 AND paid_at IS NULL', [r.id, first.paid_at]);
        r.paid_at = first.paid_at;
        touched.add(r.referrer_id);
    }
    if (policy.renewal.enabled && first && policy.renewal.points > 0) {
        const until = new Date(first.paid_at).getTime() + policy.renewal.months * 30 * DAY;
        for (const p of mine.slice(1)) {
            if (new Date(p.paid_at).getTime() > until) break;
            const months = Math.max(1, Math.round((Number(p.days) || 30) / 30));
            const exists = await db.get('SELECT 1 FROM learn_points_ledger WHERE event_key = $1', [`pay:${p.id}`]);
            if (exists) continue;
            const pts = await inviterPoints(r.referrer_id, policy.renewal.points * months);
            if (pts > 0) {
                await credit(db, { ...base, userId: r.referrer_id, friendId: r.referred_id, delta: pts, kind: 'invite_renewal', status: flag ? 'review' : 'pending', availableAt: payHold, refId: p.id, eventKey: `pay:${p.id}`, note: `${months} month${months > 1 ? 's' : ''}` });
            }
        }
    }
}

/** Silver, Gold, Ambassador: a bonus once each, for friends who reached the lessons step. */
async function processBonuses(db, policy, hold) {
    const active = policy.bonuses.filter(b => b.points > 0);
    if (!active.length) return;
    const min = Math.min(...active.map(b => b.friends));
    const rows = await db.all(
        `SELECT r.referrer_id, COUNT(*)::int AS n FROM learn_referrals r JOIN users a ON a.id = r.referrer_id
          WHERE r.lessons_at IS NOT NULL AND r.status <> 'rejected' AND (r.flag IS NULL OR r.reviewed_at IS NOT NULL)
            AND a.is_active AND a.role NOT IN ('admin', 'teacher')
          GROUP BY r.referrer_id HAVING COUNT(*) >= $1`, [min]);
    for (const row of rows) {
        for (const b of active) {
            if (row.n < b.friends) continue;
            await credit(db, { userId: row.referrer_id, delta: b.points, kind: 'invite_bonus', status: 'pending', availableAt: hold, eventKey: `bonus:${row.referrer_id}:${b.friends}`, policyId: policy.id, note: `${b.friends} friends` });
        }
    }
}

// ── Own learning ──────────────────────────────────────────────────────────

function streakEndingAt(days) {
    const list = [...new Set(days.filter(d => typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d)))].sort();
    if (!list.length) return { last: null, length: 0 };
    let length = 1;
    for (let i = list.length - 1; i > 0; i--) {
        const gap = (Date.parse(`${list[i]}T00:00:00Z`) - Date.parse(`${list[i - 1]}T00:00:00Z`)) / DAY;
        if (gap === 1) length++;
        else break;
    }
    return { last: list[list.length - 1], length };
}

async function processLearning(db, policy) {
    const L = policy.learning;
    if (!L.enabled || L.monthlyCap <= 0) return 0;
    const start = await programStart(db);
    const startDay = dayKey(start);
    const today = dayKey(Date.now());
    const yesterday = dayKey(Date.now() - DAY);
    const rows = await db.all(
        // Study time as the server measured it (routes/learnProgress.js serverStudyTime), not the
        // minutes and days the browser reports: points can become Premium days.
        `SELECT p.user_id, p.progress->'studied' AS time, p.progress->'dailyGoal' AS goal
           FROM learn_user_progress p JOIN users u ON u.id = p.user_id
          WHERE p.updated_at > now() - INTERVAL '2 days' AND u.is_active AND u.role NOT IN ('admin', 'teacher')
            AND NOT EXISTS (SELECT 1 FROM learn_points_wallets w WHERE w.user_id = p.user_id AND w.frozen)
          ORDER BY p.updated_at DESC LIMIT 5000`);
    if (!rows.length) return 0;
    const ids = rows.map(r => r.user_id);
    const modules = (await hasTable(db, 'learn_module_mastery')) ? await db.all(
        `SELECT user_id, goal, level, module_id FROM learn_module_mastery
          WHERE user_id = ANY($1::int[]) AND passed AND passed_at >= $2`, [ids, start]) : [];
    const certs = (await hasTable(db, 'learn_path_certificates')) ? await db.all(
        'SELECT id, user_id FROM learn_path_certificates WHERE user_id = ANY($1::int[]) AND issued_at >= $2', [ids, start]) : [];

    let given = 0;
    for (const r of rows) {
        const events = [];
        const time = r.time && typeof r.time === 'object' ? r.time : {};
        const goal = Number(r.goal) || 0;
        if (L.dailyGoal > 0 && goal > 0) {
            for (const d of [yesterday, today]) {
                if (d >= startDay && Number(time[d]) >= goal * 60) events.push({ kind: 'learn_goal', key: `goal:${r.user_id}:${d}`, pts: L.dailyGoal, note: d });
            }
        }
        if (L.streak7 > 0) {
            // A day of the streak: at least 5 minutes measured by the server that day.
            const s = streakEndingAt(Object.keys(time).filter(d => Number(time[d]) >= 300));
            if (s.last && s.last >= yesterday && s.last >= startDay && s.length >= 7 && s.length % 7 === 0) {
                events.push({ kind: 'learn_streak', key: `streak:${r.user_id}:${s.last}`, pts: L.streak7, note: `${s.length} days` });
            }
        }
        if (L.module > 0) {
            for (const m of modules.filter(x => x.user_id === r.user_id)) {
                events.push({ kind: 'learn_module', key: `module:${r.user_id}:${m.goal}:${m.level}:${m.module_id}`.slice(0, 120), pts: L.module, note: `${m.level} ${m.module_id}`.slice(0, 80) });
            }
        }
        if (L.certificate > 0) {
            for (const c of certs.filter(x => x.user_id === r.user_id)) {
                events.push({ kind: 'learn_certificate', key: `cert:${c.id}`, pts: L.certificate });
            }
        }
        if (!events.length) continue;
        let room = await learnRoom(db, r.user_id, policy);
        const initialRoom = room;
        for (const ev of events) {
            if (room <= 0) break;
            const known = await db.get('SELECT 1 FROM learn_points_ledger WHERE event_key = $1', [ev.key]);
            if (known) continue;
            const pts = Math.min(ev.pts, room);
            const row = await credit(db, { userId: r.user_id, delta: pts, kind: ev.kind, status: 'available', eventKey: ev.key, note: ev.note, policyId: policy.id });
            if (row) { room -= pts; given += pts; }
        }
        if (room < initialRoom) notifyPoints(r.user_id);
    }
    return given;
}

// ── Refunds, closed invitations, expiry ───────────────────────────────────

async function processRefunds(db) {
    if (!(await hasTable(db, 'learn_payments'))) return 0;
    const rows = await db.all(
        `SELECT l.id, l.status FROM learn_points_ledger l JOIN learn_payments p ON p.id = l.ref_id
          WHERE l.kind IN ('invite_paid', 'invite_renewal') AND l.delta > 0 AND l.status <> 'cancelled'
            AND p.status IN ('refunded', 'disputed')
            AND NOT EXISTS (SELECT 1 FROM learn_points_ledger x WHERE x.event_key = 'reverse:' || l.id)`);
    for (const r of rows) {
        if (r.status === 'available') await reverseEntry(db, r.id, { note: 'Payment refunded' });
        else await cancelEntry(db, r.id, { note: 'Payment refunded' });
    }
    return rows.length;
}

/** Points on hold of a deleted friend or a rejected invitation are dropped. */
async function closeOrphans(db) {
    const rows = await db.all(
        `UPDATE learn_points_ledger l SET status = 'cancelled', closed_at = now(), note = COALESCE(l.note, 'Invitation closed')
          WHERE l.status IN ('pending', 'review') AND l.kind = ANY($1::text[])
            AND (l.referral_id IS NULL OR EXISTS (SELECT 1 FROM learn_referrals r WHERE r.id = l.referral_id AND r.status = 'rejected'))
          RETURNING l.id`, [REF_KINDS]);
    return rows.length;
}

async function processExpiry(db, policy) {
    if (!policy.expiryMonths) return 0;
    const rows = await db.all(
        `SELECT w.user_id FROM learn_points_wallets w
          WHERE w.balance > 0 AND NOT w.frozen
            AND NOT EXISTS (SELECT 1 FROM learn_points_ledger l WHERE l.user_id = w.user_id AND l.created_at > now() - make_interval(months => $1))
            AND NOT EXISTS (SELECT 1 FROM learn_user_progress p WHERE p.user_id = w.user_id AND p.updated_at > now() - make_interval(months => $1))
            AND NOT EXISTS (SELECT 1 FROM user_sessions s WHERE s.user_id = w.user_id AND s.last_seen_at > now() - make_interval(months => $1))
          LIMIT 500`, [policy.expiryMonths]);
    let n = 0;
    for (const r of rows) {
        const done = await db.get(
            `WITH o AS (SELECT user_id, balance FROM learn_points_wallets WHERE user_id = $1 AND balance > 0 FOR UPDATE),
                  w AS (UPDATE learn_points_wallets w SET balance = 0, updated_at = now() FROM o WHERE w.user_id = o.user_id RETURNING o.balance AS old),
                  e AS (INSERT INTO learn_points_ledger (user_id, delta, kind, status, event_key, note, available_at, settled_at)
                        SELECT $1, -old, 'expiry', 'available', 'expiry:' || $1 || ':' || to_char(now(), 'YYYYMMDD'), $2, now(), now() FROM w
                        ON CONFLICT (event_key) DO NOTHING RETURNING id)
             SELECT (SELECT COUNT(*) FROM e)::int AS n`,
            [r.user_id, `No activity for ${policy.expiryMonths} months`]);
        n += Number(done?.n) || 0;
    }
    return n;
}

let running = false;
/** One pass of the program. Safe to run at any time and in several processes. */
async function runPass(db) {
    if (running) return { skipped: true };
    running = true;
    const out = { invitations: 0, learning: 0, refunds: 0, closed: 0, settled: 0, expired: 0 };
    try {
        await ensurePointsTables(db);
        const policy = await getPolicy(db, { fresh: true });
        if (policy.enabled) {
            out.invitations = await processInvitations(db, policy);
            out.learning = await processLearning(db, policy);
        }
        out.refunds = await processRefunds(db);
        out.closed = await closeOrphans(db);
        out.settled = await settleDue(db);
        out.expired = await processExpiry(db, policy);
        return out;
    } finally {
        running = false;
    }
}

// ── Shop ──────────────────────────────────────────────────────────────────

async function shopState(db, policy) {
    if (!policy.enabled) return { open: false, reason: 'paused' };
    if (policy.shop.mode === 'closed') return { open: false, reason: 'closed' };
    if (policy.shop.mode === 'open') return { open: true, reason: null };
    return (await getMode(db)) === 'premium' ? { open: true, reason: null } : { open: false, reason: 'free_mode' };
}

async function redeemedDays(db, userId) {
    const row = await db.get(
        `SELECT COALESCE(SUM(days), 0)::int AS n FROM learn_points_ledger
          WHERE user_id = $1 AND kind = 'redeem' AND status = 'available' AND created_at > now() - INTERVAL '365 days'
            AND NOT EXISTS (SELECT 1 FROM learn_points_ledger x WHERE x.event_key = 'refund:' || learn_points_ledger.id)`, [userId]);
    return Number(row?.n) || 0;
}

/**
 * Exchanges points for Premium days: the points leave the balance and the
 * days are added after the person's current plan of that tier, or the
 * points come back. Throws { status, code }.
 */
async function redeem(db, user, access, rewardId) {
    await ensurePointsTables(db);
    const policy = await getPolicy(db, { fresh: true });
    const shop = await shopState(db, policy);
    if (!shop.open) throw fail(403, shop.reason === 'free_mode' ? 'SHOP_SOON' : shop.reason === 'paused' ? 'PAUSED' : 'SHOP_CLOSED');
    if (access?.staff || STAFF.has(user.role)) throw fail(403, 'STAFF');
    const reward = policy.shop.rewards.find(r => r.id === rewardId && r.active);
    if (!reward) throw fail(400, 'BAD_REWARD');
    const tier = policy.shop.tier;

    return withUserLock(user.id, async () => {
        const used = await redeemedDays(db, user.id);
        if (used + reward.days > policy.shop.maxDaysPerYear) {
            throw fail(409, 'YEAR_CAP', { left: Math.max(0, policy.shop.maxDaysPerYear - used) });
        }
        const unlimited = await db.get(
            `SELECT 1 FROM learn_licenses WHERE user_id = $1 AND revoked_at IS NULL AND ends_at IS NULL
                AND ($2::text = 'standard' OR tier = 'premium') LIMIT 1`, [user.id, tier]);
        if (unlimited) throw fail(409, 'UNLIMITED');

        const debit = await db.get(
            `WITH w AS (
                UPDATE learn_points_wallets SET balance = balance - $2, updated_at = now()
                 WHERE user_id = $1 AND balance >= $2 AND frozen = FALSE RETURNING balance
             ), e AS (
                INSERT INTO learn_points_ledger (user_id, delta, kind, status, event_key, days, note, policy_id, available_at, settled_at)
                SELECT $1, -$2, 'redeem', 'available', $3, $4, $5, $6, now(), now() FROM w RETURNING id
             )
             SELECT e.id, w.balance FROM e, w`,
            [user.id, reward.points, `redeem:${user.id}:${crypto.randomUUID()}`, reward.days, `${reward.days} days of ${tier === 'standard' ? 'Standard' : 'Premium'}`, policy.id]);
        if (!debit) {
            const w = await db.get('SELECT frozen FROM learn_points_wallets WHERE user_id = $1', [user.id]);
            throw fail(w?.frozen ? 403 : 409, w?.frozen ? 'FROZEN' : 'NOT_ENOUGH');
        }
        try {
            const last = await db.get(
                'SELECT max(ends_at) AS end FROM learn_licenses WHERE user_id = $1 AND tier = $2 AND revoked_at IS NULL AND ends_at > now()',
                [user.id, tier]);
            const later = last?.end && new Date(last.end) > new Date() ? new Date(last.end) : null;
            const start = later || new Date();
            // During a free trial that already opens all of it, the days are counted from the end of the trial.
            const trials = require('./learnTrials');
            const from = later ? start : trials.countFrom(await trials.running(db, user.id), { tier }, start);
            const end = new Date(from.getTime() + reward.days * DAY);
            const reason = `Points exchange: ${reward.days} days (${reward.points} points)`;
            const license = await db.get(
                `INSERT INTO learn_licenses (user_id, tier, source, starts_at, ends_at, reason, external_ref)
                 VALUES ($1, $2, 'points', $3, $4, $5, $6) RETURNING id, starts_at, ends_at`,
                [user.id, tier, start.toISOString(), end.toISOString(), reason, `points:${debit.id}`]);
            await db.run('UPDATE learn_points_ledger SET ref_id = $2 WHERE id = $1', [debit.id, license.id]);
            await logAccess(db, { userId: user.id, action: 'premium_granted', detail: { license: license.id, tier, ends_at: license.ends_at, source: 'points', reason, points: reward.points } });
            return { balance: Number(debit.balance), reward, license: { tier, starts_at: license.starts_at, ends_at: license.ends_at } };
        } catch (err) {
            console.error('[learn-points] exchange failed, points given back:', err.message);
            await credit(db, { userId: user.id, delta: reward.points, kind: 'redeem_refund', status: 'available', eventKey: `refund:${debit.id}`, refId: debit.id, note: 'Exchange failed: points given back' });
            throw fail(503, 'FAILED');
        }
    });
}

// ── Administrator actions ─────────────────────────────────────────────────

async function adjust(db, { userId, delta, reason, actorId }) {
    await ensurePointsTables(db);
    const row = await credit(db, { userId, delta, kind: 'adjust', status: 'available', eventKey: `adjust:${crypto.randomUUID()}`, note: reason, actorId });
    await logAccess(db, { userId, actorId, action: 'points_adjusted', detail: { delta, reason: clip(reason), entry: row?.id } });
    return row;
}

async function setFrozen(db, { userId, frozen, reason, actorId }) {
    await ensurePointsTables(db);
    await db.run(
        `INSERT INTO learn_points_wallets (user_id, frozen, frozen_reason, frozen_by, frozen_at) VALUES ($1, $2, $3, $4, CASE WHEN $2 THEN now() END)
         ON CONFLICT (user_id) DO UPDATE SET frozen = EXCLUDED.frozen, frozen_reason = EXCLUDED.frozen_reason,
                frozen_by = EXCLUDED.frozen_by, frozen_at = EXCLUDED.frozen_at, updated_at = now()`,
        [userId, frozen, frozen ? clip(reason) : null, actorId]);
    await logAccess(db, { userId, actorId, action: frozen ? 'points_frozen' : 'points_unfrozen', detail: { reason: clip(reason) } });
    if (!frozen) await settleDue(db);
}

/** An administrator trusts a flagged invitation: its points continue their normal hold. */
async function approveReferral(db, { referralId, actorId }) {
    await ensurePointsTables(db);
    const r = await db.get(
        `UPDATE learn_referrals SET reviewed_at = now(), reviewed_by = $2
          WHERE id = $1 AND status <> 'rejected' RETURNING id, referrer_id, referred_id`, [referralId, actorId]);
    if (!r) return null;
    await db.run(`UPDATE learn_points_ledger SET status = 'pending' WHERE referral_id = $1 AND status = 'review'`, [referralId]);
    await logAccess(db, { userId: r.referrer_id, actorId, action: 'referral_approved', detail: { referral: referralId, friend: r.referred_id } });
    await settleDue(db);
    return r;
}

/** An administrator closes an invitation: points on hold are dropped, counted ones taken back if asked. */
async function rejectReferral(db, { referralId, reason, actorId, takeBack = true }) {
    await ensurePointsTables(db);
    const r = await db.get(
        `UPDATE learn_referrals SET status = 'rejected', note = $3, reviewed_at = now(), reviewed_by = $2
          WHERE id = $1 RETURNING id, referrer_id, referred_id`, [referralId, actorId, clip(reason, 120) || 'Rejected by an administrator']);
    if (!r) return null;
    const open = await db.all(`SELECT id FROM learn_points_ledger WHERE referral_id = $1 AND status IN ('pending', 'review')`, [referralId]);
    for (const e of open) await cancelEntry(db, e.id, { note: reason || 'Invitation rejected', actorId });
    let reversed = 0;
    if (takeBack) {
        const counted = await db.all(
            `SELECT id FROM learn_points_ledger WHERE referral_id = $1 AND status = 'available' AND delta > 0 AND kind = ANY($2::text[])`,
            [referralId, REF_KINDS]);
        for (const e of counted) if (await reverseEntry(db, e.id, { note: reason || 'Invitation rejected', actorId })) reversed++;
    }
    await logAccess(db, { userId: r.referrer_id, actorId, action: 'referral_rejected', detail: { referral: referralId, friend: r.referred_id, reason: clip(reason), cancelled: open.length, reversed } });
    return { ...r, cancelled: open.length, reversed };
}

async function adminEntryAction(db, { entryId, action, note, actorId }) {
    await ensurePointsTables(db);
    const e = await db.get('SELECT id, user_id, status, delta, kind FROM learn_points_ledger WHERE id = $1', [entryId]);
    if (!e) return null;
    let done = null;
    if (action === 'approve' && e.status === 'review') {
        done = await db.get(`UPDATE learn_points_ledger SET status = 'pending', actor_id = $2 WHERE id = $1 AND status = 'review' RETURNING id`, [entryId, actorId]);
        await settleDue(db);
    } else if (action === 'release' && e.status === 'pending') {
        // End the hold now (the line becomes spendable on this pass).
        done = await db.get(`UPDATE learn_points_ledger SET available_at = now(), actor_id = $2 WHERE id = $1 AND status = 'pending' RETURNING id`, [entryId, actorId]);
        await settleDue(db);
    } else if (action === 'cancel' && (e.status === 'pending' || e.status === 'review')) {
        done = await cancelEntry(db, entryId, { note, actorId });
    } else if (action === 'reverse' && e.status === 'available') {
        done = await reverseEntry(db, entryId, { note, actorId });
    }
    if (done) await logAccess(db, { userId: e.user_id, actorId, action: `points_entry_${action}`, detail: { entry: entryId, kind: e.kind, delta: e.delta, note: clip(note) } });
    return done;
}

module.exports = {
    REF_KINDS, INVITE_KINDS, LEARN_KINDS, STAFF,
    credit, settleDue, cancelEntry, reverseEntry, runPass, shopState, redeemedDays, redeem,
    adjust, setFrozen, approveReferral, rejectReferral, adminEntryAction, isPremiumMember,
    // for tests
    qualifies, streakEndingAt, periodOf,
};
