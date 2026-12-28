/**
 * Three emails that bring a learner back to a plan (migration 057). Each has its own switch,
 * set by an administrator in Special offers → Welcome voucher, and is off until turned on:
 *
 *   welcome    a new account has just received its welcome voucher (services/learnWelcome.js):
 *              the percentage, the plans, the end date, a button to the Subscription page with
 *              the voucher applied. Sent at sign-up; tried again for a day when it could not leave.
 *   last_day   the welcome voucher ends in about a day and was not used. Never for a voucher of
 *              one day (it has no "tomorrow"), nor before the half of a short one.
 *   payment    a payment page was opened about an hour ago and nothing was paid: a button back to
 *              the Subscription page with the same plan chosen. At most one per person in 7 days.
 *
 * Nobody receives one of them twice. A line of learn_offer_emails is written BEFORE the email
 * leaves (claimed), so two passes at the same moment cannot both send it; an email that could
 * not leave is tried again a few times, spaced out, and never holds up the others.
 *
 * Who never receives them: somebody who has paid since (the voucher was used, a payment was
 * confirmed, or the plan is theirs by now), a voucher the team ended, an account that is closed,
 * locked or not confirmed, team and company accounts, an address that bounced, complained or
 * unsubscribed, and a learner who turned the learning emails off (their own choice, one click in
 * every email). Everything is read again just before each email is decided.
 *
 * Limits. These emails share the school's daily allowance with the sign-in codes (Brevo, then
 * the school's own mailbox: emails/brevoService.js): at most LEARN_OFFER_EMAILS_DAILY_CAP of
 * them leave in 24 hours (100 unless set), a few per pass with a pause between two, and none
 * while both ways are used up for the day. An email kept back this way has used no try: it
 * leaves at a later pass, if it is still true by then.
 *
 * The pass runs inside the timer of services/learnReminders.js, every ten minutes.
 * Emails: LEARN_EMAIL_DRY_RUN=true writes them to the log instead of sending them.
 */
const { hasTable } = require('./schemaFeatures');
const access = require('./learnAccess');
const offers = require('./learnOffers');
const welcome = require('./learnWelcome');
const reminders = require('./learnReminders');
const invoicePdf = require('./invoicePdf');
const { momentLabel } = require('./planNotices');
const { isFreeForAll, getExamSalesEnabled } = require('./learnMode');
const templates = require('../emails/templates/learnOfferEmails');
const { MAIL_LANG } = require('../emails/language');

// billing.js loads learnOffers.js, which this file reads: it is read when needed, not at the top.
const billing = () => require('./billing');

const KINDS = ['welcome', 'last_day', 'payment'];
const TIERS = ['standard', 'exam', 'premium'];
const ROLES = new Set(['learner', 'student']);

/** The welcome email is for a voucher given less than a day ago: after that it is no longer a welcome. */
const WELCOME_WINDOW = "INTERVAL '24 hours'";
/** "Ends tomorrow" is said when about a day is left… */
const LAST_DAY = "INTERVAL '24 hours'";
/** …to holders of a voucher longer than a day (the same rule as the window on the website)… */
const ONE_DAY_VOUCHER = "INTERVAL '25 hours'";
/** …and no longer when less than this is left: read too late, it would only disappoint. */
const TOO_LATE = "INTERVAL '2 hours'";
/** A payment page is "not paid" once it has been open this long… */
const PAYMENT_AFTER = "INTERVAL '1 hour'";
/** …and is not spoken of any more after this long. */
const PAYMENT_UNTIL = "INTERVAL '12 hours'";
/** One unfinished-payment email per person in this time. */
const PAYMENT_EVERY = "INTERVAL '7 days'";
/** After an unfinished-payment email, the "ends tomorrow" one waits this long: never two at once. */
const AFTER_PAYMENT_EMAIL = "INTERVAL '3 hours'";

/** How long to wait after each try that failed (minutes); none after the last. */
const WAITS = { welcome: [10, 180, 720], last_day: [30, 180], payment: [30, 180] };
const PER_PASS = 40;
const GAP_MS = 300;
const DEFAULT_DAILY_CAP = 100;
const pause = (ms) => new Promise((r) => setTimeout(r, ms));

