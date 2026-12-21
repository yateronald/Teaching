/**
 * Opens a portal session (the Bearer token of /app) for an account whose
 * password has just been checked on the website's sign-in page.
 *
 * The same rules as the portal's own sign-in (routes/auth.js): an account that
 * is capped to a number of devices is refused past that number and shown which
 * devices hold it; it may sign the others out a few times a day; a capped
 * account is never let through uncounted; the holder is told when their other
 * devices were signed out.
 *
 * Returns { token, signedOutOthers } or { refusal: { status, body } }.
 */
const jwt = require('jsonwebtoken');
const { generateToken, tokenExpiry, tokenDaysFor } = require('../middleware/auth');
const sessions = require('./sessionService');
const { createNotification } = require('./notificationService');

// The same key as the portal's tokens (middleware/auth.js).
const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret_key';

/**
 * The portal session this browser still holds, sent with a new sign-in: when it
 * belongs to the very account that has just given its password, it is closed, so
 * that one device never counts twice. A token of anyone else, or one that is no
 * longer valid, changes nothing.
 */
async function retire(db, user, previousToken) {
    if (typeof previousToken !== 'string' || !previousToken || previousToken.length > 4096) return 0;
    try {
        const claims = jwt.verify(previousToken, JWT_SECRET);
        if (claims.aud !== undefined || !claims.jti || Number(claims.id) !== Number(user.id)) return 0;
        const session = await sessions.liveSession(db, claims.jti);
        if (!session || Number(session.user_id) !== Number(user.id)) return 0;
        return await sessions.endSessions(db, session.id, 'replaced');
    } catch {
        return 0;
    }
}

async function open(req, user, { signOutOthers = false, previousToken = null } = {}) {
    const limit = sessions.limitFor(user.role);
    const tracked = await sessions.ready(req.db);
    if (tracked) await retire(req.db, user, previousToken);
    let signedOut = 0;
    if (limit !== null && tracked) {
        const live = await sessions.activeSessions(req.db, user.id);
        if (live.length >= limit) {
            const used = await sessions.takeoversToday(req.db, user.id);
            const mayTakeOver = used < sessions.TAKEOVERS_PER_DAY;
            const devices = live.map(s => sessions.publicView(s));
            if (!signOutOthers) {
                return { refusal: { status: 403, body: {
                    error: 'Device limit reached',
                    message: `This account may be signed in on ${limit} devices at a time, and all of them are in use. Sign out on one of them, or sign out the other devices from here.`,
                    code: 'SESSION_LIMIT',
                    limit,
                    can_sign_out_others: mayTakeOver,
                    sessions: devices,
                } } };
            }
            if (!mayTakeOver) {
                return { refusal: { status: 403, body: {
                    error: 'Device limit reached',
                    message: 'This account has already signed out its other devices too many times today. Please contact your administrator.',
                    code: 'SESSION_TAKEOVER_BLOCKED',
                    limit,
                    can_sign_out_others: false,
                    sessions: devices,
                } } };
            }
            signedOut = await sessions.endAllForUser(req.db, user.id, 'takeover', null, { portal: true });
        }
    }

    const days = tokenDaysFor(req, user.role);
    const jti = tracked ? sessions.newId() : null;
    let token = generateToken(user.id, user.role, jti, days);
    if (jti) {
        try {
            await sessions.openSession(req.db, { userId: user.id, jti, expiresAt: tokenExpiry(days), req, tookOver: signedOut });
        } catch (err) {
            console.error('[sign-in] portal session not recorded:', err.message);
            // A capped account must be countable: refuse rather than let an untracked device through.
            if (limit !== null) {
                return { refusal: { status: 503, body: { error: 'Sign-in is temporarily unavailable. Please try again in a moment.', code: 'UNAVAILABLE' } } };
            }
            token = generateToken(user.id, user.role, null, days);
        }
    }

    if (signedOut) {
        // If someone else is using their password, this is how the holder finds out.
        await createNotification(req.db, {
            user_id: user.id,
            type: 'session_takeover',
            title: 'Your other devices were signed out',
            message: `A new sign-in on ${sessions.describeDevice(req.headers['user-agent'])} signed out ${signedOut === 1 ? 'the other device' : `${signedOut} other devices`} on your account. If this was not you, change your password now.`,
        }).catch(() => {});
    }
    return { token, signedOutOthers: signedOut };
}

module.exports = { open, retire };
