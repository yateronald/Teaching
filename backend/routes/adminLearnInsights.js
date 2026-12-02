/**
 * /api/admin/learn-insights: how website learners learn (administrators only;
 * anyone else gets "not found", like /api/admin/learners).
 *
 *   GET /           funnel, retention by sign-up week, habits, invitations,
 *                   AI partner use, learning emails, countries
 *   PUT /settings   { reminders?: 'on'|'off', aiChat?: 'on'|'off' }
 *
 * Only counts and percentages leave this route: no names, no emails.
 */
const express = require('express');
const { authenticateToken } = require('../middleware/auth');
const { ensureHabitTables, setting, setSetting } = require('../services/learnHabitsSchema');
const { logAccess } = require('../services/learnAccess');
const { AI_PARTNER_ENABLED } = require('../services/learnConversation');

const router = express.Router();
const notFound = (res) => res.status(404).json({ error: 'Route not found' });

router.use((req, res, next) => {
    if (!req.headers.authorization) return notFound(res);
    const json = res.json.bind(res);
    res.json = (body) => {
        if (res.statusCode === 403 && body?.code === 'ROLE_NOT_ALLOWED') return json.call(res.status(404), { error: 'Route not found' });
        return json(body);
    };
    return authenticateToken(req, res, (err) => { res.json = json; next(err); });
});
router.use((req, res, next) => (req.user?.role === 'admin' ? next() : notFound(res)));
router.use((req, res, next) => { res.setHeader('Cache-Control', 'private, no-store'); next(); });

const DAY = 86400000;
const dayKey = (d) => new Date(d).toISOString().slice(0, 10);
const addDays = (day, n) => dayKey(Date.parse(`${day}T00:00:00Z`) + n * DAY);
const pct = (n, d) => (d > 0 ? Math.round((n * 1000) / d) / 10 : null);

/** Monday of the week of a day (UTC). */
function weekOf(day) {
    const t = Date.parse(`${day}T00:00:00Z`);
    const dow = (new Date(t).getUTCDay() + 6) % 7;
    return dayKey(t - dow * DAY);
}

async function safeAll(db, sql, params = []) {
    try { return await db.all(sql, params); } catch { return []; }
}

let cache = { at: 0, data: null };

