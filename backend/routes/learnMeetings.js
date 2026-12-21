/**
 * The Meetings page of the learning space (services/learnMeetings.js): the meetings the
 * signed-in person was added to, their meeting requests (asked with one or more times; the
 * learner confirms a time the team suggests, or offers new ones), and the pass that lets them in.
 * Nobody creates a meeting here. Everything is the signed-in account's own: a number that
 * is not theirs is "not found".
 */
const express = require('express');
const rateLimit = require('express-rate-limit');
const site = require('../services/siteSession');
const meetings = require('../services/learnMeetings');
const mail = require('../services/learnMeetingsMail');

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
const asks = limit(10, 60 * 60 * 1000);
const passes = limit(20, 10 * 60 * 1000);

function fail(res, err, what) {
    if (err instanceof meetings.MeetingRequestError) {
        return res.status(err.status).json({ error: err.message, code: err.code, ...(err.extra || {}) });
    }
    console.error(`[learn-meetings] ${what} failed:`, err.message);
    return res.status(500).json({ error: 'Something went wrong. Please try again.', code: 'FAILED' });
}

const LIMITS = {
    subjectMin: meetings.LIMITS.subjectMin, subjectMax: meetings.LIMITS.subjectMax, messageMax: meetings.LIMITS.messageMax,
    pendingMax: meetings.LIMITS.pendingMax, leadMinutes: meetings.LIMITS.leadMinutes, daysAhead: meetings.LIMITS.daysAhead,
    slotsMax: meetings.LIMITS.slotsMax, durations: meetings.DURATIONS,
};

// Before the tables exist (migration 051): the menu shows nothing and the page says so.
router.get('/summary', reads, async (req, res) => {
    try {
        if (!(await meetings.ready(req.db))) return res.json({ ready: false, live: 0, upcoming: 0, answer: 0 });
        const { meetings: list, requests } = await meetings.listForLearner(req.db, req.siteUser.id);
        return res.json({
            ready: true,
            live: list.filter((m) => m.join === 'live').length,
            upcoming: list.filter((m) => m.join === 'open' || m.join === 'early').length,
            // Times our team suggested: the learner's answer is awaited.
            answer: requests.filter((r) => r.status === 'proposed').length,
        });
    } catch (err) {
        return fail(res, err, 'summary');
    }
});

router.use(async (req, res, next) => {
    try {
        if (await meetings.ready(req.db)) return next();
    } catch { /* answered below */ }
    return res.status(503).json({ error: 'Meetings are not available yet. Please try again later.', code: 'NOT_READY' });
});

router.get('/', reads, async (req, res) => {
    try {
        const list = await meetings.listForLearner(req.db, req.siteUser.id);
        return res.json({ ...list, topics: meetings.TOPICS, limits: LIMITS, now: new Date().toISOString() });
    } catch (err) {
        return fail(res, err, 'list');
    }
});

router.post('/requests', asks, async (req, res) => {
    try {
        const row = await meetings.createRequest(req.db, req.siteUser, req.body || {});
        void mail.announceRequest(req.db, row, req.siteUser, req.io).catch((e) => console.error('[learn-meetings] request mail failed:', e.message));
        return res.status(201).json({ request: row });
    } catch (err) {
        return fail(res, err, 'request');
    }
});

const answers = limit(30, 10 * 60 * 1000);

router.post('/requests/:id/cancel', answers, async (req, res) => {
    try {
        const row = await meetings.cancelRequest(req.db, req.siteUser.id, req.params.id);
        void mail.announceRequestCancelled(req.db, row, req.siteUser, req.io).catch((e) => console.error('[learn-meetings] cancel mail failed:', e.message));
        return res.json({ request: row });
    } catch (err) {
        return fail(res, err, 'cancel');
    }
});

// { start } one of the times the team suggested: the team then schedules it.
router.post('/requests/:id/confirm', answers, async (req, res) => {
    try {
        const row = await meetings.confirmProposal(req.db, req.siteUser.id, req.params.id, req.body?.start);
        void mail.announceConfirmed(req.db, row, req.siteUser, req.io).catch((e) => console.error('[learn-meetings] confirm mail failed:', e.message));
        return res.json({ request: row });
    } catch (err) {
        return fail(res, err, 'confirm');
    }
});

// { slots, timezone } new times: the request goes back to the team.
router.put('/requests/:id/times', answers, async (req, res) => {
    try {
        const row = await meetings.retimeRequest(req.db, req.siteUser.id, req.params.id, req.body || {});
        void mail.announceRetimed(req.db, row, req.siteUser, req.io).catch((e) => console.error('[learn-meetings] new times mail failed:', e.message));
        return res.json({ request: row });
    } catch (err) {
        return fail(res, err, 'new times');
    }
});

// The pass into a meeting: a guest of it, already admitted. Sent in the body, never in an address.
router.post('/:id/pass', passes, async (req, res) => {
    try {
        return res.json(await meetings.passFor(req.db, req.siteUser, req.params.id));
    } catch (err) {
        return fail(res, err, 'pass');
    }
});

module.exports = router;
