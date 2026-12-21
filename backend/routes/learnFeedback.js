/**
 * /api/learn/feedback: the learner's side of Feedback (website accounts, signed in).
 *
 *   GET  /          { ready, mine, limits }: what this learner has sent, and what became of it
 *   POST /          { kind, rating, comment, source, lang, page } an opinion (stars), a feature
 *                   request or a course request
 *   GET  /prompt    { due }: is it time to show the window that asks for feedback?
 *   POST /prompt    { action } seen | later | never
 *
 * When the window is shown is decided by the server (services/learnFeedback.js):
 * the page cannot make it come back sooner.
 * Writes come from the website only, as JSON (siteWriteGuard).
 */
const express = require('express');
const rateLimit = require('express-rate-limit');
const site = require('../services/siteSession');
const feedback = require('../services/learnFeedback');

const router = express.Router();

router.use((req, res, next) => {
    res.setHeader('Cache-Control', 'private, no-store');
    next();
});
router.use(site.siteWriteGuard);
router.use(site.siteAuth({ required: true }));

const limit = (max, windowMs = 60 * 1000) => rateLimit({
    windowMs,
    limit: max,
    keyGenerator: (req) => `u:${req.siteUser.id}`,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: { error: 'Too many requests. Please wait a moment.', code: 'TOO_MANY' },
});
const reads = limit(60);
const writes = limit(20, 10 * 60 * 1000);

function fail(res, err, what) {
    if (err instanceof feedback.FeedbackError) {
        return res.status(err.status).json({ error: err.message, code: err.code, ...(err.extra || {}) });
    }
    console.error(`[learn-feedback] ${what} failed:`, err.message);
    return res.status(500).json({ error: 'Something went wrong. Please try again.', code: 'FAILED' });
}

const LIMITS = { commentMin: feedback.LIMITS.commentMin, commentMax: feedback.LIMITS.commentMax };

// Before the tables exist (migration 047): nothing is asked, nothing can be sent.
router.get('/prompt', reads, async (req, res) => {
    try {
        if (!(await feedback.ready(req.db))) return res.json({ due: false });
        const { due } = await feedback.promptDue(req.db, req.siteUser);
        return res.json({ due });
    } catch (err) {
        console.error('[learn-feedback] prompt failed:', err.message);
        return res.json({ due: false });
    }
});

router.get('/', reads, async (req, res) => {
    try {
        if (!(await feedback.ready(req.db))) return res.json({ ready: false, mine: [], limits: LIMITS });
        return res.json({ ready: true, mine: await feedback.listMine(req.db, req.siteUser.id), limits: LIMITS });
    } catch (err) {
        return fail(res, err, 'list');
    }
});

router.use(async (req, res, next) => {
    try {
        if (await feedback.ready(req.db)) return next();
    } catch { /* answered below */ }
    return res.status(503).json({ error: 'Feedback is not available yet. Please try again later.', code: 'NOT_READY' });
});

/** The page the feedback was sent from: a path of this website, nothing else. */
function pageOf(value) {
    const s = typeof value === 'string' ? value.split(/[?#]/)[0].slice(0, 200) : '';
    return /^\/[\w\-./%]*$/.test(s) ? s : null;
}

router.post('/', writes, async (req, res) => {
    try {
        const body = req.body || {};
        const saved = await feedback.submit(req.db, req.siteUser, {
            kind: body.kind,
            rating: body.rating,
            comment: body.comment,
            source: body.source,
            lang: body.lang,
            context: { plan: String(req.siteAccess?.plan || '').slice(0, 20) || null, page: pageOf(body.page) },
        }, { io: req.io });
        return res.status(saved.duplicate ? 200 : 201).json({ ok: true, mine: await feedback.listMine(req.db, req.siteUser.id) });
    } catch (err) {
        return fail(res, err, 'submit');
    }
});

router.post('/prompt', writes, async (req, res) => {
    try {
        return res.json(await feedback.promptAction(req.db, req.siteUser.id, String(req.body?.action || '')));
    } catch (err) {
        return fail(res, err, 'prompt action');
    }
});

module.exports = router;