async function compute(db) {
    await ensureHabitTables(db);
    const now = Date.now();
    const today = dayKey(now);
    const rows = await db.all(
        `SELECT u.id, u.created_at, u.signup_source, u.email_verified_at, (u.google_sub IS NOT NULL) AS google, u.country,
                p.progress->'days' AS days, p.progress->'dailyGoal' AS goal,
                p.progress->'onboarding'->>'reason' AS reason, p.progress->'time' AS time,
                (SELECT COUNT(*) FROM jsonb_object_keys(COALESCE(p.progress->'words', '{}'::jsonb)))::int AS words,
                (SELECT COUNT(*) FROM jsonb_each(COALESCE(p.progress->'mistakes', '{}'::jsonb)) m
                  WHERE COALESCE((m.value->>'fx')::bigint, 0) = 0)::int AS mistakes_open,
                (SELECT COUNT(*) FROM jsonb_object_keys(COALESCE(p.progress->'lessons', '{}'::jsonb)))::int AS lessons,
                COALESCE(jsonb_array_length(CASE WHEN jsonb_typeof(p.progress->'recent') = 'array' THEN p.progress->'recent' END), 0) AS recent_n
           FROM users u
           LEFT JOIN learn_user_progress p ON p.user_id = u.id
          WHERE u.role = 'learner'
          ORDER BY u.created_at DESC
          LIMIT 50000`);
    const moduleUsers = new Set((await safeAll(db, 'SELECT DISTINCT user_id FROM learn_module_mastery WHERE passed = TRUE')).map(r => r.user_id));
    const certUsers = new Set((await safeAll(db, 'SELECT DISTINCT user_id FROM learn_path_certificates')).map(r => r.user_id));

    const accounts = { total: rows.length, last7: 0, last30: 0, verified: 0, google: 0 };
    const funnel = { signed_up: 0, started: 0, three_activities: 0, returned: 0, active_week2: 0, module: 0, certificate: 0 };
    const habits = {
        activeToday: 0, active7: 0, active30: 0, minutes7: 0, minutesUsers7: 0,
        goals: {}, reasons: {}, onboarded: 0, wordsTotal: 0, wordsUsers: 0, mistakesOpen: 0,
    };
    const cohorts = new Map();
    const countries = new Map();

    for (const r of rows) {
        const created = new Date(r.created_at).getTime();
        const signup = dayKey(created);
        const age = Math.floor((now - created) / DAY);
        const days = Array.isArray(r.days) ? r.days.filter(d => typeof d === 'string').sort() : [];
        const set = new Set(days);
        if (age < 7) accounts.last7++;
        if (age < 30) accounts.last30++;
        if (r.email_verified_at || r.signup_source == null) accounts.verified++;
        if (r.google) accounts.google++;
        if (r.country) countries.set(r.country, (countries.get(r.country) || 0) + 1);

        const anyIn = (from, to) => days.some(d => d >= addDays(signup, from) && d <= addDays(signup, to));

        // Funnel: learners who signed up in the last 90 days (comparable, recent behaviour).
        if (age < 90) {
            funnel.signed_up++;
            if (days.length || r.lessons > 0) funnel.started++;
            if (r.recent_n >= 3 || r.lessons >= 3) funnel.three_activities++;
            if (days.some(d => d > signup)) funnel.returned++;
            if (age >= 14 && anyIn(7, 13)) funnel.active_week2++;
            if (moduleUsers.has(r.id)) funnel.module++;
            if (certUsers.has(r.id)) funnel.certificate++;
        }

        // Retention by sign-up week (last 8 weeks).
        if (age < 56) {
            const wk = weekOf(signup);
            const c = cohorts.get(wk) || { week: wk, size: 0, day1: 0, week2: 0, month: 0, eligible7: 0, eligible14: 0, eligible35: 0 };
            c.size++;
            if (age >= 7) { c.eligible7++; if (anyIn(1, 7)) c.day1++; }
            if (age >= 14) { c.eligible14++; if (anyIn(7, 13)) c.week2++; }
            if (age >= 35) { c.eligible35++; if (anyIn(28, 34)) c.month++; }
            cohorts.set(wk, c);
        }

        if (set.has(today)) habits.activeToday++;
        const last = days[days.length - 1];
        if (last && last >= addDays(today, -6)) {
            habits.active7++;
            const time = r.time && typeof r.time === 'object' ? r.time : {};
            let secs = 0;
            for (let i = 0; i < 7; i++) secs += Number(time[addDays(today, -i)]) || 0;
            if (secs > 0) { habits.minutes7 += secs / 60; habits.minutesUsers7++; }
        }
        if (last && last >= addDays(today, -29)) habits.active30++;
        const goal = Number(r.goal) || null;
        if (goal) habits.goals[goal] = (habits.goals[goal] || 0) + 1;
        if (r.reason) { habits.reasons[r.reason] = (habits.reasons[r.reason] || 0) + 1; habits.onboarded++; }
        if (r.words > 0) { habits.wordsTotal += r.words; habits.wordsUsers++; }
        habits.mistakesOpen += r.mistakes_open || 0;
    }

    const prefs = (await safeAll(db, `SELECT COUNT(*) FILTER (WHERE reminders = FALSE)::int AS reminders_off,
                                             COUNT(*) FILTER (WHERE weekly = FALSE)::int AS weekly_off,
                                             COUNT(*)::int AS total FROM learn_reminder_prefs`))[0] || {};
    const emails = await safeAll(db, `SELECT kind, COUNT(*)::int AS n, COUNT(*) FILTER (WHERE ok = FALSE)::int AS failed
                                        FROM learn_reminder_log WHERE sent_at > now() - INTERVAL '7 days' GROUP BY kind`);
    const referrals = (await safeAll(db, `SELECT COUNT(*)::int AS invited,
                                                 COUNT(*) FILTER (WHERE status IN ('qualified', 'rewarded'))::int AS qualified,
                                                 COUNT(*) FILTER (WHERE status = 'rewarded')::int AS rewarded
                                            FROM learn_referrals`))[0] || {};
    const codes = (await safeAll(db, 'SELECT COUNT(*)::int AS n FROM learn_referral_codes'))[0]?.n || 0;
    const aiUse = (await safeAll(db, `SELECT COALESCE(SUM(replies), 0)::int AS replies, COUNT(DISTINCT user_id)::int AS users,
                                             COALESCE(SUM(replies) FILTER (WHERE day = CURRENT_DATE), 0)::int AS today
                                        FROM learn_ai_chat_usage WHERE day > CURRENT_DATE - 7`))[0] || {};

    return {
        generatedAt: new Date(now).toISOString(),
        settings: {
            reminders: await setting(db, 'reminders', 'off'),
            aiChat: AI_PARTNER_ENABLED ? await setting(db, 'ai_chat', 'off') : 'off',
            aiChatAvailable: AI_PARTNER_ENABLED,
        },
        accounts,
        funnel: Object.entries(funnel).map(([key, n]) => ({ key, n, pct: pct(n, funnel.signed_up) })),
        retention: [...cohorts.values()].sort((a, b) => (a.week < b.week ? 1 : -1)).map(c => ({
            week: c.week,
            size: c.size,
            day1: c.eligible7 ? pct(c.day1, c.eligible7) : null,
            week2: c.eligible14 ? pct(c.week2, c.eligible14) : null,
            month: c.eligible35 ? pct(c.month, c.eligible35) : null,
        })),
        habits: {
            activeToday: habits.activeToday,
            active7: habits.active7,
            active30: habits.active30,
            avgMinutes7: habits.minutesUsers7 ? Math.round(habits.minutes7 / habits.minutesUsers7) : 0,
            goals: habits.goals,
            reasons: habits.reasons,
            onboarded: habits.onboarded,
            avgWords: habits.wordsUsers ? Math.round(habits.wordsTotal / habits.wordsUsers) : 0,
            mistakesOpen: habits.mistakesOpen,
        },
        emails: {
            last7: emails,
            remindersOff: prefs.reminders_off || 0,
            weeklyOff: prefs.weekly_off || 0,
        },
        referrals: { codes, invited: referrals.invited || 0, qualified: referrals.qualified || 0, rewarded: referrals.rewarded || 0 },
        ai: { replies7: aiUse.replies || 0, users7: aiUse.users || 0, today: aiUse.today || 0 },
        countries: [...countries.entries()].sort((a, b) => b[1] - a[1]).slice(0, 10).map(([country, n]) => ({ country, n })),
    };
}