const ready = (db) => hasTable(db, 'learn_offer_emails');
const dryRun = () => String(process.env.LEARN_EMAIL_DRY_RUN || '').toLowerCase() === 'true';

/** The most emails of these three kinds in 24 hours. */
function dailyCap() {
    const raw = process.env.LEARN_OFFER_EMAILS_DAILY_CAP;
    const n = Number(raw);
    return raw !== undefined && raw !== '' && Number.isFinite(n) && n >= 0 ? Math.floor(n) : DEFAULT_DAILY_CAP;
}

/** How many may still leave today. */
async function budget(db) {
    const row = await db.get("SELECT count(*)::int AS n FROM learn_offer_emails WHERE sent_at > now() - INTERVAL '24 hours'");
    return Math.max(0, dailyCap() - (Number(row?.n) || 0));
}

/**
 * Whether an ordinary email can leave now: Brevo still has emails for today, or the mailbox
 * takes over. Past its day Brevo answers "accepted" and sends the email the next day: "ends
 * tomorrow" would arrive after the end. Not known: Brevo is used as usual.
 */
async function canLeave() {
    if (dryRun()) return true;
    try {
        const { brevoService } = require('../emails/brevoService');
        const left = typeof brevoService?.roomLeft === 'function' ? await brevoService.roomLeft() : null;
        if (left === null || left > 0) return true;
        return await require('../emails/mailbox').ready();
    } catch {
        return true;
    }
}

// ── Once per email ──────────────────────────────────────────────────────────

const maxTries = (kind) => WAITS[kind].length + 1;
/** Whether an email that is written down (e) waits for its next try no longer, in SQL. */
const retrySql = (kind, e = 'e') => `${e}.sent_at IS NULL AND ${e}.tries < ${maxTries(kind)}
    AND ${e}.claimed_at < now() - make_interval(mins => (ARRAY[${WAITS[kind].join(', ')}])[${e}.tries])`;
/** No email of this kind is owed for this line any more: sent, given up, or waiting for its next try. */
const handledSql = (kind, ref) => `EXISTS (SELECT 1 FROM learn_offer_emails e WHERE e.kind = '${kind}' AND e.ref_id = ${ref} AND NOT (${retrySql(kind)}))`;

/** Takes the right to send this email, once: the id of its line, or null when it was sent, or is being. */
async function claim(db, kind, userId, refId) {
    const row = await db.get(
        `INSERT INTO learn_offer_emails AS e (user_id, kind, ref_id) VALUES ($1, $2, $3)
         ON CONFLICT (kind, ref_id) DO UPDATE SET tries = e.tries + 1, claimed_at = now() WHERE ${retrySql(kind)}
         RETURNING id`, [userId, kind, refId]);
    return row ? row.id : null;
}

/**
 * The same for the unfinished-payment email, which is counted per person: one in seven days,
 * whatever the number of payment pages they opened. One at a time per person (the lock), so two
 * passes cannot both find "none yet". An email that could not leave is tried again for the
 * page opened last.
 */
async function claimPayment(db, userId, paymentId) {
    return db.withTransaction(async (tx) => {
        await tx.get('SELECT pg_advisory_xact_lock(hashtextextended($1, 57)) AS locked', [`payment-email:${userId}`]);
        const last = await tx.get(
            `SELECT e.id, (${retrySql('payment')}) AS again FROM learn_offer_emails e
              WHERE e.kind = 'payment' AND e.user_id = $1 AND e.claimed_at > now() - ${PAYMENT_EVERY}
              ORDER BY e.claimed_at DESC LIMIT 1`, [userId]);
        if (last && !last.again) return null;
        const row = last
            ? await tx.get('UPDATE learn_offer_emails SET tries = tries + 1, claimed_at = now(), ref_id = $2 WHERE id = $1 RETURNING id', [last.id, paymentId])
            : await tx.get(
                `INSERT INTO learn_offer_emails (user_id, kind, ref_id) VALUES ($1, 'payment', $2)
                 ON CONFLICT (kind, ref_id) DO NOTHING RETURNING id`, [userId, paymentId]);
        return row ? row.id : null;
    });
}

// ── The person ──────────────────────────────────────────────────────────────

