/**
 * Authenticated learner progress synchronization (/api/learn/progress)
 * and unified Learner Dashboard aggregation (/api/learn/progress/dashboard).
 * Progress tracking is restricted strictly to signed-in users: visitors never
 * call this router and their browser sessions are never stored.
 */
const express = require('express');
const rateLimit = require('express-rate-limit');
const site = require('../services/siteSession');
const certificates = require('../services/learnPathCertificates');
const books = require('../services/learnBooks');
const {
    EMPTY_PROGRESS,
    EMPTY_PRACTICE,
    mergeProgress,
    mergePractice,
    mergeStudyPath,
    extractActivityEvents,
} = require('../services/learnProgressMerge');

const router = express.Router();
router.use(site.siteWriteGuard, (req, res, next) => {
    res.setHeader('Cache-Control', 'private, no-store');
    next();
});
router.use(site.siteAuth({ required: true }));

const syncLimit = rateLimit({
    windowMs: 60 * 1000,
    limit: 180,
    keyGenerator: req => String(req.siteUser.id),
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: { error: 'Too many progress updates. Please wait a moment.', code: 'TOO_MANY' },
});

// Auto-ensure learn_user_progress and learn_activity_events once per process (resets on error).
let tableReadyPromise = null;
function ensureProgressTables(db) {
    if (!tableReadyPromise) {
        tableReadyPromise = (async () => {
            await db.run(`
                CREATE TABLE IF NOT EXISTS learn_user_progress (
                    user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
                    progress JSONB NOT NULL DEFAULT '{"v":1,"lessons":{},"finals":{},"xp":0,"days":[],"badges":[]}'::jsonb,
                    practice JSONB NOT NULL DEFAULT '{"dialogues":{},"ear":{},"dictations":{},"docs":{},"missions":{}}'::jsonb,
                    study_path JSONB,
                    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
                )
            `);
            await db.run(`
                CREATE TABLE IF NOT EXISTS learn_activity_events (
                    id BIGSERIAL PRIMARY KEY,
                    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
                    event_key VARCHAR(160) NOT NULL,
                    kind VARCHAR(24) NOT NULL,
                    item_id VARCHAR(120) NOT NULL,
                    title VARCHAR(200) NOT NULL,
                    subtitle VARCHAR(180),
                    path VARCHAR(260),
                    score REAL,
                    max_score REAL,
                    pct SMALLINT,
                    xp INTEGER NOT NULL DEFAULT 0,
                    occurred_at TIMESTAMPTZ NOT NULL,
                    recorded_at TIMESTAMPTZ NOT NULL DEFAULT now(),
                    UNIQUE (user_id, event_key)
                )
            `);
            await db.run(`
                CREATE INDEX IF NOT EXISTS learn_activity_events_user_time
                    ON learn_activity_events(user_id, occurred_at DESC)
            `);
        })().catch((err) => {
            tableReadyPromise = null;
            throw err;
        });
    }
    return tableReadyPromise;
}

async function syncActivityEvents(db, userId, progress, practice) {
    const events = extractActivityEvents(progress, practice);
    if (!events.length) return;
    try {
        const values = [];
        const params = [];
        for (const ev of events) {
            const base = params.length;
            values.push(
                `($${base + 1}::int, $${base + 2}::varchar, $${base + 3}::varchar, $${base + 4}::varchar, `
                + `$${base + 5}::varchar, $${base + 6}::varchar, $${base + 7}::varchar, $${base + 8}::real, `
                + `$${base + 9}::real, $${base + 10}::smallint, $${base + 11}::int, $${base + 12}::timestamptz)`,
            );
            params.push(
                userId,
                ev.eventKey,
                ev.kind,
                ev.itemId,
                ev.title,
                ev.subtitle,
                ev.path,
                ev.score,
                ev.maxScore,
                ev.pct,
                ev.xp,
                ev.occurredAtIso,
            );
        }
        await db.run(
            `INSERT INTO learn_activity_events
                (user_id, event_key, kind, item_id, title, subtitle, path, score, max_score, pct, xp, occurred_at)
             VALUES ${values.join(', ')}
             ON CONFLICT (user_id, event_key) DO UPDATE SET
                title = EXCLUDED.title,
                subtitle = COALESCE(EXCLUDED.subtitle, learn_activity_events.subtitle),
                path = COALESCE(EXCLUDED.path, learn_activity_events.path),
                score = CASE
                    WHEN EXCLUDED.score IS NULL THEN learn_activity_events.score
                    WHEN learn_activity_events.score IS NULL THEN EXCLUDED.score
                    ELSE GREATEST(learn_activity_events.score, EXCLUDED.score)
                END,
                max_score = CASE
                    WHEN EXCLUDED.max_score IS NULL THEN learn_activity_events.max_score
                    WHEN learn_activity_events.max_score IS NULL THEN EXCLUDED.max_score
                    ELSE GREATEST(learn_activity_events.max_score, EXCLUDED.max_score)
                END,
                pct = CASE
                    WHEN EXCLUDED.pct IS NULL THEN learn_activity_events.pct
                    WHEN learn_activity_events.pct IS NULL THEN EXCLUDED.pct
                    ELSE GREATEST(learn_activity_events.pct, EXCLUDED.pct)
                END,
                xp = GREATEST(learn_activity_events.xp, EXCLUDED.xp),
                occurred_at = GREATEST(learn_activity_events.occurred_at, EXCLUDED.occurred_at),
                recorded_at = now()`,
            params,
        );
    } catch (err) {
        console.warn('[learn-progress] activity log sync warning:', err.message);
    }
}

