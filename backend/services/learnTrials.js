/**
 * The free trial of new website accounts (migration 054), set by an administrator:
 * on or off, how many days, and which parts of the exam practice it opens.
 *
 *   courses   every course, as with a plan
 *   CE, CO    a number of reading / listening series after the free ones, or all of them
 *             (opened by services/examSeries.js, like the series of a gift)
 *   EE, EO    writing / speaking, with a number of AI corrections; 0 leaves the part closed
 *
 * Who gets one: a learner whose account has just been made on the website (email confirmed by
 * a code, or Google). Nobody asks for it and nothing in a request can change it: the settings
 * of that moment are copied on the person's own row, and every check reads that row.
 *
 * One trial per person, for good. The database refuses a second one for the same inbox
 * (awa+2@gmail.com is awa@gmail.com) or the same WhatsApp number, also after the account was
 * deleted; one connection opens at most CONNECTION_CAP trials a day. Whoever is refused still
 * has their free account: the reason is in their history, for the team.
 *
 * It is not a plan. learn_licenses says nothing of it, so somebody on a trial may buy any plan
 * at once, and a plan they buy never shortens what the trial opened. Days that are offered to
 * them (a gift, points) start at once too; they are added after the trial only when the trial
 * already opens everything they open (countFrom), so that nobody gets the exam for the length
 * of a trial that left it closed.
 *
 * At the end, the corrections they did not use are taken back (never more than they have),
 * unless they hold an exam plan by then. A test begun before the end can be finished for
 * CLOSING.
 */
const crypto = require('crypto');
const { ipKeyGenerator } = require('express-rate-limit');
const { hasTable } = require('./schemaFeatures');
const { emailKey } = require('./emailIdentity');
const examSeries = require('./examSeries');
const aiCredits = require('./aiCreditService');

// learnAccess.js reads this file: it is read when needed, not at the top.
const access = () => require('./learnAccess');

const SETTING = 'trial_config';
const MAX_DAYS = 90;
const MAX_CREDITS = 50;
/** Trials one connection may open in 24 hours (a family, a class, a shared mobile address). */
const CONNECTION_CAP = 10;
/** How long the website still says "your trial has ended". */
const ENDED_DAYS = 30;
const OFF = Object.freeze({ on: false, days: 7, ce: 0, co: 0, ee: 0, eo: 0 });
const FIELDS = Object.keys(OFF);

class TrialError extends Error {
    constructor(status, code, message) { super(message); this.status = status; this.code = code; }
}

const ready = (db) => hasTable(db, 'learn_trials');

// The email address, the number and the connection are never kept, only what this server makes of them.
const KEY = crypto.createHmac('sha256', process.env.JWT_SECRET || 'dev_secret_key').update('lfwn-free-trial-v1').digest();
const print = (what, value) => (value ? crypto.createHmac('sha256', KEY).update(`${what}:${value}`).digest('hex') : null);

// ── The settings ────────────────────────────────────────────────────────────

const whole = (v, min, max) => typeof v === 'number' && Number.isInteger(v) && v >= min && v <= max;
const seriesOk = (v) => whole(v, 0, examSeries.MAX_SERIES) || v === examSeries.ALL_SERIES;

/** The settings in force. Anything unreadable counts as "off": never as a larger trial. */
async function getConfig(db) {
    try {
        const row = await db.get('SELECT value FROM learn_settings WHERE key = $1', [SETTING]);
        const c = row ? JSON.parse(row.value) : null;
        if (!c || typeof c.on !== 'boolean' || !whole(c.days, 1, MAX_DAYS) || !seriesOk(c.ce) || !seriesOk(c.co)
            || !whole(c.ee, 0, MAX_CREDITS) || !whole(c.eo, 0, MAX_CREDITS)) return { ...OFF };
        return Object.fromEntries(FIELDS.map((k) => [k, c[k]]));
    } catch {
        return { ...OFF };
    }
}

