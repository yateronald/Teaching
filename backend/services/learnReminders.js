/**
 * Learning emails of the website, sent by a timer in the backend:
 *
 *   streak    the learner has a streak of 2+ days and has not studied today:
 *             one email between 18:00 and 20:59 their time
 *   comeback  no study for 3 days (then 7 days): one email each, 10:00-12:59
 *   weekly    Monday 08:00-11:59 their time: last week in numbers (only for
 *             learners active in the last 28 days)
 *
 * Safety rails:
 *   - off until an administrator turns them on (Online courses → Insights)
 *   - each learner chooses (learn_reminder_prefs; one click in every email
 *     stops them; email_suppressions is honoured too)
 *   - one email of a kind per day/week, claimed in the database first, so
 *     two server processes can never send the same email twice
 *   - a daily cap (LEARN_REMINDERS_DAILY_CAP, default 300) and a small pause
 *     between emails; LEARN_EMAIL_DRY_RUN=true writes them to the log instead
 */
const crypto = require('node:crypto');
const { sendEmail } = require('../emails/brevoService');
const templates = require('../emails/templates/learnHabits');
const { maskEmail } = require('./emailIdentity');
const { ensureHabitTables, setting } = require('./learnHabitsSchema');
const { streakOf, dayOf, shiftDay } = require('./learnHabitsMerge');

const TICK_MS = 10 * 60 * 1000;
const PER_TICK = 60;
const GAP_MS = 400;
const DAILY_CAP = Math.max(0, Number(process.env.LEARN_REMINDERS_DAILY_CAP) || 300);

// ── Signed links (no sign-in needed to change one's email choices) ──

const KEY = crypto.createHmac('sha256', process.env.JWT_SECRET || 'dev_secret_key').update('lfwn-learn-reminders-v1').digest();

function tokenFor(userId) {
    const sig = crypto.createHmac('sha256', KEY).update(`u${Number(userId)}`).digest('base64url').slice(0, 22);
    return `${Number(userId)}.${sig}`;
}

/** The user id a link token stands for, or null. Constant-time comparison. */
function userFromToken(token) {
    const m = /^(\d{1,10})\.([A-Za-z0-9_-]{22})$/.exec(String(token || ''));
    if (!m) return null;
    const expected = tokenFor(m[1]).split('.')[1];
    const a = Buffer.from(m[2]);
    const b = Buffer.from(expected);
    return a.length === b.length && crypto.timingSafeEqual(a, b) ? Number(m[1]) : null;
}

// ── Addresses ──

const siteBase = () => String(process.env.LEARN_SITE_URL || process.env.FRONTEND_URL || 'https://www.learnfrenchwithnatives.com').trim().replace(/\/+$/, '');
const apiBase = () => String(process.env.API_PUBLIC_URL || '').trim().replace(/\/+$/, '');
const learnBase = (fr) => `${siteBase()}${fr ? '/fr/apprendre/' : '/learn/'}`;
const prefsUrl = (userId, fr) => `${learnBase(fr)}${fr ? 'preferences-email' : 'email-preferences'}/?t=${encodeURIComponent(tokenFor(userId))}`;
const safePath = (p) => (typeof p === 'string' && /^\/(learn|fr\/apprendre)\//.test(p) && !p.includes('//') ? p : null);

function unsubscribeHeaders(userId) {
    const api = apiBase();
    if (!api) return {};
    return {
        'List-Unsubscribe': `<${api}/api/learn/habits/reminders/unsubscribe?t=${encodeURIComponent(tokenFor(userId))}>`,
        'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click',
    };
}

async function deliver(to, { subject, html, text }, headers) {
    if (String(process.env.LEARN_EMAIL_DRY_RUN || '').toLowerCase() === 'true') {
        console.log(`[learn-reminders] not sent (dry run) to ${maskEmail(to)}: ${subject}`);
        return true;
    }
    const from = process.env.EMAIL_FROM || process.env.EMAIL_USER || 'support@learnfrenchwithnatives.com';
    const fromName = process.env.EMAIL_FROM_NAME || 'Learn French with Natives';
    try {
        await sendEmail({ from: from.includes('<') ? from : `${fromName} <${from}>`, to, subject, html, text, headers });
        return true;
    } catch (err) {
        console.error(`[learn-reminders] failed to ${maskEmail(to)}:`, err.message);
        return false;
    }
}

// ── Local time of the learner ──

function localClock(now, tz) {
    try {
        const parts = Object.fromEntries(new Intl.DateTimeFormat('en-US', {
            timeZone: tz || 'UTC', hour: 'numeric', hourCycle: 'h23', weekday: 'short',
        }).formatToParts(now).map(x => [x.type, x.value]));
        return { day: dayOf(now, tz), hour: Number(parts.hour) % 24, weekday: parts.weekday };
    } catch {
        return { day: now.toISOString().slice(0, 10), hour: now.getUTCHours(), weekday: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][now.getUTCDay()] };
    }
}

