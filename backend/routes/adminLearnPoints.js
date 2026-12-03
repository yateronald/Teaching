/**
 * /api/admin/learn-points: the points program for administrators (anyone
 * else gets "not found", like /api/admin/learners).
 *
 *   GET  /overview                     totals, funnel, outstanding points, integrity, top ambassadors
 *   GET  /policy                       rules in force, defaults, version history
 *   PUT  /policy                       { policy, note } save a new version
 *   POST /policy/restore/:id           { note } make an older version the rules in force
 *   GET  /wallets?q=&sort=&page=       people in the program
 *   GET  /summary?ids=1,2,3            balance, on hold, earned, friends (People list)
 *   GET  /learners/:id                 one person: wallet, history, friends, inviter
 *   POST /learners/:id/adjust          { points, reason }
 *   POST /learners/:id/freeze          { frozen, reason }
 *   GET  /review                       invitations held for review
 *   POST /referrals/:id/approve
 *   POST /referrals/:id/reject         { reason, takeBack }
 *   POST /entries/:id/:action          approve | release | cancel | reverse, { note }
 *   POST /run                          process the program now
 *
 * Every change is written to the access history with the administrator's id.
 */
const express = require('express');
const { authenticateToken } = require('../middleware/auth');
const points = require('../services/learnPoints');
const policyStore = require('../services/learnPointsPolicy');
const { ensurePointsTables } = require('../services/learnPointsSchema');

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
router.use(async (req, res, next) => {
    try { await ensurePointsTables(req.db); next(); } catch (err) {
        console.error('[admin-points] tables not ready:', err.message);
        res.status(500).json({ error: 'The points program is not ready on this server.' });
    }
});

const idOf = (v) => (/^\d{1,10}$/.test(String(v)) ? Number(v) : null);
const text = (v, max = 200) => (typeof v === 'string' ? v.replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, max) : '');
const fullName = (first, last) => `${first || ''} ${last || ''}`.trim();
const handle = (label) => (err, res) => {
    console.error(`[admin-points] ${label} failed:`, err.message);
    return res.status(500).json({ error: 'Something went wrong. Please try again.' });
};

// ── Overview ──