/** The person an email is for, with their own email choices, read just before the email is decided. */
async function personOf(db, userId) {
    const prefs = await hasTable(db, 'learn_reminder_prefs');
    const blocked = await hasTable(db, 'email_suppressions');
    return db.get(
        `SELECT u.id, u.first_name, u.last_name, u.email, u.role, u.is_active, u.preferred_lang, u.timezone,
                u.organization_id, u.learn_access, u.signup_source, u.email_verified_at,
                (u.account_locked_until IS NOT NULL AND u.account_locked_until > now()) AS locked,
                ${prefs ? 'r.tz, COALESCE(r.reminders, TRUE)' : 'NULL::text AS tz, TRUE'} AS reminders,
                ${blocked ? 'EXISTS (SELECT 1 FROM email_suppressions s WHERE s.email = lower(u.email))' : 'FALSE'} AS suppressed
           FROM users u ${prefs ? 'LEFT JOIN learn_reminder_prefs r ON r.user_id = u.id' : ''} WHERE u.id = $1`, [userId]);
}

/**
 * Whether this person may receive one of these emails at all. They are offers, not messages
 * about the account: an address on the "do not write" list (bounced, complaint, unsubscribed,
 * set by the team) gets none, nor does a learner who turned the learning emails off.
 */
const mayReceive = (u) => !!u && !!u.is_active && ROLES.has(u.role) && /.@./.test(String(u.email || ''))
    && u.reminders !== false && !u.suppressed && !u.locked && (!u.signup_source || !!u.email_verified_at);

const siteLang = (u) => offers.langOf(u);
const tzOf = (u) => u.tz || u.timezone || null;
/** The learner's Subscription page, in the language of their website. */
const subscriptionUrl = (u, query) => billing().subscriptionUrl(siteLang(u), query);
const prefsUrl = (u) => reminders.prefsUrl(u.id, siteLang(u) === 'fr');
/** Prices are said in US dollars, and only when the plan is priced in them. */
const isUsd = (currency) => String(currency || '').toUpperCase() === 'USD';
const money = (cents) => invoicePdf.formatMoney(Number(cents), 'USD', MAIL_LANG);
const listOf = (parts) => (parts.length < 2 ? parts.join('') : `${parts.slice(0, -1).join(', ')} and ${parts[parts.length - 1]}`);

/** Sends an email that was claimed, and writes down that it left. true: sent; false: it will be tried again. */
async function finish(db, lineId, u, mail, what, log) {
    const sent = await offers.deliver(u.email, mail, what, reminders.unsubscribeHeaders(u.id));
    if (!sent) return false;
    await db.run('UPDATE learn_offer_emails SET sent_at = now() WHERE id = $1', [lineId]);
    await access.logAccess(db, { userId: u.id, ...log });
    return true;
}

// ── The welcome voucher: at sign-up, and one day before its end ─────────────

const USED = "EXISTS (SELECT 1 FROM learn_voucher_uses x WHERE x.voucher_id = w.voucher_id AND x.user_id = w.user_id AND x.status = 'used')";
/** A welcome voucher that can still be used: not ended, not used, not stopped by the team. */
const LIVE = `w.user_id IS NOT NULL AND w.ends_at > now() AND v.kind = 'welcome' AND v.status = 'active' AND NOT ${USED}`;
const FROM_VOUCHERS = 'FROM learn_welcome_vouchers w JOIN learn_vouchers v ON v.id = w.voucher_id';
/** "Ends tomorrow" is due: about a day is left, never before the half of a short voucher, never for one of a day. */
const LAST_DAY_DUE = `w.ends_at - w.starts_at > ${ONE_DAY_VOUCHER}
    AND w.ends_at > now() + ${TOO_LATE}
    AND now() >= GREATEST(w.ends_at - ${LAST_DAY}, w.starts_at + (w.ends_at - w.starts_at) / 2)`;
/** The welcome email is still owed: given less than a day ago, and "ends tomorrow" is not about to say the same. */
const WELCOME_DUE = `w.starts_at > now() - ${WELCOME_WINDOW} AND NOT (${LAST_DAY_DUE})`;

