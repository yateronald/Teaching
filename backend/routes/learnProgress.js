/**
 * Authenticated learner progress synchronization (/api/learn/progress).
 * Progress tracking is restricted strictly to signed-in users: visitors never
 * call this router and their browser sessions are never stored.
 */
const express = require('express');
const rateLimit = require('express-rate-limit');
const site = require('../services/siteSession');

const router = express.Router();
router.use(site.siteWriteGuard, (req, res, next) => {
    res.setHeader('Cache-Control', 'private, no-store');
    next();
});
router.use(site.siteAuth({ required: true }));

const syncLimit = rateLimit({
    windowMs: 60 * 1000,
    limit: 120,
    keyGenerator: req => String(req.siteUser.id),
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: { error: 'Too many progress updates. Please wait a moment.', code: 'TOO_MANY' },
});

const EMPTY_PROGRESS = Object.freeze({ v: 1, lessons: {}, finals: {}, xp: 0, days: [], badges: [] });
const EMPTY_PRACTICE = Object.freeze({ dialogues: {}, ear: {}, dictations: {}, docs: {}, missions: {} });
const VALID_GOALS = new Set(['complete', 'exams', 'diploma', 'fluency']);
const VALID_LEVELS = new Set(['A1', 'A2', 'B1', 'B2', 'C1', 'C2']);
const DAY_RE = /^\d{4}-\d{2}-\d{2}$/;
const SAFE_KEY_RE = /^[a-zA-Z0-9:_-]{1,100}$/;

const isObj = (v) => Boolean(v) && typeof v === 'object' && !Array.isArray(v);
const cleanNum = (v, min, max, fallback = 0) => {
    const n = Number(v);
    if (!Number.isFinite(n)) return fallback;
    return Math.min(max, Math.max(min, n));
};
const cleanStr = (v, max = 160) => (typeof v === 'string' ? v.replace(/[\u0000-\u001f]/g, '').trim().slice(0, max) : '');