/** What an administrator sent, checked field by field. A value the server does not know is refused, never guessed. */
async function cleanConfig(db, body) {
    const b = body && typeof body === 'object' && !Array.isArray(body) ? body : {};
    if (Object.keys(b).some((k) => !FIELDS.includes(k)) || FIELDS.some((k) => b[k] === undefined)) {
        throw new TrialError(400, 'BAD_TRIAL', 'The free trial settings are not complete.');
    }
    if (typeof b.on !== 'boolean') throw new TrialError(400, 'BAD_TRIAL', 'Choose whether the free trial is on or off.');
    if (!whole(b.days, 1, MAX_DAYS)) throw new TrialError(400, 'BAD_DAYS', `Choose between 1 and ${MAX_DAYS} days.`);
    const there = await examSeries.offerable(db);
    const out = { on: b.on, days: b.days };
    for (const [skill, word] of [['ce', 'reading'], ['co', 'listening']]) {
        const n = b[skill] === 'all' ? examSeries.ALL_SERIES : b[skill];
        if (!seriesOk(n)) throw new TrialError(400, 'BAD_SERIES', 'Reading and listening series: none, a number, or every series.');
        const { more } = there[skill];
        if (n > 0 && !more) throw new TrialError(400, 'BAD_SERIES', `There is no ${word} series to open yet, apart from the free ones.`);
        if (n > more && n !== examSeries.ALL_SERIES) throw new TrialError(400, 'BAD_SERIES', `There are ${more} ${word} series, apart from the free ones: choose at most ${more}, or every series.`);
        out[skill] = n;
    }
    for (const [skill, word] of [['ee', 'writing'], ['eo', 'speaking']]) {
        if (!whole(b[skill], 0, MAX_CREDITS)) throw new TrialError(400, 'BAD_CREDITS', `AI corrections for ${word}: between 0 and ${MAX_CREDITS}.`);
        out[skill] = b[skill];
    }
    return out;
}

async function saveConfig(db, body, actorId) {
    if (!(await ready(db))) throw new TrialError(503, 'NOT_READY', 'Run the free trial migration first (backend/database/run-free-trial-migration.js).');
    const next = await cleanConfig(db, body);
    const before = await getConfig(db);
    await db.run(
        `INSERT INTO learn_settings (key, value, updated_by) VALUES ($1, $2, $3)
         ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = now(), updated_by = EXCLUDED.updated_by`,
        [SETTING, JSON.stringify(next), actorId]);
    if (FIELDS.some((k) => before[k] !== next[k])) {
        await access().logAccess(db, { actorId, action: 'trial_settings', detail: { from: before, to: next } });
    }
    return next;
}

/** Who saved a setting last, and when. */
async function savedBy(db, key) {
    const row = await db.get(
        `SELECT s.updated_at, NULLIF(trim(concat_ws(' ', u.first_name, u.last_name)), '') AS by
           FROM learn_settings s LEFT JOIN users u ON u.id = s.updated_by WHERE s.key = $1`, [key]).catch(() => null);
    return { updated_at: row?.updated_at || null, updated_by: row?.by || null };
}

/** The figures of the administrators' page. */
async function stats(db) {
    const row = await db.get(
        `SELECT count(*)::int AS given,
                count(*) FILTER (WHERE revoked_at IS NULL AND ends_at > now())::int AS running,
                count(*) FILTER (WHERE EXISTS (
                    SELECT 1 FROM learn_licenses l
                     WHERE l.user_id = t.user_id AND l.source IN ('paystack', 'polar') AND l.revoked_at IS NULL AND l.created_at >= t.starts_at))::int AS customers
           FROM learn_trials t`);
    const no = await db.get("SELECT count(*)::int AS n FROM learn_access_log WHERE action = 'trial_refused' AND created_at > now() - INTERVAL '30 days'");
    return { given: row.given, running: row.running, customers: row.customers, refused_30d: no.n };
}

// ── One person's trial ──────────────────────────────────────────────────────

/**
 * This person's trial, or null (none, or ended by the team):
 *   state  running   everything it opens is open
 *          closing   ended less than CLOSING ago: a test begun before can be finished
 *          ended     over, for as long as the website still says so
 */
