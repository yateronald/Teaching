const express = require('express');
const { body, validationResult } = require('express-validator');
const { passwordProblem, PASSWORD_MESSAGES } = require('../services/passwordPolicy');
const { generateToken, tokenExpiry, tokenDaysFor, MOBILE_TOKEN_DAYS, MOBILE_ROLES, hashPassword, verifyPassword, authenticateToken, recordFailedLogin, resetFailedLogins, isAccountLocked, ORG_SUSPENDED } = require('../middleware/auth');
const orgs = require('../services/organizationService');
const hints = require('../services/signInHints');
const sessions = require('../services/sessionService');
const { createNotification } = require('../services/notificationService');
const { hasColumn } = require('../services/schemaFeatures');
const site = require('../services/siteSession');
const learnAccess = require('../services/learnAccess');

const router = express.Router();

/** Opens the website cookie alongside a portal login when this role/account may use the website. */
async function maybeOpenWebsiteSession(req, res, user) {
    try {
        const a = await learnAccess.accessFor(req.db, user);
        if (a.website) await site.openSiteSession(req.db, req, res, user);
    } catch (err) {
        console.warn('[auth] website session bridge skipped:', err.message);
    }
}

/** The user as the client may see them, with the password-change flag resolved. */
function withoutPassword(user) {
    const { password_hash, ...rest } = user;
    const expired = user.password_expires_at ? (new Date(user.password_expires_at) <= new Date()) : false;
    rest.force_password_change = !!user.must_change_password || expired;
    return rest;
}

/**
 * Email-first sign-in: which space an email signs in to, so the page can show
 * the right welcome (and a company's logo) before the password. Never says
 * whether the email exists: unknown emails and administrators get the same
 * neutral answer. POST, so the email stays out of URLs and logs; rate limited
 * per address and per email in server.js.
 */
router.post('/identify', [
    (req, _res, next) => { req.typedEmail = String(req.body?.email || '').trim().slice(0, 254); next(); },
    body('email').isString().trim().isLength({ max: 254 }).isEmail().normalizeEmail(),
], async (req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    if (!validationResult(req).isEmpty()) return res.status(400).json({ error: 'Enter a valid email address.', code: 'BAD_EMAIL' });
    try {
        const orgSlug = typeof req.body?.org_slug === 'string' ? req.body.org_slug.trim() : '';
        res.json(await hints.presentationFor(req.db, req.body.email, { typedEmail: req.typedEmail, orgSlug }));
    } catch (error) {
        console.error('Identify error:', error.message);
        // The page still works without it: it shows the neutral welcome.
        res.json({ audience: 'platform' });
    }
});

