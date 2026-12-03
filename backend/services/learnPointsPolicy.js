/**
 * The rules of the points program, chosen by an administrator.
 *
 * Every save is a new version (learn_points_policy): the newest applies, the
 * older ones are the history and can be restored. A change applies to points
 * earned from then on; points already given keep their amount.
 *
 * sanitize() is the only way in: every number is bounded, unknown fields are
 * dropped, so a mistyped or hostile request can never store a broken policy.
 */
const { ensurePointsTables } = require('./learnPointsSchema');
const { logAccess } = require('./learnAccess');

const DEFAULT_POLICY = Object.freeze({
    enabled: true,
    // Points for the person who invited, at each step of the friend.
    invite: { signup: 50, lessons: 250, module: 200, welcome: 250 },
    // What makes a friend "really learning" (3 lessons step).
    qualify: { lessons: 3, days: 2, minutes: 15, expireDays: 120 },
    // The friend's first payment, by plan and period.
    paid: {
        standard: { monthly: 500, quarterly: 1000, yearly: 1500 },
        premium: { monthly: 1000, quarterly: 2000, yearly: 3000 },
    },
    // Each later payment of the friend (per month paid), during the first months.
    renewal: { enabled: false, points: 200, months: 12 },
    // Ambassador levels: Silver, Gold, Ambassador (bonus once each).
    bonuses: [
        { friends: 5, points: 500 },
        { friends: 15, points: 1000 },
        { friends: 30, points: 2000 },
    ],
    // Invitation points are multiplied for members with a Premium plan (paid or granted).
    premiumMultiplier: 1.5,
    // Points for one's own learning, capped each month.
    learning: { enabled: true, monthlyCap: 100, dailyGoal: 5, streak7: 25, module: 50, certificate: 100 },
    holdDays: 7,
    paymentHoldDays: 14,
    inviteMonthlyCap: 3000,
    shop: {
        // auto: open while the courses are in Premium mode | open | closed
        mode: 'auto',
        tier: 'premium',
        maxDaysPerYear: 180,
        rewards: [
            { id: 'premium-7', days: 7, points: 250, active: true },
            { id: 'premium-30', days: 30, points: 1000, active: true },
            { id: 'premium-90', days: 90, points: 2700, active: true },
        ],
    },
    fraud: { sameNetwork: true, burstPerDay: 5 },
    // Points expire after this many months without any activity (0: never).
    expiryMonths: 12,
});

const clone = (v) => JSON.parse(JSON.stringify(v));

function int(v, min, max, fallback) {
    const n = Number(v);
    if (!Number.isFinite(n)) return fallback;
    return Math.min(max, Math.max(min, Math.round(n)));
}
const bool = (v, fallback) => (typeof v === 'boolean' ? v : fallback);
const obj = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});

const MAX_POINTS = 100000;

/** A complete, safe policy from anything (missing parts take the defaults). */
function sanitize(input) {
    const d = DEFAULT_POLICY;
    const p = obj(input);
    const invite = obj(p.invite);
    const qualify = obj(p.qualify);
    const paid = obj(p.paid);
    const renewal = obj(p.renewal);
    const learning = obj(p.learning);
    const shop = obj(p.shop);
    const fraud = obj(p.fraud);
    const plan = (tier) => {
        const t = obj(paid[tier]);
        return {
            monthly: int(t.monthly, 0, MAX_POINTS, d.paid[tier].monthly),
            quarterly: int(t.quarterly, 0, MAX_POINTS, d.paid[tier].quarterly),
            yearly: int(t.yearly, 0, MAX_POINTS, d.paid[tier].yearly),
        };
    };

    const bonuses = (Array.isArray(p.bonuses) ? p.bonuses : d.bonuses).slice(0, 3);
    while (bonuses.length < 3) bonuses.push(d.bonuses[bonuses.length]);
    let lastFriends = 0;
    const cleanBonuses = bonuses.map((b, i) => {
        const x = obj(b);
        // Levels must go up: each needs more friends than the one before.
        const friends = int(x.friends, lastFriends + 1, 1000, Math.max(lastFriends + 1, d.bonuses[i].friends));
        lastFriends = friends;
        return { friends, points: int(x.points, 0, MAX_POINTS, d.bonuses[i].points) };
    });

    const seen = new Set();
    const rewards = (Array.isArray(shop.rewards) ? shop.rewards : d.shop.rewards).slice(0, 6).map((r) => {
        const x = obj(r);
        const days = int(x.days, 1, 365, 30);
        let id = typeof x.id === 'string' && /^[a-z0-9-]{2,24}$/.test(x.id) ? x.id : `premium-${days}`;
        while (seen.has(id)) id = `${id.slice(0, 20)}-${seen.size}`;
        seen.add(id);
        return { id, days, points: int(x.points, 1, MAX_POINTS, 1000), active: bool(x.active, true) };
    });

    return {
        enabled: bool(p.enabled, d.enabled),
        invite: {
            signup: int(invite.signup, 0, MAX_POINTS, d.invite.signup),
            lessons: int(invite.lessons, 0, MAX_POINTS, d.invite.lessons),
            module: int(invite.module, 0, MAX_POINTS, d.invite.module),
            welcome: int(invite.welcome, 0, MAX_POINTS, d.invite.welcome),
        },
        qualify: {
            lessons: int(qualify.lessons, 1, 50, d.qualify.lessons),
            days: int(qualify.days, 1, 30, d.qualify.days),
            minutes: int(qualify.minutes, 0, 600, d.qualify.minutes),
            expireDays: int(qualify.expireDays, 14, 730, d.qualify.expireDays),
        },
        paid: { standard: plan('standard'), premium: plan('premium') },
        renewal: {
            enabled: bool(renewal.enabled, d.renewal.enabled),
            points: int(renewal.points, 0, MAX_POINTS, d.renewal.points),
            months: int(renewal.months, 1, 36, d.renewal.months),
        },
        bonuses: cleanBonuses,
        premiumMultiplier: Math.min(3, Math.max(1, Math.round((Number(p.premiumMultiplier) || d.premiumMultiplier) * 10) / 10)),
        learning: {
            enabled: bool(learning.enabled, d.learning.enabled),
            monthlyCap: int(learning.monthlyCap, 0, MAX_POINTS, d.learning.monthlyCap),
            dailyGoal: int(learning.dailyGoal, 0, 1000, d.learning.dailyGoal),
            streak7: int(learning.streak7, 0, 5000, d.learning.streak7),
            module: int(learning.module, 0, 5000, d.learning.module),
            certificate: int(learning.certificate, 0, 10000, d.learning.certificate),
        },
        holdDays: int(p.holdDays, 0, 90, d.holdDays),
        paymentHoldDays: int(p.paymentHoldDays, 0, 120, d.paymentHoldDays),
        inviteMonthlyCap: int(p.inviteMonthlyCap, 0, 1000000, d.inviteMonthlyCap),
        shop: {
            mode: ['auto', 'open', 'closed'].includes(shop.mode) ? shop.mode : d.shop.mode,
            tier: shop.tier === 'standard' ? 'standard' : 'premium',
            maxDaysPerYear: int(shop.maxDaysPerYear, 0, 3650, d.shop.maxDaysPerYear),
            rewards,
        },
        fraud: {
            sameNetwork: bool(fraud.sameNetwork, d.fraud.sameNetwork),
            burstPerDay: int(fraud.burstPerDay, 0, 1000, d.fraud.burstPerDay),
        },
        expiryMonths: int(p.expiryMonths, 0, 60, d.expiryMonths),
    };
}

