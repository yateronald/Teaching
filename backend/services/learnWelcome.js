/**
 * The welcome voucher of new website accounts (migration 056), set by an administrator in
 * Special offers: on or off, a percentage, the plans it applies to, how many days it lasts
 * after the sign-up, an optional last day for the whole offer, and the reminder of the last day.
 *
 * Who gets one: a learner whose account has just been made on the website (email confirmed by
 * a code, or Google), while the offer is on. Nobody asks for it and nothing in a request can
 * change it. Accounts that existed before receive nothing.
 *
 * How it is kept. The discount itself is a voucher (learn_vouchers, kind 'welcome'): one line
 * per version of the settings (percentage + plans). Changing the settings makes a new line for
 * the next sign-ups; the people who already have one keep exactly what they were shown. Each
 * person has their own line (learn_welcome_vouchers) with their own end date. The payment goes
 * through the same checks as any voucher (services/learnOffers.js): the price is worked out on
 * the server, one use per person, and with Polar a discount that only our server can apply.
 *
 * One per person, for good: the database refuses a second one for the same inbox
 * (awa+2@gmail.com is awa@gmail.com), also after the account was deleted.
 *
 * What the website is told (offerFor): the percentage, the end date, the plans it applies to
 * that this person can buy today with their prices before and after, and which window to show
 * (the welcome, or the last day). Nothing when there is nothing left to buy with it.
 */
const crypto = require('crypto');
const { emailKey } = require('./emailIdentity');
const offers = require('./learnOffers');
const access = require('./learnAccess');
const billing = require('./billing');
const { isFreeForAll, getExamSalesEnabled } = require('./learnMode');

const SETTING = 'welcome_voucher';
const TIERS = ['standard', 'exam', 'premium'];
const MIN_PERCENT = 1;
const MAX_PERCENT = 95;
const MAX_DAYS = 60;
/** The last day of the whole offer can be set up to a year ahead. */
const MAX_AHEAD_DAYS = 366;
const LAST_DAY_MS = 24 * 3600e3;
const NAME = 'Welcome voucher';
/**
 * The three emails that go with it (services/learnOfferEmails.js, migration 057), each with its
 * own switch, all off until an administrator turns them on.
 */
const EMAILS = ['email_welcome', 'email_last_day', 'email_payment'];
const OFF = Object.freeze({
    on: false, percent: 20, tiers: ['standard', 'premium'], days: 7, until: null, last_day: true,
    email_welcome: false, email_last_day: false, email_payment: false,
});
const FIELDS = Object.keys(OFF);
const CORE = FIELDS.filter((k) => !EMAILS.includes(k));
// learnOfferEmails.js reads this file: it is read when needed, not at the top.
const mails = () => require('./learnOfferEmails');
const DAY_RE = /^\d{4}-\d{2}-\d{2}$/;

class WelcomeError extends Error {
    constructor(status, code, message) { super(message); this.status = status; this.code = code; }
}

const ready = (db) => offers.welcomeReady(db);

// The email address is never kept, only what this server makes of it.
const KEY = crypto.createHmac('sha256', process.env.JWT_SECRET || 'dev_secret_key').update('lfwn-welcome-voucher-v1').digest();
const print = (value) => (value ? crypto.createHmac('sha256', KEY).update(`email:${value}`).digest('hex') : null);

const whole = (v, min, max) => typeof v === 'number' && Number.isInteger(v) && v >= min && v <= max;
/** The plans in their usual order, without doubles; null when one of them is not a plan. */
function cleanTiers(v) {
    if (!Array.isArray(v) || !v.length || v.some((t) => !TIERS.includes(t))) return null;
    return TIERS.filter((t) => v.includes(t));
}
/** The close of a day (UTC), or null when it is not a day of the calendar. */
function endOfDay(day) {
    if (!DAY_RE.test(String(day || ''))) return null;
    const end = new Date(`${day}T23:59:59.999Z`);
    return Number.isNaN(end.getTime()) || end.toISOString().slice(0, 10) !== day ? null : end;
}

// ── The settings ────────────────────────────────────────────────────────────