// Per-user in-process mutex so rapid concurrent PUT/PATCH requests serialize
// cleanly without needing SQL transactions over a shared connection client.
const userQueues = new Map();
function withUserLock(userId, fn) {
    const key = String(userId);
    const prev = userQueues.get(key) || Promise.resolve();
    const run = prev.catch(() => {}).then(fn);
    const tail = run.finally(() => {
        if (userQueues.get(key) === tail) userQueues.delete(key);
    });
    userQueues.set(key, tail);
    return run;
}

/**
 * Study time as the server measured it, by UTC day: `studied` (seconds) and `studiedAt` (ms).
 * The browser cannot write them: what a save adds to the learner's time counts only up to the
 * time that really passed since the previous save (30 minutes at most). Points for a daily
 * goal or a 7-day streak, which can become Premium days, are counted from these
 * (learnPoints.processLearning), not from the minutes and days the browser reports.
 */
const STUDY_CREDIT_MAX_S = 30 * 60;
const STUDY_SLACK_S = 120;
const STUDY_DAYS_KEPT = 21;
function serverStudyTime(before, next) {
    const prev = before && typeof before === 'object' ? before : {};
    const oldTime = prev.time && typeof prev.time === 'object' ? prev.time : {};
    const newTime = next?.time && typeof next.time === 'object' ? next.time : {};
    const studied = {};
    if (prev.studied && typeof prev.studied === 'object') {
        for (const [d, s] of Object.entries(prev.studied)) {
            if (/^\d{4}-\d{2}-\d{2}$/.test(d) && Number.isFinite(Number(s)) && Number(s) > 0) studied[d] = Math.min(86400, Math.round(Number(s)));
        }
    }
    const now = Date.now();
    const lastAt = Number(prev.studiedAt) || 0;
    let grew = 0;
    for (const d of Object.keys(newTime)) grew += Math.max(0, (Number(newTime[d]) || 0) - (Number(oldTime[d]) || 0));
    let studiedAt = lastAt || null;
    if (grew > 0) {
        const passed = lastAt ? Math.max(0, (now - lastAt) / 1000) + STUDY_SLACK_S : STUDY_SLACK_S;
        const credit = Math.round(Math.min(grew, passed, STUDY_CREDIT_MAX_S));
        const today = new Date(now).toISOString().slice(0, 10);
        if (credit > 0) studied[today] = Math.min(86400, (studied[today] || 0) + credit);
        studiedAt = now;
    }
    const keep = Object.keys(studied).sort().slice(-STUDY_DAYS_KEPT);
    const kept = {};
    for (const d of keep) kept[d] = studied[d];
    if (keep.length) { next.studied = kept; next.studiedAt = studiedAt; } else { delete next.studied; delete next.studiedAt; }
}