/** Whether this person paid for a plan since a moment (confirmed, or held for the team to look at). */
async function paidSince(db, userId, since) {
    return !!(await db.get(
        `SELECT 1 AS x FROM learn_payments
          WHERE user_id = $1 AND status IN ('success', 'review') AND COALESCE(paid_at, updated_at, created_at) >= $2 LIMIT 1`, [userId, since]));
}

/**
 * What both voucher emails say, from what the website itself shows this person (welcome.offerFor):
 * null when there is nothing left for them to buy with it, or when payments are closed.
 */
async function voucherWords(db, u) {
    const offer = await welcome.offerFor(db, u, await access.accessFor(db, u));
    if (!offer) return null;
    const tiers = TIERS.filter((t) => offer.plans.some((p) => p.tier === t));
    // The cheapest plan of each kind, as an example of what the voucher does.
    const prices = tiers.map((t) => {
        const p = offer.plans.filter((x) => x.tier === t && isUsd(x.currency)).sort((a, b) => a.amount_after - b.amount_after)[0];
        return p ? { plan: offers.planName(t, MAIL_LANG), before: money(p.amount_before), after: money(p.amount_after) } : null;
    }).filter(Boolean);
    return {
        lang: MAIL_LANG,
        name: u.first_name,
        percentLabel: `${offer.percent_off}%`,
        plansLabel: listOf(tiers.map((t) => offers.planName(t, MAIL_LANG))),
        untilLabel: momentLabel(offer.ends_at, MAIL_LANG, tzOf(u)),
        prices,
        applyUrl: subscriptionUrl(u, `voucher=${encodeURIComponent(offer.code)}`),
        prefsUrl: prefsUrl(u),
        percent: offer.percent_off,
        ends_at: offer.ends_at,
    };
}

/** "tomorrow" when about a day is left, "in 13 hours" for a short voucher. */
function leftLabel(endsAt, now = Date.now()) {
    const hours = Math.max(1, Math.round((new Date(endsAt).getTime() - now) / 3600e3));
    return hours >= 20 ? 'tomorrow' : `in ${hours} hour${hours > 1 ? 's' : ''}`;
}

/** One voucher email. null: not owed (nothing was written); true: sent; false: it will be tried again. */
async function voucherOne(db, kind, id) {
    const w = await db.get(
        `SELECT w.id, w.user_id, w.starts_at, w.ends_at ${FROM_VOUCHERS}
          WHERE w.id = $1 AND ${LIVE} AND ${kind === 'welcome' ? WELCOME_DUE : LAST_DAY_DUE}`, [id]);
    if (!w) return null;
    if (kind === 'last_day' && await paidSince(db, w.user_id, w.starts_at)) return null;
    const u = await personOf(db, w.user_id);
    if (!mayReceive(u)) return null;
    const words = await voucherWords(db, u);
    if (!words || !(await canLeave())) return null;
    const line = await claim(db, kind, u.id, w.id);
    if (!line) return null;
    const mail = kind === 'welcome'
        ? templates.welcomeVoucher(words)
        : templates.voucherEnding({ ...words, leftLabel: leftLabel(words.ends_at) });
    return finish(db, line, u, mail, kind === 'welcome' ? 'welcome voucher' : 'welcome voucher ends soon', {
        action: kind === 'welcome' ? 'welcome_voucher_email' : 'welcome_voucher_ending_email',
        detail: { percent: words.percent, ends_at: words.ends_at },
    });
}

/**
 * The welcome email of a voucher that has just been given. Called by the sign-up, which does
 * not wait for it; the pass tries again when it could not leave. Never throws.
 */
async function sendWelcome(db, welcomeVoucherId) {
    try {
        if (!(await ready(db)) || !(await welcome.getConfig(db)).email_welcome) return false;
        if ((await budget(db)) <= 0) return false;
        return (await voucherOne(db, 'welcome', welcomeVoucherId)) === true;
    } catch (err) {
        console.error(`[offer-emails] welcome email of voucher ${welcomeVoucherId}:`, err.message);
        return false;
    }
}

// ── The unfinished payment ──────────────────────────────────────────────────

const LENGTH = { monthly: '1 month', quarterly: '3 months', semiannual: '6 months', yearly: '1 year' };
const lengthLabel = (o) => LENGTH[o.billing_period] || `${Number(o.days)} day${Number(o.days) > 1 ? 's' : ''}`;

