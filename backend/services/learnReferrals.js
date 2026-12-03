/**
 * Invitations ("invite a friend"): the relationship between two accounts.
 *
 *   - every learner has a random 8-character code (no personal data in links)
 *   - a NEW account (created less than 14 days ago, role learner, verified
 *     email) may claim one code, never its own; one referrer per account,
 *     no invitations back and forth
 *   - the rewards are points (services/learnPoints.js), given at each step
 *     of the friend: sign-up, lessons, first module, payments. The first rule
 *     (30 days of Premium for both) is replaced; invitations it already
 *     rewarded keep their days.
 *
 * Abuse is limited by the account rules themselves (one account per email,
 * Gmail dots and +tags merged, throw-away domains refused, verified email)
 * and by the checks of the points program (holds, review queue, caps).
 */
const crypto = require('node:crypto');
const { logAccess } = require('./learnAccess');
const { ensureHabitTables } = require('./learnHabitsSchema');
const { ensurePointsTables } = require('./learnPointsSchema');

const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const CODE_RE = /^[A-HJ-NP-Z2-9]{8}$/;

function newCode() {
    const bytes = crypto.randomBytes(8);
    return Array.from(bytes, b => ALPHABET[b % ALPHABET.length]).join('');
}

/** The learner's code (created on first use). */
async function codeFor(db, userId) {
    await ensureHabitTables(db);
    const found = await db.get('SELECT code FROM learn_referral_codes WHERE user_id = $1', [userId]);
    if (found) return found.code;
    for (let i = 0; i < 5; i++) {
        const row = await db.get(
            `INSERT INTO learn_referral_codes (user_id, code) VALUES ($1, $2)
             ON CONFLICT DO NOTHING RETURNING code`,
            [userId, newCode()]);
        if (row) return row.code;
        const again = await db.get('SELECT code FROM learn_referral_codes WHERE user_id = $1', [userId]);
        if (again) return again.code;
    }
    throw new Error('could not create an invitation code');
}

async function summary(db, userId) {
    await ensurePointsTables(db);
    const code = await codeFor(db, userId);
    const counts = await db.get(
        `SELECT COUNT(*)::int AS invited,
                COUNT(*) FILTER (WHERE lessons_at IS NOT NULL AND status <> 'rejected')::int AS qualified
           FROM learn_referrals WHERE referrer_id = $1`, [userId]);
    const clicks = await db.get('SELECT clicks FROM learn_referral_codes WHERE user_id = $1', [userId]);
    return { code, invited: counts?.invited || 0, qualified: counts?.qualified || 0, clicks: Number(clicks?.clicks) || 0 };
}

/** The invitation link of a person (English or French sign-up page). */
function linkFor(code, lang) {
    const base = String(process.env.LEARN_SITE_URL || process.env.FRONTEND_URL || 'https://www.learnfrenchwithnatives.com').replace(/\/+$/, '');
    return `${base}${lang === 'fr' ? '/fr/apprendre/inscription/' : '/learn/sign-up/'}?ref=${code}`;
}

// Opens of an invitation link, counted once per network per code per day (no address is stored).
const seenVisits = new Map();
async function countVisit(db, rawCode, ip) {
    const code = String(rawCode || '').toUpperCase().trim();
    if (!CODE_RE.test(code)) return false;
    const day = new Date().toISOString().slice(0, 10);
    const key = crypto.createHash('sha256').update(`${day}|${code}|${ip || ''}`).digest('base64url').slice(0, 22);
    if (seenVisits.has(key)) return false;
    if (seenVisits.size > 50000) seenVisits.clear();
    seenVisits.set(key, 1);
    await ensurePointsTables(db);
    const row = await db.get('UPDATE learn_referral_codes SET clicks = clicks + 1 WHERE code = $1 RETURNING user_id', [code]);
    return !!row;
}

/**
 * A new account names the code of the friend who invited it. Always answers
 * the same way to the caller (no way to probe codes or accounts).
 */
async function claim(db, user, rawCode) {
    await ensureHabitTables(db);
    const code = String(rawCode || '').toUpperCase().trim();
    if (!CODE_RE.test(code)) return false;
    if (user.role !== 'learner') return false;
    if (!user.created_at || Date.now() - new Date(user.created_at).getTime() > 14 * 86400000) return false;
    if (user.signup_source != null && !user.email_verified_at) return false;
    const owner = await db.get(
        `SELECT c.user_id FROM learn_referral_codes c JOIN users u ON u.id = c.user_id
          WHERE c.code = $1 AND u.is_active = TRUE`, [code]);
    if (!owner || Number(owner.user_id) === Number(user.id)) return false;
    // No invitation chains back and forth: someone this account invited cannot be its referrer.
    const loop = await db.get('SELECT 1 FROM learn_referrals WHERE referrer_id = $1 AND referred_id = $2', [user.id, owner.user_id]);
    if (loop) return false;
    const row = await db.get(
        `INSERT INTO learn_referrals (referrer_id, referred_id) VALUES ($1, $2)
         ON CONFLICT (referred_id) DO NOTHING RETURNING id`,
        [owner.user_id, user.id]);
    if (row) await logAccess(db, { userId: user.id, action: 'referral_claimed', detail: { referral: row.id } }).catch(() => {});
    return !!row;
}

/** The rewards of invitations are given by the points program (kept as the timer's entry point). */
async function processRewards(db) {
    return require('./learnPoints').runPass(db);
}

module.exports = { codeFor, summary, linkFor, countVisit, claim, processRewards, CODE_RE };