/** The paths that differ between two policies (for the history). */
function changedPaths(a, b, prefix = '') {
    const out = [];
    const keys = new Set([...Object.keys(a || {}), ...Object.keys(b || {})]);
    for (const k of keys) {
        const x = a?.[k];
        const y = b?.[k];
        const path = prefix ? `${prefix}.${k}` : k;
        if (x && y && typeof x === 'object' && typeof y === 'object') out.push(...changedPaths(x, y, path));
        else if (JSON.stringify(x) !== JSON.stringify(y)) out.push(path);
    }
    return out;
}

let cache = { at: 0, value: null };
const TTL = 15 * 1000;

/** The rules in force: { id, policy, created_at } (the defaults are stored on first use). */
async function current(db, { fresh = false } = {}) {
    if (!fresh && cache.value && Date.now() - cache.at < TTL) return cache.value;
    await ensurePointsTables(db);
    let row = await db.get('SELECT id, policy, created_at FROM learn_points_policy ORDER BY id DESC LIMIT 1');
    if (!row) {
        await db.run(
            `INSERT INTO learn_points_policy (policy, note)
             SELECT $1::jsonb, 'Default rules' WHERE NOT EXISTS (SELECT 1 FROM learn_points_policy)`,
            [JSON.stringify(DEFAULT_POLICY)]);
        row = await db.get('SELECT id, policy, created_at FROM learn_points_policy ORDER BY id DESC LIMIT 1');
    }
    const value = { id: row.id, policy: sanitize(row.policy), created_at: row.created_at };
    cache = { at: Date.now(), value };
    return value;
}

/** The rules plus their version id (what the engine uses). */
async function getPolicy(db, opts) {
    const c = await current(db, opts);
    return { ...c.policy, id: c.id };
}

/** When the program started (learning points count only from then). */
async function programStart(db) {
    await ensurePointsTables(db);
    const row = await db.get('SELECT MIN(created_at) AS at FROM learn_points_policy');
    return row?.at ? new Date(row.at) : new Date();
}

async function savePolicy(db, input, { note = null, actorId = null } = {}) {
    const before = await current(db, { fresh: true });
    const policy = sanitize(input);
    const changed = changedPaths(before.policy, policy);
    if (!changed.length) return { ...before, changed };
    const cleanNote = typeof note === 'string' ? note.replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, 200) || null : null;
    const row = await db.get(
        'INSERT INTO learn_points_policy (policy, note, created_by) VALUES ($1::jsonb, $2, $3) RETURNING id, created_at',
        [JSON.stringify(policy), cleanNote, actorId]);
    await logAccess(db, { actorId, action: 'points_policy_changed', detail: { version: row.id, note: cleanNote, changed: changed.slice(0, 40) } });
    cache = { at: 0, value: null };
    return { id: row.id, policy, created_at: row.created_at, changed };
}

async function versions(db, limit = 30) {
    await ensurePointsTables(db);
    return db.all(
        `SELECT p.id, p.note, p.created_at, p.policy, NULLIF(TRIM(COALESCE(u.first_name, '') || ' ' || COALESCE(u.last_name, '')), '') AS by_name
           FROM learn_points_policy p LEFT JOIN users u ON u.id = p.created_by
          ORDER BY p.id DESC LIMIT $1`, [limit]);
}

/** Points worth one day of the reward tier (the best ratio of the active rewards), for estimates. */
function pointsPerDay(policy) {
    const active = policy.shop.rewards.filter(r => r.active);
    const list = active.length ? active : policy.shop.rewards;
    if (!list.length) return null;
    return Math.min(...list.map(r => r.points / r.days));
}

module.exports = { DEFAULT_POLICY, sanitize, getPolicy, current, savePolicy, versions, programStart, pointsPerDay, changedPaths, clone };
