/**
 * /api/learn/habits: the learner's learning emails, invitations and the AI
 * conversation partner (website accounts).
 *
 *   GET  /reminders/me             signed in: email choices
 *   PUT  /reminders/me             signed in: { reminders?, weekly?, tz? }
 *   GET  /reminders/token?t=       from an email link (signed token, no sign-in)
 *   POST /reminders/token          { t, reminders, weekly }
 *   POST /reminders/unsubscribe?t= one-click unsubscribe (RFC 8058) from mail apps
 *   GET  /referrals/me             signed in: invitation code, link and counts
 *   POST /referrals/claim          signed in, new account: { code }
 *   GET  /conversation/quota       signed in: replies left today
 *   POST /conversation             signed in: one reply of the partner
 *
 * Writes come from the website only, as JSON (siteWriteGuard), except the
 * one-click unsubscribe, which mail providers call directly: it only ever
 * turns emails OFF for the token's account.
 */
const express = require('express');
const rateLimit = require('express-rate-limit');
const { ipKeyGenerator } = require('express-rate-limit');
const site = require('../services/siteSession');
const reminders = require('../services/learnReminders');
const referrals = require('../services/learnReferrals');
const conversation = require('../services/learnConversation');
const { ensureHabitTables, setting } = require('../services/learnHabitsSchema');
const { getMode } = require('../services/learnMode');

const router = express.Router();

router.use((req, res, next) => {
    res.setHeader('Cache-Control', 'private, no-store');
    next();
});

const tokenLimit = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 60,
    keyGenerator: (req) => `ip:${ipKeyGenerator(req.ip)}`,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: { error: 'Too many requests.', code: 'TOO_MANY' },
});
const userLimit = (limit, windowMs = 60 * 1000) => rateLimit({
    windowMs,
    limit,
    keyGenerator: (req) => (req.siteUser ? `u:${req.siteUser.id}` : `ip:${ipKeyGenerator(req.ip)}`),
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: { error: 'Too many requests. Please wait a moment.', code: 'TOO_MANY' },
});

const prefsOut = (row, extra = {}) => ({
    reminders: row ? row.reminders !== false : true,
    weekly: row ? row.weekly !== false : true,
    tz: row?.tz || null,
    ...extra,
});

// ── One-click unsubscribe (before the write guard: mail apps send a plain form POST) ──

router.post('/reminders/unsubscribe', tokenLimit, express.urlencoded({ extended: false, limit: '2kb' }), async (req, res) => {
    const userId = reminders.userFromToken(req.query.t);
    if (userId) {
        try {
            await reminders.savePrefs(req.db, userId, { reminders: false, weekly: false });
        } catch (err) {
            console.error('[learn-habits] unsubscribe failed:', err.message);
            return res.status(500).type('text/plain').send('Please try again later.');
        }
    }
    // The same answer for every token (nothing to learn from it).
    return res.status(200).type('text/plain').send('You will not receive learning reminders any more.');
});

router.use(site.siteWriteGuard);

// ── Email choices from an email link (no sign-in) ──

router.get('/reminders/token', tokenLimit, async (req, res) => {
    const userId = reminders.userFromToken(req.query.t);
    if (!userId) return res.status(404).json({ error: 'This link is not valid.', code: 'INVALID' });
    try {
        await ensureHabitTables(req.db);
        const user = await req.db.get('SELECT id FROM users WHERE id = $1 AND is_active = TRUE', [userId]);
        if (!user) return res.status(404).json({ error: 'This link is not valid.', code: 'INVALID' });
        const row = await req.db.get('SELECT reminders, weekly, tz FROM learn_reminder_prefs WHERE user_id = $1', [userId]);
        return res.json(prefsOut(row, { enabled: (await setting(req.db, 'reminders', 'off')) === 'on' }));
    } catch (err) {
        console.error('[learn-habits] token prefs failed:', err.message);
        return res.status(500).json({ error: 'Please try again.', code: 'FAILED' });
    }
});

