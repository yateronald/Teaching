/**
 * /api/learn/points: the learner's side of the points program (website accounts).
 *
 *   POST /visit       { code }  an invitation link was opened (no sign-in; counted
 *                               once per network per day, nothing stored about the visitor);
 *                               answers the welcome points of the invited friend
 *   GET  /summary               signed in: balance and points on hold (the header badge)
 *   GET  /me                    signed in: everything for the "My points" page
 *   POST /redeem      { reward } signed in: exchange points for Premium days
 *
 * Amounts are always decided by the server (services/learnPoints.js).
 * Writes come from the website only, as JSON (siteWriteGuard).
 */
const express = require('express');
const rateLimit = require('express-rate-limit');
const { ipKeyGenerator } = require('express-rate-limit');
const site = require('../services/siteSession');
const points = require('../services/learnPoints');
const referrals = require('../services/learnReferrals');
const { getPolicy, pointsPerDay } = require('../services/learnPointsPolicy');
const { ensurePointsTables } = require('../services/learnPointsSchema');
const { getMode } = require('../services/learnMode');

const router = express.Router();

router.use((req, res, next) => {
    res.setHeader('Cache-Control', 'private, no-store');
    next();
});

const limit = (max, windowMs = 60 * 1000) => rateLimit({
    windowMs,
    limit: max,
    keyGenerator: (req) => (req.siteUser ? `u:${req.siteUser.id}` : `ip:${ipKeyGenerator(req.ip)}`),
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: { error: 'Too many requests. Please wait a moment.', code: 'TOO_MANY' },
});

router.use(site.siteWriteGuard);

router.post('/visit', limit(30, 60 * 60 * 1000), async (req, res) => {
    let welcome = 0;
    try {
        await referrals.countVisit(req.db, req.body?.code, req.ip);
        // What the invited friend may receive, for the invitation banner.
        const policy = await getPolicy(req.db);
        welcome = policy.enabled ? policy.invite.welcome : 0;
    } catch (err) {
        console.error('[learn-points] visit failed:', err.message);
    }
    return res.json({ ok: true, welcome });
});

router.use(site.siteAuth({ required: true }));

/** "Aïcha K." from a first and last name. */
const shortName = (first, last) => {
    const f = String(first || '').trim();
    const l = String(last || '').trim();
    return (f ? `${f}${l ? ` ${l[0].toUpperCase()}.` : ''}` : 'A friend').slice(0, 40);
};

/** What learners may know of the rules (no review thresholds). */
function publicPolicy(p) {
    return {
        enabled: p.enabled,
        invite: p.invite,
        qualify: { lessons: p.qualify.lessons, days: p.qualify.days, minutes: p.qualify.minutes },
        paid: p.paid,
        renewal: p.renewal,
        bonuses: p.bonuses,
        premiumMultiplier: p.premiumMultiplier,
        learning: p.learning,
        holdDays: p.holdDays,
        paymentHoldDays: p.paymentHoldDays,
        inviteMonthlyCap: p.inviteMonthlyCap,
        expiryMonths: p.expiryMonths,
        shop: { tier: p.shop.tier, maxDaysPerYear: p.shop.maxDaysPerYear, rewards: p.shop.rewards.filter(r => r.active) },
    };
}

async function wallet(db, userId) {
    const w = await db.get('SELECT balance, frozen FROM learn_points_wallets WHERE user_id = $1', [userId]);
    const t = await db.get(
        `SELECT COALESCE(SUM(delta) FILTER (WHERE status IN ('pending', 'review') AND delta > 0), 0)::int AS pending,
                COALESCE(SUM(delta) FILTER (WHERE status = 'available' AND delta > 0 AND kind NOT IN ('redeem_refund')), 0)::int AS earned,
                COALESCE(-SUM(delta) FILTER (WHERE status = 'available' AND kind = 'redeem'), 0)::int AS spent
           FROM learn_points_ledger WHERE user_id = $1`, [userId]);
    return {
        balance: Number(w?.balance) || 0,
        frozen: !!w?.frozen,
        pending: t?.pending || 0,
        earned: t?.earned || 0,
        spent: t?.spent || 0,
    };
}

router.get('/summary', limit(60), async (req, res) => {
    try {
        await ensurePointsTables(req.db);
        const policy = await getPolicy(req.db);
        if (!policy.enabled) return res.json({ enabled: false, balance: 0, pending: 0 });
        const w = await wallet(req.db, req.siteUser.id);
        return res.json({ enabled: true, balance: w.balance, pending: w.pending, earned: w.earned });
    } catch (err) {
        console.error('[learn-points] summary failed:', err.message);
        return res.status(500).json({ error: 'Please try again.', code: 'FAILED' });
    }
});

