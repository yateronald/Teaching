/**
 * Invitations ("invite a friend"):
 *
 *   - every learner has a random 8-character code (no personal data in links)
 *   - a NEW account (created less than 14 days ago, role learner, verified
 *     email) may claim one code, never its own; one referrer per account
 *   - the friend qualifies once they completed 3 lessons (checked by the
 *     timer, from their saved progress)
 *   - reward: LEARN_REFERRAL_DAYS days (default 30) of the LEARN_REFERRAL_TIER
 *     plan (default premium) for both. The referrer is rewarded for at most
 *     LEARN_REFERRAL_MAX_PER_YEAR friends a year (default 12).
 *   - while the courses are free for everyone, rewards wait ("qualified");
 *     they are granted as soon as the Premium mode is on. A reward extends
 *     any reward still running (one "referral" license per person).
 *
 * Abuse is limited by the account rules themselves (one account per email,
 * Gmail dots and +tags merged, throw-away domains refused, verified email).
 */
const crypto = require('node:crypto');
const { grantPremium, logAccess } = require('./learnAccess');
const { getMode } = require('./learnMode');
const { ensureHabitTables } = require('./learnHabitsSchema');

const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const CODE_RE = /^[A-HJ-NP-Z2-9]{8}$/;
const REWARD_DAYS = Math.min(365, Math.max(1, Number(process.env.LEARN_REFERRAL_DAYS) || 30));
const REWARD_TIER = process.env.LEARN_REFERRAL_TIER === 'standard' ? 'standard' : 'premium';
const MAX_PER_YEAR = Math.max(0, Number(process.env.LEARN_REFERRAL_MAX_PER_YEAR) || 12);
const QUALIFY_LESSONS = 3;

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
    const code = await codeFor(db, userId);
    const rows = await db.all(
        'SELECT status, referrer_days FROM learn_referrals WHERE referrer_id = $1', [userId]);
    const mine = await db.get(
        'SELECT status, referred_days FROM learn_referrals WHERE referred_id = $1', [userId]);
    const invited = rows.length;
    const qualified = rows.filter(r => r.status === 'qualified' || r.status === 'rewarded').length;
    const rewardedDays = rows.filter(r => r.status === 'rewarded').reduce((a, r) => a + (Number(r.referrer_days) || 0), 0)
        + (mine?.status === 'rewarded' ? Number(mine.referred_days) || 0 : 0);
    const bankedDays = rows.filter(r => r.status === 'qualified').length * REWARD_DAYS
        + (mine?.status === 'qualified' ? REWARD_DAYS : 0);
    return { code, invited, qualified, rewardedDays, bankedDays, rewardDays: REWARD_DAYS };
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

/** The end of the person's running referral reward (or now). */
async function rewardEnd(db, userId) {
    const row = await db.get(
        `SELECT MAX(ends_at) AS ends_at FROM learn_licenses
          WHERE user_id = $1 AND source = 'referral' AND revoked_at IS NULL AND ends_at > now()`, [userId]);
    return row?.ends_at ? new Date(row.ends_at) : new Date();
}

async function extendReward(db, userId, days, referralId) {
    const start = await rewardEnd(db, userId);
    const endsAt = new Date(Math.max(start.getTime(), Date.now()) + days * 86400000);
    await grantPremium(db, {
        userId, tier: REWARD_TIER, endsAt, source: 'referral',
        reason: `Invitation reward (#${referralId})`, actorId: null,
    });
}

/**
 * The timer's pass: pending invitations whose friend completed 3 lessons
 * become "qualified"; when the Premium mode is on, qualified ones are
 * rewarded (both people).
 */
async function processRewards(db) {
    await ensureHabitTables(db);
    await db.run(
        `UPDATE learn_referrals r SET status = 'qualified', qualified_at = now()
           FROM users u, learn_user_progress p
          WHERE r.status = 'pending' AND u.id = r.referred_id AND p.user_id = r.referred_id
            AND u.is_active = TRUE AND (u.signup_source IS NULL OR u.email_verified_at IS NOT NULL)
            AND (SELECT COUNT(*) FROM jsonb_object_keys(COALESCE(p.progress->'lessons', '{}'::jsonb))) >= $1`,
        [QUALIFY_LESSONS]);
    // A friend that never qualified in 120 days is closed.
    await db.run(`UPDATE learn_referrals SET status = 'rejected', note = 'expired'
                   WHERE status = 'pending' AND created_at < now() - INTERVAL '120 days'`);

    if ((await getMode(db, { fresh: true })) !== 'premium') return 0;
    const due = await db.all(
        `SELECT r.id, r.referrer_id, r.referred_id FROM learn_referrals r
           JOIN users a ON a.id = r.referrer_id JOIN users b ON b.id = r.referred_id
          WHERE r.status = 'qualified' AND a.is_active = TRUE AND b.is_active = TRUE
          ORDER BY r.qualified_at LIMIT 50`);
    let done = 0;
    for (const r of due) {
        // Claim the row first: a second process skips it.
        const claimed = await db.get(
            `UPDATE learn_referrals SET status = 'rewarded', rewarded_at = now() WHERE id = $1 AND status = 'qualified' RETURNING id`, [r.id]);
        if (!claimed) continue;
        const yearCount = Number((await db.get(
            `SELECT COUNT(*)::int AS n FROM learn_referrals
              WHERE referrer_id = $1 AND status = 'rewarded' AND referrer_days > 0 AND rewarded_at > now() - INTERVAL '365 days'`,
            [r.referrer_id]))?.n) || 0;
        const referrerDays = yearCount < MAX_PER_YEAR ? REWARD_DAYS : 0;
        try {
            if (referrerDays) await extendReward(db, r.referrer_id, referrerDays, r.id);
            await extendReward(db, r.referred_id, REWARD_DAYS, r.id);
            await db.run(
                `UPDATE learn_referrals SET referrer_days = $2, referred_days = $3, note = $4 WHERE id = $1`,
                [r.id, referrerDays, REWARD_DAYS, referrerDays ? null : 'referrer yearly cap reached']);
            done++;
        } catch (err) {
            console.error('[learn-referrals] reward failed:', err.message);
            await db.run(`UPDATE learn_referrals SET status = 'qualified', rewarded_at = NULL WHERE id = $1`, [r.id]).catch(() => {});
        }
    }
    return done;
}

module.exports = { codeFor, summary, claim, processRewards, REWARD_DAYS, CODE_RE };