function mergeProgress(curRaw, incRaw) {
    const cur = isObj(curRaw) ? curRaw : EMPTY_PROGRESS;
    const inc = isObj(incRaw) ? incRaw : {};

    const lessons = { ...(isObj(cur.lessons) ? cur.lessons : {}) };
    if (isObj(inc.lessons)) {
        for (const [k, v] of Object.entries(inc.lessons).slice(0, 2500)) {
            if (!SAFE_KEY_RE.test(k) || !isObj(v)) continue;
            const prev = lessons[k];
            const best = cleanNum(v.best, 0, 1, 0);
            const at = cleanNum(v.at, 0, 1e14, Date.now());
            const attempts = Math.round(cleanNum(v.attempts, 0, 100000, 1));
            lessons[k] = {
                best: Math.max(cleanNum(prev?.best, 0, 1, 0), best),
                at: Math.max(cleanNum(prev?.at, 0, 1e14, 0), at),
                attempts: Math.max(cleanNum(prev?.attempts, 0, 100000, 0), attempts),
            };
        }
    }

    const finals = { ...(isObj(cur.finals) ? cur.finals : {}) };
    if (isObj(inc.finals)) {
        for (const [k, v] of Object.entries(inc.finals).slice(0, 1000)) {
            if (!SAFE_KEY_RE.test(k) || !isObj(v)) continue;
            const prev = finals[k];
            const best = cleanNum(v.best, 0, 1, 0);
            const at = cleanNum(v.at, 0, 1e14, Date.now());
            finals[k] = {
                best: Math.max(cleanNum(prev?.best, 0, 1, 0), best),
                passed: Boolean(prev?.passed) || Boolean(v.passed),
                at: Math.max(cleanNum(prev?.at, 0, 1e14, 0), at),
            };
        }
    }

    const texts = { ...(isObj(cur.texts) ? cur.texts : {}) };
    if (isObj(inc.texts)) {
        for (const [k, v] of Object.entries(inc.texts).slice(0, 500)) {
            if (!SAFE_KEY_RE.test(k) || !isObj(v)) continue;
            const prev = texts[k];
            const total = Math.round(cleanNum(v.total, 1, 100, prev?.total || 5));
            const best = Math.round(cleanNum(v.best, 0, total, 0));
            const at = cleanNum(v.at, 0, 1e14, Date.now());
            const attempts = Math.round(cleanNum(v.attempts, 0, 100000, 1));
            texts[k] = {
                best: Math.max(cleanNum(prev?.best, 0, total, 0), best),
                total: Math.max(cleanNum(prev?.total, 1, 100, 1), total),
                at: Math.max(cleanNum(prev?.at, 0, 1e14, 0), at),
                attempts: Math.max(cleanNum(prev?.attempts, 0, 100000, 0), attempts),
            };
        }
    }

    const courseTests = { ...(isObj(cur.courseTests) ? cur.courseTests : {}) };
    if (isObj(inc.courseTests)) {
        for (const [k, v] of Object.entries(inc.courseTests).slice(0, 200)) {
            if (!SAFE_KEY_RE.test(k) || !isObj(v) || !VALID_LEVELS.has(v.level)) continue;
            const prev = courseTests[k];
            const at = cleanNum(v.at, 0, 1e14, Date.now());
            if (!prev || at >= cleanNum(prev.at, 0, 1e14, 0)) courseTests[k] = { level: v.level, at };
        }
    }

    const games = { ...(isObj(cur.games) ? cur.games : {}) };
    if (isObj(inc.games)) {
        for (const [k, v] of Object.entries(inc.games).slice(0, 50)) {
            if (!SAFE_KEY_RE.test(k) || !isObj(v)) continue;
            const prev = games[k];
            games[k] = {
                best: Math.max(cleanNum(prev?.best, 0, 1e6, 0), cleanNum(v.best, 0, 1e6, 0)),
                plays: Math.max(Math.round(cleanNum(prev?.plays, 0, 1e6, 0)), Math.round(cleanNum(v.plays, 0, 1e6, 0))),
                at: Math.max(cleanNum(prev?.at, 0, 1e14, 0), cleanNum(v.at, 0, 1e14, Date.now())),
            };
        }
    }

    const story = { ...(isObj(cur.story) ? cur.story : {}) };
    if (isObj(inc.story)) {
        for (const [k, v] of Object.entries(inc.story).slice(0, 200)) {
            if (!SAFE_KEY_RE.test(k)) continue;
            story[k] = Math.max(cleanNum(story[k], 0, 3, 0), Math.round(cleanNum(v, 0, 3, 0)));
        }
    }

    const daySet = new Set([
        ...(Array.isArray(cur.days) ? cur.days : []).filter(d => typeof d === 'string' && DAY_RE.test(d)),
        ...(Array.isArray(inc.days) ? inc.days : []).filter(d => typeof d === 'string' && DAY_RE.test(d)),
    ]);
    const days = [...daySet].sort().slice(-120);

    const badgeSet = new Set([
        ...(Array.isArray(cur.badges) ? cur.badges : []).filter(b => typeof b === 'string' && SAFE_KEY_RE.test(b)),
        ...(Array.isArray(inc.badges) ? inc.badges : []).filter(b => typeof b === 'string' && SAFE_KEY_RE.test(b)),
    ]);
    const badges = [...badgeSet].slice(0, 40);

    let placement = isObj(cur.placement) ? cur.placement : undefined;
    if (isObj(inc.placement) && VALID_LEVELS.has(inc.placement.level)) {
        const incAt = cleanNum(inc.placement.at, 0, 1e14, Date.now());
        if (!placement || incAt >= cleanNum(placement.at, 0, 1e14, 0)) {
            placement = { level: inc.placement.level, score: cleanNum(inc.placement.score, 0, 1, 0), at: incAt };
        }
    }

    let last = isObj(cur.last) ? cur.last : undefined;
    if (isObj(inc.last) && typeof inc.last.path === 'string') {
        const incAt = cleanNum(inc.last.at, 0, 1e14, Date.now());
        if (!last || incAt >= cleanNum(last.at, 0, 1e14, 0)) {
            last = {
                path: cleanStr(inc.last.path, 220),
                title: cleanStr(inc.last.title, 160),
                course: cleanStr(inc.last.course, 160),
                at: incAt,
            };
        }
    }

    let daily = isObj(cur.daily) ? cur.daily : undefined;
    if (isObj(inc.daily) && typeof inc.daily.day === 'string' && DAY_RE.test(inc.daily.day)) {
        if (!daily || inc.daily.day >= (daily.day || '')) {
            daily = {
                day: inc.daily.day,
                guesses: Array.isArray(inc.daily.guesses) ? inc.daily.guesses.slice(0, 12).map(g => cleanStr(g, 60)) : [],
                won: Boolean(inc.daily.won),
                streak: Math.max(Math.round(cleanNum(daily?.streak, 0, 5000, 0)), Math.round(cleanNum(inc.daily.streak, 0, 5000, 0))),
                ...(typeof inc.daily.lastWin === 'string' && DAY_RE.test(inc.daily.lastWin) ? { lastWin: inc.daily.lastWin } : (daily?.lastWin ? { lastWin: daily.lastWin } : {})),
                wins: Math.max(Math.round(cleanNum(daily?.wins, 0, 5000, 0)), Math.round(cleanNum(inc.daily.wins, 0, 5000, 0))),
            };
        }
    }

    const storyVoice = inc.storyVoice === 'm' || inc.storyVoice === 'f' ? inc.storyVoice : (cur.storyVoice === 'm' ? 'm' : 'f');
    const name = cleanStr(inc.name, 60) || cleanStr(cur.name, 60) || undefined;

    return {
        v: 1,
        lessons,
        finals,
        xp: Math.round(Math.max(cleanNum(cur.xp, 0, 1e8, 0), cleanNum(inc.xp, 0, 1e8, 0))),
        days,
        badges,
        ...(Object.keys(texts).length ? { texts } : {}),
        ...(Object.keys(courseTests).length ? { courseTests } : {}),
        ...(Object.keys(games).length ? { games } : {}),
        ...(Object.keys(story).length ? { story } : {}),
        ...(placement ? { placement } : {}),
        ...(daily ? { daily } : {}),
        ...(last ? { last } : {}),
        ...(name ? { name } : {}),
        storyVoice,
    };
}