router.get('/', async (req, res) => {
    try {
        if (!cache.data || Date.now() - cache.at > 60 * 1000 || req.query.fresh === '1') {
            cache = { at: Date.now(), data: await compute(req.db) };
        }
        return res.json(cache.data);
    } catch (err) {
        console.error('[learn-insights] failed:', err.message);
        return res.status(500).json({ error: 'Could not compute the insights.' });
    }
});

router.put('/settings', async (req, res) => {
    const { reminders, aiChat } = req.body || {};
    const ok = (v) => v === undefined || v === 'on' || v === 'off';
    if (!ok(reminders) || !ok(aiChat) || (reminders === undefined && aiChat === undefined)) {
        return res.status(400).json({ error: 'Use "on" or "off".' });
    }
    if (aiChat === 'on' && !AI_PARTNER_ENABLED) {
        return res.status(400).json({ error: 'The AI conversation partner is disabled on this website.' });
    }
    try {
        if (reminders) await setSetting(req.db, 'reminders', reminders, req.user.id);
        if (aiChat) await setSetting(req.db, 'ai_chat', aiChat, req.user.id);
        await logAccess(req.db, { actorId: req.user.id, action: 'learn_settings_changed', detail: { reminders, aiChat } }).catch(() => {});
        cache = { at: 0, data: null };
        return res.json({ reminders: await setting(req.db, 'reminders', 'off'), aiChat: await setting(req.db, 'ai_chat', 'off') });
    } catch (err) {
        console.error('[learn-insights] settings failed:', err.message);
        return res.status(500).json({ error: 'Could not save the settings.' });
    }
});

module.exports = router;