async function handleMergeSave(req, res) {
    const userId = req.siteUser.id;
    try {
        await ensureProgressTables(req.db);
        const saved = await withUserLock(userId, async () => {
            const existing = await req.db.get(
                'SELECT progress, practice, study_path FROM learn_user_progress WHERE user_id = $1',
                [userId],
            );
            const nextProgress = mergeProgress(existing?.progress, req.body?.progress);
            serverStudyTime(existing?.progress, nextProgress);
            const nextPractice = mergePractice(existing?.practice, req.body?.practice);
            const nextStudyPath = mergeStudyPath(existing?.study_path, req.body?.studyPath);

            const row = await req.db.get(
                `INSERT INTO learn_user_progress (user_id, progress, practice, study_path, updated_at)
                 VALUES ($1, $2::jsonb, $3::jsonb, $4::jsonb, now())
                 ON CONFLICT (user_id) DO UPDATE SET
                    progress = EXCLUDED.progress,
                    practice = EXCLUDED.practice,
                    study_path = EXCLUDED.study_path,
                    updated_at = now()
                 RETURNING progress, practice, study_path, updated_at`,
                [userId, JSON.stringify(nextProgress), JSON.stringify(nextPractice), nextStudyPath ? JSON.stringify(nextStudyPath) : null],
            );
            await syncActivityEvents(req.db, userId, nextProgress, nextPractice);
            return row;
        });

        res.json({
            ok: true,
            progress: saved.progress,
            practice: saved.practice,
            studyPath: saved.study_path,
            updatedAt: saved.updated_at,
        });
    } catch (err) {
        console.error('[learn-progress] save failed:', err.message);
        res.status(500).json({ error: 'Could not save your progress.' });
    }
}

router.get('/', async (req, res) => {
    try {
        await ensureProgressTables(req.db);
        const row = await req.db.get(
            'SELECT progress, practice, study_path, updated_at FROM learn_user_progress WHERE user_id = $1',
            [req.siteUser.id],
        );
        res.json({
            progress: row?.progress || EMPTY_PROGRESS,
            practice: row?.practice || EMPTY_PRACTICE,
            studyPath: row?.study_path || null,
            updatedAt: row?.updated_at || null,
        });
    } catch (err) {
        console.error('[learn-progress] load failed:', err.message);
        res.status(500).json({ error: 'Could not load your saved progress.' });
    }
});

