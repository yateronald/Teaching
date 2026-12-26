/**
 * The exam series of Practice: the paper, one answer checked (training), the paper handed in.
 *
 * Access is checked on every request, exactly as for the other locked practice (learnContent.js).
 * The answers never travel with the paper: the marking is done here.
 */
const express = require('express');
const rateLimit = require('express-rate-limit');
const { ipKeyGenerator } = require('express-rate-limit');
const site = require('../services/siteSession');
const { reaches } = require('../services/learnAccess');
const { getMode } = require('../services/learnMode');
const papers = require('../services/examPapers');

const router = express.Router();
const LANGUAGES = new Set(['en', 'fr', 'hi', 'pa']);
const MAX_TEXT = 6000;

const perHour = (limit, error) => rateLimit({
    windowMs: 60 * 60 * 1000,
    limit,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    keyGenerator: (req) => (req.siteUser ? `u:${req.siteUser.id}` : `ip:${ipKeyGenerator(req.ip)}`),
    message: { error, code: 'TOO_MANY' },
});
const opened = perHour(80, 'You have opened a lot of exam series in a short time. Please wait a little and try again.');
const answered = perHour(900, 'Too many requests. Please wait a moment.');
const handedIn = perHour(60, 'You have handed in a lot of papers in a short time. Please wait a little and try again.');

/** Finds the paper and makes sure this account may open it. */
async function withPaper(req, res, next) {
    res.setHeader('Cache-Control', 'private, no-store');
    res.setHeader('Vary', 'Cookie');
    let paper;
    try {
        paper = papers.readPaper(String(req.params.id || ''));
    } catch (err) {
        console.error(`[learn-series] ${req.params.id} unreadable:`, err.message);
        return res.status(503).json({ error: 'Please try again in a moment.', code: 'UNAVAILABLE' });
    }
    if (!paper) return res.status(404).json({ error: 'Not found', code: 'NOT_FOUND' });
    const mode = await getMode(req.db, { fresh: true });
    const needed = paper.tier || 'premium';
    if (!reaches(mode === 'free' ? 'premium' : req.siteAccess.level, needed)) {
        if (!req.siteUser) return res.status(401).json({ error: 'Please sign in.', code: 'SIGN_IN', needed });
        return res.status(403).json({ error: 'This activity is part of Premium.', code: 'PREMIUM', needed });
    }
    req.paper = paper;
    const asked = req.method === 'GET' ? req.query.language : req.body?.language;
    req.reader = LANGUAGES.has(asked) ? asked : 'en';
    return next();
}

const refuse = (res) => res.status(400).json({ error: 'Invalid request', code: 'INVALID' });

router.get('/:id', site.siteAuth(), opened, withPaper, (req, res) => {
    if (req.siteUser) {
        req.db.run('INSERT INTO learn_content_log (user_id, item) VALUES ($1, $2)', [req.siteUser.id, `exam:${req.paper.id}`])
            .catch(err => console.error('[learn-series] log failed:', err.message));
    }
    return res.json({ paper: papers.publicPaper(req.paper) });
});

/** Training: one question, corrected at once. */
router.post('/:id/check', site.siteWriteGuard, site.siteAuth(), answered, withPaper, (req, res) => {
    const result = papers.checkOne(req.paper, req.body?.no, req.body?.pick, req.reader);
    return result ? res.json(result) : refuse(res);
});

/** The paper handed in: the marks and the corrections. `only`: the questions taken again. */
router.post('/:id/submit', site.siteWriteGuard, site.siteAuth(), handedIn, withPaper, (req, res) => {
    const body = req.body || {};
    if (req.paper.skill === 'dictation') {
        if (typeof body.text !== 'string' || body.text.length > MAX_TEXT) return refuse(res);
        return res.json(papers.markText(req.paper, body.text, req.reader));
    }
    const picks = papers.readPicks(req.paper, body.picks);
    if (!picks) return refuse(res);
    let only = null;
    if (body.only !== undefined) {
        if (!Array.isArray(body.only) || !body.only.length || body.only.length > 100 || body.only.some(n => !Number.isInteger(n))) return refuse(res);
        only = new Set(body.only);
    }
    return res.json(papers.markPaper(req.paper, picks, { language: req.reader, only }));
});

module.exports = router;