const daysBetween = (a, b) => Math.round((Date.parse(`${b}T00:00:00Z`) - Date.parse(`${a}T00:00:00Z`)) / 86400000);

/** Claims "this email for this period" for a learner: true only for the first process that asks. */
async function claim(db, userId, column, value) {
    const row = await db.get(
        `INSERT INTO learn_reminder_prefs (user_id, ${column}) VALUES ($1, $2)
         ON CONFLICT (user_id) DO UPDATE SET ${column} = EXCLUDED.${column}
         WHERE learn_reminder_prefs.${column} IS DISTINCT FROM EXCLUDED.${column}
         RETURNING user_id`,
        [userId, value]);
    return !!row;
}

async function claimNudge(db, userId, forDay, stage) {
    const row = await db.get(
        `INSERT INTO learn_reminder_prefs (user_id, nudge_for, nudge_stage) VALUES ($1, $2, $3)
         ON CONFLICT (user_id) DO UPDATE SET nudge_for = EXCLUDED.nudge_for, nudge_stage = EXCLUDED.nudge_stage
         WHERE learn_reminder_prefs.nudge_for IS DISTINCT FROM EXCLUDED.nudge_for
            OR learn_reminder_prefs.nudge_stage < EXCLUDED.nudge_stage
         RETURNING user_id`,
        [userId, forDay, stage]);
    return !!row;
}

const sleep = (ms) => new Promise(r => setTimeout(r, ms));

let suppressionTable = null;
async function hasSuppressions(db) {
    if (suppressionTable === null) {
        try { suppressionTable = !!(await db.get("SELECT to_regclass('email_suppressions') AS t"))?.t; } catch { suppressionTable = false; }
    }
    return suppressionTable;
}