/** The settings in force. Anything unreadable counts as "off": never as a larger discount. */
async function getConfig(db) {
    try {
        const row = await db.get('SELECT value FROM learn_settings WHERE key = $1', [SETTING]);
        const c = row ? JSON.parse(row.value) : null;
        const tiers = c ? cleanTiers(c.tiers) : null;
        if (!c || typeof c.on !== 'boolean' || !whole(c.percent, MIN_PERCENT, MAX_PERCENT) || !tiers || !whole(c.days, 1, MAX_DAYS)
            || (c.until !== null && !endOfDay(c.until)) || typeof c.last_day !== 'boolean') return { ...OFF, tiers: [...OFF.tiers] };
        // Settings saved before the emails existed have no switch: off. Only a plain "true" turns one on.
        const emails = Object.fromEntries(EMAILS.map((k) => [k, c[k] === true]));
        return { on: c.on, percent: c.percent, tiers, days: c.days, until: c.until, last_day: c.last_day, ...emails };
    } catch {
        return { ...OFF, tiers: [...OFF.tiers] };
    }
}

/**
 * What an administrator sent, checked field by field. A value the server does not know is refused, never guessed.
 *   kept   the settings in force. The three email switches come together or not at all: a phone
 *          app from before them sends none, and they stay as they are.
 */
function cleanConfig(body, now = new Date(), kept = OFF) {
    const b = body && typeof body === 'object' && !Array.isArray(body) ? body : {};
    const switches = EMAILS.filter((k) => b[k] !== undefined);
    if (Object.keys(b).some((k) => !FIELDS.includes(k)) || CORE.some((k) => b[k] === undefined)
        || (switches.length && switches.length !== EMAILS.length)) {
        throw new WelcomeError(400, 'BAD_WELCOME', 'The welcome voucher settings are not complete.');
    }
    if (switches.some((k) => typeof b[k] !== 'boolean')) throw new WelcomeError(400, 'BAD_WELCOME', 'Choose whether each email is on or off.');
    const emails = Object.fromEntries(EMAILS.map((k) => [k, switches.length ? b[k] : kept[k] === true]));
    if (typeof b.on !== 'boolean') throw new WelcomeError(400, 'BAD_WELCOME', 'Choose whether the welcome voucher is on or off.');
    if (!whole(b.percent, MIN_PERCENT, MAX_PERCENT)) throw new WelcomeError(400, 'BAD_PERCENT', `The discount must be between ${MIN_PERCENT} and ${MAX_PERCENT} percent.`);
    const tiers = cleanTiers(b.tiers);
    if (!tiers) throw new WelcomeError(400, 'BAD_PLANS', 'Choose at least one plan the voucher applies to.');
    if (!whole(b.days, 1, MAX_DAYS)) throw new WelcomeError(400, 'BAD_DAYS', `Choose between 1 and ${MAX_DAYS} days.`);
    if (typeof b.last_day !== 'boolean') throw new WelcomeError(400, 'BAD_WELCOME', 'Choose whether the reminder of the last day is on or off.');
    let until = null;
    if (b.until !== null && b.until !== '') {
        const end = endOfDay(b.until);
        if (!end) throw new WelcomeError(400, 'BAD_DATE', 'The last day of the offer is not a valid date.');
        if (b.on && end <= now) throw new WelcomeError(400, 'BAD_DATE', 'The last day of the offer is already past.');
        if (end.getTime() - now.getTime() > MAX_AHEAD_DAYS * 86400e3) throw new WelcomeError(400, 'BAD_DATE', 'The last day of the offer can be at most one year ahead.');
        until = b.until;
    }
    return { on: b.on, percent: b.percent, tiers, days: b.days, until, last_day: b.last_day, ...emails };
}

const sameConfig = (a, b) => FIELDS.every((k) => JSON.stringify(a[k]) === JSON.stringify(b[k]));

function newCode() {
    let s = '';
    for (let i = 0; i < 5; i++) s += offers.CODE_ALPHABET[crypto.randomInt(offers.CODE_ALPHABET.length)];
    return `WELCOME-${s}`;
}

/**
 * The voucher of these settings: the one in use for this percentage and these plans, or a new
 * one. One at a time (the lock), so two sign-ups at the same second share the same line.
 */