router.get('/me', limit(30), async (req, res) => {
    const db = req.db;
    const me = req.siteUser;
    try {
        await ensurePointsTables(db);
        const policy = await getPolicy(db);
        const [w, shop, usedDays, mode, invite, multiplier] = await Promise.all([
            wallet(db, me.id),
            points.shopState(db, policy),
            points.redeemedDays(db, me.id),
            getMode(db),
            referrals.summary(db, me.id),
            points.isPremiumMember(db, me.id),
        ]);
        const friends = await db.all(
            `SELECT r.id, r.created_at, r.status, r.signup_at, r.lessons_at, r.module_at, r.paid_at,
                    (r.flag IS NOT NULL AND r.reviewed_at IS NULL) AS checking,
                    u.first_name, u.last_name,
                    COALESCE((SELECT SUM(delta) FROM learn_points_ledger l
                               WHERE l.referral_id = r.id AND l.user_id = $1 AND l.status <> 'cancelled'), 0)::int AS points
               FROM learn_referrals r JOIN users u ON u.id = r.referred_id
              WHERE r.referrer_id = $1 ORDER BY r.created_at DESC LIMIT 100`, [me.id]);
        const invitedBy = await db.get(
            `SELECT r.id, r.status, r.lessons_at, u.first_name, u.last_name FROM learn_referrals r JOIN users u ON u.id = r.referrer_id
              WHERE r.referred_id = $1`, [me.id]);
        const history = await db.all(
            `SELECT l.id, l.delta, l.kind, l.status, l.days, l.created_at, l.available_at, l.settled_at,
                    CASE WHEN l.kind IN ('adjust', 'reversal', 'expiry', 'redeem_refund') THEN l.note END AS note,
                    f.first_name AS f_first, f.last_name AS f_last
               FROM learn_points_ledger l LEFT JOIN users f ON f.id = l.friend_id
              WHERE l.user_id = $1 ORDER BY l.created_at DESC, l.id DESC LIMIT 80`, [me.id]);
        const qualified = friends.filter(f => f.lessons_at && f.status !== 'rejected').length;
        const perDay = pointsPerDay(policy);
        return res.json({
            enabled: policy.enabled,
            policy: publicPolicy(policy),
            wallet: w,
            multiplierActive: multiplier,
            level: { qualified, thresholds: policy.bonuses.map(b => b.friends) },
            invite: { code: invite.code, link: referrals.linkFor(invite.code, me.preferred_lang === 'fr' ? 'fr' : 'en'), invited: invite.invited, qualified: invite.qualified, clicks: invite.clicks },
            friends: friends.map(f => ({
                id: f.id,
                name: shortName(f.first_name, f.last_name),
                joinedAt: f.created_at,
                status: f.status,
                checking: !!f.checking,
                steps: { signup: !!f.signup_at, lessons: !!f.lessons_at, module: !!f.module_at, paid: !!f.paid_at },
                points: f.points,
            })),
            invitedBy: invitedBy ? { name: shortName(invitedBy.first_name, invitedBy.last_name), qualified: !!invitedBy.lessons_at && invitedBy.status !== 'rejected' } : null,
            history: history.map(h => ({
                id: Number(h.id),
                delta: h.delta,
                kind: h.kind,
                status: h.status,
                days: h.days,
                createdAt: h.created_at,
                availableAt: h.available_at,
                note: h.note || null,
                friend: h.f_first ? shortName(h.f_first, h.f_last) : null,
            })),
            shop: { open: shop.open, reason: shop.reason, usedDays, perDay },
            mode,
            staff: !!req.siteAccess?.staff,
        });
    } catch (err) {
        console.error('[learn-points] me failed:', err.message);
        return res.status(500).json({ error: 'Please try again.', code: 'FAILED' });
    }
});

router.post('/redeem', limit(6), async (req, res) => {
    const reward = typeof req.body?.reward === 'string' ? req.body.reward.slice(0, 24) : '';
    try {
        const out = await points.redeem(req.db, req.siteUser, req.siteAccess, reward);
        return res.json({ ok: true, ...out });
    } catch (err) {
        const status = [400, 403, 409, 503].includes(err?.status) ? err.status : 500;
        if (status === 500) console.error('[learn-points] redeem failed:', err.message);
        return res.status(status).json({ error: 'The exchange did not go through.', code: err?.code || 'FAILED', ...(err?.left !== undefined ? { left: err.left } : {}) });
    }
});

module.exports = router;