router.get('/overview', async (req, res) => {
    const db = req.db;
    try {
        const policy = await policyStore.getPolicy(db);
        const totals = await db.get(
            `SELECT COALESCE(SUM(delta) FILTER (WHERE status = 'available' AND delta > 0 AND kind NOT IN ('redeem_refund')), 0)::bigint AS earned,
                    COALESCE(SUM(delta) FILTER (WHERE status = 'pending' AND delta > 0), 0)::bigint AS pending,
                    COALESCE(SUM(delta) FILTER (WHERE status = 'review' AND delta > 0), 0)::bigint AS review,
                    COALESCE(-SUM(delta) FILTER (WHERE status = 'available' AND kind = 'redeem'), 0)::bigint AS spent,
                    COALESCE(SUM(days) FILTER (WHERE status = 'available' AND kind = 'redeem'), 0)::bigint AS days_given,
                    COUNT(*) FILTER (WHERE status = 'available' AND kind = 'redeem')::int AS exchanges,
                    COALESCE(-SUM(delta) FILTER (WHERE status = 'available' AND kind IN ('reversal', 'expiry')), 0)::bigint AS taken_back
               FROM learn_points_ledger`);
        const wallets = await db.get(
            `SELECT COALESCE(SUM(balance) FILTER (WHERE balance > 0), 0)::bigint AS outstanding,
                    COUNT(*) FILTER (WHERE balance > 0)::int AS holders,
                    COUNT(*) FILTER (WHERE balance < 0)::int AS negative,
                    COUNT(*) FILTER (WHERE frozen)::int AS frozen
               FROM learn_points_wallets`);
        const integrity = await db.get(
            `SELECT COUNT(*)::int AS mismatches FROM (
                SELECT u.user_id FROM (SELECT user_id FROM learn_points_wallets UNION SELECT DISTINCT user_id FROM learn_points_ledger WHERE status = 'available') u
                  LEFT JOIN learn_points_wallets w ON w.user_id = u.user_id
                  LEFT JOIN (SELECT user_id, SUM(delta)::bigint AS s FROM learn_points_ledger WHERE status = 'available' GROUP BY user_id) l ON l.user_id = u.user_id
                 WHERE COALESCE(w.balance, 0) <> COALESCE(l.s, 0)) x`);
        const funnel = await db.get(
            `SELECT (SELECT COALESCE(SUM(clicks), 0)::int FROM learn_referral_codes) AS clicks,
                    (SELECT COUNT(*)::int FROM learn_referral_codes) AS links,
                    COUNT(*)::int AS invited,
                    COUNT(*) FILTER (WHERE signup_at IS NOT NULL)::int AS verified,
                    COUNT(*) FILTER (WHERE lessons_at IS NOT NULL AND status <> 'rejected')::int AS learning,
                    COUNT(*) FILTER (WHERE module_at IS NOT NULL AND status <> 'rejected')::int AS module,
                    COUNT(*) FILTER (WHERE paid_at IS NOT NULL AND status <> 'rejected')::int AS paid,
                    COUNT(*) FILTER (WHERE status = 'rejected')::int AS rejected,
                    COUNT(*) FILTER (WHERE flag IS NOT NULL AND reviewed_at IS NULL AND status <> 'rejected')::int AS to_review
               FROM learn_referrals`);
        const byKind = await db.all(
            `SELECT kind, COALESCE(SUM(delta), 0)::bigint AS points, COUNT(*)::int AS n
               FROM learn_points_ledger WHERE status <> 'cancelled' AND created_at > now() - INTERVAL '30 days'
              GROUP BY kind ORDER BY ABS(COALESCE(SUM(delta), 0)) DESC`);
        const top = await db.all(
            `SELECT u.id, u.first_name, u.last_name, u.email,
                    COUNT(r.id)::int AS invited,
                    COUNT(r.id) FILTER (WHERE r.lessons_at IS NOT NULL AND r.status <> 'rejected')::int AS learning,
                    COUNT(r.id) FILTER (WHERE r.paid_at IS NOT NULL AND r.status <> 'rejected')::int AS paid,
                    COALESCE(MAX(w.balance), 0)::int AS balance
               FROM learn_referrals r JOIN users u ON u.id = r.referrer_id
               LEFT JOIN learn_points_wallets w ON w.user_id = u.id
              GROUP BY u.id ORDER BY learning DESC, paid DESC, invited DESC LIMIT 20`);
        const recent = await db.all(
            `SELECT l.id, l.user_id, l.delta, l.kind, l.status, l.created_at, u.first_name, u.last_name, u.email
               FROM learn_points_ledger l JOIN users u ON u.id = l.user_id
              ORDER BY l.created_at DESC, l.id DESC LIMIT 25`);
        const perDay = policyStore.pointsPerDay(policy);
        return res.json({
            policy: { id: policy.id, enabled: policy.enabled, shopMode: policy.shop.mode },
            shop: await points.shopState(db, policy),
            totals: Object.fromEntries(Object.entries(totals || {}).map(([k, v]) => [k, Number(v) || 0])),
            wallets: Object.fromEntries(Object.entries(wallets || {}).map(([k, v]) => [k, Number(v) || 0])),
            owedDays: perDay ? Math.floor((Number(wallets?.outstanding) || 0) / perDay) : null,
            integrity: { ok: (integrity?.mismatches || 0) === 0, mismatches: integrity?.mismatches || 0 },
            funnel,
            byKind: byKind.map(k => ({ kind: k.kind, points: Number(k.points), n: k.n })),
            top: top.map(t => ({ id: t.id, name: fullName(t.first_name, t.last_name), email: t.email, invited: t.invited, learning: t.learning, paid: t.paid, balance: t.balance })),
            recent: recent.map(r => ({ id: Number(r.id), userId: r.user_id, name: fullName(r.first_name, r.last_name), email: r.email, delta: r.delta, kind: r.kind, status: r.status, createdAt: r.created_at })),
        });
    } catch (err) { return handle('overview')(err, res); }
});

// ── Policy ──