/**
 * A payment page that was opened and not paid, in SQL (p): opened by the person (not a renewal),
 * between one and twelve hours ago, with no page opened since (they may be paying right now),
 * nothing paid since, and no email of this kind owed to them for seven days.
 */
const UNPAID = `p.status IN ('initialized', 'failed', 'abandoned') AND p.renewal = false
    AND p.created_at <= now() - ${PAYMENT_AFTER} AND p.created_at > now() - ${PAYMENT_UNTIL}
    AND NOT EXISTS (SELECT 1 FROM learn_payments q WHERE q.user_id = p.user_id AND q.id <> p.id AND q.created_at > p.created_at)
    AND NOT EXISTS (SELECT 1 FROM learn_payments q WHERE q.user_id = p.user_id AND q.status IN ('success', 'review')
                       AND COALESCE(q.paid_at, q.updated_at, q.created_at) >= p.created_at)
    AND NOT EXISTS (SELECT 1 FROM learn_offer_emails e WHERE e.kind = 'payment' AND e.user_id = p.user_id
                       AND e.claimed_at > now() - ${PAYMENT_EVERY} AND NOT (${retrySql('payment')}))`;

/** The voucher that still lowers this plan for this person: the one of the payment, else their welcome voucher. */
async function dealFor(db, u, payment, offer) {
    if (offer.recurring || !isUsd(offer.currency)) return null;
    const codes = [];
    if (payment.voucher_id) codes.push((await db.get('SELECT code FROM learn_vouchers WHERE id = $1', [payment.voucher_id]))?.code);
    codes.push((await welcome.asMyVoucher(db, u.id))?.code);
    for (const code of [...new Set(codes.filter(Boolean))]) {
        try {
            const q = await offers.quote(db, { user: u, code, offerCode: offer.code });
            return {
                code: q.code,
                offLabel: q.discount_type === 'percent' ? `${q.percent_off}% off` : `${money(q.amount_off)} off`,
                afterLabel: money(q.amount_after),
                untilLabel: q.ends_at ? momentLabel(q.ends_at, MAIL_LANG, tzOf(u)) : null,
            };
        } catch { /* this code does not apply to this plan, or no longer: the next one */ }
    }
    return null;
}

/** One unfinished-payment email. null: not owed; true: sent; false: it will be tried again. */
async function paymentOne(db, id) {
    const p = await db.get(`SELECT p.* FROM learn_payments p WHERE p.id = $1 AND ${UNPAID}`, [id]);
    if (!p) return null;
    const u = await personOf(db, p.user_id);
    if (!mayReceive(u)) return null;
    const b = billing();
    if (!(await b.enabled(db))) return null;
    const [coursesFree, examSalesEnabled, company] = await Promise.all([
        isFreeForAll(db, { fresh: true }), getExamSalesEnabled(db, { fresh: true }), b.activeProvider(db),
    ]);
    // The plan as it is sold today: one that left the price list, or that the person holds by now, is not offered again.
    const offer = (await b.activeOffers(db, { coursesFree, examSalesEnabled })).find((o) => o.id === p.offer_id);
    if (!offer || (company === 'polar' && !isUsd(offer.currency))) return null;
    const tier = TIERS.includes(offer.plan_tier) ? offer.plan_tier : 'premium';
    const a = await access.accessFor(db, u);
    if (a.staff || !access.canBuy(a, tier)) return null;
    const deal = await dealFor(db, u, p, offer);
    if (!(await canLeave())) return null;
    const line = await claimPayment(db, u.id, p.id);
    if (!line) return null;
    const period = b.BILLING_PERIODS.includes(offer.billing_period) ? offer.billing_period : null;
    const query = `${period ? `period=${period}&` : ''}plan=${tier}&checkout=1${deal ? `&voucher=${encodeURIComponent(deal.code)}` : ''}`;
    const mail = templates.unfinishedPayment({
        lang: MAIL_LANG,
        name: u.first_name,
        planLabel: offers.planName(tier, MAIL_LANG),
        lengthLabel: lengthLabel(offer),
        priceLabel: isUsd(offer.currency) ? money(offer.amount) : null,
        deal,
        resumeUrl: subscriptionUrl(u, query),
        prefsUrl: prefsUrl(u),
    });
    return finish(db, line, u, mail, 'unfinished payment', {
        action: 'unfinished_payment_email', detail: { payment: p.id, offer: offer.code, voucher: deal ? deal.code : null },
    });
}