async function voucherFor(db, c, actorId = null) {
    return offers.withLock('welcome-voucher', async () => {
        const found = await db.get(
            `SELECT * FROM learn_vouchers
              WHERE kind = 'welcome' AND status = 'active' AND discount_type = 'percent' AND percent_off = $1 AND plan_tiers = $2::text[]
              ORDER BY id DESC LIMIT 1`, [c.percent, c.tiers]);
        if (found) return found;
        for (let attempt = 0; attempt < 6; attempt++) {
            const v = await db.get(
                `INSERT INTO learn_vouchers (code, name, discount_type, percent_off, audience, per_person, kind, plan_tiers, created_by, updated_by)
                 VALUES ($1, $2, 'percent', $3, 'people', 1, 'welcome', $4::text[], $5, $5)
                 ON CONFLICT ((upper(code))) DO NOTHING RETURNING *`,
                [newCode(), NAME, c.percent, c.tiers, actorId]);
            if (v) {
                await access.logAccess(db, { actorId, action: 'welcome_voucher_version', detail: { voucher: v.id, percent: c.percent, plans: c.tiers } });
                offers.queuePolarSync(db, v.id);
                return v;
            }
        }
        throw new WelcomeError(500, 'FAILED', 'The welcome voucher could not be made. Please try again.');
    });
}

async function saveConfig(db, body, actorId) {
    if (!(await ready(db))) throw new WelcomeError(503, 'NOT_READY', 'Run the welcome voucher migration first (backend/database/run-welcome-voucher-migration.js).');
    const before = await getConfig(db);
    const next = cleanConfig(body, new Date(), before);
    // An email can be turned on only where it can be written down that it left (migration 057).
    if (EMAILS.some((k) => next[k]) && !(await mails().ready(db))) {
        throw new WelcomeError(503, 'EMAILS_NOT_READY', 'Run the offer emails migration first (backend/database/run-offer-emails-migration.js).');
    }
    await db.run(
        `INSERT INTO learn_settings (key, value, updated_by) VALUES ($1, $2, $3)
         ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = now(), updated_by = EXCLUDED.updated_by`,
        [SETTING, JSON.stringify(next), actorId]);
    if (!sameConfig(before, next)) {
        await access.logAccess(db, { actorId, action: 'welcome_voucher_settings', detail: { from: before, to: next } });
    }
    // Made now rather than at the first sign-up: with Polar, its discount is ready before anyone pays.
    if (next.on) await voucherFor(db, next, actorId);
    return next;
}

// ── One person's welcome voucher ────────────────────────────────────────────

/** Until when a voucher given now lasts, or null when the whole offer is over. */
function endFor(c, now = new Date()) {
    const mine = new Date(now.getTime() + c.days * 86400e3);
    const all = c.until ? endOfDay(c.until) : null;
    const end = all && all < mine ? all : mine;
    return end > now ? end : null;
}

/**
 * Gives the welcome voucher to an account that has just been made. Called by the sign-up only,
 * once the address is confirmed. Never fails the sign-up: null when there is nothing to give.
 */
async function startFor(db, user) {
    try {
        if (!user?.id || user.role !== 'learner' || user.organization_id || !(await ready(db))) return null;
        const c = await getConfig(db);
        if (!c.on) return null;
        const end = endFor(c);
        const person = print(emailKey(user.email));
        if (!end || !person) return null;
        const v = await voucherFor(db, c);
        const row = await db.get(
            `INSERT INTO learn_welcome_vouchers (user_id, person_key, voucher_id, ends_at, last_day_popup)
             VALUES ($1, $2, $3, $4, $5) ON CONFLICT DO NOTHING RETURNING id, ends_at`,
            [user.id, person, v.id, end.toISOString(), c.last_day]);
        if (!row) {
            await access.logAccess(db, { userId: user.id, action: 'welcome_voucher_refused', detail: { reason: 'This email inbox already had a welcome voucher.' } });
            return null;
        }
        await access.logAccess(db, { userId: user.id, action: 'welcome_voucher_given', detail: { voucher: v.id, percent: c.percent, plans: c.tiers, ends_at: row.ends_at } });
        // Its email (when that switch is on) goes on its own: the person is not kept waiting for it.
        if (c.email_welcome) {
            setImmediate(() => { mails().sendWelcome(db, row.id).catch((err) => console.error('[learn-welcome] welcome email:', err.message)); });
        }
        return row;
    } catch (err) {
        console.error('[learn-welcome] voucher not given:', err.message);
        return null;
    }
}

