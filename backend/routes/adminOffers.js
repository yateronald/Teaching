/**
 * Administrators: special offers of the website's plans (services/learnOffers.js).
 *
 *   GET    /summary                 counts, the plans, Polar's mode
 *   GET    /people?q=               learners and school students to choose, with their plan
 *   GET    /vouchers?state=&q=      every voucher with its uses
 *   POST   /vouchers                a new voucher (its people are emailed unless send_email is false)
 *   GET    /vouchers/:id            one voucher, its people and its uses
 *   PATCH  /vouchers/:id            name, message, end, limits, plans, pause / resume / end
 *   POST   /vouchers/:id/people     more people (emailed unless send_email is false)
 *   DELETE /vouchers/:id/people/:userId
 *   POST   /vouchers/:id/email      the email again to the people not told yet (resend: all of them)
 *   POST   /groups/preview          how many learners a group holds now, before a voucher is made for it
 *   POST   /email-preview           the email of a voucher or a gift being prepared, for somebody made up
 *   POST   /gifts/preview           what a gift of days would do, before sending it
 *   GET    /gifts                   the gifts sent
 *   POST   /gifts                   send a gift of days (handled in the background)
 *   GET    /gifts/:id               one gift, person by person
 *   POST   /gifts/:id/people/:userId/end-series   closes the exam series this gift opened for one person
 *   GET    /welcome                 the welcome voucher of new accounts: settings and figures
 *   PUT    /welcome                 saves its settings
 *   POST   /welcome/end             stops the welcome vouchers already given
 *
 * Administrators only; anyone else gets "not found", as on the Learners pages. Every change
 * is written in the access history (learn_access_log).
 */
const express = require('express');
const rateLimit = require('express-rate-limit');
const { authenticateToken } = require('../middleware/auth');
const offers = require('../services/learnOffers');
const welcomeVoucher = require('../services/learnWelcome');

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
router.use(async (req, res, next) => {
    if (await offers.ready(req.db)) return next();
    return res.status(503).json({ error: 'Run the special offers migration first (backend/database/run-special-offers-migration.js).', code: 'NOT_READY' });
});

// Sending to many people is a deliberate act: a handful per hour is plenty for a person.
const sends = rateLimit({
    windowMs: 60 * 60 * 1000,
    limit: 30,
    keyGenerator: (req) => `a:${req.user?.id || 0}`,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: { error: 'Too many offers sent in an hour. Please wait a little.', code: 'TOO_MANY' },
});

const idOf = (v) => (/^\d{1,9}$/.test(String(v || '')) ? Number(v) : null);
const fail = (res, err) => {
    if (err instanceof offers.OfferError) return res.status(err.status).json({ error: err.message, code: err.code, ...err.extra });
    if (err instanceof welcomeVoucher.WelcomeError) return res.status(err.status).json({ error: err.message, code: err.code });
    console.error('[admin-offers]', err.message);
    return res.status(500).json({ error: 'Something went wrong. Please try again.', code: 'FAILED' });
};
const handle = (fn) => async (req, res) => {
    try { res.json(await fn(req, res)); } catch (err) { fail(res, err); }
};

router.get('/summary', handle(async (req) => {
    const [summary, isReady, config] = await Promise.all([offers.summary(req.db), welcomeVoucher.ready(req.db), welcomeVoucher.getConfig(req.db)]);
    // The welcome voucher of new accounts: on or off, shown on its tab.
    return { ...summary, welcome_on: isReady && config.on };
}));
router.get('/people', handle(async (req) => ({ people: await offers.searchPeople(req.db, req.query.q) })));
// How many learners a group holds now, before a voucher is made for it: nothing is written.
router.post('/groups/preview', handle((req) => offers.previewGroup(req.db, req.body)));