function mergePractice(curRaw, incRaw) {
    const cur = isObj(curRaw) ? curRaw : EMPTY_PRACTICE;
    const inc = isObj(incRaw) ? incRaw : {};

    const dialogues = { ...(isObj(cur.dialogues) ? cur.dialogues : {}) };
    if (isObj(inc.dialogues)) {
        for (const [k, v] of Object.entries(inc.dialogues).slice(0, 500)) {
            if (!SAFE_KEY_RE.test(k) || !Array.isArray(v) || v.length < 2) continue;
            const prev = dialogues[k];
            const score = Math.round(cleanNum(v[0], 0, 100, 0));
            const total = Math.round(cleanNum(v[1], 1, 100, 1));
            if (!Array.isArray(prev) || score >= cleanNum(prev[0], 0, 100, 0)) dialogues[k] = [score, total];
        }
    }

    const ear = { ...(isObj(cur.ear) ? cur.ear : {}) };
    if (isObj(inc.ear)) {
        for (const [k, v] of Object.entries(inc.ear).slice(0, 500)) {
            if (!SAFE_KEY_RE.test(k)) continue;
            ear[k] = Math.max(cleanNum(ear[k], 0, 100, 0), Math.round(cleanNum(v, 0, 100, 0)));
        }
    }

    const dictations = { ...(isObj(cur.dictations) ? cur.dictations : {}) };
    if (isObj(inc.dictations)) {
        for (const [k, v] of Object.entries(inc.dictations).slice(0, 500)) {
            if (!SAFE_KEY_RE.test(k) || !isObj(v)) continue;
            const prev = dictations[k];
            const grade = cleanNum(v.grade, 0, 20, 0);
            const pct = cleanNum(v.pct, 0, 100, 0);
            const attempts = Math.round(cleanNum(v.attempts, 0, 100000, 1));
            const at = cleanNum(v.at, 0, 1e14, Date.now());
            const mode = ['guided', 'sentence', 'challenge', 'exam'].includes(v.mode) ? v.mode : (prev?.mode || 'guided');
            dictations[k] = {
                grade: Math.max(cleanNum(prev?.grade, 0, 20, 0), grade),
                pct: Math.max(cleanNum(prev?.pct, 0, 100, 0), pct),
                mode: grade >= cleanNum(prev?.grade, 0, 20, 0) ? mode : (prev?.mode || mode),
                attempts: Math.max(cleanNum(prev?.attempts, 0, 100000, 0), attempts),
                at: Math.max(cleanNum(prev?.at, 0, 1e14, 0), at),
            };
        }
    }

    const docs = { ...(isObj(cur.docs) ? cur.docs : {}) };
    if (isObj(inc.docs)) {
        for (const [k, v] of Object.entries(inc.docs).slice(0, 500)) {
            if (!SAFE_KEY_RE.test(k) || !isObj(v)) continue;
            const prev = docs[k];
            const total = Math.round(cleanNum(v.total, 1, 100, prev?.total || 1));
            const correct = Math.round(cleanNum(v.correct, 0, total, 0));
            const at = cleanNum(v.at, 0, 1e14, Date.now());
            if (!prev || correct >= cleanNum(prev.correct, 0, 100, 0)) {
                docs[k] = { correct: Math.max(cleanNum(prev?.correct, 0, total, 0), correct), total, at };
            }
        }
    }

    const missions = { ...(isObj(cur.missions) ? cur.missions : {}) };
    if (isObj(inc.missions)) {
        for (const [k, v] of Object.entries(inc.missions).slice(0, 500)) {
            if (!SAFE_KEY_RE.test(k)) continue;
            const at = cleanNum(v, 0, 1e14, Date.now());
            if (!missions[k] || at < cleanNum(missions[k], 0, 1e14, at)) missions[k] = at;
        }
    }

    return { dialogues, ear, dictations, docs, missions };
}