router.get('/policy', async (req, res) => {
    try {
        const cur = await policyStore.current(req.db, { fresh: true });
        const list = await policyStore.versions(req.db, 30);
        return res.json({
            id: cur.id,
            policy: cur.policy,
            createdAt: cur.created_at,
            defaults: policyStore.sanitize(policyStore.DEFAULT_POLICY),
            versions: list.map((v, i) => ({
                id: v.id,
                note: v.note,
                createdAt: v.created_at,
                by: v.by_name,
                changed: list[i + 1] ? policyStore.changedPaths(policyStore.sanitize(list[i + 1].policy), policyStore.sanitize(v.policy)) : [],
                policy: policyStore.sanitize(v.policy),
            })),
        });
    } catch (err) { return handle('policy')(err, res); }
});

router.put('/policy', async (req, res) => {
    const input = req.body?.policy;
    if (!input || typeof input !== 'object' || Array.isArray(input)) return res.status(400).json({ error: 'Send the rules as { policy }.' });
    try {
        const saved = await policyStore.savePolicy(req.db, input, { note: text(req.body?.note), actorId: req.user.id });
        return res.json({ id: saved.id, policy: saved.policy, changed: saved.changed });
    } catch (err) { return handle('policy save')(err, res); }
});

router.post('/policy/restore/:id', async (req, res) => {
    const id = idOf(req.params.id);
    if (!id) return res.status(400).json({ error: 'Bad version.' });
    try {
        const row = await req.db.get('SELECT policy FROM learn_points_policy WHERE id = $1', [id]);
        if (!row) return res.status(404).json({ error: 'This version does not exist.' });
        const saved = await policyStore.savePolicy(req.db, row.policy, { note: text(req.body?.note) || `Restored version ${id}`, actorId: req.user.id });
        return res.json({ id: saved.id, policy: saved.policy, changed: saved.changed });
    } catch (err) { return handle('policy restore')(err, res); }
});

// ── People ──

const SORTS = {
    balance: 'balance DESC, earned DESC',
    earned: 'earned DESC, balance DESC',
    pending: 'pending DESC, balance DESC',
    invited: 'invited DESC, learning DESC',
    recent: 'last_at DESC NULLS LAST',
};

router.get('/wallets', async (req, res) => {
    const q = text(req.query.q, 80).toLowerCase();
    const sort = SORTS[req.query.sort] ? req.query.sort : 'balance';
    const lim = Math.min(100, Math.max(10, Number(req.query.limit) || 25));
    const page = Math.max(1, Number(req.query.page) || 1);
    const onlyFrozen = req.query.frozen === '1';
    try {
        const params = [];
        let where = `(w.user_id IS NOT NULL OR l.user_id IS NOT NULL OR rf.referrer_id IS NOT NULL)`;
        if (q) {
            params.push(`%${q.replace(/[%_\\]/g, (c) => `\\${c}`)}%`);
            where += ` AND (LOWER(u.email) LIKE $${params.length} OR LOWER(COALESCE(u.first_name, '') || ' ' || COALESCE(u.last_name, '')) LIKE $${params.length})`;
        }
        if (onlyFrozen) where += ' AND w.frozen';
        const base = `
            FROM users u
            LEFT JOIN learn_points_wallets w ON w.user_id = u.id
            LEFT JOIN (SELECT user_id,
                              SUM(delta) FILTER (WHERE status IN ('pending', 'review') AND delta > 0) AS pending,
                              SUM(delta) FILTER (WHERE status = 'available' AND delta > 0 AND kind <> 'redeem_refund') AS earned,
                              -SUM(delta) FILTER (WHERE status = 'available' AND kind = 'redeem') AS spent,
                              MAX(created_at) AS last_at
                         FROM learn_points_ledger GROUP BY user_id) l ON l.user_id = u.id
            LEFT JOIN (SELECT referrer_id, COUNT(*) AS invited,
                              COUNT(*) FILTER (WHERE lessons_at IS NOT NULL AND status <> 'rejected') AS learning,
                              COUNT(*) FILTER (WHERE paid_at IS NOT NULL AND status <> 'rejected') AS paid
                         FROM learn_referrals GROUP BY referrer_id) rf ON rf.referrer_id = u.id
            WHERE ${where}`;
        const total = await req.db.get(`SELECT COUNT(*)::int AS n ${base}`, params);
        params.push(lim, (page - 1) * lim);
        const rows = await req.db.all(
            `SELECT u.id, u.first_name, u.last_name, u.email, u.role, u.is_active,
                    COALESCE(w.balance, 0)::int AS balance, COALESCE(w.frozen, FALSE) AS frozen,
                    COALESCE(l.pending, 0)::int AS pending, COALESCE(l.earned, 0)::int AS earned, COALESCE(l.spent, 0)::int AS spent,
                    l.last_at, COALESCE(rf.invited, 0)::int AS invited, COALESCE(rf.learning, 0)::int AS learning, COALESCE(rf.paid, 0)::int AS paid
               ${base}
              ORDER BY ${SORTS[sort]}, u.id DESC
              LIMIT $${params.length - 1} OFFSET $${params.length}`, params);
        return res.json({
            total: total?.n || 0, page, limit: lim,
            rows: rows.map(r => ({ ...r, name: fullName(r.first_name, r.last_name) })),
        });
    } catch (err) { return handle('wallets')(err, res); }
});

