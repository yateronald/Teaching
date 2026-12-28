/**
 * Accounts of the public website (the courses): sign-up with an email code or
 * with Google, sign-in, sign-out, password reset, "My account" and the
 * Premium request.
 *
 * Rules that hold everywhere below:
 *  - One account per inbox: every lookup goes through the email key.
 *  - An account exists only once its email is confirmed (a code, the link in
 *    the same email, or Google saying it verified the address).
 *  - Sign-up blocks duplicate emails before OTP / Google completion and alerts
 *    the inbox owner (at most once an hour); password reset always answers the
 *    same way so strangers cannot probe addresses there.
 *  - Website sessions are cookies the page's scripts cannot read, and every
 *    change must come from the website itself (siteWriteGuard).
 */
const express = require('express');
const crypto = require('crypto');
const bcrypt = require('bcryptjs');
const rateLimit = require('express-rate-limit');
const { ipKeyGenerator } = require('express-rate-limit');
const {
    authenticateToken, generateToken, tokenExpiry, TOKEN_DAYS = 7,
    verifyPassword, recordFailedLogin, resetFailedLogins, isAccountLocked,
} = require('../middleware/auth');
const { createNotification } = require('../services/notificationService');
const { hasColumn } = require('../services/schemaFeatures');
const portalSignIn = require('../services/portalSignIn');
const hints = require('../services/signInHints');
const sessions = require('../services/sessionService');
const { checkEmail, cleanEmail, emailKey, maskEmail } = require('../services/emailIdentity');
const { passwordProblem } = require('../services/passwordPolicy');
const { validateWhatsApp, cleanFrenchLevel } = require('../services/phoneValidation');
const access = require('../services/learnAccess');
const trials = require('../services/learnTrials');
const welcomeVoucher = require('../services/learnWelcome');
const offerBand = require('../services/learnOfferBand');
const site = require('../services/siteSession');
const google = require('../services/googleAuth');
const billing = require('../services/billing');
const learnMode = require('../services/learnMode');
const certificates = require('../services/learnPathCertificates');
const learnEvents = require('../services/learnEvents');
const templates = require('../emails/templates/learnAccount');
const { buildPasswordResetSuccessTemplate } = require('../emails/templates/passwordResetSuccess');
const { sendEmail, canSendNow } = require('../emails/brevoService');
const resetAsks = require('../services/resetAsks');

const router = express.Router();
router.use(site.siteWriteGuard);
router.use((req, res, next) => {
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('Pragma', 'no-cache');
    res.setHeader('Vary', 'Cookie');
    next();
});

const TERMS_VERSION = process.env.LEARN_TERMS_VERSION || '2026-12-20';
const CODE_MINUTES = 15;
const SIGNUP_HOURS = 24;
const MAX_TRIES = 5;
const MAX_SENDS = 5;
const RESEND_SECONDS = 60;
const SECRET = process.env.JWT_SECRET || 'dev_secret_key';

// ── Small helpers ──
const sha256 = (s) => crypto.createHash('sha256').update(String(s)).digest('hex');
const hmac = (s) => crypto.createHmac('sha256', SECRET).update(String(s)).digest('hex');
const newHandle = () => crypto.randomBytes(32).toString('base64url');
const newCode = () => String(crypto.randomInt(0, 1000000)).padStart(6, '0');
const sameHex = (a, b) => typeof a === 'string' && typeof b === 'string' && a.length === b.length
    && crypto.timingSafeEqual(Buffer.from(a, 'hex'), Buffer.from(b, 'hex'));
const langOf = (v) => (v === 'fr' ? 'fr' : 'en');
const ipOf = (req) => String(req.ip || '').replace('::ffff:', '').slice(0, 45) || null;

/** The website pages these routes send people to (same addresses as frontend/src/learn/account/paths.ts). */
const PAGES = {
    en: { signIn: '/learn/sign-in/', signUp: '/learn/sign-up/', forgot: '/learn/forgot-password/', account: '/learn/account/', subscription: '/learn/subscription/', complete: '/learn/complete-account/', hub: '/learn/' },
    fr: { signIn: '/fr/apprendre/connexion/', signUp: '/fr/apprendre/inscription/', forgot: '/fr/apprendre/mot-de-passe-oublie/', account: '/fr/apprendre/compte/', subscription: '/fr/apprendre/abonnement/', complete: '/fr/apprendre/finaliser-compte/', hub: '/fr/apprendre/' },
};
const siteBase = () => String(process.env.LEARN_SITE_URL || process.env.FRONTEND_URL || '').trim().replace(/\/+$/, '');
const pageUrl = (lang, page, query = '') => `${siteBase()}${PAGES[langOf(lang)][page]}${query}`;

/** A return address inside the courses only: never another site (no open redirect). */
function safeNext(next, lang) {
    const n = String(next || '');
    if (n.length > 300 || !/^\/(learn|fr\/apprendre)(\/|$)/.test(n) || n.includes('//') || n.includes('\\')) return PAGES[langOf(lang)].account;
    return n;
}

/**
 * Emails of the website. LEARN_EMAIL_DRY_RUN=true writes them to the log instead (local tests).
 * `urgent`: a code, for a person waiting with the page open; `important`: a security notice
 * (emails/brevoService.js).
 */
function mail(to, { subject, html, text }, { urgent = false, important = false } = {}) {
    if (String(process.env.LEARN_EMAIL_DRY_RUN || '').toLowerCase() === 'true') {
        console.log(`[learn-email] not sent (dry run) to ${maskEmail(to)}: ${subject}`);
        if (process.env.NODE_ENV !== 'production') console.log(`[learn-email] ${text.replace(/\n+/g, ' | ')}`);
        return Promise.resolve();
    }
    const from = process.env.EMAIL_FROM || process.env.EMAIL_USER || 'support@learnfrenchwithnatives.com';
    const fromName = process.env.EMAIL_FROM_NAME || 'Learn French with Natives';
    return sendEmail({ from: from.includes('<') ? from : `${fromName} <${from}>`, to, subject, html, text, urgent, important })
        .catch(err => console.error(`[learn-email] failed to ${maskEmail(to)}:`, err.message));
}

const fail = (res, status, code, error, extra = {}) => res.status(status).json({ error, code, ...extra });

const PASSWORD_MESSAGES = {
    too_short: 'Use at least 10 characters.',
    too_long: 'Use at most 128 characters.',
    too_simple: 'This password is too easy to guess. Mix words, numbers or symbols.',
    breached: 'This password appeared in a data breach elsewhere. Choose another one.',
};
const EMAIL_MESSAGES = {
    invalid: 'Enter a valid email address.',
    disposable: 'Please use a permanent email address. You will need it for your receipts and to recover your account.',
    relay: 'Please use your real email address, not a forwarding address.',
    no_mail: 'This email address cannot receive emails. Check it for typos.',
};
const emailProblemCode = (p) => ({ invalid: 'BAD_EMAIL', disposable: 'EMAIL_DISPOSABLE', relay: 'EMAIL_RELAY', no_mail: 'EMAIL_NO_MAIL' }[p] || 'BAD_EMAIL');

/** Accounts are only looked up by email key once migration 030 is applied. */
async function requireReady(req, res) {
    if (await access.ready(req.db)) return true;
    fail(res, 503, 'NOT_READY', 'Website accounts are not available yet.');
    return false;
}

const findByEmail = (db, email) => db.get('SELECT * FROM users WHERE email_key = lfwn_email_key($1) ORDER BY id LIMIT 1', [email]);

// A password chosen here starts a new 90 days, for every account: students, teachers, administrators,
// candidates (as in their own platform: routes/auth.js, routes/passwordReset.js) and, since migration
// 051, learners who sign in with a password. An account that only uses Google has no password to renew.
const NEW_PASSWORD_EXPIRY = "NOW() + INTERVAL '90 days'";
/** A password that has to be changed before anything else: set by an administrator, or 90 days old. */
const passwordDue = (u) => !!u.must_change_password || (!!u.password_expires_at && new Date(u.password_expires_at) <= new Date());
/** How long the "choose a new password" step of a sign-in stays open. */
const RENEW_MINUTES = 15;

/** A free username derived from the email ("awa.diop", "awa.diop2", …). */
async function freeUsername(db, email) {
    const base = email.split('@')[0].toLowerCase().replace(/[^a-z0-9._-]+/g, '').slice(0, 40) || 'learner';
    const padded = base.length >= 3 ? base : `${base}learner`;
    for (let i = 1; i < 200; i += 1) {
        const name = i === 1 ? padded : `${padded}${i}`;
        if (!(await db.get('SELECT 1 AS x FROM users WHERE lower(username) = $1', [name]))) return name;
    }
    return `${padded}${crypto.randomBytes(3).toString('hex')}`;
}

