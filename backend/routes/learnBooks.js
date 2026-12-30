/**
 * /api/learn/books: what a signed-in learner does in the interactive books.
 *
 *   GET /        every book opened: its figures, the time by day (« Book progress »)
 *   GET /:book   what was left in one book: ribbon, answers, texts
 *   PUT /:book   { entries, summary?, time? }: what changed on this device
 *
 * A visitor's reading stays in their browser. So does everyone's until migration
 * 060 has been run: the answer is then 503 NOT_READY, and the books go on working.
 */
const express = require('express');
const rateLimit = require('express-rate-limit');
const site = require('../services/siteSession');
const books = require('../services/learnBooks');

const router = express.Router();
router.use(site.siteWriteGuard, (req, res, next) => {
    res.setHeader('Cache-Control', 'private, no-store');
    next();
});
router.use(site.siteAuth({ required: true }));

const limit = rateLimit({
    windowMs: 60 * 1000,
    limit: 120,
    keyGenerator: req => String(req.siteUser.id),
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: { error: 'Too many requests. Please wait a moment.', code: 'TOO_MANY' },
});
router.use(limit);

router.param('book', (req, res, next, book) => (books.BOOK_ID.test(book) ? next() : res.status(404).json({ error: 'No such book.', code: 'NOT_FOUND' })));

const answer = work => async (req, res) => {
    try {
        if (!(await books.hasTables(req.db))) return res.status(503).json({ error: 'Not available yet.', code: 'NOT_READY' });
        return res.json(await work(req));
    } catch (err) {
        if (err instanceof books.BookError) return res.status(err.status).json({ error: err.message, code: err.code });
        console.error('[learn-books] failed:', err.message);
        return res.status(err.status === 503 ? 503 : 500).json({ error: 'Please try again.', code: 'FAILED' });
    }
};

router.get('/', answer(req => books.overview(req.db, req.siteUser.id)));
router.get('/:book', answer(req => books.read(req.db, req.siteUser.id, req.params.book)));
router.put('/:book', answer(req => books.save(req.db, req.siteUser.id, req.params.book, req.body)));

module.exports = router;