// ── The pass ────────────────────────────────────────────────────────────────

/** The lines to look at for each kind, soonest first. Each one is read again before its email. */
const DUE = {
    payment: (db, n) => db.all(
        `SELECT p.id FROM learn_payments p WHERE ${UNPAID} ORDER BY p.created_at LIMIT $1`, [n]),
    last_day: (db, n) => db.all(
        `SELECT w.id ${FROM_VOUCHERS}
          WHERE ${LIVE} AND ${LAST_DAY_DUE} AND NOT ${handledSql('last_day', 'w.id')}
            AND NOT EXISTS (SELECT 1 FROM learn_payments q WHERE q.user_id = w.user_id AND q.created_at > now() - ${PAYMENT_AFTER})
            AND NOT EXISTS (SELECT 1 FROM learn_offer_emails e WHERE e.kind = 'payment' AND e.user_id = w.user_id AND e.claimed_at > now() - ${AFTER_PAYMENT_EMAIL})
          ORDER BY w.ends_at LIMIT $1`, [n]),
    welcome: (db, n) => db.all(
        `SELECT w.id ${FROM_VOUCHERS}
          WHERE ${LIVE} AND ${WELCOME_DUE} AND NOT ${handledSql('welcome', 'w.id')}
          ORDER BY w.id LIMIT $1`, [n]),
};
const ONE = {
    payment: paymentOne,
    last_day: (db, id) => voucherOne(db, 'last_day', id),
    welcome: (db, id) => voucherOne(db, 'welcome', id),
};
const SWITCH = { welcome: 'email_welcome', last_day: 'email_last_day', payment: 'email_payment' };
/** The order of a pass: the email worth most first, when the day's allowance is short. */
const ORDER = ['payment', 'last_day', 'welcome'];

/**
 * One pass over the three kinds. Returns how many emails left. Never throws: a kind that fails
 * is said in the log and the others go on; one person's failure never stops the next person.
 */
async function runOnce(db, { limit = PER_PASS } = {}) {
    let sent = 0;
    try {
        if (!(await ready(db))) return 0;
        const config = await welcome.getConfig(db);
        const kinds = ORDER.filter((k) => config[SWITCH[k]] === true);
        if (!kinds.length) return 0;
        let left = Math.min(limit, await budget(db));
        for (const kind of kinds) {
            if (left <= 0) break;
            // The voucher emails need the welcome voucher itself (056); the payment one does not.
            if (kind !== 'payment' && !(await welcome.ready(db))) continue;
            let rows = [];
            try {
                rows = await DUE[kind](db, left * 3);
            } catch (err) {
                console.error(`[offer-emails] ${kind}: the list could not be read:`, err.message);
                continue;
            }
            for (const { id } of rows) {
                if (left <= 0) break;
                try {
                    const done = await ONE[kind](db, id);
                    if (done === null) continue;
                    left -= 1; // a try that failed counts too: a mail service that is down is not asked forty times
                    if (done) sent += 1;
                    await pause(GAP_MS);
                } catch (err) {
                    console.error(`[offer-emails] ${kind} ${id}:`, err.message);
                }
            }
        }
    } catch (err) {
        console.error('[offer-emails] pass failed:', err.message);
    }
    return sent;
}

/** The figures of the administrators' page: how many of each left in the last 30 days. */
async function stats(db) {
    const none = Object.fromEntries(KINDS.map((k) => [k, 0]));
    if (!(await ready(db))) return none;
    const rows = await db.all("SELECT kind, count(*)::int AS n FROM learn_offer_emails WHERE sent_at > now() - INTERVAL '30 days' GROUP BY kind");
    return { ...none, ...Object.fromEntries(rows.filter((r) => KINDS.includes(r.kind)).map((r) => [r.kind, r.n])) };
}

module.exports = {
    KINDS, ready, runOnce, sendWelcome, stats,
    // for the tests
    dailyCap, budget, mayReceive, personOf, leftLabel, voucherWords,
};