/** One pass: finds who should get an email now and sends it. Returns how many were sent. */
async function runOnce(db, { now = new Date(), force = false } = {}) {
    if (!force && (await setting(db, 'reminders', 'off')) !== 'on') return 0;
    await ensureHabitTables(db);
    const sentToday = Number((await db.get("SELECT COUNT(*)::int AS n FROM learn_reminder_log WHERE sent_at > now() - INTERVAL '24 hours'"))?.n) || 0;
    let budget = Math.min(PER_TICK, DAILY_CAP - sentToday);
    if (budget <= 0) return 0;

    const weekAgoMs = now.getTime() - 7 * 86400000;
    const suppressed = (await hasSuppressions(db))
        ? 'AND NOT EXISTS (SELECT 1 FROM email_suppressions s WHERE s.email = lower(u.email))'
        : '';
    const rows = await db.all(
        `SELECT u.id, u.email, u.first_name, u.preferred_lang,
                p.progress->'days' AS days, p.progress->'freeze' AS freeze, p.progress->'last' AS last,
                p.progress->'time' AS time, p.progress->'recent' AS recent,
                (SELECT COUNT(*) FROM jsonb_each(COALESCE(p.progress->'words', '{}'::jsonb)) w
                  WHERE COALESCE((w.value->>'t')::bigint, 0) > $1) AS words_week,
                (SELECT COUNT(*) FROM jsonb_each(COALESCE(p.progress->'words', '{}'::jsonb)) w
                  WHERE (w.value->>'x0') IS NULL AND COALESCE((w.value->>'d')::bigint, 0) <= $2) AS words_due,
                COALESCE(r.reminders, TRUE) AS reminders, COALESCE(r.weekly, TRUE) AS weekly, r.tz,
                r.last_streak_on, r.nudge_for, r.nudge_stage, r.last_weekly_on
           FROM learn_user_progress p
           JOIN users u ON u.id = p.user_id
           LEFT JOIN learn_reminder_prefs r ON r.user_id = u.id
          WHERE u.is_active = TRUE AND u.email IS NOT NULL
            AND u.role NOT IN ('admin', 'teacher')
            AND (u.account_locked_until IS NULL OR u.account_locked_until < now())
            AND (u.signup_source IS NULL OR u.email_verified_at IS NOT NULL)
            AND (u.role = 'learner' OR u.learn_access = 'free'
                 OR u.organization_id IN (SELECT id FROM organizations WHERE learn_access = 'free' AND status <> 'suspended'))
            AND (COALESCE(r.reminders, TRUE) OR COALESCE(r.weekly, TRUE))
            AND p.updated_at > now() - INTERVAL '45 days'
            ${suppressed}
          ORDER BY p.updated_at DESC
          LIMIT 5000`,
        [weekAgoMs, now.getTime()]);

    let sent = 0;
    for (const u of rows) {
        if (budget <= 0) break;
        const fr = u.preferred_lang === 'fr';
        const lang = fr ? 'fr' : 'en';
        const clock = localClock(now, u.tz);
        const days = (Array.isArray(u.days) ? u.days : []).filter(d => typeof d === 'string').sort();
        const lastActive = days[days.length - 1];
        if (!lastActive) continue;
        const progress = { days, freeze: u.freeze };
        const activeToday = days.includes(clock.day);
        const last = u.last && typeof u.last === 'object' ? u.last : null;
        const continuePath = safePath(last?.path);
        const continueUrl = continuePath ? `${siteBase()}${continuePath}` : learnBase(fr);
        const continueTitle = last?.title ? String(last.title).slice(0, 120) : '';
        const common = { lang, name: u.first_name, continueUrl, continueTitle, prefsUrl: prefsUrl(u.id, fr) };
        let mail = null;
        let kind = null;

        // Streak in danger tonight.
        if (u.reminders && !activeToday && clock.hour >= 18 && clock.hour <= 20) {
            const streak = streakOf(progress, clock.day);
            if (streak >= 2 && (await claim(db, u.id, 'last_streak_on', clock.day))) {
                mail = templates.streakReminder({ ...common, streak });
                kind = 'streak';
            }
        }

        // Away for 3 days, then 7 days (once each for this absence).
        if (!mail && u.reminders && clock.hour >= 10 && clock.hour <= 12) {
            const gap = daysBetween(lastActive, clock.day);
            const stage = gap >= 7 && gap <= 30 ? 2 : gap >= 3 && gap < 7 ? 1 : 0;
            const nudgeFor = u.nudge_for ? new Date(u.nudge_for).toISOString().slice(0, 10) : null;
            const already = nudgeFor === lastActive ? Number(u.nudge_stage) || 0 : 0;
            if (stage > already && (await claimNudge(db, u.id, lastActive, stage))) {
                mail = templates.comeback({ ...common, days: gap, wordsDue: Number(u.words_due) || 0 });
                kind = 'comeback';
            }
        }

        // Monday morning report, for learners active in the last 4 weeks.
        if (!mail && u.weekly && clock.weekday === 'Mon' && clock.hour >= 8 && clock.hour <= 11 && daysBetween(lastActive, clock.day) <= 28) {
            if (await claim(db, u.id, 'last_weekly_on', clock.day)) {
                const week = Array.from({ length: 7 }, (_, i) => shiftDay(clock.day, -(i + 1)));
                const time = u.time && typeof u.time === 'object' ? u.time : {};
                const minutes = Math.round(week.reduce((acc, d) => acc + (Number(time[d]) || 0), 0) / 60);
                const recent = Array.isArray(u.recent) ? u.recent : [];
                const inWeek = recent.filter(r => r && Number(r.at) > weekAgoMs);
                mail = templates.weeklyReport({
                    ...common,
                    minutes,
                    activeDays: week.filter(d => days.includes(d)).length,
                    lessons: inWeek.filter(r => r.kind === 'lesson').length,
                    xp: inWeek.reduce((acc, r) => acc + (Number(r.xp) || 0), 0),
                    words: Number(u.words_week) || 0,
                    streak: streakOf(progress, clock.day),
                    dashboardUrl: `${learnBase(fr)}${fr ? 'ma-progression' : 'my-progress'}/`,
                });
                kind = 'weekly';
            }
        }

        if (!mail) continue;
        const ok = await deliver(u.email, mail, unsubscribeHeaders(u.id));
        await db.run('INSERT INTO learn_reminder_log (user_id, kind, ok) VALUES ($1, $2, $3)', [u.id, kind, ok]).catch(() => {});
        if (ok) sent++;
        budget--;
        await sleep(GAP_MS);
    }
    return sent;
}