// Login endpoint
router.post('/login', [
    // The address as typed, before it is normalised: the email key below finds
    // the account whichever way the address was written when it was created.
    (req, _res, next) => { req.typedEmail = String(req.body?.email || '').trim().slice(0, 254); next(); },
    body('email').isEmail().normalizeEmail(),
    body('password').isLength({ min: 6 })
], async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ 
                error: 'Validation failed', 
                details: errors.array() 
            });
        }

        const { email, password } = req.body;
        const orgSlug = typeof req.body?.org_slug === 'string' ? req.body.org_slug.trim() : '';
        let targetOrg = null;
        if (orgSlug) {
            if (!/^[a-z0-9-]{1,80}$/i.test(orgSlug) || !(await orgs.ready(req.db).catch(() => false))) {
                return res.status(404).json({
                    error: 'Organization not found',
                    code: 'ORG_NOT_FOUND',
                    message: 'This organization portal was not found.',
                });
            }
            targetOrg = await req.db.get(
                'SELECT * FROM organizations WHERE lower(slug) = lower($1) LIMIT 1',
                [orgSlug]
            );
            if (!targetOrg) {
                return res.status(404).json({
                    error: 'Organization not found',
                    code: 'ORG_NOT_FOUND',
                    message: 'This organization portal was not found.',
                });
            }
        }

        // Find user by email. Once migration 030 is applied, by email key too:
        // yate.ronald@gmail.com, yateronald@gmail.com and Yate.Ronald+x@gmail.com
        // are one inbox, so one account, however it was stored.
        const user = await hasColumn(req.db, 'users', 'email_key')
            ? await req.db.get(
                'SELECT * FROM users WHERE email = $1 OR email_key = lfwn_email_key($2) ORDER BY (email = $1) DESC, id LIMIT 1',
                [email, req.typedEmail || email])
            : await req.db.get(
                'SELECT * FROM users WHERE email = ?',
                [email]
            );

        // When signing in through a company's dedicated portal (/o/<slug>),
        // strictly require membership in that organization (candidate or org_admin).
        if (targetOrg) {
            const isOrgMember = !!user
                && Number(user.organization_id) === Number(targetOrg.id)
                && (user.role === 'candidate' || user.role === 'org_admin');
            if (!isOrgMember) {
                await verifyPassword(password, hints.DUMMY_HASH);
                const orgLabel = targetOrg.display_name || targetOrg.name;
                return res.status(403).json({
                    error: 'Not a member of this organization',
                    code: 'NOT_ORG_MEMBER',
                    org_name: orgLabel,
                    message: `This email address is not part of ${orgLabel}. Please sign in with an email belonging to this organization.`,
                });
            }
        }

        // Nothing here may tell a stranger whether the email has an account:
        // an unknown email takes as long, fails the same way and even "locks"
        // after as many attempts as a real one (services/signInHints.js).
        const lockedReply = (until, attempts) => res.status(423).json({
            error: 'Account temporarily locked',
            message: `Your account is temporarily locked due to multiple failed login attempts. Please try again after ${new Date(until).toLocaleString()}.`,
            code: 'ACCOUNT_LOCKED',
            locked_until: new Date(until).toISOString(),
            failed_attempts: attempts,
        });
        const wrongReply = ({ attempts, lockUntil }) => {
            if (lockUntil) {
                return res.status(423).json({
                    error: 'Invalid credentials',
                    code: 'ACCOUNT_LOCKED',
                    message: `Too many failed login attempts. Your account has been temporarily locked until ${lockUntil.toLocaleString()}.`,
                    locked_until: lockUntil.toISOString(),
                    failed_attempts: attempts,
                });
            }
            return res.status(401).json({ error: 'Invalid credentials', message: 'Email or password is incorrect', failed_attempts: attempts });
        };

        if (!user) {
            const ghost = hints.ghostLock(email);
            if (ghost) return lockedReply(ghost.until, ghost.attempts);
            await verifyPassword(password, hints.DUMMY_HASH);
            return wrongReply(hints.ghostFailure(email));
        }

        // A temporary lock is checked before the password, so it cannot be
        // brute-forced; unknown emails lock the same way (above).
        const lockStatus = await isAccountLocked(req.db, user.id);
        if (lockStatus.locked && lockStatus.reason === 'Temporarily locked') {
            return lockedReply(lockStatus.until, lockStatus.attempts);
        }

        // Verify password
        const isValidPassword = await verifyPassword(password, user.password_hash);
        if (!isValidPassword) {
            return wrongReply(await recordFailedLogin(req.db, user.id));
        }

        // A disabled account is only said to be disabled to someone who knows
        // its password.
        if (lockStatus.locked && lockStatus.reason === 'Account disabled') {
            return res.status(403).json({
                error: 'Account disabled',
                message: 'Your account has been disabled. Please contact the administrator.',
                code: 'ACCOUNT_DISABLED'
            });
        }

        // Successful login - reset failed attempts
        await resetFailedLogins(req.db, user.id);

        // Student/portal /login is strictly for portal accounts created by teachers, admins, or companies
        // (student, candidate/exam-only, teacher, admin, org_admin). Website learners always sign in
        // through the Learner Login on the website to open courses or the Exam Simulator.
        // Told only after password verification so unknown emails reveal nothing.
        if (user.role === 'learner') {
            return res.status(403).json({
                error: 'Website learner account',
                message: 'Website learner accounts must sign in through the Learner Login on the website to access courses and the Exam Simulator.',
                code: 'LEARNER_ACCOUNT',
            });
        }

        // A company account signs in on its company's own page (/o/<slug>) and nowhere
        // else: without that page's slug it is told to use its company's link. Said
        // after the password only.
        if (!targetOrg && (user.organization_id || user.role === 'org_admin')) {
            return res.status(403).json({
                error: 'Company sign-in link required',
                code: 'COMPANY_LINK_REQUIRED',
                manager: user.role === 'org_admin',
                message: user.role === 'org_admin'
                    ? 'Company accounts sign in from their company’s own sign-in link. Use the link you received with your company space.'
                    : 'Your account belongs to a company space. Please sign in from your company’s own sign-in link: ask your administrator or your manager to send it to you.',
            });
        }

        // A company account signs in only while its company is enabled. Checked
        // after the password, so the answer tells a stranger nothing.
        if (user.organization_id || user.role === 'org_admin') {
            const org = user.organization_id
                ? await req.db.get('SELECT * FROM organizations WHERE id = ?', [user.organization_id])
                : null;
            if (!org || org.status === 'suspended') return res.status(403).json(ORG_SUSPENDED);
            user.organization = orgs.brandOf(org);
        }

        // Some accounts may only be used on so many devices at a time (exam
        // candidates: two). A further sign-in is refused and shows which devices
        // hold the account, so a shared password simply runs out of room.
        const limit = sessions.limitFor(user.role);
        const tracked = await sessions.ready(req.db);
        let signedOutOthers = 0;
        if (limit !== null && tracked) {
            const live = await sessions.activeSessions(req.db, user.id);
            if (live.length >= limit) {
                const used = await sessions.takeoversToday(req.db, user.id);
                const mayTakeOver = used < sessions.TAKEOVERS_PER_DAY;
                const devices = live.map(s => sessions.publicView(s));

                if (req.body.sign_out_others !== true) {
                    return res.status(403).json({
                        error: 'Device limit reached',
                        message: `This account may be signed in on ${limit} devices at a time, and both are in use. Sign out on one of them, or sign out the other devices from here.`,
                        code: 'SESSION_LIMIT',
                        limit,
                        can_sign_out_others: mayTakeOver,
                        sessions: devices,
                    });
                }
                if (!mayTakeOver) {
                    return res.status(403).json({
                        error: 'Device limit reached',
                        message: 'This account has already signed out its other devices too many times today. Please contact your administrator.',
                        code: 'SESSION_TAKEOVER_BLOCKED',
                        limit,
                        can_sign_out_others: false,
                        sessions: devices,
                    });
                }
                signedOutOthers = await sessions.endAllForUser(req.db, user.id, 'takeover', null, { portal: true });
            }
        }

        // Generate JWT token (six months for the mobile app, a week elsewhere)
        const days = tokenDaysFor(req, user.role);
        const jti = tracked ? sessions.newId() : null;
        const token = generateToken(user.id, user.role, jti, days);
        if (jti) {
            try {
                await sessions.openSession(req.db, { userId: user.id, jti, expiresAt: tokenExpiry(days), req, tookOver: signedOutOthers });
            } catch (err) {
                console.error('Session creation failed:', err.message);
                // A capped account must be countable: refuse rather than let an
                // untracked device through. Other roles sign in as before.
                if (limit !== null) return res.status(503).json({ error: 'Sign-in unavailable', message: 'Please try again in a moment.' });
                await maybeOpenWebsiteSession(req, res, user);
                return res.json({ message: 'Login successful', token: generateToken(user.id, user.role, null, days), user: withoutPassword(user) });
            }
        }

        if (signedOutOthers) {
            // Tell the account holder: if someone else is using their password,
            // this is how they find out.
            await createNotification(req.db, {
                user_id: user.id,
                type: 'session_takeover',
                title: 'Your other devices were signed out',
                message: `A new sign-in on ${sessions.describeDevice(req.headers['user-agent'])} signed out ${signedOutOthers === 1 ? 'the other device' : `${signedOutOthers} other devices`} on your account. If this was not you, change your password and tell your administrator.`,
            });
        }

        await maybeOpenWebsiteSession(req, res, user);

        // Return user data (without password) and token
        res.json({
            message: 'Login successful',
            token,
            user: withoutPassword(user),
            signed_out_others: signedOutOthers || undefined,
        });

    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ error: 'Login failed' });
    }
});