async function trialOf(db, userId) {
    if (!userId || !(await ready(db))) return null;
    const row = await db.get(
        `SELECT id, days, ce_series, co_series, ee_credits, eo_credits, starts_at, ends_at,
                CASE WHEN ends_at > now() THEN 'running'
                     WHEN ends_at > now() - INTERVAL '${examSeries.CLOSING}' THEN 'closing'
                     ELSE 'ended' END AS state
           FROM learn_trials
          WHERE user_id = $1 AND revoked_at IS NULL AND ends_at > now() - INTERVAL '${ENDED_DAYS} days'`, [userId]);
    if (!row) return null;
    return {
        id: row.id,
        state: row.state,
        days: Number(row.days),
        starts_at: row.starts_at,
        until: row.ends_at,
        ce: Number(row.ce_series),
        co: Number(row.co_series),
        ee: Number(row.ee_credits),
        eo: Number(row.eo_credits),
        // Writing and speaking are opened by the Exam Simulator itself (learnAccess.examPass).
        skills: ['ee', 'eo'].filter((k) => Number(row[`${k}_credits`]) > 0),
    };
}

/** What the website is told of it. */
const publicTrial = (t) => (t ? {
    state: t.state === 'running' ? 'running' : 'ended',
    days: t.days, starts_at: t.starts_at, until: t.until, ce: t.ce, co: t.co, ee: t.ee, eo: t.eo,
} : null);

/** The running trials of these people: a Map(user id → { until (a Date), ce, co, ee, eo }). */
async function runningMany(db, ids) {
    if (!ids.length || !(await ready(db))) return new Map();
    const rows = await db.all(
        `SELECT user_id, ends_at, ce_series, co_series, ee_credits, eo_credits FROM learn_trials
          WHERE user_id = ANY($1::int[]) AND revoked_at IS NULL AND ends_at > now()`, [ids]);
    return new Map(rows.map((r) => [Number(r.user_id), {
        until: new Date(r.ends_at), ce: Number(r.ce_series), co: Number(r.co_series), ee: Number(r.ee_credits), eo: Number(r.eo_credits),
    }]));
}

/** The running trial of one person, or null. */
const running = async (db, userId) => (await runningMany(db, [Number(userId)])).get(Number(userId)) || null;

/** Whether a trial already opens everything that a plan (tier), or a number of exam series, opens. */
function opensAll(t, { tier = null, series = null }) {
    const every = (n) => n >= examSeries.ALL_SERIES;
    if (series) return (!series.ce || every(t.ce)) && (!series.co || every(t.co));
    return tier === 'standard' || (every(t.ce) && every(t.co) && t.ee > 0 && t.eo > 0);
}

/**
 * The day from which offered days are counted for somebody whose trial is running: its end when
 * the trial already opens all of it (the days would be lost otherwise), today when it does not.
 *   t     running, or null
 *   what  { tier } or { series: { ce, co } }
 */
const countFrom = (t, what, now = new Date()) => (t && t.until > now && opensAll(t, what) ? t.until : now);

/** Why an account received no trial, as the team reads it in the person's history. */
const NOT_GIVEN = {
    email: 'This email inbox already had a free trial.',
    phone: 'This WhatsApp number already had a free trial.',
    connection: `More than ${CONNECTION_CAP} trials from the same connection in 24 hours.`,
    error: 'A technical problem at sign-up.',
};
async function refused(db, user, code) {
    await access().logAccess(db, { userId: user.id, action: 'trial_refused', detail: { code, reason: NOT_GIVEN[code] } });
    return null;
}

/**
 * Starts the trial of an account that has just been made. Called by the sign-up only, once the
 * address is confirmed. Never fails the sign-up: null when there is no trial to give.
 * The trial, its corrections and their history are one statement: all or nothing. Sign-ups from
 * one connection are counted one after the other (the lock), so a burst cannot pass the cap.
 */