/** This person's welcome voucher while it can still be used (not ended, not used, not stopped by the team), or null. */
async function liveRow(db, userId) {
    return db.get(
        `SELECT w.id, w.starts_at, w.ends_at, w.seen_at, w.last_day_seen_at, w.last_day_popup, v.code, v.percent_off, v.plan_tiers
           FROM learn_welcome_vouchers w JOIN learn_vouchers v ON v.id = w.voucher_id
          WHERE w.user_id = $1 AND w.ends_at > now() AND v.kind = 'welcome' AND v.status = 'active'
            AND NOT EXISTS (SELECT 1 FROM learn_voucher_uses u WHERE u.voucher_id = v.id AND u.user_id = w.user_id AND u.status = 'used')`,
        [userId]);
}

const tiersOf = (row) => (Array.isArray(row.plan_tiers) && row.plan_tiers.length ? TIERS.filter((t) => row.plan_tiers.includes(t)) : [...TIERS]);

/**
 * What the website shows this person, or null.
 *   a   their access (learnAccess.accessFor): only the plans they can buy today are listed
 */
async function offerFor(db, user, a) {
    try {
        if (!user?.id || access.STAFF.has(user.role) || user.role === 'candidate' || user.role === 'org_admin') return null;
        if (!(await ready(db))) return null;
        const row = await liveRow(db, user.id);
        if (!row || !(await billing.enabled(db))) return null;
        const [coursesFree, examSalesEnabled, company] = await Promise.all([
            isFreeForAll(db, { fresh: true }), getExamSalesEnabled(db, { fresh: true }), billing.activeProvider(db),
        ]);
        const tiers = tiersOf(row);
        const plans = [];
        for (const o of await billing.activeOffers(db, { coursesFree, examSalesEnabled })) {
            const tier = TIERS.includes(o.plan_tier) ? o.plan_tier : 'premium';
            // The same rules as the payment itself: a one-time plan, of the voucher, that this person can buy.
            if (o.recurring || !tiers.includes(tier) || !access.canBuy(a, tier)) continue;
            if (company === 'polar' && String(o.currency || '').toUpperCase() !== 'USD') continue;
            const price = offers.priceWith({ discount_type: 'percent', percent_off: row.percent_off }, o);
            if (price.discount <= 0 || price.after < offers.MIN_CHARGE) continue;
            plans.push({
                offer: o.code,
                tier,
                period: billing.BILLING_PERIODS.includes(o.billing_period) ? o.billing_period : null,
                days: Number(o.days),
                name: { en: o.name_en, fr: o.name_fr },
                amount_before: price.before,
                discount: price.discount,
                amount_after: price.after,
                currency: o.currency,
            });
        }
        if (!plans.length) return null;
        const ends = new Date(row.ends_at).getTime();
        const lastDay = ends - Date.now() <= LAST_DAY_MS;
        // A voucher of one day has no second window: its welcome already says it ends tomorrow.
        const long = ends - new Date(row.starts_at).getTime() > LAST_DAY_MS + 3600e3;
        const popup = lastDay && long && row.last_day_popup && !row.last_day_seen_at ? 'last_day' : !row.seen_at ? 'welcome' : null;
        return {
            code: row.code,
            percent_off: Number(row.percent_off),
            // The plans it was given for, and among them those this person can buy today.
            tiers,
            ends_at: row.ends_at,
            last_day: lastDay,
            popup,
            plans,
        };
    } catch (err) {
        console.error('[learn-welcome] offer not read:', err.message);
        return null;
    }
}

/** The welcome voucher among the learner's own codes (their Subscription page), or null. */
async function asMyVoucher(db, userId) {
    try {
        if (!userId || !(await ready(db))) return null;
        const row = await liveRow(db, userId);
        if (!row) return null;
        return {
            code: row.code, name: NAME, kind: 'welcome', discount_type: 'percent', percent_off: Number(row.percent_off),
            amount_off: null, plan_codes: null, plan_tiers: tiersOf(row), ends_at: row.ends_at,
        };
    } catch {
        return null;
    }
}

/** A window was closed (or its button used): it is not shown again. The last day's window closes the first one too. */
async function markSeen(db, userId, which) {
    if (!userId || !(await ready(db))) return false;
    const lastDay = which === 'last_day';
    await db.run(
        `UPDATE learn_welcome_vouchers
            SET seen_at = COALESCE(seen_at, now())${lastDay ? ', last_day_seen_at = COALESCE(last_day_seen_at, now())' : ''}
          WHERE user_id = $1`, [userId]);
    return true;
}