// Get current user profile
router.get('/profile', authenticateToken, async (req, res) => {
    try {
        res.json({
            user: req.user
        });
    } catch (error) {
        console.error('Profile fetch error:', error);
        res.status(500).json({ error: 'Failed to fetch profile' });
    }
});

// Change password
router.put('/change-password', [
    authenticateToken,
    body('currentPassword').isString().isLength({ min: 1, max: 200 }),
    body('newPassword').isString()
], async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ 
                error: 'Validation failed', 
                details: errors.array() 
            });
        }

        const { currentPassword, newPassword } = req.body;
        const userId = req.user.id;

        // Get current user with password
        const user = await req.db.get(
            'SELECT password_hash, email FROM users WHERE id = ?',
            [userId]
        );

        // Wrong current passwords count like wrong sign-ins: a stolen session cannot be used
        // to try password after password here.
        const lock = await isAccountLocked(req.db, userId);
        if (lock.locked && lock.reason === 'Temporarily locked') {
            return res.status(423).json({
                error: `Too many wrong passwords. Please try again after ${new Date(lock.until).toLocaleString('en-GB', { timeZone: 'UTC' })} (UTC).`,
                code: 'ACCOUNT_LOCKED',
                locked_until: new Date(lock.until).toISOString(),
            });
        }

        // Verify current password
        const isValidPassword = user?.password_hash ? await verifyPassword(currentPassword, user.password_hash) : false;
        if (!isValidPassword) {
            await recordFailedLogin(req.db, userId);
            return res.status(400).json({ error: 'Current password is incorrect' });
        }
        await resetFailedLogins(req.db, userId);

        // The same rules as on the website: long enough, not trivial, not in a known breach.
        const problem = await passwordProblem(newPassword, { email: user.email });
        if (problem) return res.status(400).json({ error: PASSWORD_MESSAGES[problem], code: `PASSWORD_${problem.toUpperCase()}` });
        if (newPassword === currentPassword) {
            return res.status(400).json({ error: 'Choose a password different from the current one.', code: 'PASSWORD_SAME' });
        }

        // Hash new password
        const newPasswordHash = await hashPassword(newPassword);

        // Update password in database
        await req.db.run(
            "UPDATE users SET password_hash = ?, must_change_password = 0, password_changed_at = CURRENT_TIMESTAMP, password_expires_at = NOW() + INTERVAL '90 days', updated_at = CURRENT_TIMESTAMP WHERE id = ?",
            [newPasswordHash, userId]
        );

        // A new password signs out every other device: whoever had the old one
        // loses access immediately.
        const signedOut = await sessions.endAllForUser(req.db, userId, 'password', req.session?.id ?? null)
            .catch(() => 0);

        res.json({ message: 'Password changed successfully', signed_out_devices: signedOut || undefined });

    } catch (error) {
        console.error('Change password error:', error);
        res.status(500).json({ error: 'Failed to change password' });
    }
});