router.get('/summary', async (req, res) => {
    const ids = String(req.query.ids || '').split(',').map(idOf).filter(Boolean).slice(0, 200);
    if (!ids.length) return res.json({ people: {} });
    try {
        const rows = await req.db.all(
            `SELECT u.id,
                    COALESCE((SELECT balance FROM learn_points_wallets w WHERE w.user_id = u.id), 0)::int AS balance,
                    COALESCE((SELECT SUM(delta) FROM learn_points_ledger l WHERE l.user_id = u.id AND l.status IN ('pending', 'review') AND l.delta > 0), 0)::int AS pending,
                    COALESCE((SELECT SUM(delta) FROM learn_points_ledger l WHERE l.user_id = u.id AND l.status = 'available' AND l.delta > 0 AND l.kind <> 'redeem_refund'), 0)::int AS earned,
                    (SELECT COUNT(*) FROM learn_referrals r WHERE r.referrer_id = u.id)::int AS invited,
                    (SELECT COUNT(*) FROM learn_referrals r WHERE r.referrer_id = u.id AND r.lessons_at IS NOT NULL AND r.status <> 'rejected')::int AS learning,
                    COALESCE((SELECT frozen FROM learn_points_wallets w WHERE w.user_id = u.id), FALSE) AS frozen
               FROM users u WHERE u.id = ANY($1::int[])`, [ids]);
        return res.json({ people: Object.fromEntries(rows.map(r => [r.id, { balance: r.balance, pending: r.pending, earned: r.earned, invited: r.invited, learning: r.learning, frozen: r.frozen }])) });
    } catch (err) { return handle('summary')(err, res); }
});

