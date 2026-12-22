/**
 * Password reset of the portal (students, teachers, administrators, candidates):
 * a 6-digit code sent by email, then a short-lived token to choose the new password.
 *
 * Six digits are only safe with few tries, so the tries are counted per account in
 * the database, not only per network (server.js): someone with many networks still
 * gets a handful of guesses a day. The code is made with the secure generator and
 * kept as a keyed hash, never as it is. Every answer is the same whether the email
 * has an account or not.
 */
const express = require('express');
const { userByEmail } = require('../services/emailIdentity');
const { body, validationResult } = require('express-validator');
const bcrypt = require('bcryptjs');
const crypto = require('crypto');
const { hashPassword } = require('../middleware/auth');
const sessions = require('../services/sessionService');
const { passwordProblem, PASSWORD_MESSAGES } = require('../services/passwordPolicy');
const { sendPasswordResetOTP, sendPasswordResetSuccess } = require('../emails/emailService');
const { canSendNow } = require('../emails/brevoService');
const resetAsks = require('../services/resetAsks');

const router = express.Router();

const CODE_MINUTES = 10;
const TRIES_PER_CODE = 3;
/** New codes one account may receive in an hour (the earlier one stays valid past that). */
const CODES_PER_HOUR = 3;
/** Wrong codes one account may type in a day, all codes together. */
const WRONG_PER_DAY = 10;

const SECRET = process.env.JWT_SECRET || 'dev_secret_key';
const generateCode = () => String(crypto.randomInt(100000, 1000000));
/** The code as it is kept: tied to the account, unreadable without the server's secret. */
const codeHash = (userId, code) => crypto.createHmac('sha256', SECRET).update(`password-reset:${userId}:${code}`).digest('hex');
const sameHash = (a, b) => {
  const x = Buffer.from(String(a || ''), 'utf8');
  const y = Buffer.from(String(b || ''), 'utf8');
  return x.length === y.length && crypto.timingSafeEqual(x, y);
};

function addMinutes(date, minutes) {
  return new Date(date.getTime() + minutes * 60000);
}

// The address as it was typed, without spaces or capitals. normalizeEmail() is not used here:
// it drops what follows a hyphen at Yahoo (jean-paul@yahoo.com became jean@yahoo.com), so the
// account was not found and no email left. Gmail dots and +tags are handled by userByEmail.
const emailField = () => body('email').isString().bail().trim().toLowerCase().isLength({ max: 254 }).isEmail();