// ── Administrators ──────────────────────────────────────────────────────────

/** Who saved the settings last, and when. */
async function savedBy(db) {
    const row = await db.get(
        `SELECT s.updated_at, NULLIF(trim(concat_ws(' ', u.first_name, u.last_name)), '') AS by
           FROM learn_settings s LEFT JOIN users u ON u.id = s.updated_by WHERE s.key = $1`, [SETTING]).catch(() => null);
    return { updated_at: row?.updated_at || null, updated_by: row?.by || null };
}

async function stats(db) {
    const USED = "EXISTS (SELECT 1 FROM learn_voucher_uses u WHERE u.voucher_id = w.voucher_id AND u.user_id = w.user_id AND u.status = 'used')";
    const people = await db.get(
        `SELECT count(*)::int AS given,
                count(*) FILTER (WHERE w.user_id IS NOT NULL AND w.ends_at > now() AND v.status = 'active' AND NOT ${USED})::int AS running,
                count(*) FILTER (WHERE w.user_id IS NOT NULL AND w.seen_at IS NOT NULL)::int AS seen
           FROM learn_welcome_vouchers w JOIN learn_vouchers v ON v.id = w.voucher_id`);
    const paid = await db.get(
        `SELECT count(*)::int AS used, COALESCE(sum(u.discount), 0)::bigint AS discount_total, COALESCE(sum(u.amount_after), 0)::bigint AS paid_total
           FROM learn_voucher_uses u JOIN learn_vouchers v ON v.id = u.voucher_id
          WHERE v.kind = 'welcome' AND u.status = 'used'`);
    return {
        given: people.given, running: people.running, seen: people.seen,
        used: paid.used, discount_total: Number(paid.discount_total) || 0, paid_total: Number(paid.paid_total) || 0,
    };
}

/** The administrators' page: settings, figures, limits. */
async function adminPage(db) {
    const isReady = await ready(db);
    const [config, saved, figures, emailsReady, emailsSent] = await Promise.all([
        getConfig(db), savedBy(db), isReady ? stats(db) : null, mails().ready(db), mails().stats(db),
    ]);
    return {
        ready: isReady,
        config,
        ...saved,
        stats: figures,
        // The three emails: whether they can be turned on here (migration 057), how many left in 30 days,
        // and the most that leave in a day (the three together).
        emails: { ready: emailsReady, sent: emailsSent, daily_cap: mails().dailyCap() },
        limits: { percent_min: MIN_PERCENT, percent_max: MAX_PERCENT, days: MAX_DAYS },
        today: new Date().toISOString().slice(0, 10),
    };
}

/**
 * Stops the welcome vouchers already given (a mistake in the settings, an offer to withdraw):
 * nobody can use them any more. While the offer is on, the next sign-ups receive a new one.
 */
async function endGiven(db, actorId) {
    if (!(await ready(db))) throw new WelcomeError(503, 'NOT_READY', 'Run the welcome voucher migration first (backend/database/run-welcome-voucher-migration.js).');
    const before = await stats(db);
    const ended = await offers.withLock('welcome-voucher', () => db.all(
        "UPDATE learn_vouchers SET status = 'ended', updated_at = now(), updated_by = $1 WHERE kind = 'welcome' AND status <> 'ended' RETURNING id", [actorId]));
    for (const v of ended) {
        await db.run("UPDATE learn_voucher_uses SET status = 'released' WHERE voucher_id = $1 AND status = 'reserved'", [v.id]);
        offers.queuePolarSync(db, v.id);
    }
    await access.logAccess(db, { actorId, action: 'welcome_voucher_ended', detail: { vouchers: ended.map((v) => v.id), people: before.running } });
    const c = await getConfig(db);
    if (c.on) await voucherFor(db, c, actorId);
    return { ended: before.running };
}

module.exports = {
    WelcomeError, SETTING, TIERS, EMAILS, MAX_DAYS, ready, getConfig, saveConfig, startFor, offerFor, asMyVoucher, markSeen,
    adminPage, endGiven,
    // for the tests
    cleanConfig, endFor, voucherFor, stats,
};