router.get('/vouchers', handle(async (req) => ({
    vouchers: await offers.listVouchers(req.db, { state: String(req.query.state || 'all'), q: String(req.query.q || '') }),
})));
router.post('/vouchers', sends, handle((req) => offers.createVoucher(req.db, { actorId: req.user.id, body: req.body })));
router.get('/vouchers/:id', handle((req) => {
    const id = idOf(req.params.id);
    if (!id) throw new offers.OfferError(404, 'NOT_FOUND', 'This offer no longer exists.');
    return offers.voucherDetail(req.db, id);
}));
router.patch('/vouchers/:id', handle((req) => {
    const id = idOf(req.params.id);
    if (!id) throw new offers.OfferError(404, 'NOT_FOUND', 'This offer no longer exists.');
    return offers.updateVoucher(req.db, { actorId: req.user.id, id, body: req.body });
}));
// The people of one voucher, a page at a time (search, filter).
router.get('/vouchers/:id/people', handle((req) => {
    const id = idOf(req.params.id);
    if (!id) throw new offers.OfferError(404, 'NOT_FOUND', 'This offer no longer exists.');
    const { q, status, page, size } = req.query || {};
    return offers.voucherPeople(req.db, id, { q, status, page, size });
}));
router.post('/vouchers/:id/people', sends, handle((req) => {
    const id = idOf(req.params.id);
    if (!id) throw new offers.OfferError(404, 'NOT_FOUND', 'This offer no longer exists.');
    return offers.addVoucherPeople(req.db, { actorId: req.user.id, id, people: req.body?.people, sendEmail: req.body?.send_email, skipWelcome: req.body?.skip_welcome !== false });
}));
router.delete('/vouchers/:id/people/:userId', handle((req) => {
    const id = idOf(req.params.id);
    const userId = idOf(req.params.userId);
    if (!id || !userId) throw new offers.OfferError(404, 'NOT_FOUND', 'This person is not on the list.');
    return offers.removeVoucherPerson(req.db, { actorId: req.user.id, id, userId });
}));
router.post('/vouchers/:id/email', sends, handle(async (req) => {
    const id = idOf(req.params.id);
    if (!id) throw new offers.OfferError(404, 'NOT_FOUND', 'This offer no longer exists.');
    const v = await offers.voucherDetail(req.db, id);
    if (v.audience !== 'people') throw new offers.OfferError(400, 'FOR_EVERYONE', 'This code is for everyone: share it yourself, there is no list to email.');
    if (v.state === 'ended') throw new offers.OfferError(409, 'ENDED', 'This offer has ended.');
    const queued = offers.queueVoucherEmails(req.db, id, { resend: req.body?.resend === true });
    return { ok: true, queued };
}));

router.post('/email-preview', handle((req) => offers.previewEmail(req.db, req.body)));

router.post('/gifts/preview', handle((req) => offers.previewGift(req.db, req.body)));
router.get('/gifts', handle(async (req) => ({ gifts: await offers.listGifts(req.db) })));
router.post('/gifts', sends, handle((req) => offers.createGift(req.db, { actorId: req.user.id, body: req.body })));
router.get('/gifts/:id', handle((req) => {
    const id = idOf(req.params.id);
    if (!id) throw new offers.OfferError(404, 'NOT_FOUND', 'This gift no longer exists.');
    return offers.giftDetail(req.db, id);
}));
router.post('/gifts/:id/people/:userId/end-series', handle((req) => {
    const giftId = idOf(req.params.id);
    const userId = idOf(req.params.userId);
    if (!giftId || !userId) throw new offers.OfferError(404, 'NOT_FOUND', 'This person is not in this gift.');
    return offers.endGiftSeries(req.db, { actorId: req.user.id, giftId, userId });
}));

// ── The welcome voucher of new accounts (services/learnWelcome.js) ──
router.get('/welcome', handle((req) => welcomeVoucher.adminPage(req.db)));
router.put('/welcome', handle(async (req) => {
    await welcomeVoucher.saveConfig(req.db, req.body, req.user.id);
    return welcomeVoucher.adminPage(req.db);
}));
router.post('/welcome/end', sends, handle(async (req) => {
    const out = await welcomeVoucher.endGiven(req.db, req.user.id);
    return { ...(await welcomeVoucher.adminPage(req.db)), ended: out.ended };
}));

module.exports = router;