// Request password reset: always respond success to avoid user enumeration
router.post('/request', [
  emailField()
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ error: 'Validation failed', details: errors.array() });
  }

  const { email } = req.body || {};
  // Always compute a generic expiry for UI countdown; this must not reveal account existence
  const expiresAt = addMinutes(new Date(), CODE_MINUTES).toISOString();
  const same = () => res.json({ success: true, expiresAt, attemptsLeft: TRIES_PER_CODE });
  try {
    const db = req.db;

    // Said to everybody alike, before the account is looked up: no email can leave now, or
    // this address has already asked for its codes of the hour.
    if (resetAsks.full(email)) return res.status(429).json({ error: resetAsks.MESSAGE, code: 'RESET_LIMIT' });
    if (!(await canSendNow())) {
      return res.status(503).json({ error: 'We cannot send emails right now. Please try again later.', code: 'MAIL_UNAVAILABLE' });
    }
    resetAsks.add(email);

    const user = await userByEmail(db, email, 'id, username, first_name, email');
    // Always respond with success, even if user not found
    if (!user) return same();

    // A few codes an hour per account: the code already sent stays valid.
    const recent = await db.get(
      "SELECT COUNT(*)::int AS n FROM password_reset_requests WHERE user_id = ? AND created_at > CURRENT_TIMESTAMP - INTERVAL '1 hour'",
      [user.id]);
    if (Number(recent?.n) >= CODES_PER_HOUR) return same();

    // Invalidate previous pending/otp_verified requests for this user
    await db.run("UPDATE password_reset_requests SET status = 'cancelled', updated_at = CURRENT_TIMESTAMP WHERE user_id = ? AND status IN ('pending','otp_verified')", [user.id]);

    const code = generateCode();
    await db.run(
      `INSERT INTO password_reset_requests (user_id, email, code, attempts, max_attempts, status, expires_at, created_at, updated_at)
       VALUES (?, ?, ?, 0, ?, 'pending', ?, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)`,
      [user.id, user.email, codeHash(user.id, code), TRIES_PER_CODE, expiresAt]
    );

    // Sent without waiting: the answer takes as long for an email with no account.
    sendPasswordResetOTP({
      to: user.email,
      username: user.username || user.first_name || 'there',
      code
    }).catch(err => console.error('Password reset email failed:', err.message));

    return same();
  } catch (error) {
    console.error('Password reset request error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// Verify OTP code and issue a short-lived reset token
router.post('/verify', [
  emailField(),
  body('code').isLength({ min: 4, max: 12 })
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ error: 'Validation failed', details: errors.array() });
  }

  const { email, code } = req.body || {};
  // One answer for every refusal: unknown email, no code, expired, used up, wrong.
  const invalid = () => res.status(400).json({ error: 'Invalid code' });
  try {
    const db = req.db;

    const user = await userByEmail(db, email, 'id, username, first_name');
    if (!user) return invalid();

    // Wrong codes of the last day, all codes together.
    const wrong = await db.get(
      "SELECT COALESCE(SUM(attempts), 0)::int AS n FROM password_reset_requests WHERE user_id = ? AND created_at > CURRENT_TIMESTAMP - INTERVAL '1 day'",
      [user.id]);
    if (Number(wrong?.n) >= WRONG_PER_DAY) return invalid();

    const request = await db.get(
      `SELECT * FROM password_reset_requests WHERE user_id = ? AND status = 'pending' ORDER BY created_at DESC LIMIT 1`,
      [user.id]
    );
    if (!request) return invalid();

    if (new Date(request.expires_at) < new Date()) {
      await db.run("UPDATE password_reset_requests SET status = 'expired', updated_at = CURRENT_TIMESTAMP WHERE id = ?", [request.id]);
      return invalid();
    }

    // The try is counted before the code is compared, in one statement: guesses sent
    // at the same moment cannot pass the limit together.
    const counted = await db.get(
      `UPDATE password_reset_requests SET attempts = attempts + 1, updated_at = CURRENT_TIMESTAMP
        WHERE id = ? AND status = 'pending' AND attempts < max_attempts RETURNING attempts`,
      [request.id]);
    if (!counted) {
      await db.run("UPDATE password_reset_requests SET status = 'expired', updated_at = CURRENT_TIMESTAMP WHERE id = ?", [request.id]);
      return invalid();
    }

    const typed = String(code).replace(/\D/g, '').slice(0, 6);
    if (!sameHash(request.code, codeHash(user.id, typed))) return invalid();

    // Generate reset token and store hash with short expiry (e.g., 15 minutes).
    // The right code does not count as a wrong one.
    const token = crypto.randomBytes(24).toString('hex');
    const tokenHash = await bcrypt.hash(token, 10);
    const resetExpiry = addMinutes(new Date(), 15).toISOString();

    const verified = await db.get(
      `UPDATE password_reset_requests SET status = 'otp_verified', attempts = GREATEST(attempts - 1, 0), reset_token_hash = ?, reset_expires_at = ?, updated_at = CURRENT_TIMESTAMP
        WHERE id = ? AND status = 'pending' RETURNING id`,
      [tokenHash, resetExpiry, request.id]
    );
    if (!verified) return invalid();

    return res.json({ success: true, token, resetExpiresAt: resetExpiry });
  } catch (error) {
    console.error('Password reset verify error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// Complete password reset with token
router.post('/reset', [
  emailField(),
  body('token').isString().isLength({ min: 10, max: 200 }),
  body('newPassword').isString()
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ error: 'Validation failed', details: errors.array() });
  }

  const { email, token, newPassword } = req.body || {};
  try {
    const db = req.db;

    const user = await userByEmail(db, email, 'id, username, first_name, email');
    if (!user) return res.status(400).json({ error: 'Invalid token' });

    const request = await db.get(
      `SELECT * FROM password_reset_requests WHERE user_id = ? AND status = 'otp_verified' ORDER BY updated_at DESC LIMIT 1`,
      [user.id]
    );

    if (!request || !request.reset_token_hash) return res.status(400).json({ error: 'Invalid token' });

    const now = new Date();
    if (!request.reset_expires_at || new Date(request.reset_expires_at) < now) {
      await db.run("UPDATE password_reset_requests SET status = 'expired', updated_at = CURRENT_TIMESTAMP WHERE id = ?", [request.id]);
      return res.status(410).json({ error: 'Token expired' });
    }

    const tokenMatch = await bcrypt.compare(token, request.reset_token_hash);
    if (!tokenMatch) return res.status(400).json({ error: 'Invalid token' });

    // The same rules as on the website: long enough, not trivial, not in a known breach.
    const problem = await passwordProblem(newPassword, { email: user.email });
    if (problem) return res.status(400).json({ error: PASSWORD_MESSAGES[problem], code: `PASSWORD_${problem.toUpperCase()}` });

    // Used once: a second request with the same token finds nothing.
    const used = await db.get(
      "UPDATE password_reset_requests SET status = 'completed', reset_token_hash = NULL, updated_at = CURRENT_TIMESTAMP WHERE id = ? AND status = 'otp_verified' RETURNING id",
      [request.id]);
    if (!used) return res.status(400).json({ error: 'Invalid token' });

    // Hash new password
    const newPasswordHash = await hashPassword(newPassword);

    // Update user password, clear must_change_password and the lock of failed sign-ins
    await db.run('UPDATE users SET password_hash = ?, must_change_password = 0, password_changed_at = CURRENT_TIMESTAMP, password_expires_at = NOW() + INTERVAL \'90 days\', failed_login_attempts = 0, account_locked_until = NULL, updated_at = CURRENT_TIMESTAMP WHERE id = ?', [newPasswordHash, user.id]);

    // The old password is gone, so every device signed in with it goes too.
    await sessions.endAllForUser(db, user.id, 'password').catch(() => 0);

    // Send success notification
    sendPasswordResetSuccess({ to: user.email, username: user.username || user.first_name || 'there' })
      .catch(err => console.error('Password reset confirmation email failed:', err.message));

    return res.json({ success: true, message: 'Password has been reset successfully' });
  } catch (error) {
    console.error('Password reset complete error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