router.get('/dashboard', async (req, res) => {
    const userId = req.siteUser.id;
    try {
        await ensureProgressTables(req.db);
        const safeAll = (sql, params) => req.db.all(sql, params).catch(() => []);
        const safeGet = (sql, params) => req.db.get(sql, params).catch(() => null);

        const [progressRow, masteryRows, moduleAttemptRows, finalAttemptRows, certRows, settings, dailyEventRows, totalEventsRow] = await Promise.all([
            req.db.get(
                'SELECT progress, practice, study_path, updated_at FROM learn_user_progress WHERE user_id = $1',
                [userId],
            ),
            safeAll(
                `SELECT goal, level, module_id, module_index, best_correct, question_count,
                        best_percent, pass_percent, passed, attempts_count, passed_at, updated_at
                   FROM learn_module_mastery
                  WHERE user_id = $1
                  ORDER BY updated_at DESC`,
                [userId],
            ),
            safeAll(
                `SELECT id, goal, level, module_id, module_index, correct, question_count,
                        score_percent, passed, pass_percent, section_breakdown, submitted_at
                   FROM learn_module_assessment_attempts
                  WHERE user_id = $1 AND submitted_at IS NOT NULL
                  ORDER BY submitted_at DESC
                  LIMIT 25`,
                [userId],
            ),
            safeAll(
                `SELECT id, goal, level, correct, question_count, score_percent, passed,
                        pass_percent, section_breakdown, submitted_at
                   FROM learn_path_assessment_attempts
                  WHERE user_id = $1 AND submitted_at IS NOT NULL
                  ORDER BY submitted_at DESC
                  LIMIT 20`,
                [userId],
            ),
            safeAll(
                'SELECT * FROM learn_path_certificates WHERE user_id = $1 ORDER BY issued_at DESC',
                [userId],
            ),
            certificates.getSettings(req.db).catch(() => ({
                certificatesEnabled: true,
                modulePassPercent: 80,
                passPercent: 80,
            })),
            safeAll(
                `SELECT to_char(occurred_at AT TIME ZONE 'UTC', 'YYYY-MM-DD') AS day, COUNT(*)::int AS cnt
                   FROM learn_activity_events
                  WHERE user_id = $1 AND occurred_at >= now() - interval '84 days'
                  GROUP BY 1`,
                [userId],
            ),
            safeGet(
                'SELECT COUNT(*)::int AS total FROM learn_activity_events WHERE user_id = $1',
                [userId],
            ),
        ]);

        const computePct = (r) => (
            Number.isInteger(r.score_percent)
                ? r.score_percent
                : (Number(r.question_count) > 0 ? Math.round((Number(r.correct) * 100) / Number(r.question_count)) : 0)
        );

        const dailyActivityCounts = {};
        const addDayCount = (dayStr, n = 1) => {
            if (typeof dayStr !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(dayStr)) return;
            dailyActivityCounts[dayStr] = (dailyActivityCounts[dayStr] || 0) + (Number(n) || 1);
        };
        for (const r of dailyEventRows) addDayCount(r.day, r.cnt);
        for (const r of moduleAttemptRows) {
            if (r.submitted_at) addDayCount(new Date(r.submitted_at).toISOString().slice(0, 10), 1);
        }
        for (const r of finalAttemptRows) {
            if (r.submitted_at) addDayCount(new Date(r.submitted_at).toISOString().slice(0, 10), 1);
        }
        for (const r of certRows) {
            if (r.issued_at) addDayCount(new Date(r.issued_at).toISOString().slice(0, 10), 1);
        }

        const totalEvents = Number(totalEventsRow?.total) || 0;

        res.json({
            progress: progressRow?.progress || EMPTY_PROGRESS,
            practice: progressRow?.practice || EMPTY_PRACTICE,
            studyPath: progressRow?.study_path || null,
            updatedAt: progressRow?.updated_at || null,
            dailyActivityCounts,
            dbStats: {
                totalEvents,
                lastSavedAt: progressRow?.updated_at || null,
                verified: true,
            },
            moduleMastery: masteryRows.map(r => ({
                goal: r.goal,
                level: r.level,
                moduleId: r.module_id,
                moduleIndex: r.module_index,
                bestCorrect: Number(r.best_correct) || 0,
                questionCount: Number(r.question_count) || 10,
                bestPercent: Number(r.best_percent) || 0,
                passPercent: Number(r.pass_percent) || settings.modulePassPercent || 80,
                passed: Boolean(r.passed),
                attemptsCount: Number(r.attempts_count) || 0,
                passedAt: r.passed_at || null,
                updatedAt: r.updated_at || null,
            })),
            moduleAttempts: moduleAttemptRows.map(r => ({
                id: r.id,
                goal: r.goal,
                level: r.level,
                moduleId: r.module_id,
                moduleIndex: r.module_index,
                correct: Number(r.correct) || 0,
                questionCount: Number(r.question_count) || 0,
                scorePercent: computePct(r),
                passed: Boolean(r.passed),
                passPercent: Number(r.pass_percent) || settings.modulePassPercent || 80,
                sectionBreakdown: Array.isArray(r.section_breakdown) ? r.section_breakdown : null,
                submittedAt: r.submitted_at,
            })),
            finalAttempts: finalAttemptRows.map(r => ({
                id: r.id,
                goal: r.goal,
                level: r.level,
                correct: Number(r.correct) || 0,
                questionCount: Number(r.question_count) || 0,
                scorePercent: computePct(r),
                passed: Boolean(r.passed),
                passPercent: Number(r.pass_percent) || settings.passPercent || 80,
                sectionBreakdown: Array.isArray(r.section_breakdown) ? r.section_breakdown : null,
                submittedAt: r.submitted_at,
            })),
            certificates: certRows.map(certificates.privateRecord),
            settings: {
                certificatesEnabled: Boolean(settings.certificatesEnabled),
                modulePassPercent: Number(settings.modulePassPercent) || 80,
                finalPassPercent: Number(settings.passPercent) || 80,
            },
        });
    } catch (err) {
        console.error('[learn-progress] dashboard failed:', err.message);
        res.status(500).json({ error: 'Could not load your learner dashboard.' });
    }
});

router.put('/', syncLimit, handleMergeSave);
router.patch('/', syncLimit, handleMergeSave);

router.delete('/', syncLimit, async (req, res) => {
    const userId = req.siteUser.id;
    try {
        await ensureProgressTables(req.db);
        await withUserLock(userId, async () => {
            await req.db.run('DELETE FROM learn_user_progress WHERE user_id = $1', [userId]);
            await req.db.run('DELETE FROM learn_activity_events WHERE user_id = $1', [userId]);
            await books.clear(req.db, userId);
        });
        res.json({ ok: true, progress: EMPTY_PROGRESS, practice: EMPTY_PRACTICE });
    } catch (err) {
        console.error('[learn-progress] reset failed:', err.message);
        res.status(500).json({ error: 'Could not reset progress.' });
    }
});

module.exports = router;