// Update current user profile (role-aware)
router.put('/profile', [
    authenticateToken,
    // Optional validations; enforced based on role below
    body('first_name').optional().isLength({ min: 1 }).trim(),
    body('last_name').optional().isLength({ min: 1 }).trim(),
    body('username').optional().isLength({ min: 3 }).trim(),
    body('email').optional().isEmail().normalizeEmail({ yahoo_remove_subaddress: false }),
    body('timezone').optional().isString().isLength({ max: 64 }),
], async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                error: 'Validation failed',
                details: errors.array()
            });
        }

        const userId = req.user.id;
        const role = req.user.role;

        // Determine allowed fields. Timezone can be updated by any role —
        // it's a personal display preference.
        const allowedForAll = ['first_name', 'last_name', 'username', 'timezone'];
        const allowedForAdmin = [...allowedForAll, 'email'];
        const allowed = role === 'admin' ? allowedForAdmin : allowedForAll;

        // Validate timezone against the IANA catalog if provided
        if (Object.prototype.hasOwnProperty.call(req.body, 'timezone')) {
            const { isValidTimezone } = require('../services/timezoneService');
            if (!isValidTimezone(req.body.timezone)) {
                return res.status(400).json({ error: 'Invalid timezone identifier' });
            }
        }

        // Build update set dynamically from request body but only for allowed fields
        const updates = [];
        const params = [];

        for (const key of allowed) {
            if (Object.prototype.hasOwnProperty.call(req.body, key)) {
                updates.push(`${key} = ?`);
                params.push(req.body[key]);
            }
        }

        if (updates.length === 0) {
            return res.status(400).json({ error: 'No valid fields provided to update' });
        }

        // Uniqueness checks
        if (req.body.username) {
            const existingUsername = await req.db.get(
                'SELECT id FROM users WHERE username = ? AND id != ?',
                [req.body.username, userId]
            );
            if (existingUsername) {
                return res.status(400).json({ error: 'Username already in use' });
            }
        }
        if (role === 'admin' && req.body.email) {
            const existingEmail = await req.db.get(
                'SELECT id FROM users WHERE email = ? AND id != ?',
                [req.body.email, userId]
            );
            if (existingEmail) {
                return res.status(400).json({ error: 'Email already in use' });
            }
        }

        // Execute update
        const sql = `UPDATE users SET ${updates.join(', ')}, updated_at = CURRENT_TIMESTAMP WHERE id = ?`;
        params.push(userId);
        await req.db.run(sql, params);

        // Fetch updated user
        const updatedUser = await req.db.get(
            'SELECT id, username, email, role, first_name, last_name, timezone, created_at, profile_photo_kdrive_file_id FROM users WHERE id = ?',
            [userId]
        );

        res.json({ message: 'Profile updated successfully', user: updatedUser });
    } catch (error) {
        console.error('Update profile error:', error);
        res.status(500).json({ error: 'Failed to update profile' });
    }
});