const cleanName = (v) => String(v ?? '').replace(/[\u0000-\u001f<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 50);
const cleanCountry = (v) => (/^[A-Z]{2}$/.test(String(v || '').toUpperCase()) ? String(v).toUpperCase() : null);
/** A learner's goal in their own words (migration 050): one paragraph of plain text, 300 characters at most. */
const cleanGoal = (v) => (typeof v === 'string' ? v : '').replace(/[\u0000-\u001f\u007f<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 300);
/** The sign-up form asks for the full name in one field: "Awa Diop" is first name "Awa", last name "Diop". */
function splitFullName(v) {
    const full = String(v ?? '').replace(/[\u0000-\u001f<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 101);
    const cut = full.indexOf(' ');
    return cut < 0 ? { first: cleanName(full), last: '' } : { first: cleanName(full.slice(0, cut)), last: cleanName(full.slice(cut + 1)) };
}

function checkProfileFields(body, country) {
    const wp = validateWhatsApp(body?.whatsapp, country);
    if (!wp.ok) {
        if (wp.problem === 'country_mismatch') {
            return { err: [400, 'WHATSAPP_COUNTRY_MISMATCH', `Enter a WhatsApp number matching your selected country (${wp.dial}).`] };
        }
        return { err: [400, 'BAD_WHATSAPP', wp.ex ? `Enter a valid WhatsApp number (e.g. ${wp.dial} ${wp.ex}).` : 'Enter a valid WhatsApp number.'] };
    }
    const frenchLevel = cleanFrenchLevel(body?.french_level);
    if (!frenchLevel) return { err: [400, 'BAD_FRENCH_LEVEL', 'Choose your current French level.'] };
    return { whatsapp: wp.e164, frenchLevel };
}

/** Creates a learner account (email already confirmed). Null when the email key was taken meanwhile. */
async function createLearner(db, p) {
    const username = await freeUsername(db, p.email);
    // The goal has its column since migration 050: before it, the account is made without it.
    const goal = p.goal && await hasColumn(db, 'users', 'learning_goal') ? p.goal : null;
    try {
        return await db.get(
            `INSERT INTO users (username, email, password_hash, role, first_name, last_name, is_active, must_change_password,
                                email_verified_at, signup_source, country, whatsapp, french_level, preferred_lang,
                                terms_version, terms_accepted_at, marketing_opt_in, has_password, password_changed_at, google_sub,
                                password_expires_at${goal ? ', learning_goal' : ''})
             VALUES ($1, $2, $3, 'learner', $4, $5, true, 0, now(), $6, $7, $8, $9, $10, $11, now(), $12, $13, now(), $14,
                     CASE WHEN $13 THEN now() + INTERVAL '90 days' END${goal ? ', $15' : ''})
             RETURNING *`,
            [username, p.email, p.passwordHash, p.firstName, p.lastName || '', p.source, p.country,
                p.whatsapp || null, p.frenchLevel || null, p.lang, TERMS_VERSION,
                !!p.marketing, p.hasPassword !== false, p.googleSub || null, ...(goal ? [goal] : [])]);
    } catch (err) {
        if (err.code === '23505') return null;
        throw err;
    }
}

async function certConfigOf(db) {
    try {
        const s = await certificates.getSettings(db);
        return {
            certificates_enabled: s.certificatesEnabled,
            module_pass_percent: s.modulePassPercent,
            final_pass_percent: s.passPercent,
        };
    } catch {
        return { certificates_enabled: true, module_pass_percent: 80, final_pass_percent: 80 };
    }
}

/**
 * When the new design went online: the first time the production server answers a
 * signed-in person with this code (kept in learn_settings, so it never moves afterwards;
 * a copy run on a computer only reads it). NEW_DESIGN_LAUNCH_AT, an ISO date, sets it by
 * hand instead. Null when it is not known yet.
 */
let designLaunch = null;
async function newDesignLaunch(db) {
    if (designLaunch) return designLaunch;
    const fixed = Date.parse(String(process.env.NEW_DESIGN_LAUNCH_AT || ''));
    if (Number.isFinite(fixed)) return (designLaunch = new Date(fixed));
    try {
        if (process.env.NODE_ENV === 'production') {
            await db.run(
                "INSERT INTO learn_settings (key, value) VALUES ('new_design_launched_at', $1) ON CONFLICT (key) DO NOTHING",
                [new Date().toISOString()]);
        }
        const row = await db.get("SELECT value FROM learn_settings WHERE key = 'new_design_launched_at'");
        const at = Date.parse(String(row?.value || ''));
        return Number.isFinite(at) ? (designLaunch = new Date(at)) : null;
    } catch {
        return null;
    }
}

/**
 * The one-time welcome to the new learning space (users.learn_welcome, migration 046):
 * { pending, kind }. Only an account that existed before the new design went online is
 * told about the new design ('new_ui'); an account made since gets the first welcome
 * ('first'), never "new design". Decided by the account's creation date, so an account
 * made between the migration and the deploy still counts as an existing one.
 * Null until the migration has run: nothing is shown then.
 */
/**
 * The offer kept in a line at the top of the learner's pages, one at a time: the welcome
 * voucher of a new account while it can still be used (services/learnWelcome.js), otherwise
 * a voucher the team gave this person (services/learnOfferBand.js).
 */
async function topOffers(db, user, a) {
    if (!user) return { welcome_voucher: null, offer_voucher: null };
    const welcome = await welcomeVoucher.offerFor(db, user, a);
    return { welcome_voucher: welcome, offer_voucher: welcome ? null : await offerBand.givenOfferFor(db, user, a) };
}

async function welcomeOf(db, userId) {
    try {
        if (!userId || !(await hasColumn(db, 'users', 'learn_welcome'))) return null;
        const row = await db.get('SELECT learn_welcome, created_at FROM users WHERE id = $1', [userId]);
        if (!row) return null;
        const launch = await newDesignLaunch(db);
        const made = row.created_at ? new Date(row.created_at) : null;
        const existing = launch ? !made || made < launch : row.learn_welcome === 'new_ui';
        return { pending: row.learn_welcome !== 'done', kind: existing ? 'new_ui' : 'first' };
    } catch {
        return null;
    }
}

/**
 * The account as the website sees it, with the learner's goal (users.learning_goal, migration 050).
 * Before the migration there is no `goal` at all in the answer: the pages then leave the field out.
 */
async function accountOf(db, user) {
    const out = site.publicUser(user);
    if (!out) return out;
    try {
        if (await hasColumn(db, 'users', 'learning_goal')) {
            const row = await db.get('SELECT learning_goal FROM users WHERE id = $1', [user.id]);
            out.goal = row?.learning_goal || null;
        }
    } catch { /* the goal is left out */ }
    return out;
}

/** Signs a person in on the website and answers with who they are and what they may use. */
async function signedIn(req, res, user, extra = {}) {
    await site.openSiteSession(req.db, req, res, user);
    const [fresh, payments, mode, examSalesEnabled, certCfg] = await Promise.all([
        req.db.get(`SELECT ${site.USER_FIELDS} FROM users WHERE id = $1`, [user.id]),
        billing.enabled(req.db).catch(() => false),
        learnMode.getMode(req.db, { fresh: true }),
        learnMode.getExamSalesEnabled(req.db, { fresh: true }),
        certConfigOf(req.db),
    ]);
    const a = await access.accessFor(req.db, fresh);
    res.setHeader('X-Learn-Mode', mode);
    return res.json({
        user: await accountOf(req.db, fresh),
        access: access.publicAccess(a),
        welcome: await welcomeOf(req.db, fresh.id),
        ...(await topOffers(req.db, fresh, a)),
        mode,
        exam_sales_enabled: examSalesEnabled,
        google: google.config().enabled,
        payments,
        ...certCfg,
        ...extra,
    });
}

/** Why an existing account cannot sign in on the website, if it cannot. */
async function websiteRefusal(db, user) {
    if (!user.is_active) return { status: 403, code: 'ACCOUNT_DISABLED', error: 'Your account has been disabled. Please contact us.' };
    if (user.organization_id) {
        const org = await db.get('SELECT status FROM organizations WHERE id = $1', [user.organization_id]);
        if (!org || org.status === 'suspended') return { status: 403, code: 'ORG_SUSPENDED', error: 'Your company’s account is disabled. Please contact your company manager.' };
    }
    const a = await access.accessFor(db, user);
    if (!a.website) {
        return {
            status: 403,
            code: 'WEBSITE_ACCESS_OFF',
            error: user.organization_id
                ? 'Your account is managed by your company. Online courses are not enabled for it yet: ask your company manager.'
                : 'Your account is managed by your school. Online courses are not enabled for it yet: ask your teacher or contact us.',
        };
    }
    return null;
}

// ═══ Configuration the website needs ═══
router.get('/config', async (req, res) => {
    const [payments, mode, examSalesEnabled, certs] = await Promise.all([
        billing.enabled(req.db).catch(() => false),
        learnMode.getMode(req.db, { fresh: true }),
        learnMode.getExamSalesEnabled(req.db, { fresh: true }),
        certConfigOf(req.db),
    ]);
    res.setHeader('X-Learn-Mode', mode);
    res.json({
        google: google.config().enabled,
        payments,
        mode,
        exam_sales_enabled: examSalesEnabled,
        ...certs,
        terms_version: TERMS_VERSION,
    });
});

// ═══ Who is signed in ═══
router.get('/me', site.siteAuth(), async (req, res) => {
    const user = req.siteUser;
    let request = null;
    if (user && await access.ready(req.db)) {
        request = await req.db.get(
            "SELECT status, created_at FROM learn_premium_requests WHERE user_id = $1 AND status = 'open'", [user.id]);
    }
    const [payments, mode, examSalesEnabled, certs] = await Promise.all([
        billing.enabled(req.db).catch(() => false),
        learnMode.getMode(req.db, { fresh: true }),
        learnMode.getExamSalesEnabled(req.db, { fresh: true }),
        certConfigOf(req.db),
    ]);
    res.setHeader('X-Learn-Mode', mode);
    res.json({
        user: await accountOf(req.db, user),
        access: access.publicAccess(req.siteAccess),
        welcome: user ? await welcomeOf(req.db, user.id) : null,
        // The offer kept at the top of the learner's pages: see topOffers.
        ...(await topOffers(req.db, user, req.siteAccess)),
        premium_request: request || null,
        mode,
        exam_sales_enabled: examSalesEnabled,
        ...certs,
        google: google.config().enabled,
        payments,
    });
});

// ═══ Bridge an active portal session (Admin / Teacher / Student / Candidate / Org Admin) ═══
router.post('/portal-sync', authenticateToken, async (req, res) => {
    try {
        const [fresh, payments, mode, certs] = await Promise.all([
            req.db.get(`SELECT ${site.USER_FIELDS} FROM users WHERE id = $1 AND is_active = true`, [req.user.id]),
            billing.enabled(req.db).catch(() => false),
            learnMode.getMode(req.db, { fresh: true }),
            certConfigOf(req.db),
        ]);
        res.setHeader('X-Learn-Mode', mode);
        if (!fresh) return fail(res, 401, 'SESSION_ENDED', 'Account unavailable.');
        const a = await access.accessFor(req.db, fresh);
        if (a.website) {
            await site.openSiteSession(req.db, req, res, fresh).catch(err => {
                console.warn('[site-auth] portal-sync cookie skipped:', err.message);
            });
            let request = null;
            if (await access.ready(req.db)) {
                request = await req.db.get(
                    "SELECT status, created_at FROM learn_premium_requests WHERE user_id = $1 AND status = 'open'", [fresh.id]);
            }
            return res.json({
                user: await accountOf(req.db, fresh),
                portal_user: null,
                access: access.publicAccess(a),
                welcome: await welcomeOf(req.db, fresh.id),
                ...(await topOffers(req.db, fresh, a)),
                portal_only: false,
                premium_request: request || null,
                mode,
                ...certs,
                google: google.config().enabled,
                payments,
            });
        }
        // Portal-only user without online-courses access: share display identity ONLY, stay visitor on access.
        return res.json({
            user: null,
            portal_user: {
                id: fresh.id,
                first_name: fresh.first_name,
                last_name: fresh.last_name || '',
                email: fresh.email,
                role: fresh.role,
            },
            access: access.publicAccess(site.VISITOR),
            portal_only: true,
            premium_request: null,
            mode,
            ...certs,
            google: google.config().enabled,
            payments,
        });
    } catch (err) {
        console.error('[site-auth] portal sync failed:', err.message);
        return fail(res, 500, 'FAILED', 'Could not verify portal session.');
    }
});

// ═══ One-click website -> Exam Simulator Portal session bridge ═══
// A website session lasts for weeks and never ends for idleness, so it must not
// be worth more than the courses and the exam space it was made for. It opens
// the portal for a learner, a student or a candidate. Accounts that run other
// people's (administrator, teacher, company manager) get no token here: only
// the address of their space, where the portal's own session, or its sign-in
// page with its password, lockout and limiter, decides.
const PORTAL_SIGN_IN_ONLY = new Set([...access.STAFF, 'org_admin']);
const PORTAL_HOME = {
    admin: '/app/dashboard',
    teacher: '/app/teacher-dashboard',
    student: '/app/student-dashboard',
    org_admin: '/app/org',
    candidate: '/app/exam-home',
    learner: '/app/exam-home',
};
// Every token opens a portal session and may sign other devices out: a person
// needs a few, a script gets no more. Counted per account.
const portalTokenLimit = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 12,
    keyGenerator: (req) => (req.siteUser ? `u:${req.siteUser.id}` : `ip:${ipKeyGenerator(req.ip)}`),
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: { error: 'Too many attempts. Please wait a few minutes and try again.', code: 'TOO_MANY' },
});

router.post('/exam-portal-token', site.siteAuth({ required: true }), portalTokenLimit, async (req, res) => {
    try {
        const fresh = await req.db.get(
            `SELECT id, username, email, role, first_name, last_name, timezone, is_active,
                    profile_photo_kdrive_file_id, organization_id, created_at
               FROM users
              WHERE id = $1 AND is_active = true`,
            [req.siteUser.id],
        );
        if (!fresh) return fail(res, 401, 'SESSION_ENDED', 'Account unavailable.');
        if (PORTAL_SIGN_IN_ONLY.has(fresh.role)) {
            return res.json({ token: null, portal_sign_in: true, redirect: PORTAL_HOME[fresh.role] });
        }

        let examAccess = null;
        if (fresh.role === 'learner') {
            const examLic = await access.examPass(req.db, fresh);
            if (!examLic) {
                const expired = await access.hadExpiredExamLicense(req.db, fresh.id);
                return fail(
                    res,
                    403,
                    expired ? 'EXAM_ACCESS_EXPIRED' : 'EXAM_PLAN_REQUIRED',
                    expired
                        ? 'Your Exam Simulator access has expired. Renew your plan to continue.'
                        : 'An Exam Simulator or Premium plan is required to open the Exam Portal.',
                );
            }
            examAccess = { active: true, tier: examLic.tier, until: examLic.until || null };
        }

        const limit = sessions.limitFor(fresh.role);
        const tracked = await sessions.ready(req.db);
        let signedOutOthers = 0;
        if (limit !== null && tracked) {
            const live = await sessions.activeSessions(req.db, fresh.id);
            if (live.length >= limit) {
                const used = await sessions.takeoversToday(req.db, fresh.id);
                const mayTakeOver = used < sessions.TAKEOVERS_PER_DAY;
                const devices = live.map(s => sessions.publicView(s));
                if (req.body?.sign_out_others !== true) {
                    return res.status(403).json({
                        error: 'Device limit reached',
                        message: `This account may be signed in on ${limit} devices at a time, and both are in use.`,
                        code: 'SESSION_LIMIT',
                        limit,
                        can_sign_out_others: mayTakeOver,
                        sessions: devices,
                    });
                }
                if (!mayTakeOver) {
                    return res.status(403).json({
                        error: 'Device limit reached',
                        message: 'This account has already signed out its other devices too many times today.',
                        code: 'SESSION_TAKEOVER_BLOCKED',
                        limit,
                        can_sign_out_others: false,
                        sessions: devices,
                    });
                }
                signedOutOthers = await sessions.endAllForUser(req.db, fresh.id, 'takeover', null, { portal: true });
            }
        }

        const jti = tracked ? sessions.newId() : null;
        const tokenDays = Number.isInteger(TOKEN_DAYS) ? TOKEN_DAYS : 7;
        const token = generateToken(fresh.id, fresh.role, jti, tokenDays);
        if (jti) {
            try {
                await sessions.openSession(req.db, {
                    userId: fresh.id,
                    jti,
                    expiresAt: tokenExpiry(tokenDays),
                    req,
                    tookOver: signedOutOthers,
                });
            } catch (err) {
                console.error('[site-auth] exam portal session failed:', err.message);
                if (limit !== null) {
                    return fail(res, 503, 'UNAVAILABLE', 'Sign-in is temporarily unavailable. Please try again in a moment.');
                }
            }
        }

        if (signedOutOthers) {
            await createNotification(req.db, {
                user_id: fresh.id,
                type: 'session_takeover',
                title: 'Your other devices were signed out',
                message: `A new sign-in on ${sessions.describeDevice(req.headers['user-agent'])} signed out ${signedOutOthers === 1 ? 'the other device' : `${signedOutOthers} other devices`} on your exam space.`,
            }).catch(() => {});
        }

        return res.json({
            token,
            redirect: PORTAL_HOME[fresh.role] || '/app/exam-home',
            signed_out_others: signedOutOthers || undefined,
            user: {
                id: fresh.id,
                username: fresh.username,
                email: fresh.email,
                role: fresh.role,
                first_name: fresh.first_name,
                last_name: fresh.last_name || '',
                timezone: fresh.timezone || 'UTC',
                profile_photo_kdrive_file_id: fresh.profile_photo_kdrive_file_id || null,
                organization_id: fresh.organization_id || null,
                created_at: fresh.created_at,
                ...(examAccess ? { exam_access: examAccess } : {}),
            },
        });
    } catch (err) {
        console.error('[site-auth] exam portal token failed:', err.message);
        return fail(res, 500, 'FAILED', 'Could not open the exam portal right now.');
    }
});

// ═══ Live mode & entitlement stream (SSE) ═══
router.get('/events', site.siteAuth(), async (req, res) => {
    try {
        const [mode, certs] = await Promise.all([
            learnMode.getMode(req.db, { fresh: true }),
            certConfigOf(req.db),
        ]);
        res.setHeader('Content-Type', 'text/event-stream');
        res.setHeader('Cache-Control', 'no-cache, no-store, no-transform');
        res.setHeader('Connection', 'keep-alive');
        res.setHeader('X-Accel-Buffering', 'no');
        res.flushHeaders?.();
        res.write(`event: state\ndata: ${JSON.stringify({
            mode,
            ...certs,
            level: req.siteAccess?.level || 'visitor',
            userId: req.siteUser?.id || null,
        })}\n\n`);
        res.flush?.();
        learnEvents.subscribe(res, {
            userId: req.siteUser?.id || null,
            orgId: req.siteUser?.organization_id || null,
        });
    } catch (err) {
        console.error('[site-auth] events failed:', err.message);
        if (!res.headersSent) res.status(503).end();
        else res.end();
    }
});

/**
 * Records a blocked registration attempt for an email that already has an
 * account, enforcing the 5/hour per-email rate limit and alerting the owner
 * by email at most once an hour.
 */
async function notifyExistingSignupAttempt(req, existing, { email, key, firstName, country = null, lang = 'en', via = 'email' }) {
    const resolvedKey = key || emailKey(email || existing?.email);
    const targetEmail = existing?.email || email;
    const safeEmail = String(email || targetEmail || '').slice(0, 100);
    const told = await req.db.get(
        "SELECT 1 AS x FROM learn_pending_signups WHERE email_key = $1 AND code_hash IS NULL AND created_at > now() - INTERVAL '1 hour'", [resolvedKey]);
    await req.db.run(
        `INSERT INTO learn_pending_signups (handle_hash, email, email_key, first_name, password_hash, country, lang, marketing_opt_in, terms_version, expires_at, used_at, ip)
         VALUES ($1, $2, $3, $4, '!blocked', $5, $6, false, $7, now(), now(), $8)`,
        [sha256(newHandle()), safeEmail, resolvedKey.slice(0, 100), cleanName(firstName) || 'Attempt', country, langOf(lang), TERMS_VERSION, ipOf(req)]);
    if (!told && existing?.is_active && targetEmail) {
        const a = await access.accessFor(req.db, { ...existing, learn_access: existing.learn_access });
        const mailLang = langOf(existing.preferred_lang || lang);
        mail(targetEmail, templates.existingAccount({
            lang: mailLang,
            name: existing.first_name,
            portalOnly: !a.website,
            via,
            signInUrl: pageUrl(mailLang, 'signIn'),
            resetUrl: pageUrl(mailLang, 'forgot'),
        }));
    }
}

// ═══ Sign-up with email: step 1, the form ═══
router.post('/signup', async (req, res) => {
    try {
        if (!(await requireReady(req, res))) return;
        const b = req.body || {};
        const lang = langOf(b.lang);
        // A filled hidden field, or a form sent faster than a person can type,
        // is a robot: it gets an answer that looks like success and nothing else.
        if (String(b.website || '').trim() || (Number(b.elapsed_ms) > 0 && Number(b.elapsed_ms) < 1500)) {
            return res.json({ handle: newHandle(), resend_in: RESEND_SECONDS });
        }
        // The form sends the full name in one field (an older page still sends the first name alone).
        const named = b.full_name !== undefined ? splitFullName(b.full_name) : { first: cleanName(b.first_name), last: '' };
        const firstName = named.first;
        if (!firstName) return fail(res, 400, 'BAD_NAME', 'Enter your name.');
        const goal = cleanGoal(b.goal);
        const country = cleanCountry(b.country);
        if (!country) return fail(res, 400, 'BAD_COUNTRY', 'Choose your country.');
        const profile = checkProfileFields(b, country);
        if (profile.err) return fail(res, ...profile.err);
        if (b.terms !== true) return fail(res, 400, 'TERMS_REQUIRED', 'Please accept the terms and the privacy policy.');

        const check = await checkEmail(b.email);
        if (!check.ok) return fail(res, 400, emailProblemCode(check.problem), EMAIL_MESSAGES[check.problem] || EMAIL_MESSAGES.invalid);
        if (check.suggestion && b.keep_email !== true) {
            return fail(res, 409, 'EMAIL_TYPO', `Did you mean ${check.suggestion}?`, { suggestion: check.suggestion });
        }
        const problem = await passwordProblem(b.password, { email: check.email });
        if (problem) return fail(res, 400, `PASSWORD_${problem.toUpperCase()}`, PASSWORD_MESSAGES[problem]);

        // At most 5 sign-ups per inbox per hour, whoever asks.
        const recent = await req.db.get(
            "SELECT COUNT(*)::int AS n FROM learn_pending_signups WHERE email_key = $1 AND created_at > now() - INTERVAL '1 hour'", [check.key]);
        if (recent.n >= 5) return fail(res, 429, 'TOO_MANY', 'Too many attempts with this email. Please try again in an hour.');

        // No code can leave: said before anything is written, the same for every email.
        if (!(await mailCanLeave())) return fail(res, 503, 'MAIL_UNAVAILABLE', MAIL_DOWN);

        // Equalize response timing before revealing that this email already has an account.
        const passwordHash = await bcrypt.hash(String(b.password), 12);
        const existing = await req.db.get(
            'SELECT id, email, role, first_name, preferred_lang, organization_id, learn_access, is_active FROM users WHERE email_key = $1 LIMIT 1',
            [check.key]);
        if (existing) {
            await notifyExistingSignupAttempt(req, existing, {
                email: check.email, key: check.key, firstName, country, lang, via: 'email',
            });
            return fail(res, 409, 'EMAIL_TAKEN', 'An account already exists with this email. Please sign in instead.');
        }

        const handle = newHandle();
        const expires = new Date(Date.now() + SIGNUP_HOURS * 3600 * 1000);
        const code = newCode();
        const link = newHandle();
        const nextUrl = b.next ? safeNext(b.next, lang) : '';
        const nextQuery = nextUrl && nextUrl !== PAGES[lang].account ? `&next=${encodeURIComponent(nextUrl)}` : '';
        // Migration 050 gives the waiting sign-up its last name and its goal. Before it, the
        // whole name waits in the first-name column (cut at its 50 characters) and the goal is not kept.
        const wide = await hasColumn(req.db, 'learn_pending_signups', 'learning_goal');
        await req.db.run(
            `INSERT INTO learn_pending_signups (handle_hash, link_hash, code_hash, email, email_key, first_name, password_hash, country, whatsapp, french_level, lang, marketing_opt_in, terms_version, expires_at, ip${wide ? ', last_name, learning_goal' : ''})
             VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15${wide ? ', $16, $17' : ''})`,
            [sha256(handle), sha256(link), hmac(`${handle}:${code}`), check.email, check.key,
                wide ? firstName : cleanName(`${firstName} ${named.last}`), passwordHash, country, profile.whatsapp, profile.frenchLevel, lang, !!b.marketing, TERMS_VERSION, expires, ipOf(req),
                ...(wide ? [named.last, goal || null] : [])]);
        mail(check.email, templates.signupCode({ lang, name: firstName, code, confirmUrl: pageUrl(lang, 'signUp', `?confirm=${encodeURIComponent(link)}${nextQuery}`) }), { urgent: true });
        return res.json({ handle, email: check.email, resend_in: RESEND_SECONDS });
    } catch (err) {
        console.error('[site-auth] sign-up failed:', err.message);
        return fail(res, 500, 'FAILED', 'Sign-up failed. Please try again.');
    }
});

/** Finishes a confirmed sign-up: the pending row becomes an account. */
async function completeSignup(req, res, row) {
    // Claim the row first: two clicks on the same code create one account.
    const claimed = await req.db.get(
        'UPDATE learn_pending_signups SET used_at = now() WHERE id = $1 AND used_at IS NULL RETURNING id', [row.id]);
    if (!claimed) return fail(res, 400, 'CODE_USED', 'This sign-up is already finished. Please sign in.');
    let user;
    try {
        // A row written before migration 050 has no last name of its own: it holds the whole name in its first-name column.
        const named = row.last_name == null ? splitFullName(row.first_name) : { first: row.first_name, last: row.last_name };
        user = await createLearner(req.db, {
            email: row.email, passwordHash: row.password_hash, firstName: named.first, lastName: named.last, source: 'email',
            country: row.country, whatsapp: row.whatsapp, frenchLevel: row.french_level, lang: row.lang, marketing: row.marketing_opt_in,
            goal: row.learning_goal || '',
        });
    } catch (err) {
        await req.db.run('UPDATE learn_pending_signups SET used_at = NULL WHERE id = $1', [row.id]).catch(() => {});
        throw err;
    }
    if (!user) return fail(res, 409, 'EMAIL_TAKEN', 'An account already uses this email. Please sign in.');
    await access.logAccess(req.db, { userId: user.id, action: 'signup', detail: { source: 'email' } });
    await trials.startFor(req.db, user, { ip: ipOf(req) });
    await welcomeVoucher.startFor(req.db, user);
    return signedIn(req, res, user, { created: true });
}

// ═══ Sign-up step 2: the 6-digit code ═══
router.post('/signup/verify', async (req, res) => {
    try {
        if (!(await requireReady(req, res))) return;
        const handle = String(req.body?.handle || '');
        const code = String(req.body?.code || '').replace(/\D/g, '');
        const row = handle && await req.db.get(
            'SELECT * FROM learn_pending_signups WHERE handle_hash = $1 AND used_at IS NULL AND expires_at > now()', [sha256(handle)]);
        if (!row || !row.code_hash) return fail(res, 400, 'CODE_EXPIRED', 'This sign-up has expired. Please start again.');
        if (row.attempts >= MAX_TRIES) return fail(res, 400, 'CODE_LOCKED', 'Too many wrong codes. Ask for a new one.');
        const tried = await req.db.get('UPDATE learn_pending_signups SET attempts = attempts + 1 WHERE id = $1 RETURNING attempts', [row.id]);
        const left = Math.max(0, MAX_TRIES - tried.attempts);
        const fresh = Date.now() - new Date(row.last_sent_at).getTime() < CODE_MINUTES * 60 * 1000;
        if (code.length !== 6 || !sameHex(row.code_hash, hmac(`${handle}:${code}`))) {
            return fail(res, 400, 'CODE_WRONG', left ? 'This code is not right. Check the email and try again.' : 'Too many wrong codes. Ask for a new one.', { tries_left: left });
        }
        if (!fresh) return fail(res, 400, 'CODE_OLD', 'This code has expired. Ask for a new one.');
        return completeSignup(req, res, row);
    } catch (err) {
        console.error('[site-auth] code check failed:', err.message);
        return fail(res, 500, 'FAILED', 'Something went wrong. Please try again.');
    }
});

// ═══ Sign-up: the "Confirm my email" button of the same email ═══
router.post('/signup/confirm', async (req, res) => {
    try {
        if (!(await requireReady(req, res))) return;
        const token = String(req.body?.token || '');
        const row = token.length >= 20 && await req.db.get(
            'SELECT * FROM learn_pending_signups WHERE link_hash = $1 AND used_at IS NULL AND expires_at > now()', [sha256(token)]);
        if (!row) return fail(res, 400, 'LINK_EXPIRED', 'This link has expired or was already used. Please sign in, or sign up again.');
        return completeSignup(req, res, row);
    } catch (err) {
        console.error('[site-auth] link check failed:', err.message);
        return fail(res, 500, 'FAILED', 'Something went wrong. Please try again.');
    }
});

// ═══ Sign-up: send the code again ═══
router.post('/signup/resend', async (req, res) => {
    try {
        if (!(await requireReady(req, res))) return;
        const handle = String(req.body?.handle || '');
        const row = handle && await req.db.get(
            'SELECT * FROM learn_pending_signups WHERE handle_hash = $1 AND used_at IS NULL AND expires_at > now()', [sha256(handle)]);
        if (!row || !row.code_hash) return fail(res, 400, 'CODE_EXPIRED', 'This sign-up has expired. Please start again.');
        const wait = RESEND_SECONDS - Math.floor((Date.now() - new Date(row.last_sent_at).getTime()) / 1000);
        if (wait > 0) return fail(res, 429, 'WAIT', `Please wait ${wait} seconds.`, { resend_in: wait });
        if (row.sends >= MAX_SENDS) return fail(res, 429, 'TOO_MANY', 'Too many codes sent. Please start again in an hour.');
        // The code already sent stays right when another one cannot leave.
        if (!(await mailCanLeave())) return fail(res, 503, 'MAIL_UNAVAILABLE', MAIL_DOWN);
        const code = newCode();
        const link = newHandle();
        const resendLang = langOf(row.lang);
        const nextUrl = req.body?.next ? safeNext(req.body.next, resendLang) : '';
        const nextQuery = nextUrl && nextUrl !== PAGES[resendLang].account ? `&next=${encodeURIComponent(nextUrl)}` : '';
        await req.db.run(
            'UPDATE learn_pending_signups SET code_hash = $2, link_hash = $3, attempts = 0, sends = sends + 1, last_sent_at = now() WHERE id = $1',
            [row.id, hmac(`${handle}:${code}`), sha256(link)]);
        mail(row.email, templates.signupCode({ lang: row.lang, name: row.first_name, code, confirmUrl: pageUrl(row.lang, 'signUp', `?confirm=${encodeURIComponent(link)}${nextQuery}`) }), { urgent: true });
        return res.json({ ok: true, resend_in: RESEND_SECONDS });
    } catch (err) {
        console.error('[site-auth] resend failed:', err.message);
        return fail(res, 500, 'FAILED', 'Something went wrong. Please try again.');
    }
});

// ═══ Sign-in with email and password: the one sign-in page of the website ═══
// Every account signs in here, except company accounts: those sign in on their
// company's own page (/o/<slug>). What an account may open is decided here,
// never by the page:
//   learner                      the courses (website session)
//   student, teacher, admin,     their own platform (a portal session, with its device
//   exam candidate               rules) and, when they have them, the courses: the page
//                                then asks where they want to go
//   company learner / manager    refused, and told to use their company's link
// Nothing is said about an account before its password has been verified.
const PLATFORM_ROLES = new Set(['student', 'teacher', 'admin', 'candidate']);
const COMPANY_LINK = {
    learner: 'Your account belongs to a company space. Please sign in from your company’s own sign-in link: ask your administrator or your manager to send it to you.',
    manager: 'Company accounts sign in from their company’s own sign-in link. Use the link you received with your company space.',
};

router.post('/login', async (req, res) => {
    try {
        if (!(await requireReady(req, res))) return;
        const email = String(req.body?.email || '').trim().slice(0, 254);
        const password = String(req.body?.password || '').slice(0, 200);
        if (!cleanEmail(email) || !password) return fail(res, 400, 'BAD_INPUT', 'Enter your email and your password.');

        const lockedReply = (until) => fail(res, 423, 'ACCOUNT_LOCKED', `Too many failed attempts. Please try again after ${new Date(until).toLocaleString('en-GB', { timeZone: 'UTC' })} (UTC).`, { locked_until: new Date(until).toISOString() });
        const wrongReply = ({ lockUntil }) => (lockUntil ? lockedReply(lockUntil) : fail(res, 401, 'INVALID', 'Email or password is incorrect.'));

        const user = await findByEmail(req.db, email);
        // Unknown emails take as long, fail the same way and "lock" the same way.
        if (!user) {
            const ghost = hints.ghostLock(emailKey(email));
            if (ghost) return lockedReply(ghost.until);
            await verifyPassword(password, hints.DUMMY_HASH);
            return wrongReply(hints.ghostFailure(emailKey(email)));
        }
        const lock = await isAccountLocked(req.db, user.id);
        if (lock.locked && lock.reason === 'Temporarily locked') return lockedReply(lock.until);
        const ok = user.has_password !== false
            ? await verifyPassword(password, user.password_hash)
            : (await verifyPassword(password, hints.DUMMY_HASH), false);
        if (!ok) return wrongReply(await recordFailedLogin(req.db, user.id));
        await resetFailedLogins(req.db, user.id);

        // From here on, everything is said only to someone who knows the password.
        if (!user.is_active) return fail(res, 403, 'ACCOUNT_DISABLED', 'Your account has been disabled. Please contact us.');

        // A company account signs in on its company's own page, never here.
        if (user.organization_id || user.role === 'org_admin') {
            const manager = user.role === 'org_admin';
            return fail(res, 403, 'COMPANY_LINK_REQUIRED', manager ? COMPANY_LINK.manager : COMPANY_LINK.learner, { manager });
        }

        // The portal session this browser still holds, if it sent one: closed when it is this account's own.
        const previousToken = typeof req.body?.previous_token === 'string' ? req.body.previous_token : null;

        if (user.role === 'learner') {
            const refusal = await websiteRefusal(req.db, user);
            if (refusal) return fail(res, refusal.status, refusal.code, refusal.error);
            // A password set by an administrator, or older than 90 days: a new one first, before any session.
            if (passwordDue(user)) return renewalStep(req, res, user);
            await portalSignIn.retire(req.db, user, previousToken);
            return signedIn(req, res, user, { platforms: ['learning'] });
        }
        if (!PLATFORM_ROLES.has(user.role)) return fail(res, 403, 'NO_PLATFORM', 'This account cannot sign in here. Please contact us.');

        // A student, a teacher, an administrator or an exam candidate: their own platform
        // first (a portal session, counted like any other), then the courses when they have them.
        const opened = await portalSignIn.open(req, user, { signOutOthers: req.body?.sign_out_others === true, previousToken });
        if (opened.refusal) return res.status(opened.refusal.status).json(opened.refusal.body);
        const mustChange = !!user.must_change_password
            || (!!user.password_expires_at && new Date(user.password_expires_at) <= new Date());
        const portal = {
            token: opened.token,
            role: user.role,
            home: PORTAL_HOME[user.role],
            force_password_change: mustChange,
            signed_out_others: opened.signedOutOthers || undefined,
        };
        const a = await access.accessFor(req.db, user);
        // A password that has to be changed is changed first, in the account's own platform.
        if (a.website && !mustChange) return signedIn(req, res, user, { platforms: ['portal', 'learning'], portal });
        // No courses for this account: nobody else's website session stays open on this browser.
        await site.closeSiteSession(req.db, req, res, 'replaced').catch(() => {});
        return res.json({
            user: null,
            portal_user: { id: user.id, first_name: user.first_name, last_name: user.last_name || '', email: user.email, role: user.role },
            access: access.publicAccess(site.VISITOR),
            platforms: ['portal'],
            portal,
        });
    } catch (err) {
        console.error('[site-auth] sign-in failed:', err.message);
        return fail(res, 500, 'FAILED', 'Sign-in failed. Please try again.');
    }
});

// ═══ The one-time welcome: seen (tour finished, or closed) ═══
router.post('/welcome', site.siteAuth({ required: true }), async (req, res) => {
    try {
        if (!(await hasColumn(req.db, 'users', 'learn_welcome'))) return res.json({ ok: true, stored: false });
        await req.db.run(
            `UPDATE users SET learn_welcome = 'done', learn_welcome_done_at = COALESCE(learn_welcome_done_at, now())
              WHERE id = $1 AND learn_welcome <> 'done'`, [req.siteUser.id]);
        return res.json({ ok: true, stored: true });
    } catch (err) {
        console.error('[site-auth] welcome not marked:', err.message);
        return fail(res, 500, 'FAILED', 'Could not save this. Please try again.');
    }
});

// ═══ Sign-out ═══
router.post('/logout', site.siteAuth(), async (req, res) => {
    await site.closeSiteSession(req.db, req, res, 'logout');
    res.json({ ok: true });
});

router.post('/logout-all', site.siteAuth({ required: true }), async (req, res) => {
    const n = await site.endWebsiteSessions(req.db, req.siteUser.id, 'logout');
    await site.closeSiteSession(req.db, req, res, 'logout');
    res.json({ ok: true, ended: n });
});

// ═══ My account ═══
router.put('/me', site.siteAuth({ required: true }), async (req, res) => {
    try {
        const u = req.siteUser;
        const b = req.body || {};
        const sets = [];
        const vals = [];
        const set = (col, v) => { vals.push(v); sets.push(`${col} = $${vals.length}`); };
        // Names of class and company accounts are kept by the team.
        if (u.role === 'learner' && b.first_name !== undefined) {
            const n = cleanName(b.first_name);
            if (!n) return fail(res, 400, 'BAD_NAME', 'Enter your first name.');
            set('first_name', n);
        }
        if (u.role === 'learner' && b.last_name !== undefined) set('last_name', cleanName(b.last_name));
        const nextCountry = b.country !== undefined ? cleanCountry(b.country) : u.country;
        if (b.country !== undefined) {
            if (!nextCountry) return fail(res, 400, 'BAD_COUNTRY', 'Choose your country.');
            set('country', nextCountry);
        }
        if (b.whatsapp !== undefined) {
            const wp = validateWhatsApp(b.whatsapp, nextCountry);
            if (!wp.ok) {
                if (wp.problem === 'country_mismatch') {
                    return fail(res, 400, 'WHATSAPP_COUNTRY_MISMATCH', `Enter a WhatsApp number matching your selected country (${wp.dial}).`);
                }
                return fail(res, 400, 'BAD_WHATSAPP', wp.ex ? `Enter a valid WhatsApp number (e.g. ${wp.dial} ${wp.ex}).` : 'Enter a valid WhatsApp number.');
            }
            set('whatsapp', wp.e164);
        }
        if (b.french_level !== undefined) {
            const fl = cleanFrenchLevel(b.french_level);
            if (!fl) return fail(res, 400, 'BAD_FRENCH_LEVEL', 'Choose your current French level.');
            set('french_level', fl);
        }
        if (b.lang !== undefined) set('preferred_lang', langOf(b.lang));
        if (b.marketing_opt_in !== undefined) set('marketing_opt_in', b.marketing_opt_in === true);
        if (b.goal !== undefined && await hasColumn(req.db, 'users', 'learning_goal')) set('learning_goal', cleanGoal(b.goal) || null);
        if (sets.length) {
            vals.push(u.id);
            await req.db.run(`UPDATE users SET ${sets.join(', ')}, updated_at = CURRENT_TIMESTAMP WHERE id = $${vals.length}`, vals);
        }
        const fresh = await req.db.get(`SELECT ${site.USER_FIELDS} FROM users WHERE id = $1`, [u.id]);
        res.json({ user: await accountOf(req.db, fresh), access: access.publicAccess(req.siteAccess) });
    } catch (err) {
        console.error('[site-auth] account update failed:', err.message);
        fail(res, 500, 'FAILED', 'Could not save. Please try again.');
    }
});

// The devices signed in on the website
router.get('/sessions', site.siteAuth({ required: true }), async (req, res) => {
    const rows = await req.db.all(
        `SELECT id, device, EXTRACT(EPOCH FROM (LOCALTIMESTAMP - last_seen_at))::int AS idle_seconds,
                EXTRACT(EPOCH FROM (LOCALTIMESTAMP - created_at))::int AS age_seconds
           FROM user_sessions WHERE user_id = $1 AND door = 'website' AND ended_at IS NULL AND expires_at > LOCALTIMESTAMP
          ORDER BY last_seen_at DESC`, [req.siteUser.id]);
    res.json({ sessions: rows.map(r => sessions.publicView(r, req.siteSession.id)) });
});

router.delete('/sessions/:id', site.siteAuth({ required: true }), async (req, res) => {
    const id = Number(req.params.id);
    const row = Number.isInteger(id) && await req.db.get(
        "SELECT id FROM user_sessions WHERE id = $1 AND user_id = $2 AND door = 'website' AND ended_at IS NULL", [id, req.siteUser.id]);
    if (!row) return fail(res, 404, 'NOT_FOUND', 'Not found.');
    await sessions.endSessions(req.db, [id], 'logout');
    if (id === Number(req.siteSession.id)) await site.closeSiteSession(req.db, req, res, 'logout');
    res.json({ ok: true });
});

router.post('/sessions/revoke-others', site.siteAuth({ required: true }), async (req, res) => {
    const ended = await site.endWebsiteSessions(req.db, req.siteUser.id, 'logout', req.siteSession.id);
    res.json({ ok: true, ended });
});

// Change (or, for a Google-only account, choose) the password
router.put('/password', site.siteAuth({ required: true }), async (req, res) => {
    try {
        const u = await req.db.get('SELECT id, email, password_hash, has_password FROM users WHERE id = $1', [req.siteUser.id]);
        const next = String(req.body?.password || '');
        if (u.has_password !== false) {
            const lock = await isAccountLocked(req.db, u.id);
            if (lock.locked && lock.reason === 'Temporarily locked') return fail(res, 423, 'ACCOUNT_LOCKED', 'Too many failed attempts. Please try again later.');
            if (!(await verifyPassword(String(req.body?.current || ''), u.password_hash))) {
                await recordFailedLogin(req.db, u.id);
                return fail(res, 400, 'WRONG_PASSWORD', 'Your current password is not right.');
            }
            await resetFailedLogins(req.db, u.id);
        }
        const problem = await passwordProblem(next, { email: u.email });
        if (problem) return fail(res, 400, `PASSWORD_${problem.toUpperCase()}`, PASSWORD_MESSAGES[problem]);
        await req.db.run(
            `UPDATE users SET password_hash = $2, has_password = true, must_change_password = 0, password_changed_at = CURRENT_TIMESTAMP,
                    password_expires_at = ${NEW_PASSWORD_EXPIRY}, updated_at = CURRENT_TIMESTAMP WHERE id = $1`,
            [u.id, await bcrypt.hash(next, 12)]);
        // Every other device, on both doors, is signed out.
        const ended = await sessions.endAllForUser(req.db, u.id, 'password', req.siteSession.id).catch(() => 0);
        await access.logAccess(req.db, { userId: u.id, actorId: u.id, action: 'password_changed' });
        res.json({ ok: true, signed_out_devices: ended });
    } catch (err) {
        console.error('[site-auth] password change failed:', err.message);
        fail(res, 500, 'FAILED', 'Could not change the password. Please try again.');
    }
});

// ═══ Forgotten password ═══
// Three steps: the email (a code leaves), the code (checked, not used up), the new password.
// The answers are the same whether the email has an account or not; only the owner of the
// inbox learns more, from the email.

/** Wrong codes one account may receive in a day, all its codes together. Past it no code is right. */
const RESET_WRONG_PER_DAY = 30;
const MAIL_DOWN = 'We cannot send emails right now. Please try again later.';

/** Codes can leave now (LEARN_EMAIL_DRY_RUN writes them to the log: always possible). */
const mailCanLeave = async () => String(process.env.LEARN_EMAIL_DRY_RUN || '').toLowerCase() === 'true' || canSendNow();

/**
 * Checks a code against its request, and counts the try before comparing: tries sent at the
 * same moment cannot pass the limit together. The right code is not counted.
 * Resolves to { row } or { refusal: [status, code, message, extra] }.
 */
async function checkResetCode(db, body) {
    const handle = String(body?.handle || '');
    const code = String(body?.code || '').replace(/\D/g, '');
    const row = handle && await db.get(
        "SELECT * FROM learn_codes WHERE handle_hash = $1 AND purpose = 'reset' AND used_at IS NULL AND expires_at > now()", [sha256(handle)]);
    if (!row) return { refusal: [400, 'CODE_OLD', 'This code has expired. Ask for a new one.'] };
    const tried = await db.get('UPDATE learn_codes SET attempts = attempts + 1 WHERE id = $1 AND attempts < $2 RETURNING attempts', [row.id, MAX_TRIES]);
    if (!tried) return { refusal: [400, 'CODE_LOCKED', 'Too many wrong codes. Ask for a new one.'] };
    const day = row.user_id && await db.get(
        "SELECT COALESCE(SUM(attempts), 0)::int AS n FROM learn_codes WHERE user_id = $1 AND purpose = 'reset' AND created_at > now() - INTERVAL '1 day'", [row.user_id]);
    const right = !!row.code_hash && code.length === 6 && sameHex(row.code_hash, hmac(`${handle}:${code}`));
    if (!right || Number(day?.n) > RESET_WRONG_PER_DAY) {
        const left = Math.max(0, MAX_TRIES - tried.attempts);
        return left
            ? { refusal: [400, 'CODE_WRONG', 'This code is not right. Check the email and try again.', { tries_left: left }] }
            : { refusal: [400, 'CODE_LOCKED', 'Too many wrong codes. Ask for a new one.'] };
    }
    await db.run('UPDATE learn_codes SET attempts = GREATEST(attempts - 1, 0) WHERE id = $1', [row.id]);
    return { row };
}

router.post('/password/forgot', async (req, res) => {
    try {
        if (!(await requireReady(req, res))) return;
        const email = cleanEmail(req.body?.email);
        if (!email) return fail(res, 400, 'BAD_EMAIL', EMAIL_MESSAGES.invalid);
        // Told to everybody alike, before any account is looked up.
        if (resetAsks.full(email)) return fail(res, 429, 'RESET_LIMIT', resetAsks.MESSAGE);
        if (!(await mailCanLeave())) return fail(res, 503, 'MAIL_UNAVAILABLE', MAIL_DOWN);
        resetAsks.add(email);
        const lang = langOf(req.body?.lang);
        const handle = newHandle();
        const user = await findByEmail(req.db, email);
        let owner = null;
        if (user && user.is_active) {
            const recent = await req.db.get(
                "SELECT COUNT(*)::int AS n FROM learn_codes WHERE user_id = $1 AND purpose = 'reset' AND created_at > now() - INTERVAL '1 hour'", [user.id]);
            if (recent.n < resetAsks.PER_HOUR) owner = user;
        }
        // Every account of the school may choose a new password here, with or without the
        // courses. A company account does it on its company's own sign-in page: its owner is
        // told so by email, instead of waiting for a code.
        const company = !!owner && (!!owner.organization_id || owner.role === 'org_admin');
        const code = newCode();
        await req.db.run(
            `INSERT INTO learn_codes (handle_hash, user_id, purpose, code_hash, expires_at) VALUES ($1, $2, 'reset', $3, now() + make_interval(mins => $4))`,
            [sha256(handle), owner ? owner.id : null, owner && !company ? hmac(`${handle}:${code}`) : null, CODE_MINUTES]);
        if (company) {
            const org = owner.organization_id && await req.db.get('SELECT name, slug, status FROM organizations WHERE id = $1', [owner.organization_id]).catch(() => null);
            mail(owner.email, templates.resetAtCompany({
                lang: owner.preferred_lang || lang, name: owner.first_name, company: org?.name || '',
                signInUrl: org?.slug && org.status !== 'suspended' ? `${siteBase()}/o/${encodeURIComponent(org.slug)}` : '',
            }), { urgent: true });
        } else if (owner) {
            mail(owner.email, templates.resetCode({ lang: owner.preferred_lang || lang, name: owner.first_name, code }), { urgent: true });
        }
        // The same answer whether or not the email has an account.
        res.json({ handle, resend_in: RESEND_SECONDS, minutes: CODE_MINUTES });
    } catch (err) {
        console.error('[site-auth] forgot failed:', err.message);
        fail(res, 500, 'FAILED', 'Something went wrong. Please try again.');
    }
});

// The code alone, so that the page asks for the new password only once it is right. Nothing
// is opened by this answer: the password still needs the same code.
router.post('/password/check', async (req, res) => {
    try {
        if (!(await requireReady(req, res))) return;
        const { row, refusal } = await checkResetCode(req.db, req.body);
        if (refusal) return fail(res, ...refusal);
        // Time to choose the password, counted from now.
        await req.db.run('UPDATE learn_codes SET expires_at = GREATEST(expires_at, now() + make_interval(mins => $2)) WHERE id = $1 AND used_at IS NULL AND created_at > now() - INTERVAL \'1 hour\'', [row.id, CODE_MINUTES]);
        res.json({ ok: true, minutes: CODE_MINUTES });
    } catch (err) {
        console.error('[site-auth] reset code check failed:', err.message);
        fail(res, 500, 'FAILED', 'Something went wrong. Please try again.');
    }
});

router.post('/password/reset', async (req, res) => {
    try {
        if (!(await requireReady(req, res))) return;
        const { row, refusal } = await checkResetCode(req.db, req.body);
        if (refusal) return fail(res, ...refusal);
        const user = await req.db.get('SELECT * FROM users WHERE id = $1', [row.user_id]);
        const problem = await passwordProblem(req.body?.password, { email: user.email });
        if (problem) return fail(res, 400, `PASSWORD_${problem.toUpperCase()}`, PASSWORD_MESSAGES[problem]);
        const claimed = await req.db.get('UPDATE learn_codes SET used_at = now() WHERE id = $1 AND used_at IS NULL RETURNING id', [row.id]);
        if (!claimed) return fail(res, 400, 'CODE_USED', 'This code was already used.');
        await req.db.run(
            `UPDATE users SET password_hash = $2, has_password = true, must_change_password = 0, password_changed_at = CURRENT_TIMESTAMP,
                    password_expires_at = ${NEW_PASSWORD_EXPIRY},
                    failed_login_attempts = 0, account_locked_until = NULL, email_verified_at = COALESCE(email_verified_at, now()),
                    updated_at = CURRENT_TIMESTAMP WHERE id = $1`,
            [user.id, await bcrypt.hash(String(req.body.password), 12)]);
        // Whoever knew the old password is signed out everywhere.
        await sessions.endAllForUser(req.db, user.id, 'password').catch(() => 0);
        await access.logAccess(req.db, { userId: user.id, actorId: user.id, action: 'password_reset' });
        // The owner of the inbox is told, in case it was someone else.
        mail(user.email, buildPasswordResetSuccessTemplate({ username: user.first_name }), { important: true });
        // A learner is signed in at once. Every other account signs in with its new password,
        // on the sign-in page, which opens its own platform too.
        const elsewhere = user.role === 'learner' ? await websiteRefusal(req.db, user) : { code: 'SIGN_IN' };
        if (elsewhere) return res.json({ ok: true, signed_in: false });
        return signedIn(req, res, user, { ok: true, signed_in: true, platforms: ['learning'] });
    } catch (err) {
        console.error('[site-auth] reset failed:', err.message);
        fail(res, 500, 'FAILED', 'Something went wrong. Please try again.');
    }
});

// ═══ A learner's password to renew (90 days old, or set by an administrator) ═══
// The sign-in proved the password: instead of a session, a one-time step to choose a new one.
// The answer is not an error (a refused sign-in would count against the attempts limit).
async function renewalStep(req, res, user) {
    const handle = newHandle();
    await req.db.run(
        `INSERT INTO learn_codes (handle_hash, user_id, purpose, expires_at) VALUES ($1, $2, 'renew', now() + make_interval(mins => $3))`,
        [sha256(handle), user.id, RENEW_MINUTES]);
    return res.json({
        user: null,
        password_renewal: { handle, reason: user.must_change_password ? 'reset' : 'expired', minutes: RENEW_MINUTES },
    });
}

router.post('/password/renew', async (req, res) => {
    try {
        if (!(await requireReady(req, res))) return;
        const handle = String(req.body?.handle || '');
        const row = handle && await req.db.get(
            "SELECT * FROM learn_codes WHERE handle_hash = $1 AND purpose = 'renew' AND used_at IS NULL AND expires_at > now()", [sha256(handle)]);
        const expired = () => fail(res, 400, 'RENEWAL_EXPIRED', 'This step has expired. Please sign in again.');
        if (!row) return expired();
        if (row.attempts >= MAX_TRIES) return expired();
        await req.db.run('UPDATE learn_codes SET attempts = attempts + 1 WHERE id = $1', [row.id]);
        const user = await req.db.get('SELECT * FROM users WHERE id = $1', [row.user_id]);
        if (!user || user.role !== 'learner' || !user.is_active) return expired();
        const next = String(req.body?.password || '');
        const problem = await passwordProblem(next, { email: user.email });
        if (problem) return fail(res, 400, `PASSWORD_${problem.toUpperCase()}`, PASSWORD_MESSAGES[problem]);
        if (user.password_hash && await verifyPassword(next, user.password_hash)) {
            return fail(res, 400, 'PASSWORD_SAME', 'Choose a password different from the one you have now.');
        }
        const claimed = await req.db.get('UPDATE learn_codes SET used_at = now() WHERE id = $1 AND used_at IS NULL RETURNING id', [row.id]);
        if (!claimed) return expired();
        await req.db.run(
            `UPDATE users SET password_hash = $2, has_password = true, must_change_password = 0, password_changed_at = CURRENT_TIMESTAMP,
                    password_expires_at = ${NEW_PASSWORD_EXPIRY}, failed_login_attempts = 0, account_locked_until = NULL,
                    updated_at = CURRENT_TIMESTAMP WHERE id = $1`,
            [user.id, await bcrypt.hash(next, 12)]);
        // Any other device that still had the old password is signed out.
        await sessions.endAllForUser(req.db, user.id, 'password').catch(() => 0);
        await access.logAccess(req.db, { userId: user.id, actorId: user.id, action: 'password_renewed' });
        const refusal = await websiteRefusal(req.db, user);
        if (refusal) return fail(res, refusal.status, refusal.code, refusal.error);
        return signedIn(req, res, user, { platforms: ['learning'] });
    } catch (err) {
        console.error('[site-auth] password renewal failed:', err.message);
        fail(res, 500, 'FAILED', 'Something went wrong. Please try again.');
    }
});

// ═══ "I would like Premium" (until online payment exists) ═══
router.post('/premium-request', site.siteAuth({ required: true }), async (req, res) => {
    try {
        // Premium itself, not any paid course plan: a Standard plan holder may ask to move up.
        if (req.siteAccess.plan === 'premium') return fail(res, 409, 'ALREADY_PREMIUM', 'You already have Premium.');
        const message = String(req.body?.message || '').replace(/[\u0000-\u0008\u000b-\u001f]/g, '').trim().slice(0, 500) || null;
        const row = await req.db.get(
            `INSERT INTO learn_premium_requests (user_id, message) VALUES ($1, $2)
             ON CONFLICT (user_id) WHERE status = 'open' DO NOTHING RETURNING id, created_at`,
            [req.siteUser.id, message]);
        if (row) await access.logAccess(req.db, { userId: req.siteUser.id, actorId: req.siteUser.id, action: 'premium_requested' });
        res.json({ ok: true, already: !row });
    } catch (err) {
        console.error('[site-auth] premium request failed:', err.message);
        fail(res, 500, 'FAILED', 'Could not send your request. Please try again.');
    }
});

// ═══ Continue with Google ═══
const STAFF = access.STAFF;

router.get('/google/start', site.siteAuth(), (req, res) => {
    const lang = langOf(req.query.lang);
    const mode = req.query.mode === 'link' && req.siteUser ? 'link' : req.query.mode === 'signup' ? 'signup' : 'signin';
    if (!google.config().enabled) {
        return res.redirect(302, pageUrl(lang, mode === 'signup' ? 'signUp' : 'signIn', '?error=google_unavailable'));
    }
    const g = google.startRequest({ lang });
    site.setFlowCookie(res, 'lfwn_g', {
        s: g.state, n: g.nonce, v: g.verifier, lang, mode,
        next: safeNext(req.query.next, lang), uid: mode === 'link' ? req.siteUser.id : undefined,
    }, 10);
    res.redirect(302, g.url);
});

router.get('/google/callback', async (req, res) => {
    const flow = site.readFlowCookie(req, 'lfwn_g');
    site.clearFlowCookie(res, 'lfwn_g');
    const lang = langOf(flow?.lang);
    const originPage = flow?.mode === 'link' ? 'account' : flow?.mode === 'signup' ? 'signUp' : 'signIn';
    const nextQ = originPage !== 'account' && flow?.next ? `&next=${encodeURIComponent(safeNext(flow.next, lang))}` : '';
    const back = (page, error, extra = '') => res.redirect(302, pageUrl(lang, page, `?${error ? `error=${error}` : ''}${extra}`));
    if (!flow) return back('signIn', 'google_expired');
    if (req.query.error) return back(originPage, 'google_cancelled', nextQ);
    if (!google.sameValue(req.query.state, flow.s) || !req.query.code) return back(originPage, 'google_failed', nextQ);
    if (!(await access.ready(req.db))) return back(originPage, 'google_unavailable', nextQ);

    let person;
    try {
        person = await google.finish({ code: String(req.query.code), verifier: flow.v, nonce: flow.n });
    } catch (err) {
        console.error('[site-auth] Google sign-in failed:', err.message);
        return back(originPage, 'google_failed', nextQ);
    }
    if (!person.email || !person.emailVerified) return back(originPage, 'google_unverified', nextQ);
    const check = await checkEmail(person.email);
    if (!check.ok && check.problem !== 'no_mail') {
        return back(originPage, check.problem === 'relay' ? 'email_relay' : check.problem === 'invalid' ? 'google_failed' : 'email_disposable', nextQ);
    }

    try {
        // Linking Google to the signed-in account, from "My account".
        if (flow.mode === 'link') {
            const user = await req.db.get('SELECT * FROM users WHERE id = $1', [flow.uid]);
            // Google belongs to learner accounts only: every other account signs in with its password.
            if (!user || user.role !== 'learner') return back('account', 'google_staff');
            const owner = await req.db.get('SELECT id FROM users WHERE google_sub = $1', [person.sub]);
            if (owner && owner.id !== user.id) return back('account', 'google_in_use');
            if (user.email_key !== emailKey(person.email)) return back('account', 'google_other_email');
            await req.db.run('UPDATE users SET google_sub = $2, email_verified_at = COALESCE(email_verified_at, now()) WHERE id = $1', [user.id, person.sub]);
            await access.logAccess(req.db, { userId: user.id, actorId: user.id, action: 'google_linked' });
            mail(user.email, templates.googleLinked({ lang: user.preferred_lang || lang, name: user.first_name, resetUrl: pageUrl(lang, 'forgot') }));
            return res.redirect(302, pageUrl(lang, 'account', '?google=linked'));
        }

        const signIn = async (user) => {
            // Learners only, even for an account that linked Google before this rule.
            if (user.role !== 'learner') return back('signIn', 'google_staff', nextQ);
            const refusal = await websiteRefusal(req.db, user);
            if (refusal) return back('signIn', refusal.code === 'WEBSITE_ACCESS_OFF' ? 'website_off' : 'account_disabled', nextQ);
            await resetFailedLogins(req.db, user.id);
            await site.openSiteSession(req.db, req, res, user);
            const dest = safeNext(flow.next, lang);
            const a = await access.accessFor(req.db, user);
            const isDefaultAccount = dest === PAGES[lang].account || dest === PAGES.en.account || dest === PAGES.fr.account;
            const suffix = user.role === 'learner' && a.plan === 'exam' && isDefaultAccount ? '?launch_portal=1' : '';
            return res.redirect(302, `${siteBase()}${dest}${suffix}`);
        };

        const byGoogle = await req.db.get('SELECT * FROM users WHERE google_sub = $1', [person.sub]);
        const byEmail = await findByEmail(req.db, person.email);

        // Dedicated Google sign-up: block duplicate email or Google account before completion.
        if (flow.mode === 'signup') {
            const existing = byGoogle || byEmail;
            if (existing) {
                await notifyExistingSignupAttempt(req, existing, {
                    email: check.email || person.email,
                    key: emailKey(existing.email || person.email),
                    firstName: person.givenName,
                    country: null,
                    lang,
                    via: 'google',
                });
                return back('signUp', 'email_exists', nextQ);
            }
        } else {
            if (byGoogle) return signIn(byGoogle);
            if (byEmail) {
                if (byEmail.role !== 'learner') return back('signIn', 'google_staff', nextQ);
                if (byEmail.google_sub) return back('signIn', 'google_in_use', nextQ);
                if (byEmail.has_password === false) return back('signIn', 'google_failed', nextQ);
                // Security: never auto-link by email alone; require one-time password confirmation first.
                site.setFlowCookie(res, 'lfwn_gl', { sub: person.sub, uid: byEmail.id, lang, next: safeNext(flow.next, lang) }, 10);
                return res.redirect(302, pageUrl(lang, 'signIn', `?link=google&email=${encodeURIComponent(byEmail.email)}${nextQ}`));
            }
        }

        // A new person: a few details and the terms, then the account exists.
        site.setFlowCookie(res, 'lfwn_gn', {
            sub: person.sub, email: check.email || person.email, given: person.givenName.slice(0, 50), family: person.familyName.slice(0, 50),
            lang, next: safeNext(flow.next, lang),
        }, 15);
        return res.redirect(302, pageUrl(lang, 'complete'));
    } catch (err) {
        console.error('[site-auth] Google account step failed:', err.message);
        return back(originPage, 'google_failed', nextQ);
    }
});

// The new Google account's details, for the "complete your account" page
router.get('/google/pending', (req, res) => {
    const g = site.readFlowCookie(req, 'lfwn_gn');
    if (!g) return fail(res, 404, 'EXPIRED', 'This step has expired. Please continue with Google again.');
    res.json({ email: g.email, first_name: g.given || '', last_name: g.family || '', next: g.next || null });
});

router.post('/google/complete', async (req, res) => {
    try {
        if (!(await requireReady(req, res))) return;
        const g = site.readFlowCookie(req, 'lfwn_gn');
        if (!g) return fail(res, 400, 'EXPIRED', 'This step has expired. Please continue with Google again.');
        const b = req.body || {};
        // The full name in one field; left empty, or sent by an older page, the name Google gave is used.
        const typed = b.full_name !== undefined ? splitFullName(b.full_name) : { first: cleanName(b.first_name), last: cleanName(b.last_name ?? g.family) };
        const named = typed.first ? typed : { first: cleanName(g.given), last: cleanName(g.family) };
        const firstName = named.first;
        if (!firstName) return fail(res, 400, 'BAD_NAME', 'Enter your name.');
        const country = cleanCountry(b.country);
        if (!country) return fail(res, 400, 'BAD_COUNTRY', 'Choose your country.');
        const profile = checkProfileFields(b, country);
        if (profile.err) return fail(res, ...profile.err);
        if (b.terms !== true) return fail(res, 400, 'TERMS_REQUIRED', 'Please accept the terms and the privacy policy.');
        const existingByEmail = await findByEmail(req.db, g.email);
        const existingByGoogle = await req.db.get(
            'SELECT id, email, role, first_name, preferred_lang, organization_id, learn_access, is_active FROM users WHERE google_sub = $1 LIMIT 1',
            [g.sub]);
        const existing = existingByGoogle || existingByEmail;
        if (existing) {
            site.clearFlowCookie(res, 'lfwn_gn');
            await notifyExistingSignupAttempt(req, existing, {
                email: g.email,
                key: emailKey(existing.email || g.email),
                firstName,
                country,
                lang: langOf(b.lang || g.lang),
                via: 'google',
            });
            return fail(res, 409, 'EMAIL_TAKEN', 'An account already exists with this email. Please sign in instead.');
        }
        // A random password nobody knows: this account signs in with Google until a password is chosen.
        const user = await createLearner(req.db, {
            email: g.email, passwordHash: await bcrypt.hash(crypto.randomBytes(32).toString('base64'), 12), hasPassword: false,
            firstName, lastName: named.last, source: 'google', country,
            whatsapp: profile.whatsapp, frenchLevel: profile.frenchLevel, lang: langOf(b.lang || g.lang),
            marketing: b.marketing === true, googleSub: g.sub, goal: cleanGoal(b.goal),
        });
        site.clearFlowCookie(res, 'lfwn_gn');
        if (!user) return fail(res, 409, 'EMAIL_TAKEN', 'An account already exists with this email. Please sign in instead.');
        await access.logAccess(req.db, { userId: user.id, action: 'signup', detail: { source: 'google' } });
        await trials.startFor(req.db, user, { ip: ipOf(req) });
        await welcomeVoucher.startFor(req.db, user);
        return signedIn(req, res, user, { created: true, next: g.next });
    } catch (err) {
        console.error('[site-auth] Google sign-up failed:', err.message);
        return fail(res, 500, 'FAILED', 'Sign-up failed. Please try again.');
    }
});

// An existing account (non-Google email) confirms with its password before Google is linked
router.post('/google/link', async (req, res) => {
    try {
        if (!(await requireReady(req, res))) return;
        const g = site.readFlowCookie(req, 'lfwn_gl');
        if (!g) return fail(res, 400, 'EXPIRED', 'This step has expired. Please continue with Google again.');
        const user = await req.db.get('SELECT * FROM users WHERE id = $1', [g.uid]);
        if (!user || user.role !== 'learner') return fail(res, 400, 'EXPIRED', 'This step has expired.');
        const lock = await isAccountLocked(req.db, user.id);
        if (lock.locked && lock.reason === 'Temporarily locked') return fail(res, 423, 'ACCOUNT_LOCKED', 'Too many failed attempts. Please try again later.');
        if (user.has_password === false || !(await verifyPassword(String(req.body?.password || ''), user.password_hash))) {
            const r = await recordFailedLogin(req.db, user.id);
            return fail(res, r.lockUntil ? 423 : 401, r.lockUntil ? 'ACCOUNT_LOCKED' : 'INVALID', 'Your password is not right.');
        }
        await resetFailedLogins(req.db, user.id);
        const refusal = await websiteRefusal(req.db, user);
        if (refusal) return fail(res, refusal.status, refusal.code, refusal.error);
        const taken = await req.db.get('SELECT id FROM users WHERE google_sub = $1 AND id <> $2', [g.sub, user.id]);
        site.clearFlowCookie(res, 'lfwn_gl');
        if (!taken) {
            await req.db.run('UPDATE users SET google_sub = $2 WHERE id = $1 AND google_sub IS NULL', [user.id, g.sub]);
            await access.logAccess(req.db, { userId: user.id, actorId: user.id, action: 'google_linked' });
            mail(user.email, templates.googleLinked({ lang: user.preferred_lang || g.lang, name: user.first_name, resetUrl: pageUrl(g.lang, 'forgot') }));
        }
        return signedIn(req, res, user, { next: g.next });
    } catch (err) {
        console.error('[site-auth] Google link failed:', err.message);
        fail(res, 500, 'FAILED', 'Something went wrong. Please try again.');
    }
});

router.delete('/google', site.siteAuth({ required: true }), async (req, res) => {
    const u = await req.db.get('SELECT has_password FROM users WHERE id = $1', [req.siteUser.id]);
    if (u.has_password === false) return fail(res, 409, 'SET_PASSWORD_FIRST', 'Choose a password first, so you can still sign in without Google.');
    await req.db.run('UPDATE users SET google_sub = NULL WHERE id = $1', [req.siteUser.id]);
    await access.logAccess(req.db, { userId: req.siteUser.id, actorId: req.siteUser.id, action: 'google_unlinked' });
    res.json({ ok: true });
});

module.exports = router;