function mergeStudyPath(cur, inc) {
    const valid = (x) => isObj(x) && VALID_GOALS.has(x.goal) && VALID_LEVELS.has(x.level);
    const c = valid(cur) ? cur : null;
    const i = valid(inc) ? inc : null;
    if (!i) return c;
    if (!c) return { goal: i.goal, level: i.level, picked: Boolean(i.picked), updatedAt: cleanNum(i.updatedAt, 0, 1e14, Date.now()) };
    const iAt = cleanNum(i.updatedAt, 0, 1e14, Date.now());
    const cAt = cleanNum(c.updatedAt, 0, 1e14, 0);
    if (iAt >= cAt) return { goal: i.goal, level: i.level, picked: Boolean(i.picked), updatedAt: iAt };
    return c;
}

router.get('/', async (req, res) => {
    try {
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

router.put('/', syncLimit, async (req, res) => {
    const userId = req.siteUser.id;
    try {
        const existing = await req.db.get(
            'SELECT progress, practice, study_path FROM learn_user_progress WHERE user_id = $1',
            [userId],
        );
        const nextProgress = mergeProgress(existing?.progress, req.body?.progress);
        const nextPractice = mergePractice(existing?.practice, req.body?.practice);
        const nextStudyPath = mergeStudyPath(existing?.study_path, req.body?.studyPath);

        const saved = await req.db.get(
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
});

router.delete('/', syncLimit, async (req, res) => {
    try {
        await req.db.run('DELETE FROM learn_user_progress WHERE user_id = $1', [req.siteUser.id]);
        res.json({ ok: true, progress: EMPTY_PROGRESS, practice: EMPTY_PRACTICE });
    } catch (err) {
        console.error('[learn-progress] reset failed:', err.message);
        res.status(500).json({ error: 'Could not reset progress.' });
    }
});

module.exports = router;
