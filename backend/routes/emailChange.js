const express = require('express');
const crypto = require('crypto');
const { emailInUse } = require('../services/emailIdentity');
const router = express.Router();
const { authenticateToken } = require('../middleware/auth');
const { sendEmailChangeVerification, sendEmailChangeNotifications } = require('../emails/emailService');
const { canSendNow } = require('../emails/brevoService');

// Utils
// Six digits from the secure generator: Math.random can be predicted, a code must not be.
function generateCode() {
  return crypto.randomInt(100000, 1000000).toString();
}

// The code is kept as written; this comparison takes the same time whichever digit is wrong.
function sameCode(stored, given) {
  const a = Buffer.from(String(stored ?? ''));
  const b = Buffer.from(String(given ?? ''));
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

// At most this many new-address requests, and this many code tries, per account in a day.
const DAY_REQUESTS = 5;
const DAY_TRIES = 15;

function addMinutes(date, minutes) {
  return new Date(date.getTime() + minutes * 60000);
}

// Request email change: create OTP and send to new email
router.post('/request', authenticateToken, async (req, res) => {
  const { newEmail } = req.body || {};
  if (!newEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newEmail)) {
    return res.status(400).json({ error: 'Valid newEmail is required' });
  }

  try {
    const db = req.db;

    // Ensure new email is not already used by another user
    // One account per inbox (Gmail dots and +tags included).
    if (await emailInUse(db, newEmail, req.user.id)) {
      return res.status(409).json({ error: 'Email already in use' });
    }

    // Codes and tries per account over a day: a six-digit code cannot be worked out by
    // asking for new ones again and again.
    const day = await db.get(
      `SELECT COUNT(*)::int AS n, COALESCE(SUM(attempts), 0)::int AS tries
         FROM email_change_requests WHERE user_id = ? AND created_at > now() - INTERVAL '1 day'`,
      [req.user.id]
    );
    if ((day?.n || 0) >= DAY_REQUESTS || (day?.tries || 0) >= DAY_TRIES) {
      return res.status(429).json({ error: 'Too many codes asked for today. Please try again tomorrow.' });
    }

    // Asked before anything is written: a request whose code never leaves would block the next one.
    if (!(await canSendNow())) {
      return res.status(503).json({ error: 'We cannot send emails right now. Please try again later.', code: 'MAIL_UNAVAILABLE' });
    }

    // Invalidate previous pending requests for this user
    await db.run("UPDATE email_change_requests SET status = 'cancelled', updated_at = CURRENT_TIMESTAMP WHERE user_id = ? AND status = 'pending'", [req.user.id]);

    const code = generateCode();
    const expiresAt = addMinutes(new Date(), 10).toISOString();

    const insert = await db.run(
      `INSERT INTO email_change_requests (user_id, old_email, new_email, code, attempts, max_attempts, status, expires_at, created_at, updated_at)
       VALUES (?, ?, ?, ?, 0, 3, 'pending', ?, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)`,
      [req.user.id, req.user.email, newEmail, code, expiresAt]
    );

    // Send verification email to the new email address
    await sendEmailChangeVerification({
      to: newEmail,
      username: req.user.username || req.user.first_name || 'there',
      oldEmail: req.user.email,
      newEmail,
      code
    });

    return res.json({ success: true, requestId: insert.id, expiresAt, attemptsLeft: 3 });
  } catch (error) {
    console.error('Email change request error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// Verify code and apply change
router.post('/verify', authenticateToken, async (req, res) => {
  const { code } = req.body || {};
  if (!code) return res.status(400).json({ error: 'Code is required' });

  try {
    const db = req.db;

    const request = await db.get(
      `SELECT * FROM email_change_requests WHERE user_id = ? AND status = 'pending' ORDER BY created_at DESC LIMIT 1`,
      [req.user.id]
    );

    if (!request) return res.status(404).json({ error: 'No pending request' });

    // Check expiry
    const now = new Date();
    if (new Date(request.expires_at) < now) {
      await db.run("UPDATE email_change_requests SET status = 'expired', updated_at = CURRENT_TIMESTAMP WHERE id = ?", [request.id]);
      return res.status(410).json({ error: 'Code expired' });
    }

    // Check attempts
    if (request.attempts >= request.max_attempts) {
      await db.run("UPDATE email_change_requests SET status = 'expired', updated_at = CURRENT_TIMESTAMP WHERE id = ?", [request.id]);
      return res.status(429).json({ error: 'Maximum attempts reached. Please request a new code.' });
    }

    // The try is counted before the code is compared, in one statement that also checks the
    // limit: tries sent at the same moment cannot all slip in under it.
    const tried = await db.get(
      `UPDATE email_change_requests SET attempts = attempts + 1, updated_at = CURRENT_TIMESTAMP
        WHERE id = ? AND status = 'pending' AND attempts < max_attempts RETURNING attempts, max_attempts, code`,
      [request.id]
    );
    if (!tried) {
      return res.status(429).json({ error: 'Maximum attempts reached. Please request a new code.' });
    }

    if (!sameCode(tried.code, String(code).replace(/\D/g,'').slice(0,6))) {
      const attemptsLeft = Math.max(0, (tried.max_attempts - tried.attempts));
      return res.status(400).json({ error: 'Invalid code', attemptsLeft });
    }

    // Apply email change in users table within a transaction-like sequence
    await db.run('UPDATE users SET email = ? WHERE id = ?', [request.new_email, req.user.id]);

    // Mark request completed
    await db.run("UPDATE email_change_requests SET status = 'completed', updated_at = CURRENT_TIMESTAMP WHERE id = ?", [request.id]);

    // Notify both emails
    await sendEmailChangeNotifications({ oldEmail: request.old_email, newEmail: request.new_email, username: req.user.username || req.user.first_name || 'there' });

    // Return updated user to refresh context
    const updatedUser = await db.get('SELECT id, username, email, role, first_name, last_name, created_at FROM users WHERE id = ?', [req.user.id]);

    return res.json({ success: true, user: updatedUser });
  } catch (error) {
    console.error('Email change verify error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// Resend code (after 3 failed attempts allowed to reset and resend)
router.post('/resend', authenticateToken, async (req, res) => {
  try {
    const db = req.db;
    const request = await db.get(
      `SELECT * FROM email_change_requests WHERE user_id = ? AND status = 'pending' ORDER BY created_at DESC LIMIT 1`,
      [req.user.id]
    );

    if (!request) return res.status(404).json({ error: 'No pending request' });

    // If attempts still available and not expired, just regenerate a new code and extend expiry
    const now = new Date();
    const expired = new Date(request.expires_at) < now;

    if (!expired && request.attempts < request.max_attempts) {
      // For security, require attempts>=3 to allow resend? Spec says after three attempts show resend button
      return res.status(400).json({ error: 'Resend not allowed yet. Use remaining attempts first.' });
    }

    if (request.attempts >= DAY_TRIES) {
      return res.status(429).json({ error: 'Too many codes asked for today. Please try again tomorrow.' });
    }

    if (!(await canSendNow())) {
      return res.status(503).json({ error: 'We cannot send emails right now. Please try again later.', code: 'MAIL_UNAVAILABLE' });
    }

    const newCode = generateCode();
    const newExpiry = addMinutes(new Date(), 10).toISOString();

    // Three more tries for the new code; the tries already made stay counted.
    await db.run(
      `UPDATE email_change_requests SET code = ?, max_attempts = attempts + 3, expires_at = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?`,
      [newCode, newExpiry, request.id]
    );

    await sendEmailChangeVerification({
      to: request.new_email,
      username: req.user.username || req.user.first_name || 'there',
      oldEmail: request.old_email,
      newEmail: request.new_email,
      code: newCode
    });

    return res.json({ success: true, expiresAt: newExpiry, attemptsLeft: 3 });
  } catch (error) {
    console.error('Email change resend error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;