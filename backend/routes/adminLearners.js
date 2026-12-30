/**
 * The administrator's page for the website's courses: who signed up, who may
 * use the website, and who has Premium.
 *
 *  - Website learners (public sign-up) and portal accounts (students, company
 *    learners and managers), searchable, with their access.
 *  - Premium: granted or ended by hand, with an end date (or none) and a
 *    reason, until online payment exists. Every change is in the history.
 *  - Website access of portal accounts (off / free), per person or per company.
 *  - Premium requests sent from the website.
 *  - The free trial of new accounts and the emails sent before a trial, a gift or a
 *    plan ends (services/learnTrials.js, services/planNotices.js): settings and figures.
 *
 * Administrators only. To anyone else these addresses do not exist: the answer
 * is the same "not found" as an unknown address.
 */
const express = require('express');
const { authenticateToken } = require('../middleware/auth');
const access = require('../services/learnAccess');
const { endWebsiteSessions } = require('../services/siteSession');
const learnEvents = require('../services/learnEvents');
const certificates = require('../services/learnPathCertificates');
const storage = require('../services/certificateStorage');
const aiCredits = require('../services/aiCreditService');
const sessions = require('../services/sessionService');
const learnMeetingsMail = require('../services/learnMeetingsMail');
const offers = require('../services/learnOffers');
const trials = require('../services/learnTrials');
const planNotices = require('../services/planNotices');
const examSeries = require('../services/examSeries');
const { hasColumn } = require('../services/schemaFeatures');

const router = express.Router();

const notFound = (res) => res.status(404).json({ error: 'Route not found' });
router.use((req, res, next) => {
    // No token at all: the same answer as an unknown address.
    if (!req.headers.authorization) return notFound(res);
    // A company account is refused by the sign-in check itself ("not part of
    // your space"): it gets the same "not found" as everyone else.
    const json = res.json.bind(res);
    res.json = (body) => {
        if (res.statusCode === 403 && body?.code === 'ROLE_NOT_ALLOWED') return json.call(res.status(404), { error: 'Route not found' });
        return json(body);
    };
    return authenticateToken(req, res, (err) => { res.json = json; next(err); });
});
router.use((req, res, next) => (req.user?.role === 'admin' ? next() : notFound(res)));
router.use(async (req, res, next) => {
    if (await access.ready(req.db)) return next();
    return res.status(503).json({ error: 'Run the website accounts migration first (backend/database/run-learner-accounts-migration.js).', code: 'NOT_READY' });
});

const WEBSITE_ROLES = ['learner', 'student', 'candidate', 'org_admin'];
const PORTAL_ROLES = ['student', 'candidate', 'org_admin'];
const ACTIVE = 'revoked_at IS NULL AND starts_at <= now() AND (ends_at IS NULL OR ends_at > now())';
// Standard and a personal Exam Simulator pass, both active: Premium in effect (learnAccess.planState).
// `l` is the person's course license in the list query, `u` the person.
const COMBINED = `(l.tier = 'standard' AND EXISTS (
    SELECT 1 FROM learn_licenses x
     WHERE x.user_id = u.id AND x.organization_id IS NULL AND x.tier = 'exam'
       AND x.revoked_at IS NULL AND x.starts_at <= now() AND (x.ends_at IS NULL OR x.ends_at > now())))`;

const intParam = (v) => (Number.isInteger(Number(v)) && Number(v) > 0 ? Number(v) : null);
const cleanReason = (v) => String(v ?? '').replace(/[\u0000-\u0008\u000b-\u001f]/g, '').trim().slice(0, 300) || null;

/** An end date: null (no end), or a date in the future, at most ten years away. */
function endDate(v) {
    if (v === null || v === undefined || v === '') return { ok: true, value: null };
    const d = new Date(v);
    if (Number.isNaN(d.getTime())) return { ok: false };
    if (d.getTime() <= Date.now() || d.getTime() > Date.now() + 10 * 366 * 864e5) return { ok: false };
    return { ok: true, value: d.toISOString() };
}

const SORT_SQL = {
    recent: 'r.created_at DESC NULLS LAST, u.created_at DESC',
    seen_desc: 'ls.seen DESC NULLS LAST, u.created_at DESC',
    joined_desc: 'u.created_at DESC, u.id DESC',
    joined_asc: 'u.created_at ASC, u.id ASC',
    name_asc: 'lower(u.first_name) ASC, lower(u.last_name) ASC, u.id ASC',
};

