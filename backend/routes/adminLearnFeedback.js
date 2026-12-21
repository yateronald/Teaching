/**
 * /api/admin/learn-feedback: Feedback for administrators (anyone else gets
 * "not found", like /api/admin/learners).
 *
 *   GET  /alerts                                  { ready, waiting }: entries nobody has read yet
 *   GET  /?kind=&rating=&status=&q=&page=         the entries, with the totals (average, stars, kinds, the window)
 *   POST /:id                                     { status, note } read, planned, done, declined, new
 */
const express = require('express');
const { authenticateToken } = require('../middleware/auth');
const feedback = require('../services/learnFeedback');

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

function fail(res, err, what) {
    if (err instanceof feedback.FeedbackError) {
        return res.status(err.status).json({ error: err.message, code: err.code, ...(err.extra || {}) });
    }
    console.error(`[admin-feedback] ${what} failed:`, err.message);
    return res.status(500).json({ error: 'Something went wrong. Please try again.', code: 'FAILED' });
}

router.get('/alerts', async (req, res) => {
    try {
        if (!(await feedback.ready(req.db))) return res.json({ ready: false, waiting: 0 });
        return res.json({ ready: true, ...(await feedback.alerts(req.db)) });
    } catch (err) {
        return fail(res, err, 'alerts');
    }
});

router.use(async (req, res, next) => {
    try {
        if (await feedback.ready(req.db)) return next();
    } catch { /* answered below */ }
    return res.status(503).json({
        error: 'Feedback is not installed on this server yet: run backend/database/run-support-feedback-migration.js (migration 047).',
        code: 'NOT_READY',
    });
});

router.get('/', async (req, res) => {
    try {
        const list = await feedback.listForAdmin(req.db, {
            kind: String(req.query.kind || ''),
            rating: String(req.query.rating || ''),
            status: String(req.query.status || ''),
            q: String(req.query.q || ''),
            page: Number(req.query.page) || 1,
        });
        return res.json({ ...list, summary: await feedback.summary(req.db), kinds: feedback.KINDS, statuses: feedback.STATUSES });
    } catch (err) {
        return fail(res, err, 'list');
    }
});

router.post('/:id', async (req, res) => {
    try {
        const body = req.body || {};
        const saved = await feedback.review(req.db, req.user, req.params.id, {
            ...(body.status !== undefined ? { status: String(body.status) } : {}),
            ...(body.note !== undefined ? { note: body.note } : {}),
        }, { io: req.io });
        return res.json({ ...saved, alerts: await feedback.alerts(req.db) });
    } catch (err) {
        return fail(res, err, 'review');
    }
});

module.exports = router;