router.get('/learners/:id', async (req, res) => {
    const id = idOf(req.params.id);
    if (!id) return res.status(400).json({ error: 'Bad id.' });
    const db = req.db;
    try {
        const user = await db.get('SELECT id, first_name, last_name, email, role, is_active, created_at FROM users WHERE id = $1', [id]);
        if (!user) return res.status(404).json({ error: 'This person does not exist.' });
        const wallet = await db.get('SELECT balance, frozen, frozen_reason, frozen_at FROM learn_points_wallets WHERE user_id = $1', [id]);
        const totals = await db.get(
            `SELECT COALESCE(SUM(delta) FILTER (WHERE status = 'pending' AND delta > 0), 0)::int AS pending,
                    COALESCE(SUM(delta) FILTER (WHERE status = 'review' AND delta > 0), 0)::int AS review,
                    COALESCE(SUM(delta) FILTER (WHERE status = 'available' AND delta > 0 AND kind <> 'redeem_refund'), 0)::int AS earned,
                    COALESCE(-SUM(delta) FILTER (WHERE status = 'available' AND kind = 'redeem'), 0)::int AS spent,
                    COALESCE(SUM(days) FILTER (WHERE status = 'available' AND kind = 'redeem'), 0)::int AS days,
                    COALESCE(SUM(delta) FILTER (WHERE status = 'available'), 0)::int AS ledger_balance
               FROM learn_points_ledger WHERE user_id = $1`, [id]);
        const entries = await db.all(
            `SELECT l.id, l.delta, l.kind, l.status, l.event_key, l.referral_id, l.ref_id, l.days, l.note, l.created_at, l.available_at, l.settled_at, l.closed_at,
                    f.id AS friend_id, f.first_name AS f_first, f.last_name AS f_last, f.email AS f_email,
                    a.first_name AS a_first, a.last_name AS a_last
               FROM learn_points_ledger l
               LEFT JOIN users f ON f.id = l.friend_id
               LEFT JOIN users a ON a.id = l.actor_id
              WHERE l.user_id = $1 ORDER BY l.created_at DESC, l.id DESC LIMIT 300`, [id]);
        const friends = await db.all(
            `SELECT r.id, r.status, r.note, r.created_at, r.signup_at, r.lessons_at, r.module_at, r.paid_at, r.flag, r.flagged_at, r.reviewed_at,
                    u.id AS friend_id, u.first_name, u.last_name, u.email, u.is_active,
                    COALESCE((SELECT SUM(delta) FROM learn_points_ledger l WHERE l.referral_id = r.id AND l.user_id = $1 AND l.status <> 'cancelled'), 0)::int AS points
               FROM learn_referrals r JOIN users u ON u.id = r.referred_id
              WHERE r.referrer_id = $1 ORDER BY r.created_at DESC LIMIT 200`, [id]);
        const invitedBy = await db.get(
            `SELECT r.id, r.status, r.created_at, r.flag, r.reviewed_at, u.id AS user_id, u.first_name, u.last_name, u.email
               FROM learn_referrals r JOIN users u ON u.id = r.referrer_id WHERE r.referred_id = $1`, [id]);
        const code = await db.get('SELECT code, clicks, created_at FROM learn_referral_codes WHERE user_id = $1', [id]);
        const balance = Number(wallet?.balance) || 0;
        return res.json({
            user: { ...user, name: fullName(user.first_name, user.last_name) },
            wallet: { balance, frozen: !!wallet?.frozen, frozenReason: wallet?.frozen_reason || null, frozenAt: wallet?.frozen_at || null },
            totals,
            integrity: { ok: (totals?.ledger_balance || 0) === balance },
            code: code ? { code: code.code, clicks: code.clicks, createdAt: code.created_at } : null,
            invitedBy: invitedBy ? { referralId: invitedBy.id, userId: invitedBy.user_id, name: fullName(invitedBy.first_name, invitedBy.last_name), email: invitedBy.email, status: invitedBy.status, flag: invitedBy.flag, reviewed: !!invitedBy.reviewed_at, createdAt: invitedBy.created_at } : null,
            friends: friends.map(f => ({
                referralId: f.id, userId: f.friend_id, name: fullName(f.first_name, f.last_name), email: f.email, active: f.is_active,
                status: f.status, note: f.note, createdAt: f.created_at, flag: f.flag, flaggedAt: f.flagged_at, reviewed: !!f.reviewed_at,
                steps: { signup: f.signup_at, lessons: f.lessons_at, module: f.module_at, paid: f.paid_at }, points: f.points,
            })),
            entries: entries.map(e => ({
                id: Number(e.id), delta: e.delta, kind: e.kind, status: e.status, referralId: e.referral_id, refId: e.ref_id ? Number(e.ref_id) : null,
                days: e.days, note: e.note, createdAt: e.created_at, availableAt: e.available_at, settledAt: e.settled_at, closedAt: e.closed_at,
                friend: e.friend_id ? { id: e.friend_id, name: fullName(e.f_first, e.f_last), email: e.f_email } : null,
                by: e.a_first || e.a_last ? fullName(e.a_first, e.a_last) : null,
            })),
        });
    } catch (err) { return handle('learner')(err, res); }
});

router.post('/learners/:id/adjust', async (req, res) => {
    const id = idOf(req.params.id);
    const delta = Number(req.body?.points);
    const reason = text(req.body?.reason);
    if (!id || !Number.isInteger(delta) || delta === 0 || Math.abs(delta) > 100000) return res.status(400).json({ error: 'Points must be a whole number between -100,000 and 100,000, not 0.' });
    if (reason.length < 4) return res.status(400).json({ error: 'Write a reason (the learner sees it in their history).' });
    try {
        const user = await req.db.get('SELECT id FROM users WHERE id = $1', [id]);
        if (!user) return res.status(404).json({ error: 'This person does not exist.' });
        const row = await points.adjust(req.db, { userId: id, delta, reason, actorId: req.user.id });
        return res.json({ ok: true, balance: row?.balance ?? null });
    } catch (err) { return handle('adjust')(err, res); }
});