let running = false;
function start(db) {
    const tick = async () => {
        if (running) return;
        running = true;
        try {
            await runOnce(db);
        } catch (err) {
            console.error('[learn-reminders] pass failed:', err.message);
        }
        // The points program runs on its own: a failing email never holds it back.
        try {
            await require('./learnReferrals').processRewards(db);
        } catch (err) {
            console.error('[learn-points] pass failed:', err.message);
        }
        // The welcome voucher and unfinished payment emails (each has its own switch, off until turned on).
        try {
            await require('./learnOfferEmails').runOnce(db);
        } catch (err) {
            console.error('[offer-emails] pass failed:', err.message);
        }
        // Free trials that are over are closed, then the "ending soon" emails (their own settings).
        try {
            await require('./learnTrials').sweep(db);
            await require('./planNotices').runOnce(db);
        } catch (err) {
            console.error('[plan-notices] pass failed:', err.message);
        } finally {
            running = false;
        }
    };
    const first = setTimeout(tick, 60 * 1000);
    first.unref?.();
    const timer = setInterval(tick, TICK_MS);
    timer.unref?.();
    return timer;
}

/** Changes the learner's choices (and time zone). Returns the stored row. */
async function savePrefs(db, userId, { reminders, weekly, tz } = {}) {
    await ensureHabitTables(db);
    const cleanTz = typeof tz === 'string' && /^[A-Za-z0-9_+\-/]{1,64}$/.test(tz) && (() => {
        try { new Intl.DateTimeFormat('en-US', { timeZone: tz }); return true; } catch { return false; }
    })() ? tz : undefined;
    const sets = [];
    const params = [userId];
    if (typeof reminders === 'boolean') { params.push(reminders); sets.push(`reminders = $${params.length}`); }
    if (typeof weekly === 'boolean') { params.push(weekly); sets.push(`weekly = $${params.length}`); }
    if (cleanTz) { params.push(cleanTz); sets.push(`tz = $${params.length}`); }
    await db.run('INSERT INTO learn_reminder_prefs (user_id) VALUES ($1) ON CONFLICT (user_id) DO NOTHING', [userId]);
    if (sets.length) await db.run(`UPDATE learn_reminder_prefs SET ${sets.join(', ')}, updated_at = now() WHERE user_id = $1`, params);
    return db.get('SELECT reminders, weekly, tz FROM learn_reminder_prefs WHERE user_id = $1', [userId]);
}

module.exports = { start, runOnce, savePrefs, tokenFor, userFromToken, prefsUrl, unsubscribeHeaders, localClock };