// ── The list ──
router.get('/', async (req, res) => {
    try {
        const filter = ['learners', 'portal', 'premium', 'requests'].includes(req.query.filter) ? req.query.filter : 'all';
        const level = ['beginner', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2', 'none'].includes(req.query.level) ? req.query.level : '';
        const tier = ['premium', 'standard', 'exam', 'trial', 'free', 'off'].includes(req.query.tier) ? req.query.tier : '';
        const source = ['google', 'email', 'portal'].includes(req.query.source) ? req.query.source : '';
        const activity = ['today', 'week', 'month', 'inactive', 'never'].includes(req.query.activity) ? req.query.activity : '';
        const joined = ['week', 'month', 'quarter'].includes(req.query.joined) ? req.query.joined : '';
        const sort = Object.prototype.hasOwnProperty.call(SORT_SQL, req.query.sort) ? req.query.sort : 'recent';
        const page = Math.max(1, intParam(req.query.page) || 1);
        const limit = Math.min(100, intParam(req.query.limit) || 25);
        const q = String(req.query.q || '').trim().slice(0, 100);
        const where = ['u.role = ANY($1::text[])'];
        const params = [WEBSITE_ROLES];
        if (filter === 'learners') where.push("u.role = 'learner'");
        if (filter === 'portal') where.push("u.role <> 'learner'");
        if (filter === 'premium') where.push('l.id IS NOT NULL');
        if (filter === 'requests') where.push('r.id IS NOT NULL');
        if (level === 'none') where.push('u.french_level IS NULL');
        else if (level) { params.push(level); where.push(`u.french_level = $${params.length}`); }
        if (tier === 'premium') where.push(`l.id IS NOT NULL AND (COALESCE(l.tier, 'premium') = 'premium' OR ${COMBINED})`);
        if (tier === 'standard') where.push(`l.id IS NOT NULL AND l.tier = 'standard' AND NOT ${COMBINED}`);
        if (tier === 'exam') where.push("l.id IS NOT NULL AND l.tier = 'exam'");
        // A free trial counts as the plan of somebody who has no other (before migration 054: nobody has one).
        const withTrials = await trials.ready(req.db);
        if (tier === 'trial') where.push('l.id IS NULL AND t.ends_at IS NOT NULL');
        if (tier === 'free') where.push("l.id IS NULL AND t.ends_at IS NULL AND (u.role = 'learner' OR u.learn_access = 'free' OR o.learn_access = 'free' OR (u.role = 'student' AND u.organization_id IS NULL))");
        if (tier === 'off') where.push("l.id IS NULL AND u.role <> 'learner' AND u.learn_access <> 'free' AND COALESCE(o.learn_access, 'off') <> 'free' AND NOT (u.role = 'student' AND u.organization_id IS NULL)");
        if (source === 'google') where.push("(u.signup_source = 'google' OR u.google_sub IS NOT NULL)");
        if (source === 'email') where.push("(u.role = 'learner' AND u.signup_source = 'email' AND u.google_sub IS NULL)");
        if (source === 'portal') where.push("u.role <> 'learner'");
        // Last time the person used the website (any signed-in device).
        if (activity === 'today') where.push("ls.seen > now() - INTERVAL '1 day'");
        if (activity === 'week') where.push("ls.seen > now() - INTERVAL '7 days'");
        if (activity === 'month') where.push("ls.seen > now() - INTERVAL '30 days'");
        if (activity === 'inactive') where.push("ls.seen <= now() - INTERVAL '30 days'");
        if (activity === 'never') where.push('ls.seen IS NULL');
        if (joined === 'week') where.push("u.created_at > now() - INTERVAL '7 days'");
        if (joined === 'month') where.push("u.created_at > now() - INTERVAL '30 days'");
        if (joined === 'quarter') where.push("u.created_at > now() - INTERVAL '90 days'");
        if (q) {
            params.push(`%${q.toLowerCase().replace(/[%_\\]/g, '\\$&')}%`);
            const i = params.length;
            where.push(`(lower(u.email) LIKE $${i} OR lower(u.first_name || ' ' || u.last_name) LIKE $${i} OR lower(COALESCE(o.name, '')) LIKE $${i} OR lower(COALESCE(u.whatsapp, '')) LIKE $${i})`);
        }
        const from = `
            FROM users u
            LEFT JOIN organizations o ON o.id = u.organization_id
            LEFT JOIN LATERAL (
                SELECT id, tier, ends_at, source, user_id FROM learn_licenses
                 WHERE ${ACTIVE} AND (user_id = u.id OR (u.organization_id IS NOT NULL AND organization_id = u.organization_id))
                 ORDER BY (tier = 'premium') DESC, (tier = 'standard') DESC, (user_id IS NOT NULL) DESC, ends_at DESC NULLS FIRST LIMIT 1) l ON true
            LEFT JOIN learn_premium_requests r ON r.user_id = u.id AND r.status = 'open'
            LEFT JOIN ${withTrials
        ? "learn_trials t ON t.user_id = u.id AND t.revoked_at IS NULL AND t.ends_at > now() AND u.organization_id IS NULL AND u.role IN ('learner', 'student')"
        : '(SELECT NULL::timestamptz AS ends_at) t ON false'}
            LEFT JOIN LATERAL (
                SELECT max(s.last_seen_at) AS seen FROM user_sessions s WHERE s.user_id = u.id AND s.door = 'website') ls ON true
            WHERE ${where.join(' AND ')}`;
        const total = await req.db.get(`SELECT COUNT(*)::int AS n ${from}`, params);
        params.push(limit, (page - 1) * limit);
        const rows = await req.db.all(
            `SELECT u.id, u.first_name, u.last_name, u.email, u.role, u.is_active, u.created_at, u.signup_source,
                    u.email_verified_at IS NOT NULL AS email_verified, u.learn_access, u.country, u.whatsapp, u.french_level,
                    u.google_sub IS NOT NULL AS google_linked,
                    o.id AS organization_id, o.name AS organization, o.learn_access AS organization_access,
                    l.id IS NOT NULL AS premium, l.tier AS premium_tier, l.ends_at AS premium_until, l.source AS premium_source,
                    (l.user_id IS NULL AND l.id IS NOT NULL) AS premium_via_company,
                    (l.id IS NOT NULL AND ${COMBINED}) AS premium_combined,
                    t.ends_at AS trial_until,
                    r.id AS request_id, r.created_at AS requested_at, r.message AS request_message,
                    ls.seen AS last_seen_at${await hasColumn(req.db, 'users', 'became_student_at') ? ',\n                    u.became_student_at' : ''}
             ${from}
             ORDER BY ${SORT_SQL[sort]}
             LIMIT $${params.length - 1} OFFSET $${params.length}`, params);
        const stats = await req.db.get(
            `SELECT (SELECT COUNT(*) FROM users WHERE role = 'learner')::int AS learners,
                    (SELECT COUNT(*) FROM users WHERE role = ANY($1::text[]))::int AS total_people,
                    (SELECT COUNT(*) FROM users WHERE role = ANY($1::text[]) AND role <> 'learner')::int AS portal_people,
                    (SELECT COUNT(*) FROM users WHERE role = 'learner' AND created_at > now() - INTERVAL '7 days')::int AS new_week,
                    (SELECT COUNT(*) FROM users WHERE role = 'learner' AND created_at > now() - INTERVAL '30 days')::int AS new_month,
                    (SELECT COUNT(DISTINCT user_id) FROM learn_licenses WHERE user_id IS NOT NULL AND ${ACTIVE})::int AS premium_people,
                    (SELECT COUNT(DISTINCT user_id) FROM learn_licenses WHERE user_id IS NOT NULL AND tier = 'standard' AND ${ACTIVE})::int AS standard_people,
                    (SELECT COUNT(DISTINCT user_id) FROM learn_licenses WHERE user_id IS NOT NULL AND tier = 'exam' AND ${ACTIVE})::int AS exam_people,
                    (SELECT COUNT(DISTINCT user_id) FROM learn_licenses WHERE user_id IS NOT NULL AND COALESCE(tier, 'premium') = 'premium' AND ${ACTIVE})::int AS premium_tier_people,
                    (SELECT COUNT(DISTINCT user_id) FROM user_sessions WHERE door = 'website' AND last_seen_at > now() - INTERVAL '1 day')::int AS active_today,
                    (SELECT COUNT(DISTINCT user_id) FROM user_sessions WHERE door = 'website' AND last_seen_at > now() - INTERVAL '7 days')::int AS active_7d,
                    (SELECT COUNT(DISTINCT user_id) FROM user_sessions WHERE door = 'website' AND last_seen_at > now() - INTERVAL '30 days')::int AS active_30d,
                    ${withTrials ? `(SELECT COUNT(*) FROM learn_trials t WHERE t.user_id IS NOT NULL AND t.revoked_at IS NULL AND t.ends_at > now()
                        AND NOT EXISTS (SELECT 1 FROM learn_licenses l WHERE l.user_id = t.user_id AND ${ACTIVE}))::int` : '0'} AS trial_people,
                    (SELECT COUNT(*) FROM learn_premium_requests WHERE status = 'open')::int AS open_requests`,
            [WEBSITE_ROLES]);
        res.json({ rows, total: total.n, page, limit, stats });
    } catch (err) {
        console.error('[admin-learners] list failed:', err.message);
        res.status(500).json({ error: 'Could not load the list.' });
    }
});

// ── Companies and their website access ──
router.get('/organizations', async (req, res) => {
    try {
        const rows = await req.db.all(
            `SELECT o.id, o.name, o.status, o.learn_access,
                    (SELECT COUNT(*) FROM users u WHERE u.organization_id = o.id)::int AS accounts,
                    l.id IS NOT NULL AS premium, l.tier AS premium_tier, l.ends_at AS premium_until
               FROM organizations o
               LEFT JOIN LATERAL (SELECT id, tier, ends_at FROM learn_licenses WHERE organization_id = o.id AND ${ACTIVE}
                                   ORDER BY (tier = 'premium') DESC, ends_at DESC NULLS FIRST LIMIT 1) l ON true
              ORDER BY lower(o.name)`);
        res.json({ rows });
    } catch (err) {
        console.error('[admin-learners] companies failed:', err.message);
        res.status(500).json({ error: 'Could not load the companies.' });
    }
});

router.put('/organizations/:id/website', async (req, res) => {
    const id = intParam(req.params.id);
    const value = req.body?.learn_access;
    if (!id || !['off', 'free'].includes(value)) return res.status(400).json({ error: 'Choose off or free.' });
    const org = await req.db.get('UPDATE organizations SET learn_access = $2, updated_at = CURRENT_TIMESTAMP WHERE id = $1 RETURNING id', [id, value]);
    if (!org) return notFound(res);
    await access.logAccess(req.db, { organizationId: id, actorId: req.user.id, action: 'website_access', detail: { value } });
    learnEvents.notifyOrg(id, 'org_website');
    res.json({ ok: true });
});

router.post('/organizations/:id/premium', async (req, res) => {
    const id = intParam(req.params.id);
    const end = endDate(req.body?.ends_at);
    if (!id || !end.ok) return res.status(400).json({ error: 'Choose an end date in the future, or no end date.' });
    if (!(await req.db.get('SELECT 1 AS x FROM organizations WHERE id = $1', [id]))) return notFound(res);
    const tier = req.body?.tier === 'standard' ? 'standard' : 'premium';
    if (tier === 'standard') await billing.ensurePlanSchema(req.db);
    const row = await access.grantPremium(req.db, { organizationId: id, tier, endsAt: end.value, reason: cleanReason(req.body?.reason), actorId: req.user.id });
    learnEvents.notifyOrg(id, 'org_premium_granted');
    res.json({ ok: true, license: row });
});

router.post('/organizations/:id/premium/revoke', async (req, res) => {
    const id = intParam(req.params.id);
    if (!id) return notFound(res);
    const n = await access.revokePremium(req.db, { organizationId: id, source: null, reason: cleanReason(req.body?.reason), actorId: req.user.id });
    learnEvents.notifyOrg(id, 'org_premium_revoked');
    res.json({ ok: true, ended: n });
});

// ── The courses' mode: free for everyone, or the Premium levels ──

router.get('/certificates', async (req, res) => {
    res.setHeader('Cache-Control', 'private, no-store');
    const query = typeof req.query.q === 'string' ? req.query.q.trim().slice(0, 120) : '';
    const goal = certificates.PATHS[req.query.goal] ? req.query.goal : '';
    const level = certificates.LEVELS.includes(req.query.level) ? req.query.level : '';
    const page = Math.min(10000, Math.max(1, Number.parseInt(req.query.page, 10) || 1));
    const pageSize = 25;
    const condition = `WHERE ($1 = '' OR position(lower($1) in lower(c.recipient)) > 0
        OR position(upper($1) in c.id) > 0 OR position(lower($1) in lower(c.path_title)) > 0)
        AND ($2 = '' OR c.goal = $2) AND ($3 = '' OR c.level = $3)`;
    const [rows, count, settings, stats, attempts] = await Promise.all([
        req.db.all(`SELECT c.* FROM learn_path_certificates c ${condition}
            ORDER BY c.issued_at DESC, c.id DESC LIMIT $4 OFFSET $5`, [query, goal, level, pageSize, (page - 1) * pageSize]),
        req.db.get(`SELECT COUNT(*)::int AS total FROM learn_path_certificates c ${condition}`, [query, goal, level]),
        certificates.getSettings(req.db),
        req.db.get(`SELECT
            (SELECT COUNT(*)::int FROM learn_path_certificates) AS total_issued,
            (SELECT COUNT(DISTINCT user_id)::int FROM learn_path_certificates WHERE user_id IS NOT NULL) AS certified_learners,
            (SELECT COUNT(*)::int FROM learn_path_assessment_attempts WHERE submitted_at IS NOT NULL) AS attempts_total,
            (SELECT COUNT(*)::int FROM learn_path_assessment_attempts WHERE submitted_at IS NOT NULL AND passed) AS attempts_passed,
            (SELECT COUNT(*)::int FROM learn_module_mastery WHERE passed) AS modules_mastered_total`),
        req.db.all(`SELECT a.id, a.user_id, COALESCE(NULLIF(trim(u.first_name || ' ' || u.last_name), ''), u.email) AS recipient,
                a.goal, a.level, a.correct, a.question_count, a.score_percent, a.pass_percent, a.passed,
                a.section_breakdown, a.submitted_at
            FROM learn_path_assessment_attempts a
            JOIN users u ON u.id = a.user_id
            WHERE a.submitted_at IS NOT NULL
            ORDER BY a.submitted_at DESC LIMIT 20`),
    ]);
    res.json({
        rows: rows.map(row => ({ ...certificates.privateRecord(row), learnerId: row.user_id })),
        total: count.total,
        page,
        pageSize,
        stats,
        attempts: attempts.map(a => ({
            id: a.id,
            userId: a.user_id,
            recipient: a.recipient,
            goal: a.goal,
            pathTitle: certificates.PATHS[a.goal] || a.goal,
            level: a.level,
            correct: a.correct,
            total: a.question_count,
            scorePercent: a.score_percent ?? (a.question_count > 0 ? Math.round((a.correct * 100) / a.question_count) : 0),
            passPercent: a.pass_percent,
            passed: !!a.passed,
            sectionBreakdown: a.section_breakdown || [],
            submittedAt: a.submitted_at,
        })),
        ...settings,
    });
});

router.put('/certificates/settings', async (req, res) => {
    const patch = {};
    if (req.body?.certificatesEnabled !== undefined) {
        if (typeof req.body.certificatesEnabled !== 'boolean') {
            return res.status(400).json({ error: 'certificatesEnabled must be true or false.' });
        }
        patch.certificatesEnabled = req.body.certificatesEnabled;
    }
    if (req.body?.passPercent !== undefined) {
        const percent = Number(req.body.passPercent);
        if (!Number.isInteger(percent) || percent < 1 || percent > 100) {
            return res.status(400).json({ error: 'Enter a whole final exam passing score from 1 to 100.' });
        }
        patch.passPercent = percent;
    }
    if (req.body?.modulePassPercent !== undefined) {
        const modPercent = Number(req.body.modulePassPercent);
        if (!Number.isInteger(modPercent) || modPercent < 1 || modPercent > 100) {
            return res.status(400).json({ error: 'Enter a whole module assessment passing score from 1 to 100.' });
        }
        patch.modulePassPercent = modPercent;
    }
    if (!Object.keys(patch).length) {
        return res.status(400).json({ error: 'Provide at least one setting to update.' });
    }
    const next = await certificates.updateSettings(req.db, patch, req.user.id);
    await access.logAccess(req.db, { actorId: req.user.id, action: 'certificate_settings', detail: patch });
    res.json(next);
});

router.get('/certificates/:id/pdf', async (req, res) => {
    const id = String(req.params.id || '').toUpperCase();
    if (!certificates.certificateIdPattern.test(id)) return notFound(res);
    const row = await req.db.get('SELECT * FROM learn_path_certificates WHERE id = $1', [id]);
    if (!row) return notFound(res);
    const ready = await certificates.ensureStored(req.db, row);
    if (!ready.stored_at) return res.status(503).json({ error: 'PDF storage is temporarily unavailable.' });
    try {
        const pdf = await storage.get(ready.object_key);
        res.setHeader('Content-Disposition', `attachment; filename="${ready.id}.pdf"`);
        res.setHeader('Content-Type', 'application/pdf');
        res.send(pdf);
    } catch {
        res.status(503).json({ error: 'Could not download the certificate PDF.' });
    }
});
const learnMode = require('../services/learnMode');
const bookPages = require('../services/learnBookPages');

router.get('/mode', async (req, res) => {
    res.json(await learnMode.modeInfo(req.db));
});

router.put('/mode', async (req, res) => {
    const mode = req.body?.mode;
    if (!learnMode.MODES.includes(mode)) return res.status(400).json({ error: 'Choose free or premium.' });
    const before = await learnMode.getMode(req.db);
    await learnMode.setMode(req.db, mode, req.user.id);
    if (before !== mode) await access.logAccess(req.db, { actorId: req.user.id, action: 'courses_mode', detail: { from: before, to: mode } });
    res.json(await learnMode.modeInfo(req.db));
});

router.put('/exam-sales', async (req, res) => {
    if (typeof req.body?.enabled !== 'boolean') {
        return res.status(400).json({ error: 'Choose enabled: true or false.' });
    }
    const enabled = req.body.enabled;
    const before = await learnMode.getExamSalesEnabled(req.db, { fresh: true });
    await learnMode.setExamSalesEnabled(req.db, enabled, req.user.id);
    if (before !== enabled) {
        await access.logAccess(req.db, {
            actorId: req.user.id,
            action: 'exam_sales_mode',
            detail: { from: before, to: enabled },
        });
    }
    res.json(await learnMode.modeInfo(req.db));
});

// ── The books: how many chapters of each one are free ──
router.get('/books', async (req, res) => {
    res.json(await bookPages.info(req.db));
});

// The books that have no setting of their own.
router.put('/books', async (req, res) => {
    const free = req.body?.free;
    if (!bookPages.isCount(free)) return res.status(400).json({ error: `Choose a whole number from 0 to ${bookPages.MAX_FREE}.` });
    const before = (await bookPages.getSettings(req.db)).usual;
    await bookPages.setUsual(req.db, free, req.user.id);
    if (before !== free) await access.logAccess(req.db, { actorId: req.user.id, action: 'books_free', detail: { from: before, to: free } });
    res.json(await bookPages.info(req.db));
});

// One book: a number, or null to follow the others again.
router.put('/books/:id', async (req, res) => {
    const id = String(req.params.id || '');
    const free = req.body?.free;
    if (free !== null && !bookPages.isCount(free)) return res.status(400).json({ error: `Choose a whole number from 0 to ${bookPages.MAX_FREE}.` });
    if (!bookPages.load(id)) return res.status(404).json({ error: 'There is no such book.' });
    const before = (await bookPages.getSettings(req.db)).own.get(id) ?? null;
    await bookPages.setOwn(req.db, id, free, req.user.id);
    if (before !== free) await access.logAccess(req.db, { actorId: req.user.id, action: 'books_free', detail: { book: id, from: before, to: free } });
    res.json(await bookPages.info(req.db));
});

// ── The free trial of new accounts, and the emails sent before something ends ──
async function trialPage(db) {
    const ready = await trials.ready(db);
    const [config, notices, series, stats, sent, saved, savedNotices] = await Promise.all([
        trials.getConfig(db),
        planNotices.getConfig(db),
        examSeries.offerable(db),
        ready ? trials.stats(db) : null,
        ready ? planNotices.stats(db) : null,
        trials.savedBy(db, trials.SETTING),
        trials.savedBy(db, planNotices.SETTING),
    ]);
    return {
        ready, config, ...saved, notices, notices_updated_at: savedNotices.updated_at, notices_updated_by: savedNotices.updated_by,
        stats, notices_sent_30d: sent,
        // What the form may choose: the server checks the same limits again.
        limits: { days: trials.MAX_DAYS, credits: trials.MAX_CREDITS, notice_days: planNotices.MAX_DAYS, all_series: examSeries.ALL_SERIES, attempts: examSeries.FREE_ATTEMPTS },
        series,
    };
}
const trialFailed = (res, err, what) => {
    if (err instanceof trials.TrialError) return res.status(err.status).json({ error: err.message, code: err.code });
    console.error(`[admin-learners] ${what} failed:`, err.message);
    return res.status(500).json({ error: 'Something went wrong. Please try again.' });
};

router.get('/trial', async (req, res) => {
    try {
        res.json(await trialPage(req.db));
    } catch (err) {
        trialFailed(res, err, 'trial settings');
    }
});

router.put('/trial', async (req, res) => {
    try {
        await trials.saveConfig(req.db, req.body, req.user.id);
        res.json(await trialPage(req.db));
    } catch (err) {
        trialFailed(res, err, 'trial settings not saved');
    }
});

router.put('/trial/notices', async (req, res) => {
    try {
        await planNotices.saveConfig(req.db, req.body, req.user.id);
        res.json(await trialPage(req.db));
    } catch (err) {
        trialFailed(res, err, 'notice settings not saved');
    }
});

// ── Online payment (Paystack or Polar): prices and payments ──
const billing = require('../services/billing');
const paystack = require('../services/paystack');
const polar = require('../services/polar');
const fxRate = require('../services/fxRate');

async function billingReady(req, res) {
    const t = await req.db.get("SELECT 1 AS ok FROM information_schema.tables WHERE table_schema = 'public' AND table_name = 'learn_offers'");
    if (t) return true;
    res.status(503).json({ error: 'Run backend/database/run-payments-migration.js first.', code: 'NOT_READY' });
    return false;
}

router.get('/billing', async (req, res) => {
    try {
        if (!(await billingReady(req, res))) return;
        await billing.ensurePlanSchema(req.db);
        const api = billing.apiBase();
        // One payment company serves the checkout, chosen on this page: the page shows that one.
        const company = await billing.providerInfo(req.db);
        const provider = company.provider;
        const [offers, catalog, currentMode, examSalesEnabled, stats, merchantCurrencies, fx, providers] = await Promise.all([
            req.db.all('SELECT * FROM learn_offers ORDER BY sort, amount'),
            billing.getPlanCatalog(req.db, { includeInactive: true, withCharge: true }),
            learnMode.getMode(req.db, { fresh: true }),
            learnMode.getExamSalesEnabled(req.db, { fresh: true }),
            req.db.get(`SELECT (SELECT COUNT(*) FROM learn_payments WHERE status = 'success')::int AS paid,
                               (SELECT COUNT(*) FROM learn_payments WHERE status = 'review')::int AS review,
                               (SELECT COUNT(*) FROM learn_subscriptions WHERE status IN ('active', 'attention'))::int AS subscriptions,
                               (SELECT COUNT(*) FROM learn_payment_events WHERE outcome IN ('error', 'unmatched') AND received_at > now() - INTERVAL '30 days')::int AS problems`),
            provider === 'polar' ? ['USD'] : paystack.supportedCurrencies().catch(() => []),
            fxRate.getUsdToXofRate().catch(() => null),
            billing.providerStatus(req.db),
        ]);
        res.json({
            provider,
            // 'admin': chosen on this page; 'env' / 'default': nobody chose yet.
            provider_source: company.source,
            provider_updated_at: company.updated_at,
            provider_updated_by: company.updated_by,
            // What each company still needs before it can be activated.
            providers,
            mode: providers[provider].mode,
            // Polar needs its webhook secret and migration 048 before the checkout opens.
            polar: provider === 'polar'
                ? { webhook_ready: providers.polar.webhook_ready, schema_ready: providers.polar.schema_ready }
                : null,
            // Polar's products are a copy of our plans: when they were last compared, and the result.
            polar_sync: billing.polarSyncState(),
            learn_mode: currentMode,
            exam_sales_enabled: examSalesEnabled,
            callback_url: api ? `${api}/api/learn/billing/callback` : null,
            webhook_url: api ? `${api}/api/learn/billing/webhook/${provider}` : null,
            webhook_urls: api ? { paystack: `${api}/api/learn/billing/webhook/paystack`, polar: `${api}/api/learn/billing/webhook/polar` } : null,
            currencies: billing.CURRENCIES,
            merchant_currencies: merchantCurrencies,
            fx_usd_xof: fx ? { rate: Number(fx.rate.toFixed(2)), source: fx.source } : null,
            catalog,
            offers: offers.map(o => ({ ...o, amount: Number(o.amount), discount_pct: Number(o.discount_pct || 0) })),
            stats,
        });
    } catch (err) {
        console.error('[admin-learners] billing failed:', err.message);
        res.status(500).json({ error: 'Could not load payments.' });
    }
});

// The payment company that serves the checkout: Paystack or Polar. Refused
// while the chosen one is not ready; payments already started still complete.
router.put('/billing/provider', async (req, res) => {
    try {
        if (!(await billingReady(req, res))) return;
        const which = typeof req.body?.provider === 'string' ? req.body.provider.trim().toLowerCase() : '';
        await billing.setProvider(req.db, which, req.user.id);
        const company = await billing.providerInfo(req.db);
        res.json({
            ok: true,
            provider: company.provider,
            provider_source: company.source,
            provider_updated_at: company.updated_at,
            provider_updated_by: company.updated_by,
            providers: await billing.providerStatus(req.db),
        });
    } catch (err) {
        if (err instanceof billing.BillingError) return res.status(err.status).json({ error: err.message, code: err.code });
        console.error('[admin-learners] payment company change failed:', err.message);
        res.status(500).json({ error: 'Could not change the payment company.' });
    }
});

// The last comparison of our plans with Polar's products (the page asks again while one runs).
router.get('/billing/polar/sync', (req, res) => {
    res.json({ sync: billing.polarSyncState() });
});

// Compare our plans with Polar's products now, and correct Polar (also done by
// itself after every change of plan or price).
router.post('/billing/polar/sync', async (req, res) => {
    try {
        if (!(await billingReady(req, res))) return;
        if (!polar.config().enabled) return res.status(409).json({ error: 'The Polar access key is not set on the server.', code: 'POLAR_NOT_CONFIGURED' });
        const sync = await billing.syncPolarProducts(req.db, { reason: 'manual' });
        await access.logAccess(req.db, { actorId: req.user.id, action: 'polar_products_synced', detail: { ok: sync.ok, created: sync.created, updated: sync.updated, archived: sync.archived, failed: sync.failed } });
        res.json({ ok: sync.ok === true, sync });
    } catch (err) {
        console.error('[admin-learners] Polar sync failed:', err.message);
        res.status(502).json({ error: 'Polar could not be reached. Please try again in a moment.' });
    }
});

router.put('/billing/plans', async (req, res) => {
    try {
        if (!(await billingReady(req, res))) return;
        const catalog = await billing.savePlanCatalog(req.db, req.body || {}, req.user.id);
        const offers = await req.db.all('SELECT * FROM learn_offers ORDER BY sort, amount');
        res.json({ ok: true, catalog, offers: offers.map(o => ({ ...o, amount: Number(o.amount), discount_pct: Number(o.discount_pct || 0) })) });
    } catch (err) {
        if (err instanceof billing.BillingError) return res.status(err.status).json({ error: err.message, code: err.code });
        console.error('[admin-learners] plans save failed:', err.message);
        res.status(500).json({ error: 'Could not save subscription plans.' });
    }
});

router.post('/billing/offers', async (req, res) => {
    try {
        if (!(await billingReady(req, res))) return;
        await billing.ensurePlanSchema(req.db);
        const o = billing.cleanOffer(req.body || {});
        const row = await req.db.get(
            `INSERT INTO learn_offers (code, name_en, name_fr, description_en, description_fr, days, amount, currency, recurring, paystack_plan_code, active, sort, plan_tier, billing_period, discount_pct)
             VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15) RETURNING id`,
            [o.code, o.name_en, o.name_fr, o.description_en, o.description_fr, o.days, o.amount, o.currency, o.recurring, o.paystack_plan_code, o.active, o.sort, o.plan_tier, o.billing_period, o.discount_pct]);
        await access.logAccess(req.db, { actorId: req.user.id, action: 'offer_created', detail: { offer: row.id, ...o } });
        billing.queuePolarSync(req.db, 'offer');
        res.json({ ok: true, id: row.id });
    } catch (err) {
        if (err instanceof billing.BillingError) return res.status(err.status).json({ error: err.message, code: err.code });
        if (err.code === '23505') return res.status(409).json({ error: 'An offer already uses this code.' });
        console.error('[admin-learners] offer create failed:', err.message);
        res.status(500).json({ error: 'Could not save the offer.' });
    }
});

router.put('/billing/offers/:id', async (req, res) => {
    try {
        if (!(await billingReady(req, res))) return;
        await billing.ensurePlanSchema(req.db);
        const id = intParam(req.params.id);
        const current = id && await req.db.get('SELECT * FROM learn_offers WHERE id = $1', [id]);
        if (!current) return notFound(res);
        const o = billing.cleanOffer({ ...current, amount: Number(current.amount), ...req.body });
        await req.db.run(
            `UPDATE learn_offers SET code = $2, name_en = $3, name_fr = $4, description_en = $5, description_fr = $6, days = $7, amount = $8,
                    currency = $9, recurring = $10, paystack_plan_code = $11, active = $12, sort = $13, plan_tier = $14, billing_period = $15, discount_pct = $16, updated_at = now() WHERE id = $1`,
            [id, o.code, o.name_en, o.name_fr, o.description_en, o.description_fr, o.days, o.amount, o.currency, o.recurring, o.paystack_plan_code, o.active, o.sort, o.plan_tier, o.billing_period, o.discount_pct]);
        await access.logAccess(req.db, { actorId: req.user.id, action: 'offer_updated', detail: { offer: id, ...o } });
        billing.queuePolarSync(req.db, 'offer');
        res.json({ ok: true });
    } catch (err) {
        if (err instanceof billing.BillingError) return res.status(err.status).json({ error: err.message, code: err.code });
        if (err.code === '23505') return res.status(409).json({ error: 'An offer already uses this code.' });
        console.error('[admin-learners] offer update failed:', err.message);
        res.status(500).json({ error: 'Could not save the offer.' });
    }
});

const PAYMENT_STATUSES = ['success', 'failed', 'abandoned', 'review', 'refunded', 'disputed', 'initialized'];

router.get('/billing/payments', async (req, res) => {
    try {
        if (!(await billingReady(req, res))) return;
        const page = Math.max(1, intParam(req.query.page) || 1);
        const limit = Math.min(100, intParam(req.query.limit) || 25);
        const params = [];
        // Checkouts never finished are hidden after two hours.
        const baseVisible = "(p.status <> 'initialized' OR p.created_at > now() - INTERVAL '2 hours')";
        const where = [baseVisible];
        if (PAYMENT_STATUSES.includes(req.query.status)) { params.push(req.query.status); where.push(`p.status = $${params.length}`); }
        const q = String(req.query.q || '').trim().toLowerCase().slice(0, 100).replace(/[%_\\]/g, '\\$&');
        if (q) {
            params.push(`%${q}%`);
            const i = params.length;
            where.push(`(lower(u.email) LIKE $${i} OR lower(u.first_name || ' ' || u.last_name) LIKE $${i} OR lower(p.reference) LIKE $${i} OR lower(COALESCE(p.invoice_number, '')) LIKE $${i})`);
        }
        const fromSql = `
            FROM learn_payments p JOIN users u ON u.id = p.user_id
            LEFT JOIN learn_offers o ON o.id = p.offer_id LEFT JOIN learn_licenses l ON l.id = p.license_id
           WHERE ${where.join(' AND ')}`;
        const countRow = await req.db.get(`SELECT COUNT(*)::int AS n ${fromSql}`, params);
        const listParams = [...params, limit, (page - 1) * limit];
        const [rows, countsRow, revenueRows] = await Promise.all([
            req.db.all(
                `SELECT p.id, p.reference, p.provider, p.amount, p.currency, p.display_amount, p.display_currency, p.fx_rate, p.invoice_number,
                        p.days, p.status, p.status_detail, p.created_at, p.paid_at, p.channel, p.renewal,
                        u.id AS user_id, u.first_name, u.last_name, u.email, o.name_en AS offer, l.ends_at AS premium_until
                 ${fromSql}
                 ORDER BY p.created_at DESC LIMIT $${listParams.length - 1} OFFSET $${listParams.length}`, listParams),
            req.db.get(
                `SELECT COUNT(*)::int AS all,
                        COUNT(*) FILTER (WHERE p.status = 'success')::int AS success,
                        COUNT(*) FILTER (WHERE p.status = 'review')::int AS review,
                        COUNT(*) FILTER (WHERE p.status = 'failed')::int AS failed,
                        COUNT(*) FILTER (WHERE p.status = 'refunded')::int AS refunded,
                        COUNT(*) FILTER (WHERE p.status = 'initialized')::int AS initialized
                   FROM learn_payments p WHERE ${baseVisible}`),
            req.db.all(
                `SELECT COALESCE(display_currency, currency) AS currency,
                        SUM(COALESCE(display_amount, amount))::bigint AS amount
                   FROM learn_payments WHERE status = 'success'
                  GROUP BY COALESCE(display_currency, currency)
                  ORDER BY amount DESC`),
        ]);
        res.json({
            rows: rows.map(r => ({
                ...r,
                amount: Number(r.amount),
                display_amount: Number(r.display_amount ?? r.amount),
                display_currency: r.display_currency || r.currency,
                fx_rate: r.fx_rate ? Number(r.fx_rate) : null,
                invoice_number: r.invoice_number || null,
                provider: r.provider === 'polar' ? 'polar' : 'paystack',
            })),
            total: countRow?.n || 0,
            page,
            limit,
            summary: {
                all: countsRow?.all || 0,
                success: countsRow?.success || 0,
                review: countsRow?.review || 0,
                failed: countsRow?.failed || 0,
                refunded: countsRow?.refunded || 0,
                initialized: countsRow?.initialized || 0,
                revenue: (revenueRows || []).map(r => ({ currency: r.currency, amount: Number(r.amount) })),
            },
        });
    } catch (err) {
        console.error('[admin-learners] payments failed:', err.message);
        res.status(500).json({ error: 'Could not load the payments.' });
    }
});

// Download the PDF of any paid transaction: our invoice (Paystack) or our receipt (Polar,
// the seller of record, which issues the tax invoice itself).
router.get('/billing/payments/:id/invoice.pdf', async (req, res) => {
    try {
        if (!(await billingReady(req, res))) return;
        const id = intParam(req.params.id);
        const p = id && await req.db.get("SELECT id FROM learn_payments WHERE id = $1 AND status = 'success'", [id]);
        if (!p) return notFound(res);
        const doc = await billing.buildInvoicePdfForPayment(req.db, id);
        if (!doc) return notFound(res);
        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', `attachment; filename="${doc.filename}"`);
        res.setHeader('Cache-Control', 'private, no-store');
        res.send(doc.buffer);
    } catch (err) {
        // Polar could not be asked for the tax of an older payment: say so, it works a moment later.
        if (err instanceof billing.BillingError) return res.status(err.status).json({ error: err.message, code: err.code });
        console.error('[admin-learners] invoice pdf failed:', err.message);
        res.status(500).json({ error: 'Could not generate invoice PDF.' });
    }
});

// Ask the payment company (Paystack or Polar) again about a payment (still pending, or waiting for review)
router.post('/billing/payments/:id/recheck', async (req, res) => {
    try {
        if (!(await billingReady(req, res))) return;
        const id = intParam(req.params.id);
        const p = id && await req.db.get('SELECT reference FROM learn_payments WHERE id = $1', [id]);
        if (!p) return notFound(res);
        const r = await billing.fulfil(req.db, p.reference, { via: 'admin' });
        res.json({ ok: true, outcome: r.outcome });
    } catch (err) {
        console.error('[admin-learners] recheck failed:', err.message);
        res.status(502).json({ error: 'The payment company could not confirm this payment right now.' });
    }
});

// ── Premium requests ──
router.post('/requests/:id/dismiss', async (req, res) => {
    const id = intParam(req.params.id);
    const row = id && await req.db.get(
        "UPDATE learn_premium_requests SET status = 'dismissed', handled_at = now(), handled_by = $2 WHERE id = $1 AND status = 'open' RETURNING user_id",
        [id, req.user.id]);
    if (!row) return notFound(res);
    await access.logAccess(req.db, { userId: row.user_id, actorId: req.user.id, action: 'premium_request_dismissed' });
    res.json({ ok: true });
});

// ── One person ──
async function websiteAccount(db, id) {
    return db.get('SELECT * FROM users WHERE id = $1 AND role = ANY($2::text[])', [id, WEBSITE_ROLES]);
}

router.get('/:id', async (req, res) => {
    try {
        const id = intParam(req.params.id);
        const u = id && await websiteAccount(req.db, id);
        if (!u) return notFound(res);
        const [licenses, history, requests, devices, contentCount] = await Promise.all([
            req.db.all(
                `SELECT l.id, l.tier, l.source, l.starts_at, l.ends_at, l.reason, l.created_at, l.revoked_at, l.revoke_reason,
                        l.organization_id IS NOT NULL AS via_company, ${ACTIVE.replace(/(revoked_at|starts_at|ends_at)/g, 'l.$1')} AS active,
                        c.first_name || ' ' || c.last_name AS created_by_name
                   FROM learn_licenses l LEFT JOIN users c ON c.id = l.created_by
                  WHERE l.user_id = $1 OR ($2::int IS NOT NULL AND l.organization_id = $2::int)
                  ORDER BY l.created_at DESC LIMIT 50`, [u.id, u.organization_id]),
            req.db.all(
                `SELECT h.action, h.detail, h.created_at, a.first_name || ' ' || a.last_name AS actor_name
                   FROM learn_access_log h LEFT JOIN users a ON a.id = h.actor_id
                  WHERE h.user_id = $1 ORDER BY h.created_at DESC LIMIT 50`, [u.id]),
            req.db.all('SELECT id, message, status, created_at, handled_at FROM learn_premium_requests WHERE user_id = $1 ORDER BY created_at DESC LIMIT 10', [u.id]),
            req.db.get("SELECT COUNT(*)::int AS n FROM user_sessions WHERE user_id = $1 AND door = 'website' AND ended_at IS NULL AND expires_at > LOCALTIMESTAMP", [u.id]),
            req.db.get("SELECT COUNT(*)::int AS n FROM learn_content_log WHERE user_id = $1 AND created_at > now() - INTERVAL '30 days'", [u.id]),
        ]);
        const creditRenewals = require('../services/creditRenewalService');
        const [org, credits, creditSchedule, examSeries] = await Promise.all([
            u.organization_id ? req.db.get('SELECT id, name, learn_access FROM organizations WHERE id = $1', [u.organization_id]) : Promise.resolve(null),
            aiCredits.getBalance(req.db, u.id).catch(() => null),
            creditRenewals.getUserCreditScheduleSummary(req.db, u.id).catch(() => null),
            offers.seriesOf(req.db, u.id).catch(() => []),
        ]);
        const a = await access.accessFor(req.db, u);
        res.json({
            student: await studentState(req.db, u),
            user: {
                id: u.id, first_name: u.first_name, last_name: u.last_name, email: u.email, role: u.role, is_active: u.is_active,
                created_at: u.created_at, signup_source: u.signup_source, email_verified: !!u.email_verified_at || u.signup_source == null,
                google_linked: !!u.google_sub, country: u.country, whatsapp: u.whatsapp || null, french_level: u.french_level || null,
                lang: u.preferred_lang, marketing_opt_in: u.marketing_opt_in,
                // In the learner's own words (migration 050); absent before it.
                goal: u.learning_goal || null,
                learn_access: u.learn_access, organization: org,
            },
            access: access.publicAccess(a),
            ai_credits: { ee: Number(credits?.ee_credits) || 0, eo: Number(credits?.eo_credits) || 0 },
            credit_schedule: creditSchedule,
            // Reading and listening series a gift opens for this person today (learnOffers.js).
            exam_series: examSeries,
            licenses, history, requests,
            devices: devices.n,
            lessons_opened_30d: contentCount.n,
        });
    } catch (err) {
        console.error('[admin-learners] detail failed:', err.message);
        res.status(500).json({ error: 'Could not load this account.' });
    }
});

router.post('/:id/premium', async (req, res) => {
    const id = intParam(req.params.id);
    const u = id && await websiteAccount(req.db, id);
    if (!u) return notFound(res);
    const end = endDate(req.body?.ends_at);
    if (!end.ok) return res.status(400).json({ error: 'Choose an end date in the future, or no end date.' });
    const tier = access.PLAN_TIERS.includes(req.body?.tier) ? req.body.tier : 'premium';
    await billing.ensurePlanSchema(req.db);
    const row = await access.grantPremium(req.db, { userId: u.id, tier, endsAt: end.value, reason: cleanReason(req.body?.reason), actorId: req.user.id });
    if ((tier === 'exam' || tier === 'premium') && req.body?.grant_credits !== false) {
        const creditRenewals = require('../services/creditRenewalService');
        const cat = await billing.getPlanCatalog(req.db).catch(() => null);
        const eeIn = req.body?.ee_credits !== undefined ? Math.max(0, Math.min(9999, Math.floor(Number(req.body.ee_credits) || 0))) : null;
        const eoIn = req.body?.eo_credits !== undefined ? Math.max(0, Math.min(9999, Math.floor(Number(req.body.eo_credits) || 0))) : null;
        const ee = eeIn ?? (tier === 'exam' ? Number(cat?.tiers?.exam?.periods?.monthly?.ee_credits ?? 15) : Number(cat?.premium_ee_credits ?? 30));
        const eo = eoIn ?? (tier === 'exam' ? Number(cat?.tiers?.exam?.periods?.monthly?.eo_credits ?? 15) : Number(cat?.premium_eo_credits ?? 30));
        const days = end.value ? Math.max(1, Math.round((new Date(end.value).getTime() - Date.now()) / 864e5)) : 30;
        if (ee > 0 || eo > 0) {
            await creditRenewals.createScheduleForLicense(req.db, {
                licenseId: row.id,
                userId: u.id,
                tier,
                days,
                startsAt: row.starts_at,
                endsAt: row.ends_at,
                eeCredits: ee,
                eoCredits: eo,
            }).catch(err => console.warn('[admin-learners] credit schedule skipped:', err.message));
        }
    }
    learnEvents.notifyUser(u.id, 'premium_granted');
    res.json({ ok: true, license: row });
});

// Ends somebody's free trial now: what it opened closes at once, the unused AI corrections are taken back.
router.post('/:id/trial/end', async (req, res) => {
    try {
        const id = intParam(req.params.id);
        const u = id && await websiteAccount(req.db, id);
        if (!u) return notFound(res);
        const ended = await trials.endFor(req.db, { userId: u.id, actorId: req.user.id, reason: cleanReason(req.body?.reason) });
        if (!ended) return res.status(409).json({ error: 'This account has no free trial running.', code: 'NO_TRIAL' });
        return res.json({ ok: true });
    } catch (err) {
        return trialFailed(res, err, 'trial not ended');
    }
});

router.post('/:id/premium/revoke', async (req, res) => {
    const id = intParam(req.params.id);
    const u = id && await websiteAccount(req.db, id);
    if (!u) return notFound(res);
    const reason = cleanReason(req.body?.reason);
    const n = await access.revokePremium(req.db, { userId: u.id, source: null, reason, actorId: req.user.id });
    // Everything given ends here, the exam series of a gift included.
    await offers.endSeries(req.db, { userId: u.id, actorId: req.user.id, reason });
    learnEvents.notifyUser(u.id, 'premium_revoked');
    res.json({ ok: true, ended: n });
});

// Manually enable/update standalone Exam Simulator Portal access & AI credits (preserves any existing Standard courses license)
router.post('/:id/exam-access', async (req, res) => {
    try {
        const id = intParam(req.params.id);
        const u = id && await websiteAccount(req.db, id);
        if (!u) return notFound(res);
        const end = endDate(req.body?.ends_at);
        if (!end.ok) return res.status(400).json({ error: 'Choose an end date in the future, or no end date.' });
        const creditMode = req.body?.credit_mode === 'set' ? 'set' : 'add';
        const parseCredits = (v) => (v !== undefined && v !== null && v !== ''
            ? Math.max(0, Math.min(9999, Math.floor(Number(v) || 0)))
            : 0);
        const eeIn = parseCredits(req.body?.ee_credits);
        const eoIn = parseCredits(req.body?.eo_credits);
        const reason = cleanReason(req.body?.reason);
        await billing.ensurePlanSchema(req.db);

        const row = await access.grantPremium(req.db, {
            userId: u.id,
            tier: 'exam',
            endsAt: end.value,
            reason: reason || 'Manual Exam Simulator Portal access',
            source: 'admin_exam',
            actorId: req.user.id,
        });

        const currentBal = await aiCredits.getBalance(req.db, u.id);
        if (creditMode === 'set') {
            const deltaEe = eeIn - currentBal.ee_credits;
            const deltaEo = eoIn - currentBal.eo_credits;
            await req.db.run(
                `INSERT INTO student_ai_credits (user_id, ee_credits, eo_credits)
                 VALUES ($1, $2, $3)
                 ON CONFLICT (user_id) DO UPDATE
                    SET ee_credits = EXCLUDED.ee_credits,
                        eo_credits = EXCLUDED.eo_credits,
                        updated_at = CURRENT_TIMESTAMP`,
                [u.id, eeIn, eoIn],
            );
            const note = reason || 'Manual Exam Portal balance set';
            if (deltaEe !== 0) {
                await req.db.run(
                    `INSERT INTO ai_credit_transactions
                       (user_id, credit_type, delta, reason, actor_id, related_entity_type, related_entity_id, notes)
                     VALUES ($1, 'ee', $2, 'admin_exam_set', $3, 'learn_license', $4, $5)`,
                    [u.id, deltaEe, req.user.id, row.id, note],
                );
            }
            if (deltaEo !== 0) {
                await req.db.run(
                    `INSERT INTO ai_credit_transactions
                       (user_id, credit_type, delta, reason, actor_id, related_entity_type, related_entity_id, notes)
                     VALUES ($1, 'eo', $2, 'admin_exam_set', $3, 'learn_license', $4, $5)`,
                    [u.id, deltaEo, req.user.id, row.id, note],
                );
            }
        } else {
            const note = reason || 'Manual Exam Portal grant';
            if (eeIn > 0) {
                await aiCredits.grantCredits(req.db, u.id, 'ee', eeIn, {
                    reason: 'admin_exam_grant',
                    actor_id: req.user.id,
                    related_entity_type: 'learn_license',
                    related_entity_id: row.id,
                    notes: note,
                });
            }
            if (eoIn > 0) {
                await aiCredits.grantCredits(req.db, u.id, 'eo', eoIn, {
                    reason: 'admin_exam_grant',
                    actor_id: req.user.id,
                    related_entity_type: 'learn_license',
                    related_entity_id: row.id,
                    notes: note,
                });
            }
        }

        const updatedCredits = await aiCredits.getBalance(req.db, u.id);
        await access.logAccess(req.db, {
            userId: u.id,
            actorId: req.user.id,
            action: 'exam_access_granted',
            detail: {
                license: row.id,
                ends_at: end.value,
                credit_mode: creditMode,
                ee_credits: eeIn,
                eo_credits: eoIn,
                balance: { ee: updatedCredits.ee_credits, eo: updatedCredits.eo_credits },
                reason,
            },
        });
        learnEvents.notifyUser(u.id, 'premium_granted');
        return res.json({
            ok: true,
            license: row,
            ai_credits: { ee: updatedCredits.ee_credits, eo: updatedCredits.eo_credits },
        });
    } catch (err) {
        console.error('[admin-learners] manual exam access failed:', err.message);
        return res.status(500).json({ error: 'Could not update Exam Simulator Portal access.' });
    }
});

// Revoke standalone Exam Simulator Portal access ('exam' tier only, keeping Standard/Premium courses intact)
router.post('/:id/exam-access/revoke', async (req, res) => {
    try {
        const id = intParam(req.params.id);
        const u = id && await websiteAccount(req.db, id);
        if (!u) return notFound(res);
        const ended = await access.revokePremium(req.db, {
            userId: u.id,
            source: null,
            tiers: ['exam'],
            reason: cleanReason(req.body?.reason) || 'Exam access revoked by administrator',
            actorId: req.user.id,
        });
        await offers.endSeries(req.db, { userId: u.id, actorId: req.user.id, reason: cleanReason(req.body?.reason) });
        learnEvents.notifyUser(u.id, 'premium_revoked');
        return res.json({ ok: true, ended });
    } catch (err) {
        console.error('[admin-learners] exam access revoke failed:', err.message);
        return res.status(500).json({ error: 'Could not revoke Exam Simulator Portal access.' });
    }
});

// Website access of a student, company learner or manager
router.put('/:id/website', async (req, res) => {
    const id = intParam(req.params.id);
    const value = req.body?.learn_access;
    const u = id && await websiteAccount(req.db, id);
    if (!u) return notFound(res);
    if (!PORTAL_ROLES.includes(u.role)) return res.status(400).json({ error: 'Website learners always have the website.' });
    if (!['off', 'free'].includes(value)) return res.status(400).json({ error: 'Choose off or free.' });
    await req.db.run('UPDATE users SET learn_access = $2, updated_at = CURRENT_TIMESTAMP WHERE id = $1', [u.id, value]);
    await access.logAccess(req.db, { userId: u.id, actorId: req.user.id, action: 'website_access', detail: { value } });
    // Turned off: their open website sessions end now (the next request would refuse them anyway).
    let ended = 0;
    const a = await access.accessFor(req.db, { ...u, learn_access: value });
    if (!a.website) ended = await endWebsiteSessions(req.db, u.id, 'admin');
    learnEvents.notifyUser(u.id, 'website_access');
    res.json({ ok: true, ended });
});

// ── Learner ⇄ student (migration 051) ──
// A website learner can be made a student of the school: the same account, with the student
// platform as well (classes, meetings, homework) and the courses it already had. Only a former
// learner can be switched back; a student the school created is changed from the Users page.
// A company account belongs to its company: never here.

/** What the learner page shows about the switch. */
async function studentState(db, u) {
    const ready = await hasColumn(db, 'users', 'became_student_at');
    const former = ready && !!u.became_student_at;
    const [by, batches] = await Promise.all([
        former && u.became_student_by ? db.get('SELECT first_name, last_name FROM users WHERE id = $1', [u.became_student_by]) : null,
        u.role === 'student' ? db.get('SELECT COUNT(*)::int AS n FROM batch_students WHERE student_id = $1', [u.id]).catch(() => ({ n: 0 })) : { n: 0 },
    ]);
    return {
        ready,
        is_student: u.role === 'student',
        became_student_at: former ? u.became_student_at : null,
        became_student_by: by ? `${by.first_name || ''} ${by.last_name || ''}`.trim() : null,
        can_switch: ready && !u.organization_id && (u.role === 'learner' || (u.role === 'student' && former)),
        has_password: u.has_password !== false,
        batches: batches?.n || 0,
    };
}

router.put('/:id/student', async (req, res) => {
    try {
        const id = intParam(req.params.id);
        const u = id && await websiteAccount(req.db, id);
        if (!u) return notFound(res);
        if (!(await hasColumn(req.db, 'users', 'became_student_at'))) {
            return res.status(503).json({ error: 'Run migration 051 first (backend/database/migrations/051_learner_meetings_students.sql).', code: 'NOT_READY' });
        }
        if (typeof req.body?.student !== 'boolean') return res.status(400).json({ error: 'Turn student access on or off.' });
        if (u.organization_id || u.role === 'org_admin') {
            return res.status(400).json({ error: 'A company account is managed by its company.', code: 'COMPANY_ACCOUNT' });
        }
        const on = req.body.student;
        if (on) {
            if (u.role === 'student') return res.json({ ok: true, student: await studentState(req.db, u), unchanged: true });
            if (u.role !== 'learner') return res.status(400).json({ error: 'Only a website learner can be made a student here.', code: 'NOT_A_LEARNER' });
            if (!u.is_active) return res.status(409).json({ error: 'This account is suspended: restore it first.', code: 'SUSPENDED' });
            // A password they already have starts its 90 days now, as every student's does.
            const done = await req.db.get(
                `UPDATE users SET role = 'student', became_student_at = now(), became_student_by = $2,
                        password_expires_at = CASE WHEN has_password IS NOT FALSE THEN COALESCE(password_expires_at, now() + INTERVAL '90 days')
                                                   ELSE password_expires_at END,
                        updated_at = CURRENT_TIMESTAMP
                  WHERE id = $1 AND role = 'learner' RETURNING *`, [u.id, req.user.id]);
            if (!done) return res.status(409).json({ error: 'This account changed meanwhile. Reload and try again.', code: 'CHANGED' });
            await access.logAccess(req.db, { userId: u.id, actorId: req.user.id, action: 'student_access', detail: { value: 'on' } });
            void learnMeetingsMail.announceStudentAccess(done).catch((e) => console.error('[admin-learners] student email failed:', e.message));
            learnEvents.notifyUser(u.id, 'role');
            return res.json({ ok: true, student: await studentState(req.db, done) });
        }
        if (u.role === 'learner') return res.json({ ok: true, student: await studentState(req.db, u), unchanged: true });
        if (u.role !== 'student' || !u.became_student_at) {
            return res.status(400).json({ error: 'This student was created by the school: change the account from the Users page.', code: 'SCHOOL_STUDENT' });
        }
        const done = await req.db.get(
            `UPDATE users SET role = 'learner', became_student_at = NULL, became_student_by = NULL, updated_at = CURRENT_TIMESTAMP
              WHERE id = $1 AND role = 'student' RETURNING *`, [u.id]);
        if (!done) return res.status(409).json({ error: 'This account changed meanwhile. Reload and try again.', code: 'CHANGED' });
        // The student platform closes at once on every device; the courses stay open.
        const ended = await sessions.endAllForUser(req.db, u.id, 'admin', null, { portal: true }).catch(() => 0);
        await access.logAccess(req.db, { userId: u.id, actorId: req.user.id, action: 'student_access', detail: { value: 'off' } });
        learnEvents.notifyUser(u.id, 'role');
        return res.json({ ok: true, student: await studentState(req.db, done), ended });
    } catch (err) {
        console.error('[admin-learners] student switch failed:', err.message);
        res.status(500).json({ error: 'Could not change this account.' });
    }
});

// Suspend or restore a website learner (portal accounts keep their usual screens)
router.put('/:id/active', async (req, res) => {
    const id = intParam(req.params.id);
    const u = id && await websiteAccount(req.db, id);
    if (!u || u.role !== 'learner') return notFound(res);
    const active = req.body?.is_active === true;
    await req.db.run('UPDATE users SET is_active = $2, updated_at = CURRENT_TIMESTAMP WHERE id = $1', [u.id, active]);
    await access.logAccess(req.db, { userId: u.id, actorId: req.user.id, action: active ? 'restored' : 'suspended' });
    if (!active) await endWebsiteSessions(req.db, u.id, 'admin');
    learnEvents.notifyUser(u.id, active ? 'restored' : 'suspended');
    res.json({ ok: true });
});

module.exports = router;