// Public list of supported timezones (for the profile dropdown).
// Doesn't require authentication — it's a static catalog.
router.get('/timezones', (_req, res) => {
    const { listTimezones } = require('../services/timezoneService');
    res.json({ groups: listTimezones() });
});

// Mobile app: renew the six-month session while the app is being used, so a
// teacher who opens it regularly is never asked to sign in again. The session
// (and so every sign-out, password change or admin action) stays the same.
router.post('/refresh', authenticateToken, async (req, res) => {
    try {
        // Only a token the app received at sign-in (marked `app: 'mobile'`). The header the app
        // sends is not proof (anyone can send it): it used to turn any week-long token into a
        // six-month one. The week-long tokens of the first app versions expired long ago.
        if (req.tokenClaims?.app !== 'mobile' || !MOBILE_ROLES.includes(req.user.role)) {
            return res.status(400).json({ error: 'Only the mobile app renews its session' });
        }
        const jti = req.tokenClaims.jti || null;
        const token = generateToken(req.user.id, req.user.role, jti, MOBILE_TOKEN_DAYS);
        const expiresAt = tokenExpiry(MOBILE_TOKEN_DAYS);
        if (req.session) await sessions.extendSession(req.db, req.session.id, expiresAt);
        res.json({ token, expires_at: expiresAt.toISOString() });
    } catch (error) {
        console.error('Token refresh error:', error);
        res.status(500).json({ error: 'Could not renew the session' });
    }
});

// Verify token endpoint
router.get('/verify', authenticateToken, (req, res) => {
    res.json({
        valid: true,
        user: req.user
    });
});

// ── Signed-in devices ──────────────────────────────────────────────────────
// Ending a session takes effect at once: its token is refused from then on.

// Sign out this device (frees one of the account's device slots).
router.post('/logout', authenticateToken, async (req, res) => {
    try {
        if (req.session) await sessions.endSessions(req.db, req.session.id, 'logout');
        await site.closeSiteSession(req.db, req, res, 'logout').catch(() => {});
        res.json({ message: 'Signed out' });
    } catch (error) {
        console.error('Logout error:', error);
        await site.closeSiteSession(req.db, req, res, 'logout').catch(() => {});
        // The client clears its token regardless; never leave it stuck signed in.
        res.json({ message: 'Signed out' });
    }
});

// My devices, so I can see and cut off anything I don't recognise.
router.get('/sessions', authenticateToken, async (req, res) => {
    try {
        const live = await sessions.activeSessions(req.db, req.user.id);
        const limit = sessions.limitFor(req.user.role);
        res.json({
            limit,
            idle_minutes: sessions.IDLE_MINUTES,
            sessions: live.map(s => sessions.publicView(s, req.session?.id)),
        });
    } catch (error) {
        console.error('Session list error:', error);
        res.status(500).json({ error: 'Failed to load your devices' });
    }
});

// Sign out one of my other devices.
router.delete('/sessions/:id', authenticateToken, async (req, res) => {
    try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id <= 0) return res.status(400).json({ error: 'Invalid device' });
        const live = await sessions.activeSessions(req.db, req.user.id);
        const target = live.find(s => Number(s.id) === id);
        if (!target) return res.status(404).json({ error: 'That device is already signed out' });
        await sessions.endSessions(req.db, id, 'logout');
        res.json({ message: 'Device signed out', current: Number(req.session?.id) === id });
    } catch (error) {
        console.error('Session revoke error:', error);
        res.status(500).json({ error: 'Failed to sign out that device' });
    }
});

module.exports = router;