router.post('/reminders/token', tokenLimit, async (req, res) => {
    const userId = reminders.userFromToken(req.body?.t);
    if (!userId) return res.status(404).json({ error: 'This link is not valid.', code: 'INVALID' });
    const { reminders: r, weekly: w } = req.body || {};
    if (typeof r !== 'boolean' || typeof w !== 'boolean') return res.status(400).json({ error: 'Bad request.', code: 'BAD_REQUEST' });
    try {
        const user = await req.db.get('SELECT id FROM users WHERE id = $1 AND is_active = TRUE', [userId]);
        if (!user) return res.status(404).json({ error: 'This link is not valid.', code: 'INVALID' });
        await reminders.savePrefs(req.db, userId, { reminders: r, weekly: w });
        return res.json({ ok: true });
    } catch (err) {
        console.error('[learn-habits] token save failed:', err.message);
        return res.status(500).json({ error: 'Please try again.', code: 'FAILED' });
    }
});

// ── Signed-in learner ──

router.use(site.siteAuth({ required: true }));

router.get('/reminders/me', async (req, res) => {
    try {
        await ensureHabitTables(req.db);
        const row = await req.db.get('SELECT reminders, weekly, tz FROM learn_reminder_prefs WHERE user_id = $1', [req.siteUser.id]);
        return res.json(prefsOut(row, { enabled: (await setting(req.db, 'reminders', 'off')) === 'on' }));
    } catch (err) {
        console.error('[learn-habits] prefs failed:', err.message);
        return res.status(500).json({ error: 'Please try again.', code: 'FAILED' });
    }
});

router.put('/reminders/me', userLimit(20), async (req, res) => {
    const { reminders: r, weekly: w, tz } = req.body || {};
    if ((r !== undefined && typeof r !== 'boolean') || (w !== undefined && typeof w !== 'boolean') || (tz !== undefined && tz !== null && typeof tz !== 'string')) {
        return res.status(400).json({ error: 'Bad request.', code: 'BAD_REQUEST' });
    }
    try {
        const row = await reminders.savePrefs(req.db, req.siteUser.id, { reminders: r, weekly: w, tz: tz || undefined });
        return res.json(prefsOut(row, { enabled: (await setting(req.db, 'reminders', 'off')) === 'on' }));
    } catch (err) {
        console.error('[learn-habits] prefs save failed:', err.message);
        return res.status(500).json({ error: 'Please try again.', code: 'FAILED' });
    }
});

router.get('/referrals/me', userLimit(30), async (req, res) => {
    try {
        const s = await referrals.summary(req.db, req.siteUser.id);
        const base = String(process.env.LEARN_SITE_URL || process.env.FRONTEND_URL || 'https://www.learnfrenchwithnatives.com').replace(/\/+$/, '');
        const fr = req.siteUser.preferred_lang === 'fr';
        return res.json({
            ...s,
            link: `${base}${fr ? '/fr/apprendre/inscription/' : '/learn/sign-up/'}?ref=${s.code}`,
            mode: await getMode(req.db),
        });
    } catch (err) {
        console.error('[learn-habits] referral summary failed:', err.message);
        return res.status(500).json({ error: 'Please try again.', code: 'FAILED' });
    }
});

router.post('/referrals/claim', userLimit(5, 60 * 60 * 1000), async (req, res) => {
    try {
        await referrals.claim(req.db, req.siteUser, req.body?.code);
    } catch (err) {
        console.error('[learn-habits] referral claim failed:', err.message);
    }
    // Same answer whatever happened: codes and accounts cannot be probed.
    return res.json({ ok: true });
});

// The AI partner is disabled on the website: its routes do not exist.
router.use('/conversation', (req, res, next) => (conversation.AI_PARTNER_ENABLED ? next() : res.status(404).json({ error: 'Route not found' })));

router.get('/conversation/quota', async (req, res) => {
    try {
        return res.json(await conversation.quotaFor(req.db, req.siteUser, req.siteAccess));
    } catch (err) {
        console.error('[learn-habits] chat quota failed:', err.message);
        return res.status(500).json({ error: 'Please try again.', code: 'FAILED' });
    }
});

router.post('/conversation', userLimit(12), async (req, res) => {
    try {
        return res.json(await conversation.reply(req.db, req.siteUser, req.siteAccess, req.body));
    } catch (err) {
        const status = [400, 403, 429, 503].includes(err?.status) ? err.status : 500;
        if (status === 500) console.error('[learn-habits] conversation failed:', err.message);
        return res.status(status).json({ error: status === 429 ? 'Daily limit reached.' : 'Not available right now.', code: err?.code || 'FAILED' });
    }
});

module.exports = router;