router.post('/learners/:id/freeze', async (req, res) => {
    const id = idOf(req.params.id);
    const frozen = req.body?.frozen;
    const reason = text(req.body?.reason);
    if (!id || typeof frozen !== 'boolean') return res.status(400).json({ error: 'Bad request.' });
    if (frozen && reason.length < 4) return res.status(400).json({ error: 'Write why the points are frozen.' });
    try {
        await points.setFrozen(req.db, { userId: id, frozen, reason, actorId: req.user.id });
        return res.json({ ok: true });
    } catch (err) { return handle('freeze')(err, res); }
});

// ── Review queue and actions ──

router.get('/review', async (req, res) => {
    try {
        const rows = await req.db.all(
            `SELECT r.id, r.flag, r.flagged_at, r.created_at, r.lessons_at, r.module_at, r.paid_at,
                    a.id AS a_id, a.first_name AS a_first, a.last_name AS a_last, a.email AS a_email,
                    f.id AS f_id, f.first_name AS f_first, f.last_name AS f_last, f.email AS f_email, f.created_at AS f_created,
                    COALESCE((SELECT SUM(delta) FROM learn_points_ledger l WHERE l.referral_id = r.id AND l.status = 'review'), 0)::int AS held,
                    (SELECT COUNT(*) FROM learn_referrals x WHERE x.referrer_id = r.referrer_id)::int AS inviter_total
               FROM learn_referrals r
               JOIN users a ON a.id = r.referrer_id
               JOIN users f ON f.id = r.referred_id
              WHERE r.flag IS NOT NULL AND r.reviewed_at IS NULL AND r.status <> 'rejected'
              ORDER BY r.flagged_at DESC NULLS LAST LIMIT 200`);
        return res.json({
            rows: rows.map(r => ({
                referralId: r.id, flag: r.flag, flaggedAt: r.flagged_at, createdAt: r.created_at, held: r.held,
                steps: { lessons: r.lessons_at, module: r.module_at, paid: r.paid_at },
                inviter: { id: r.a_id, name: fullName(r.a_first, r.a_last), email: r.a_email, invitations: r.inviter_total },
                friend: { id: r.f_id, name: fullName(r.f_first, r.f_last), email: r.f_email, createdAt: r.f_created },
            })),
        });
    } catch (err) { return handle('review')(err, res); }
});

router.post('/referrals/:id/approve', async (req, res) => {
    const id = idOf(req.params.id);
    if (!id) return res.status(400).json({ error: 'Bad id.' });
    try {
        const r = await points.approveReferral(req.db, { referralId: id, actorId: req.user.id });
        if (!r) return res.status(404).json({ error: 'This invitation does not exist or is closed.' });
        return res.json({ ok: true });
    } catch (err) { return handle('approve')(err, res); }
});

router.post('/referrals/:id/reject', async (req, res) => {
    const id = idOf(req.params.id);
    if (!id) return res.status(400).json({ error: 'Bad id.' });
    const reason = text(req.body?.reason) || 'Rejected by an administrator';
    try {
        const r = await points.rejectReferral(req.db, { referralId: id, reason, actorId: req.user.id, takeBack: req.body?.takeBack !== false });
        if (!r) return res.status(404).json({ error: 'This invitation does not exist.' });
        return res.json({ ok: true, cancelled: r.cancelled, reversed: r.reversed });
    } catch (err) { return handle('reject')(err, res); }
});

router.post('/entries/:id/:action', async (req, res) => {
    const id = idOf(req.params.id);
    const action = req.params.action;
    if (!id || !['approve', 'release', 'cancel', 'reverse'].includes(action)) return res.status(400).json({ error: 'Bad request.' });
    try {
        const done = await points.adminEntryAction(req.db, { entryId: id, action, note: text(req.body?.note) || null, actorId: req.user.id });
        if (!done) return res.status(409).json({ error: 'This line cannot be changed this way (its status changed?). Refresh and try again.' });
        return res.json({ ok: true });
    } catch (err) { return handle('entry')(err, res); }
});

router.post('/run', async (req, res) => {
    try {
        const out = await points.runPass(req.db);
        return res.json({ ok: true, ...out });
    } catch (err) { return handle('run')(err, res); }
});

module.exports = router;