async function startFor(db, user, { ip = null } = {}) {
    try {
        if (!user?.id || user.role !== 'learner' || user.organization_id || !(await ready(db))) return null;
        const c = await getConfig(db);
        if (!c.on) return null;
        const person = print('email', emailKey(user.email));
        const phone = print('phone', String(user.whatsapp || '').replace(/\D/g, ''));
        const from = ip ? print('ip', ipKeyGenerator(ip)) : null;
        if (!person) return null;
        const given = await db.withTransaction(async (tx) => {
            if (from) {
                await tx.get('SELECT pg_advisory_xact_lock(hashtextextended($1, 54)) AS locked', [from]);
                const n = await tx.get("SELECT count(*)::int AS n FROM learn_trials WHERE ip_key = $1 AND created_at > now() - INTERVAL '24 hours'", [from]);
                if (n.n >= CONNECTION_CAP) return { no: 'connection' };
            }
            const row = await tx.get(
                `WITH given AS (
                    INSERT INTO learn_trials (user_id, person_key, phone_key, ip_key, days, ce_series, co_series, ee_credits, eo_credits, starts_at, ends_at)
                    VALUES ($1, $2, $3, $4, $5::int, $6, $7, $8, $9, now(), now() + make_interval(days => $5::int))
                    ON CONFLICT DO NOTHING
                    RETURNING *
                 ), credits AS (
                    INSERT INTO student_ai_credits (user_id, ee_credits, eo_credits)
                    SELECT user_id, ee_credits, eo_credits FROM given WHERE ee_credits + eo_credits > 0
                    ON CONFLICT (user_id) DO UPDATE
                       SET ee_credits = student_ai_credits.ee_credits + EXCLUDED.ee_credits,
                           eo_credits = student_ai_credits.eo_credits + EXCLUDED.eo_credits,
                           updated_at = CURRENT_TIMESTAMP
                 ), history AS (
                    INSERT INTO ai_credit_transactions (user_id, credit_type, delta, reason, related_entity_type, related_entity_id, notes)
                    SELECT g.user_id, x.type, x.n, 'trial_grant', 'learn_trial', g.id, 'Free trial'
                      FROM given g CROSS JOIN LATERAL (VALUES ('ee', g.ee_credits), ('eo', g.eo_credits)) AS x(type, n)
                     WHERE x.n > 0
                 )
                 SELECT * FROM given`,
                [user.id, person, phone, from, c.days, c.ce, c.co, c.ee, c.eo]);
            if (row) return { row };
            return { no: (await tx.get('SELECT 1 AS x FROM learn_trials WHERE person_key = $1', [person])) ? 'email' : 'phone' };
        });
        if (given.no) return refused(db, user, given.no);
        const { row } = given;
        await access().logAccess(db, {
            userId: user.id, action: 'trial_started',
            detail: { days: c.days, ends_at: row.ends_at, ce_series: c.ce, co_series: c.co, ee: c.ee, eo: c.eo },
        });
        // The email goes on its own: the person is not kept waiting for it.
        setImmediate(() => { sendStarted(db, row.id).catch((err) => console.error('[learn-trials] start email:', err.message)); });
        return row;
    } catch (err) {
        console.error('[learn-trials] not started:', err.message);
        // Said in their history: the team can offer them days instead.
        return refused(db, user, 'error');
    }
}

/** How long after the sign-up each new try to send the start email waits; none after the last. */
const EMAIL_TRIES = [0, 10, 180, 720]; // minutes

/** The email that says what the trial opens and until when: once. Tried again by the sweep when it could not leave, a few times only. */
async function sendStarted(db, id) {
    const t = await db.get(
        `UPDATE learn_trials SET emailed_at = now(), email_tries = email_tries + 1
          WHERE id = $1 AND emailed_at IS NULL AND email_tries < ${EMAIL_TRIES.length}
            AND revoked_at IS NULL AND ends_at > now() AND user_id IS NOT NULL RETURNING *`, [id]);
    if (!t) return false;
    let sent = false;
    try {
        const { trialStarted, deliver, personOf } = require('./planNotices');
        const u = await personOf(db, t.user_id);
        sent = !!u?.is_active && await deliver(u.email, trialStarted(t, u), 'trial started');
    } catch (err) {
        console.error(`[learn-trials] start email of trial ${id}:`, err.message);
    }
    if (!sent) await db.run('UPDATE learn_trials SET emailed_at = NULL WHERE id = $1', [id]);
    return sent;
}

// ── The end ─────────────────────────────────────────────────────────────────

