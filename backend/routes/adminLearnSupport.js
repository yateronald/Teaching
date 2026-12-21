/**
 * /api/admin/learn-support: Support for administrators (anyone else gets
 * "not found", like /api/admin/learners).
 *
 *   GET  /alerts                        { ready, unread, tickets, waiting }: the red number of the menu
 *   GET  /tickets?view=&q=&category=&page=   the lists (active, unread, resolved, closed, archived, all)
 *   GET  /tickets/:id                   one conversation with its notes, the learner and their other tickets
 *                                       (marks it read; ?peek=1 leaves it unread)
 *   POST /tickets/:id/messages          { body, status?: 'resolved' | 'closed' } an answer to the learner
 *                                       { body, note: true } a note between administrators
 *   POST /tickets/:id/status            { status } open, received, in_progress, resolved, closed
 *   POST /tickets/:id/archive           { archived } only a resolved or closed ticket
 *   POST /tickets/:id/priority          { priority } low, normal, high
 *   POST /tickets/:id/unread            keep it for later
 *
 * Every answer and every change of status is kept in the conversation with the
 * administrator's id.
 */
const express = require('express');
const { authenticateToken } = require('../middleware/auth');
const support = require('../services/learnSupport');
const mail = require('../services/learnSupportMail');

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
    if (err instanceof support.SupportError) {
        return res.status(err.status).json({ error: err.message, code: err.code, ...(err.extra || {}) });
    }
    console.error(`[admin-support] ${what} failed:`, err.message);
    return res.status(500).json({ error: 'Something went wrong. Please try again.', code: 'FAILED' });
}

// Before the tables exist (migration 047): no number in the menu, and the page says what to run.
router.get('/alerts', async (req, res) => {
    try {
        if (!(await support.ready(req.db))) return res.json({ ready: false, unread: 0, tickets: 0, waiting: 0 });
        return res.json({ ready: true, ...(await support.alerts(req.db)) });
    } catch (err) {
        return fail(res, err, 'alerts');
    }
});

router.use(async (req, res, next) => {
    try {
        if (await support.ready(req.db)) return next();
    } catch { /* answered below */ }
    return res.status(503).json({
        error: 'Support is not installed on this server yet: run backend/database/run-support-feedback-migration.js (migration 047).',
        code: 'NOT_READY',
    });
});

router.get('/tickets', async (req, res) => {
    try {
        const list = await support.listForAdmin(req.db, {
            view: String(req.query.view || 'active'),
            q: String(req.query.q || ''),
            category: String(req.query.category || ''),
            page: Number(req.query.page) || 1,
        });
        return res.json({ ...list, categories: support.CATEGORIES, statuses: support.STATUSES, alerts: await support.alerts(req.db) });
    } catch (err) {
        return fail(res, err, 'list');
    }
});

router.get('/tickets/:id', async (req, res) => {
    try {
        const thread = await support.threadForAdmin(req.db, req.params.id, { markRead: req.query.peek !== '1' });
        return res.json({ ...thread, alerts: await support.alerts(req.db) });
    } catch (err) {
        return fail(res, err, 'thread');
    }
});

const after = async (req, res, status = 200) => {
    const thread = await support.threadForAdmin(req.db, req.params.id, { markRead: false });
    return res.status(status).json({ ...thread, alerts: await support.alerts(req.db) });
};

router.post('/tickets/:id/messages', async (req, res) => {
    try {
        const body = req.body || {};
        if (body.note === true) {
            await support.adminNote(req.db, req.user, req.params.id, body.body);
        } else {
            const sent = await support.adminReply(req.db, req.user, req.params.id, { body: body.body, status: body.status }, { io: req.io });
            void mail.mailAnswer(req.db, sent.row, sent.body);
        }
        return await after(req, res, 201);
    } catch (err) {
        return fail(res, err, 'reply');
    }
});

router.post('/tickets/:id/status', async (req, res) => {
    try {
        await support.adminSetStatus(req.db, req.user, req.params.id, String(req.body?.status || ''), { io: req.io });
        return await after(req, res);
    } catch (err) {
        return fail(res, err, 'status');
    }
});

router.post('/tickets/:id/archive', async (req, res) => {
    try {
        await support.adminArchive(req.db, req.user, req.params.id, req.body?.archived !== false, { io: req.io });
        return await after(req, res);
    } catch (err) {
        return fail(res, err, 'archive');
    }
});

router.post('/tickets/:id/priority', async (req, res) => {
    try {
        await support.adminSetPriority(req.db, req.params.id, String(req.body?.priority || ''));
        return await after(req, res);
    } catch (err) {
        return fail(res, err, 'priority');
    }
});

router.post('/tickets/:id/unread', async (req, res) => {
    try {
        await support.adminMarkUnread(req.db, req.params.id, { io: req.io });
        return await after(req, res);
    } catch (err) {
        return fail(res, err, 'unread');
    }
});

module.exports = router;
