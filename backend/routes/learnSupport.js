/**
 * /api/learn/support: the learner's side of Support (website accounts, signed in).
 *
 *   GET  /summary                  { ready, unread }: the red number on the Support entry of the menu
 *   GET  /tickets                  the learner's own tickets
 *   POST /tickets                  { subject, description, category, lang, page } open a ticket
 *   GET  /tickets/:ref             one conversation (and marks it read)
 *   POST /tickets/:ref/messages    { body } a reply (a resolved ticket opens again)
 *   POST /tickets/:ref/resolve     "my problem is solved"
 *
 * A learner only reaches their own tickets: every query carries the id of the
 * signed-in account (services/learnSupport.js), and a number that is not theirs
 * is answered "not found", like one that does not exist.
 * Writes come from the website only, as JSON (siteWriteGuard).
 */
const express = require('express');
const rateLimit = require('express-rate-limit');
const site = require('../services/siteSession');
const support = require('../services/learnSupport');
const mail = require('../services/learnSupportMail');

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
const reads = limit(120);
// Attempts, refused ones included (a form sent with a field missing): the number of tickets a
// day is kept by services/learnSupport.js.
const opens = limit(20, 60 * 60 * 1000);
const writes = limit(30, 10 * 60 * 1000);

function fail(res, err, what) {
    if (err instanceof support.SupportError) {
        return res.status(err.status).json({ error: err.message, code: err.code, ...(err.extra || {}) });
    }
    console.error(`[learn-support] ${what} failed:`, err.message);
    return res.status(500).json({ error: 'Something went wrong. Please try again.', code: 'FAILED' });
}

// Before the tables exist (migration 047): the menu simply shows no number.
router.get('/summary', reads, async (req, res) => {
    try {
        if (!(await support.ready(req.db))) return res.json({ ready: false, unread: 0 });
        const { unread } = await support.unreadFor(req.db, req.siteUser.id);
        return res.json({ ready: true, unread });
    } catch (err) {
        return fail(res, err, 'summary');
    }
});

router.use(async (req, res, next) => {
    try {
        if (await support.ready(req.db)) return next();
    } catch { /* answered below */ }
    return res.status(503).json({ error: 'Support is not available yet. Please try again later.', code: 'NOT_READY' });
});

const LIMITS = {
    subjectMin: support.LIMITS.subjectMin, subjectMax: support.LIMITS.subjectMax,
    descriptionMin: support.LIMITS.descriptionMin, descriptionMax: support.LIMITS.descriptionMax,
    messageMax: support.LIMITS.messageMax,
};

router.get('/tickets', reads, async (req, res) => {
    try {
        const list = await support.listForLearner(req.db, req.siteUser.id);
        return res.json({ ...list, categories: support.CATEGORIES, limits: LIMITS });
    } catch (err) {
        return fail(res, err, 'list');
    }
});

/** The page the ticket was opened from: a path of this website, nothing else. */
function pageOf(value) {
    const s = typeof value === 'string' ? value.split(/[?#]/)[0].slice(0, 200) : '';
    return /^\/[\w\-./%]*$/.test(s) ? s : null;
}

router.post('/tickets', opens, async (req, res) => {
    try {
        const body = req.body || {};
        const made = await support.createTicket(req.db, req.siteUser, {
            subject: body.subject,
            description: body.description,
            category: body.category,
            lang: body.lang,
            context: {
                plan: String(req.siteAccess?.plan || '').slice(0, 20) || null,
                page: pageOf(body.page),
                browser: String(req.headers['user-agent'] || '').slice(0, 180) || null,
            },
        }, { io: req.io });
        if (!made.duplicate) void mail.announceTicket(req.db, made, req.siteUser);
        const thread = await support.threadForLearner(req.db, req.siteUser.id, made.ref, { markRead: false });
        return res.status(made.duplicate ? 200 : 201).json(thread);
    } catch (err) {
        return fail(res, err, 'create');
    }
});

router.get('/tickets/:ref', reads, async (req, res) => {
    try {
        return res.json(await support.threadForLearner(req.db, req.siteUser.id, req.params.ref));
    } catch (err) {
        return fail(res, err, 'thread');
    }
});

router.post('/tickets/:ref/messages', writes, async (req, res) => {
    try {
        return res.status(201).json(await support.learnerReply(req.db, req.siteUser, req.params.ref, req.body?.body, { io: req.io }));
    } catch (err) {
        return fail(res, err, 'reply');
    }
});

router.post('/tickets/:ref/resolve', writes, async (req, res) => {
    try {
        return res.json(await support.learnerResolve(req.db, req.siteUser, req.params.ref, { io: req.io }));
    } catch (err) {
        return fail(res, err, 'resolve');
    }
});

module.exports = router;