/** Takes back the corrections this trial gave and that were not used. Once per trial, all in one transaction. */
async function settle(db, id) {
    return db.withTransaction(async (tx) => {
        const t = await tx.get(
            `UPDATE learn_trials SET settled_at = now()
              WHERE id = $1 AND settled_at IS NULL AND (revoked_at IS NOT NULL OR ends_at <= now()) RETURNING *`, [id]);
        if (!t) return null;
        const back = { user_id: t.user_id, ee: 0, eo: 0 };
        if (!t.user_id || !(Number(t.ee_credits) + Number(t.eo_credits))) return back;
        // Somebody who took an exam plan in the meantime keeps them.
        const plan = await tx.get(
            `SELECT 1 AS x FROM learn_licenses
              WHERE user_id = $1 AND tier IN ('exam', 'premium') AND revoked_at IS NULL AND (ends_at IS NULL OR ends_at > now()) LIMIT 1`, [t.user_id]);
        if (plan) return { ...back, kept: true };
        for (const type of ['ee', 'eo']) {
            const spent = await tx.get(
                `SELECT COALESCE(SUM(-delta), 0)::int AS n FROM ai_credit_transactions
                  WHERE user_id = $1 AND credit_type = $2 AND delta < 0 AND reason = $3 AND created_at >= $4`,
                [t.user_id, type, `${type}_attempt`, t.starts_at]);
            const unused = Math.max(0, Number(t[`${type}_credits`]) - spent.n);
            if (unused) {
                back[type] = await aiCredits.revokeCredits(tx, t.user_id, type, unused, {
                    reason: 'trial_ended', related_entity_type: 'learn_trial', related_entity_id: t.id, notes: 'Free trial ended',
                });
            }
        }
        return back;
    });
}

/** Every trial that is over and not settled yet; and the start emails that could not leave. Run every few minutes. */
async function sweep(db, limit = 100) {
    if (!(await ready(db))) return { settled: 0, emails: 0 };
    const over = await db.all('SELECT id FROM learn_trials WHERE settled_at IS NULL AND (revoked_at IS NOT NULL OR ends_at <= now()) ORDER BY ends_at LIMIT $1', [limit]);
    let settled = 0;
    for (const { id } of over) {
        try {
            const done = await settle(db, id);
            if (!done) continue;
            settled += 1;
            if (done.user_id) require('./learnEvents').notifyUser(done.user_id, 'trial_ended');
        } catch (err) {
            console.error(`[learn-trials] trial ${id} not settled:`, err.message);
        }
    }
    const waiting = await db.all(
        `SELECT id FROM learn_trials
          WHERE emailed_at IS NULL AND revoked_at IS NULL AND ends_at > now() AND user_id IS NOT NULL
            AND created_at > now() - INTERVAL '24 hours' AND email_tries < ${EMAIL_TRIES.length}
            AND created_at <= now() - make_interval(mins => GREATEST(5, (ARRAY[${EMAIL_TRIES.join(', ')}])[email_tries + 1])) LIMIT 20`);
    let emails = 0;
    for (const { id } of waiting) if (await sendStarted(db, id).catch(() => false)) emails += 1;
    return { settled, emails };
}

/** The team ends somebody's trial now. True when there was one to end. */
async function endFor(db, { userId, actorId = null, reason = null }) {
    if (!(await ready(db))) return false;
    const t = await db.get(
        `UPDATE learn_trials SET revoked_at = now(), revoked_by = $2, revoke_reason = $3
          WHERE user_id = $1 AND revoked_at IS NULL AND ends_at > now() - INTERVAL '${examSeries.CLOSING}' RETURNING id`, [userId, actorId, reason]);
    if (!t) return false;
    const back = await settle(db, t.id);
    await access().logAccess(db, { userId, actorId, action: 'trial_ended', detail: { reason, ee: back?.ee || 0, eo: back?.eo || 0 } });
    // The Exam Simulator is closed at once for somebody who has no plan for it.
    if (!(await access().activeExamLicense(db, { id: userId }))) {
        await require('./sessionService').endAllForUser(db, userId, 'revoked', null, { portal: true }).catch(() => 0);
    }
    require('./learnEvents').notifyUser(userId, 'trial_ended');
    return true;
}

module.exports = {
    SETTING, MAX_DAYS, MAX_CREDITS, CONNECTION_CAP, TrialError,
    ready, getConfig, saveConfig, savedBy, stats, trialOf, publicTrial, running, runningMany, opensAll, countFrom, startFor, sendStarted, settle, sweep, endFor,
};
