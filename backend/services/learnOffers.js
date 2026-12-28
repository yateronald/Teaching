/**
 * Special offers of the website's plans, set by an administrator (migration 052).
 *
 *   vouchers  A code that lowers the price of one payment: a percentage, or an amount in
 *             US dollars. For everyone, or for chosen people only; on some plans or on all;
 *             between two dates; with a limit of uses in all and per person. The server
 *             always works the price out itself: only the code travels from the page.
 *             An unknown code and a code meant for someone else get the same answer, so
 *             nobody can find out which codes exist.
 *
 *   gifts     Days offered. A free account gets N days of a plan (Standard, Exam Simulator
 *             or Premium, the administrator's choice); an account with a plan gets N more
 *             days on it: Standard on Standard, Exam Simulator on the exam, and for a holder
 *             of both halves the courses, the exam or both, as the administrator chose, with
 *             extra AI corrections when the exam is part of the gift. A plan with no end date
 *             has nothing to extend. Each person is handled once per gift, whatever happens.
 *             A gift may also open reading (CE) and listening (CO) series of the exam practice,
 *             a number of them or all, for the same number of days starting now (migration 053):
 *             with a plan or on their own, for the people who have no exam plan. Writing and
 *             speaking are not part of it. The limit is applied by services/examSeries.js.
 *             The email of each person lists what is included and what is not.
 *             Somebody on their free trial receives the gift at once. Its days are counted from
 *             today, or from the end of a trial that already opens all of it (planFor).
 *
 * Polar. Every voucher has its own discount on Polar, made WITHOUT a code: nobody can type
 * it on Polar's page. Our server adds it (discount_id) to a checkout it opens for an account
 * it has checked, and Polar's own code box stays closed. That is how a voucher for chosen
 * people works with Polar, which keeps no list of customers per discount. The paid order is
 * then checked against the discount we expected (billing.fulfilPolar).
 * Paystack. The price is lowered before Paystack is asked: the amount it confirms must be
 * the lowered one (billing.fulfil), so nothing changes there.
 *
 * Limits. A payment page opened with a voucher holds one use for three hours (reserved);
 * the use is counted when the payment is confirmed (used) and given back when it is not
 * (released). A payment confirmed over a limit (two pages left open, both paid) is never
 * undone: the person paid. It is marked for the team (over_limit) instead.
 *
 * Occasions (migration 055). A voucher or a gift can be made for a day of the calendar
 * (services/learnOccasions.js): its email then opens with the wishes of that day. Without
 * one, the email is the standard one. Only the words and the picture change, never what is
 * given. previewEmail shows an email before it is sent, made by the same code.
 *
 * Welcome vouchers (migration 056, services/learnWelcome.js). A voucher of kind 'welcome' is
 * the discount offered to new accounts: nobody types it by chance, it belongs to the people
 * who received it at sign-up (learn_welcome_vouchers), each with their own end date, and it
 * applies to whole plans (plan_tiers) rather than to a list of durations. The payment itself
 * is the same as with any voucher: every check below runs for it too.
 *
 * Emails: LEARN_EMAIL_DRY_RUN=true writes them to the log instead of sending them.
 */
const crypto = require('crypto');
const { hasTable, hasColumn } = require('./schemaFeatures');
const access = require('./learnAccess');
const examSeries = require('./examSeries');
const occasions = require('./learnOccasions');
const trials = require('./learnTrials');
const polar = require('./polar');
const aiCredits = require('./aiCreditService');
const learnEvents = require('./learnEvents');
const invoicePdf = require('./invoicePdf');
const templates = require('../emails/templates/learnOffers');
const { sendEmail } = require('../emails/brevoService');
const { MAIL_LANG } = require('../emails/language');
const { maskEmail } = require('./emailIdentity');

// billing.js loads this file: it is read when needed, not at the top.
const billing = () => require('./billing');
// learnReminders.js loads the offer emails, which load this file: read when needed too.
const reminders = () => require('./learnReminders');

class OfferError extends Error {
    constructor(status, code, message, extra = {}) { super(message); this.status = status; this.code = code; this.extra = extra; }
}

const CODE_RE = /^[A-Z0-9][A-Z0-9-]{3,23}$/;
const CODE_ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; // no 0/O, 1/I/L
/** How long an open payment page keeps its use of a limited code: about as long as a checkout stays open. */
const HOLD_MS = 3600e3;
/** Pages of one limited code open at once from one connection, other accounts than this one. */
const HOLDS_PER_CONNECTION = 3;
const MIN_CHARGE = 100; // a payment is never under one dollar
const PLAN_TIERS = ['standard', 'exam', 'premium'];
const SCOPES = ['courses', 'exam', 'both'];
const AUDIENCES = ['people', 'free', 'paid', 'everyone'];
const GIFT_ROLES = ['learner', 'student'];
const MAX_PEOPLE = 500;
// A voucher for a group of learners (migration 059): what an account holds today, how lately it
// was seen on the website, and how many people one group may hold.
const GROUP_PLANS = ['free', 'trial', 'standard', 'exam', 'premium'];
const GROUP_SEEN = ['any', 'active', 'quiet'];
const GROUP_DAYS = [7, 14, 30, 60, 90];
const MAX_GROUP = 5000;
const EMAIL_GAP_MS = 250;

const normCode = (s) => String(s || '').trim().toUpperCase().replace(/[\s_]+/g, '').slice(0, 40);
// A code without its dashes: how a typed code is matched. The code box adds a dash after the
// fourth character and a person may leave one out, so K7QPM2XD is K7QP-M2XD and NEWY-EAR25 is NEWYEAR25.
const codeKey = (s) => normCode(s).replace(/-/g, '');
// What a person may type: the letters and digits of a code, with dashes anywhere or none.
const TYPED_RE = /^[A-Z0-9-]{4,40}$/;
const int = (v) => (Number.isInteger(Number(v)) ? Number(v) : NaN);
const pause = (ms) => new Promise((r) => setTimeout(r, ms));
const langOf = (u) => (u?.preferred_lang === 'fr' ? 'fr' : 'en');
const nameOf = (u) => `${u?.first_name || ''} ${u?.last_name || ''}`.trim();
const dryRun = () => String(process.env.LEARN_EMAIL_DRY_RUN || '').toLowerCase() === 'true';
const siteBase = () => String(process.env.LEARN_SITE_URL || process.env.FRONTEND_URL || 'https://www.learnfrenchwithnatives.com').trim().replace(/\/+$/, '');

async function ready(db) {
    return (await hasTable(db, 'learn_vouchers')) && (await hasTable(db, 'learn_gift_grants'));
}

/** Whether the welcome voucher of new accounts exists on this database (migration 056). */
async function welcomeReady(db) {
    return (await hasColumn(db, 'learn_vouchers', 'kind')) && (await hasTable(db, 'learn_welcome_vouchers'));
}

/** Whether a voucher can be given to a group of learners on this database (migration 059). */
async function groupsReady(db) {
    return (await hasColumn(db, 'learn_vouchers', 'group_rule')) && (await hasColumn(db, 'learn_voucher_people', 'by_group'));
}

/** Whether offers can be made for an occasion on this database (migration 055). */
async function occasionsReady(db) {
    return (await hasColumn(db, 'learn_vouchers', 'occasion')) && (await hasColumn(db, 'learn_gifts', 'occasion'));
}

/**
 * The occasion chosen for an offer: { occasion, occasion_greeting }, both null for the standard
 * email. A key this server does not know is refused. A day that is not in the list ('custom')
 * comes with its own greeting, on one line: it is the title and the subject of the email.
 */
function cleanOccasion(b) {
    const key = b?.occasion;
    if (key === undefined || key === null || key === '') return { occasion: null, occasion_greeting: null };
    const o = typeof key === 'string' ? occasions.find(key) : null;
    if (!o) throw new OfferError(400, 'BAD_OCCASION', 'This occasion is not in the list.');
    if (!o.custom) return { occasion: o.key, occasion_greeting: null };
    const greeting = String(b.occasion_greeting ?? '').replace(/[\s\p{C}]+/gu, ' ').trim().slice(0, occasions.MAX_GREETING).replace(/[\s.,:;!]+$/, '');
    if (!greeting) throw new OfferError(400, 'GREETING_REQUIRED', 'Write the greeting of the occasion: it is the title of the email.');
    return { occasion: o.key, occasion_greeting: greeting };
}

async function checkOccasion(db, chosen) {
    if (chosen.occasion && !(await occasionsReady(db))) {
        throw new OfferError(503, 'OCCASIONS_NOT_READY', 'Run the occasions migration first (backend/database/run-offer-occasions-migration.js).');
    }
}

/** One thing at a time per key: two payments with the same voucher are counted one after the other. (The API runs as one process.) */
const locks = new Map();
async function withLock(key, fn) {
    const prev = locks.get(key) || Promise.resolve();
    let release;
    const mine = new Promise((r) => { release = r; });
    const chain = prev.then(() => mine);
    locks.set(key, chain);
    await prev;
    try { return await fn(); } finally {
        release();
        if (locks.get(key) === chain) locks.delete(key);
    }
}

// ── Words used in emails and on pages ──
const PLAN_NAME = { standard: 'Standard', exam: { en: 'Exam Simulator', fr: 'Simulateur d’examen' }, premium: 'Premium' };
const planName = (tier, lang) => {
    const n = PLAN_NAME[tier] || 'Premium';
    return typeof n === 'string' ? n : n[lang] || n.en;
};
/** "2 for writing and 1 for speaking"; named: "2 corrections for writing and 1 for speaking". */
function creditsLabel(ee, eo, lang, named = false) {
    const fr = lang === 'fr';
    const parts = [];
    const n = (k) => (named && !parts.length ? `${k} correction${k > 1 ? 's' : ''}` : `${k}`);
    if (ee) parts.push(fr ? `${n(ee)} en expression écrite` : `${n(ee)} for writing`);
    if (eo) parts.push(fr ? `${n(eo)} en expression orale` : `${n(eo)} for speaking`);
    return parts.join(fr ? ' et ' : ' and ');
}
function dateLabel(at, lang, tz) {
    if (!at) return null;
    const opts = { day: 'numeric', month: 'long', year: 'numeric' };
    const locale = lang === 'fr' ? 'fr-FR' : 'en-GB';
    try { return new Intl.DateTimeFormat(locale, { ...opts, timeZone: tz || 'UTC' }).format(new Date(at)); } catch {
        return new Intl.DateTimeFormat(locale, { ...opts, timeZone: 'UTC' }).format(new Date(at));
    }
}

/**
 * The lines of a gift email: what the person received, what the gift does not include, and
 * what it leaves as it was. Worked out from what was really given (grantOne), never from
 * what was asked.
 *   gift    { days }
 *   done    { plan, written: [{ tier, ends_at }], series: { ce, co, ends_at } | null, ee, eo, held,
 *             trial: { until, after } | null }  after: the days are counted from the end of the trial
 * Returns [{ label, value, strong? }] as plain text.
 */
function giftLines(gift, done, lang, tz) {
    const fr = lang === 'fr';
    const { plan, written, series, ee, eo, held, trial } = done;
    const day = (at) => dateLabel(at, lang, tz);
    // Said to somebody on their free trial: it goes on, and from when the offered days are counted.
    const afterTrial = !trial ? [] : [{
        label: fr ? 'Votre essai gratuit' : 'Your free trial',
        value: trial.after
            ? (fr ? 'Il continue : les jours offerts s’ajoutent après sa fin' : 'It goes on: the free days are added after it ends')
            : (fr ? `Il continue aussi, jusqu’au ${day(trial.until)}` : `It also goes on, until ${day(trial.until)}`),
    }];
    const until = (at) => (fr ? `jusqu’au ${day(at)}` : `until ${day(at)}`);
    const daysLabel = fr ? `${gift.days} jour${gift.days > 1 ? 's' : ''}` : `${gift.days} day${gift.days > 1 ? 's' : ''}`;
    // French agrees with the line it is on: inclus (m), incluse (f), incluses (fp).
    const notIncluded = (g = 'm') => (fr ? `Non inclus${{ m: '', f: 'e', fp: 'es' }[g]} dans ce cadeau` : 'Not included in this gift');
    const EXAM = fr ? 'Simulateur d’examen (TCF Canada)' : 'Exam Simulator (TCF Canada)';
    const COURSES = fr ? 'Cours' : 'Courses';
    const credits = ee || eo ? creditsLabel(ee, eo, lang) : '';
    const count = (n) => {
        if (!n) return notIncluded('f');
        if (n >= examSeries.ALL_SERIES) return fr ? 'Toutes les séries' : 'Every series';
        const free = examSeries.FREE_SERIES;
        return fr ? `${n} série${n > 1 ? 's' : ''}, en plus des ${free} gratuites` : `${n} series, on top of the ${free} free ones`;
    };
    const seriesLines = (withDate) => {
        const line = (n) => (n && withDate ? `${count(n)}, ${until(series.ends_at)}` : count(n));
        return [
            { label: fr ? 'Compréhension écrite (CE)' : 'Reading (CE)', value: line(series.ce) },
            { label: fr ? 'Compréhension orale (CO)' : 'Listening (CO)', value: line(series.co) },
            { label: fr ? 'Essais' : 'Attempts', value: fr ? `${examSeries.FREE_ATTEMPTS} par série` : `${examSeries.FREE_ATTEMPTS} for each series` },
            { label: fr ? 'Expression écrite et orale (EE, EO)' : 'Writing and speaking (EE, EO)', value: notIncluded('fp') },
        ];
    };

    if (!written.length) {
        // The series on their own.
        return [
            ...seriesLines(false),
            { label: fr ? 'Durée' : 'Length', value: daysLabel },
            ...(trial?.after ? afterTrial : []),
            { label: fr ? 'Jusqu’au' : 'Until', value: day(series.ends_at) },
            ...(trial?.after ? [] : afterTrial),
        ];
    }

    if (plan.outcome === 'granted') {
        const { tier, ends_at: end } = written[0];
        const exam = tier !== 'standard';
        return [
            { label: fr ? 'Formule' : 'Plan', value: planName(tier, lang), strong: true },
            { label: COURSES, value: tier === 'exam' ? notIncluded() : (fr ? 'Tous les cours en autonomie, de A1 à C2' : 'Every self-paced course, from A1 to C2') },
            ...(exam ? [
                { label: EXAM, value: fr ? 'Toutes les séries de compréhension écrite et orale' : 'Every reading and listening series' },
                { label: fr ? 'Expression écrite et orale, corrigées par l’IA' : 'Writing and speaking, corrected by AI', value: ee || eo ? creditsLabel(ee, eo, lang, true) : notIncluded('fp') },
            ] : series ? seriesLines(Math.abs(new Date(series.ends_at) - new Date(end)) > 60e3) : [{ label: EXAM, value: notIncluded() }]),
            { label: fr ? 'Durée' : 'Length', value: daysLabel },
            ...(trial?.after ? afterTrial : []),
            { label: fr ? 'Jusqu’au' : 'Until', value: day(end) },
            ...(trial?.after ? [] : afterTrial),
        ];
    }

    // More days on a plan: each part extended, then the part left as it was.
    const partLabel = (t) => (t === 'standard' ? COURSES : t === 'exam' ? EXAM : (fr ? 'Cours et Simulateur d’examen' : 'Courses and Exam Simulator'));
    const has = (t) => written.some((l) => l.tier === t || l.tier === 'premium');
    const asBefore = (end) => (end
        ? (fr ? `${until(end)}, comme avant` : `${until(end)}, as before`)
        : (fr ? 'sans date de fin, comme avant' : 'no end date, as before'));
    const lines = [
        { label: fr ? 'Jours ajoutés' : 'Days added', value: `+ ${daysLabel}`, strong: true },
        ...written.map((l) => ({ label: partLabel(l.tier), value: until(l.ends_at) })),
    ];
    if (held?.courses && !has('standard')) lines.push({ label: COURSES, value: asBefore(held.courses.end) });
    if (held?.exam && !has('exam')) lines.push({ label: EXAM, value: asBefore(held.exam.end) });
    if (held?.exam) lines.push({ label: fr ? 'Corrections IA en plus' : 'Extra AI corrections', value: credits || notIncluded('fp') });
    else if (series) lines.push(...seriesLines(true));
    else lines.push({ label: EXAM, value: notIncluded() });
    return lines;
}

const discountLabel = (v, lang) => (v.discount_type === 'percent'
    ? (lang === 'fr' ? `${v.percent_off} %` : `${v.percent_off}%`)
    : invoicePdf.formatMoney(Number(v.amount_off), 'USD', lang));

/** Sends one email. `headers` (optional) are added as they are: the one-click unsubscribe of the emails that have one. */
async function deliver(to, mail, what, headers = null) {
    if (!to) return false;
    if (dryRun()) {
        console.log(`[learn-offers] (dry run) ${what} to ${maskEmail(to)}: ${mail.subject}`);
        return true;
    }
    const from = process.env.EMAIL_FROM || process.env.EMAIL_USER || 'support@learnfrenchwithnatives.com';
    const fromName = process.env.EMAIL_FROM_NAME || 'Learn French with Natives';
    try {
        const more = headers && Object.keys(headers).length ? { headers } : {};
        await sendEmail({ from: from.includes('<') ? from : `${fromName} <${from}>`, to, subject: mail.subject, html: mail.html, text: mail.text, ...more });
        return true;
    } catch (err) {
        console.error(`[learn-offers] ${what} failed to ${maskEmail(to)}:`, err.message);
        return false;
    }
}

// ═══ Vouchers ═══════════════════════════════════════════════════════════════

const invalid = () => new OfferError(404, 'VOUCHER_INVALID', 'This code is not valid. Check it and try again.');

/** Where a voucher stands today: active | scheduled | paused | ended. */
function stateOf(v, now = new Date()) {
    if (v.status === 'ended' || (v.ends_at && new Date(v.ends_at) <= now)) return 'ended';
    if (v.status === 'paused') return 'paused';
    if (new Date(v.starts_at) > now) return 'scheduled';
    return 'active';
}

/** The price of a plan with a voucher, in the plan's own currency units (cents). */
function priceWith(v, offer) {
    const before = Number(offer.amount);
    let discount = v.discount_type === 'percent'
        ? Math.round((before * Number(v.percent_off)) / 100)
        : Number(v.amount_off);
    discount = Math.max(0, Math.min(discount, before));
    return { before, discount, after: before - discount };
}

/**
 * The price of this plan with this voucher, or null when the voucher does not apply to it:
 * the plan rules of checkVoucher (which is what a payment goes through), without the person.
 * Used to list what a voucher can buy; it gives no right by itself.
 */
function planPrice(v, offer) {
    if (offer.recurring) return null;
    const plans = Array.isArray(v.plan_codes) && v.plan_codes.length ? v.plan_codes : null;
    if (plans && !plans.includes(offer.code)) return null;
    const tiers = Array.isArray(v.plan_tiers) && v.plan_tiers.length ? v.plan_tiers : null;
    if (tiers && !tiers.includes(PLAN_TIERS.includes(offer.plan_tier) ? offer.plan_tier : 'premium')) return null;
    if (v.discount_type === 'fixed' && String(offer.currency || '').toUpperCase() !== 'USD') return null;
    const price = priceWith(v, offer);
    return price.discount <= 0 || price.after < MIN_CHARGE ? null : price;
}

/** The voucher of this code, when this account may use it. Anything else: the same "not valid". */
async function findFor(db, user, code) {
    // Text only: a list or an object sent in place of the code is not read as one.
    const c = typeof code === 'string' ? normCode(code) : '';
    const key = codeKey(c);
    if (!TYPED_RE.test(c) || !key || key.length > 24 || !(await ready(db))) throw invalid();
    // The code as it is written; if there is none, the same letters and digits whatever the dashes.
    // Two vouchers that would share their letters and digits are refused when they are made
    // (createVoucher); if two ever did, neither is guessed: "not valid".
    let v = await db.get('SELECT * FROM learn_vouchers WHERE upper(code) = $1', [c]);
    if (!v) {
        const same = await db.all("SELECT * FROM learn_vouchers WHERE replace(upper(code), '-', '') = $1 ORDER BY id LIMIT 2", [key]);
        v = same.length === 1 ? same[0] : null;
    }
    if (!v) throw invalid();
    if (v.kind === 'welcome') {
        // A welcome voucher belongs to the people who received it at sign-up, and to nobody else.
        if (!(await welcomeEnd(db, v, user))) throw invalid();
    } else if (v.audience === 'people') {
        const mine = await db.get('SELECT 1 AS ok FROM learn_voucher_people WHERE voucher_id = $1 AND user_id = $2', [v.id, user.id]);
        if (!mine) throw invalid();
    }
    return v;
}

/** Until when this person may use this welcome voucher: their own end date, or null when it is not theirs. */
async function welcomeEnd(db, v, user) {
    if (v.kind !== 'welcome' || !user?.id) return null;
    const mine = await db.get('SELECT ends_at FROM learn_welcome_vouchers WHERE voucher_id = $1 AND user_id = $2', [v.id, user.id]);
    return mine ? new Date(mine.ends_at) : null;
}

async function usesOf(db, voucherId, userId) {
    return db.get(
        `SELECT count(*) FILTER (WHERE status = 'used' OR (status = 'reserved' AND expires_at > now() AND user_id <> $2))::int AS taken,
                count(*) FILTER (WHERE status = 'used' AND user_id = $2)::int AS mine
           FROM learn_voucher_uses WHERE voucher_id = $1`, [voucherId, userId]);
}

/** Everything a voucher must pass for this plan and this account. Answers the price. */
async function checkVoucher(db, v, user, offer) {
    const state = stateOf(v);
    if (state === 'paused') throw new OfferError(409, 'VOUCHER_PAUSED', 'This code cannot be used right now.');
    if (state === 'scheduled') throw new OfferError(409, 'VOUCHER_NOT_STARTED', 'This code cannot be used yet.', { starts_at: v.starts_at });
    if (state === 'ended') throw new OfferError(410, 'VOUCHER_ENDED', 'This code has ended.');
    if (v.kind === 'welcome') {
        // Checked again here, under the code's lock: the person's own end date, to the second.
        const end = await welcomeEnd(db, v, user);
        if (!end) throw invalid();
        if (end <= new Date()) throw new OfferError(410, 'VOUCHER_ENDED', 'This code has ended.');
    }
    if (offer.recurring) throw new OfferError(400, 'VOUCHER_RECURRING', 'A code cannot be used with a plan that renews automatically. Choose a one-time plan.');
    const plans = Array.isArray(v.plan_codes) ? v.plan_codes : null;
    if (plans && plans.length && !plans.includes(offer.code)) throw new OfferError(400, 'VOUCHER_PLAN', 'This code does not apply to this plan.');
    const tiers = Array.isArray(v.plan_tiers) && v.plan_tiers.length ? v.plan_tiers : null;
    if (tiers && !tiers.includes(PLAN_TIERS.includes(offer.plan_tier) ? offer.plan_tier : 'premium')) {
        throw new OfferError(400, 'VOUCHER_PLAN', 'This code does not apply to this plan.');
    }
    if (v.discount_type === 'fixed' && String(offer.currency || '').toUpperCase() !== 'USD') throw new OfferError(400, 'VOUCHER_PLAN', 'This code does not apply to this plan.');
    const price = priceWith(v, offer);
    if (price.discount <= 0 || price.after < MIN_CHARGE) throw new OfferError(400, 'VOUCHER_PLAN', 'This code does not apply to this plan.');
    const n = await usesOf(db, v.id, user.id);
    if (n.mine >= Number(v.per_person)) {
        throw new OfferError(409, 'VOUCHER_USED', Number(v.per_person) > 1 ? 'You have already used this code as many times as it allows.' : 'You have already used this code.');
    }
    if (v.max_uses && n.taken >= Number(v.max_uses)) throw new OfferError(409, 'VOUCHER_FULL', 'This code has been used as many times as it allows.');
    return price;
}

const publicQuote = (v, offer, price) => ({
    code: v.code,
    name: v.name,
    kind: v.kind === 'welcome' ? 'welcome' : 'code',
    discount_type: v.discount_type,
    percent_off: v.percent_off == null ? null : Number(v.percent_off),
    amount_off: v.amount_off == null ? null : Number(v.amount_off),
    offer: offer.code,
    amount_before: price.before,
    discount: price.discount,
    amount_after: price.after,
    currency: offer.currency,
    ends_at: v.ends_at || null,
});

/** The page asks what a code does to a plan: nothing is held. */
async function quote(db, { user, code, offerCode }) {
    const offer = await db.get('SELECT * FROM learn_offers WHERE code = $1 AND active', [String(offerCode || '')]);
    if (!offer) throw new OfferError(404, 'NO_OFFER', 'This offer is not available.');
    const v = await findFor(db, user, code);
    const price = await checkVoucher(db, v, user, offer);
    // A welcome voucher ends on the person's own date, not on a date of the voucher.
    const end = await welcomeEnd(db, v, user);
    return publicQuote(end ? { ...v, ends_at: end.toISOString() } : v, offer, price);
}

/**
 * A payment is being opened with a code: checked again, and one use held for it.
 * The person's earlier page with the same code (left open, never paid) gives its use back.
 * That page can still be paid: what stops a one-time code from being paid twice is the
 * count made when a payment is confirmed (claimUse), not this hold.
 */
async function reserve(db, { user, code, offer, provider, reference, ip = null }) {
    const found = await findFor(db, user, code);
    return withLock(`voucher:${found.id}`, async () => {
        await db.run(
            "UPDATE learn_voucher_uses SET status = 'released' WHERE voucher_id = $1 AND user_id = $2 AND status = 'reserved'",
            [found.id, user.id]);
        const v = await db.get('SELECT * FROM learn_vouchers WHERE id = $1', [found.id]);
        if (!v) throw invalid();
        const price = await checkVoucher(db, v, user, offer);
        // A code limited to a number of people: one connection cannot hold its places with
        // many accounts, pages opened and left, so that nobody else can use it.
        const from = String(ip || '').replace('::ffff:', '').slice(0, 45);
        if (v.max_uses && from) {
            const near = await db.get(
                `SELECT count(*)::int AS n FROM learn_voucher_uses u JOIN learn_payments p ON p.reference = u.payment_reference
                  WHERE u.voucher_id = $1 AND u.status = 'reserved' AND u.expires_at > now() AND u.user_id <> $2 AND p.ip = $3`,
                [v.id, user.id, from]);
            if (Number(near?.n) >= HOLDS_PER_CONNECTION) {
                throw new OfferError(429, 'VOUCHER_BUSY', 'Too many payments with this code are open from your connection. Finish one, or try again in an hour.');
            }
        }
        await db.run(
            `INSERT INTO learn_voucher_uses (voucher_id, user_id, payment_reference, offer_code, provider, amount_before, discount, amount_after, expires_at)
             VALUES ($1, $2, $3, $4, $5, $6, $7, $8, now() + ($9::int * INTERVAL '1 millisecond'))`,
            [v.id, user.id, reference, offer.code, provider, price.before, price.discount, price.after, HOLD_MS]);
        return { voucher: v, price };
    });
}

/** Polar applied its own figures (to the cent): the held use keeps them. */
async function adjustHeld(db, reference, { discount, after }) {
    await db.run('UPDATE learn_voucher_uses SET discount = $2, amount_after = $3 WHERE payment_reference = $1', [reference, discount, after]);
}

/** The payment was not made (refused, abandoned, never opened): its use is given back. */
async function release(db, reference) {
    try {
        if (!reference || !(await hasTable(db, 'learn_voucher_uses'))) return;
        await db.run("UPDATE learn_voucher_uses SET status = 'released' WHERE payment_reference = $1 AND status = 'reserved'", [reference]);
    } catch (err) {
        console.error('[learn-offers] use not released:', err.message);
    }
}

/**
 * A payment made with a code is confirmed: its use is counted now, under the code's lock,
 * before anything is granted (billing.grantPaid). False when the code had no use left for
 * this payment: a one-time code paid on two pages opened side by side, or a page paid after
 * its hold ended while others took the last places. Such a payment is not granted by itself:
 * the team looks at it ('review'). Uses held for pages still open keep their place. Throws
 * when the database cannot answer: the payment is confirmed again later, nothing half done.
 */
async function claimUse(db, payment) {
    if (!payment?.voucher_id) return true;
    return withLock(`voucher:${payment.voucher_id}`, async () => {
        const use = await db.get('SELECT * FROM learn_voucher_uses WHERE payment_reference = $1', [payment.reference]);
        if (use?.status === 'used') return true; // counted on an earlier try
        const v = await db.get('SELECT max_uses, per_person FROM learn_vouchers WHERE id = $1', [payment.voucher_id]);
        if (!v) return true;
        const n = await db.get(
            `SELECT count(*) FILTER (WHERE status = 'used')::int AS used,
                    count(*) FILTER (WHERE status = 'used' AND user_id = $2)::int AS mine,
                    count(*) FILTER (WHERE status = 'reserved' AND expires_at > now() AND user_id <> $2)::int AS held
               FROM learn_voucher_uses WHERE voucher_id = $1 AND payment_reference IS DISTINCT FROM $3`,
            [payment.voucher_id, payment.user_id, payment.reference]);
        const full = !!v.max_uses && n.used + n.held >= Number(v.max_uses);
        if (full || n.mine >= Number(v.per_person)) {
            console.warn(`[learn-offers] voucher ${payment.voucher_id}: payment ${payment.id} has no use left (${full ? 'all places taken' : 'already used by this person'})`);
            return false;
        }
        if (use) {
            await db.run("UPDATE learn_voucher_uses SET status = 'used', used_at = now(), over_limit = false WHERE id = $1", [use.id]);
        } else {
            const before = Number(payment.list_amount ?? payment.amount);
            const discount = Number(payment.discount_amount) || 0;
            await db.run(
                `INSERT INTO learn_voucher_uses (voucher_id, user_id, payment_reference, provider, amount_before, discount, amount_after, status, used_at)
                 VALUES ($1, $2, $3, $4, $5, $6, $7, 'used', now())
                 ON CONFLICT (payment_reference) DO UPDATE SET status = 'used', used_at = now()`,
                [payment.voucher_id, payment.user_id, payment.reference, payment.provider || 'paystack', before, discount, before - discount]);
        }
        return true;
    });
}

/** The vouchers chosen for this person that they can still use (their Subscription page). */
/** The vouchers given to this person that they can still use, each with the day it was given. */
async function givenTo(db, userId, limit = 5) {
    if (!userId || !(await ready(db))) return [];
    return db.all(
        `SELECT v.*, p.added_at AS given_at FROM learn_vouchers v JOIN learn_voucher_people p ON p.voucher_id = v.id AND p.user_id = $1
          WHERE v.status = 'active' AND v.starts_at <= now() AND (v.ends_at IS NULL OR v.ends_at > now())
            AND (SELECT count(*) FROM learn_voucher_uses u WHERE u.voucher_id = v.id AND u.user_id = $1 AND u.status = 'used') < v.per_person
            AND (v.max_uses IS NULL OR (SELECT count(*) FROM learn_voucher_uses u WHERE u.voucher_id = v.id
                   AND (u.status = 'used' OR (u.status = 'reserved' AND u.expires_at > now() AND u.user_id <> $1))) < v.max_uses)
          ORDER BY v.ends_at NULLS LAST, v.id DESC LIMIT $2`, [userId, limit]);
}

async function myVouchers(db, user) {
    const rows = await givenTo(db, user?.id);
    return rows.map((v) => ({
        code: v.code,
        name: v.name,
        discount_type: v.discount_type,
        percent_off: v.percent_off == null ? null : Number(v.percent_off),
        amount_off: v.amount_off == null ? null : Number(v.amount_off),
        plan_codes: Array.isArray(v.plan_codes) && v.plan_codes.length ? v.plan_codes : null,
        ends_at: v.ends_at || null,
    }));
}

// ── Polar: the voucher's discount ──
async function polarSpec(db, v) {
    let productIds = null;
    const plans = Array.isArray(v.plan_codes) && v.plan_codes.length ? v.plan_codes : null;
    if (plans) {
        productIds = [];
        const offers = await db.all("SELECT * FROM learn_offers WHERE code = ANY($1::text[]) AND active AND NOT recurring AND upper(currency) = 'USD'", [plans]);
        for (const offer of offers) {
            const product = await polar.ensureProduct(await billing().polarProductSpec(db, offer));
            if (product?.id) productIds.push(product.id);
        }
        if (!productIds.length) throw new OfferError(400, 'VOUCHER_PLAN', 'This code does not apply to this plan.');
    }
    return {
        voucherId: v.id,
        name: v.name,
        type: v.discount_type,
        percent: v.percent_off,
        amount: v.amount_off,
        productIds,
        endsAt: v.ends_at,
    };
}

/** The Polar discount of a voucher, made the first time it is needed (or after a change of Polar account). */
async function polarDiscountFor(db, voucherId) {
    return withLock(`polar-voucher:${voucherId}`, async () => {
        const v = await db.get('SELECT * FROM learn_vouchers WHERE id = $1', [voucherId]);
        if (!v) throw invalid();
        const { env } = polar.config();
        if (v.polar_discount_id && v.polar_env === env) return v.polar_discount_id;
        const d = await polar.createDiscount(await polarSpec(db, v));
        await db.run(
            'UPDATE learn_vouchers SET polar_discount_id = $2, polar_env = $3, polar_synced_at = now(), polar_error = NULL WHERE id = $1',
            [v.id, d.id, env]);
        return d.id;
    });
}

/** After a change by an administrator: Polar's discount follows (in the background). */
function queuePolarSync(db, voucherId) {
    if (!polar.config().enabled) return;
    setImmediate(() => {
        withLock(`polar-voucher:${voucherId}`, async () => {
            const v = await db.get('SELECT * FROM learn_vouchers WHERE id = $1', [voucherId]);
            if (!v) return;
            const { env } = polar.config();
            const mine = v.polar_discount_id && v.polar_env === env;
            try {
                if (stateOf(v) === 'ended') {
                    if (mine) await polar.endDiscount(v.polar_discount_id, { patient: true });
                } else if (mine) {
                    await polar.updateDiscount(v.polar_discount_id, await polarSpec(db, v), { patient: true });
                } else {
                    const d = await polar.createDiscount(await polarSpec(db, v), { patient: true });
                    await db.run('UPDATE learn_vouchers SET polar_discount_id = $2, polar_env = $3 WHERE id = $1', [v.id, d.id, env]);
                }
                await db.run('UPDATE learn_vouchers SET polar_synced_at = now(), polar_error = NULL WHERE id = $1', [v.id]);
            } catch (err) {
                const msg = String(err.message || err).slice(0, 200);
                console.error(`[learn-offers] Polar discount of voucher ${v.id}:`, msg);
                await db.run('UPDATE learn_vouchers SET polar_error = $2 WHERE id = $1', [v.id, msg]).catch(() => {});
            }
        }).catch(() => {});
    });
}

// ── Administrators: vouchers ──
function newCode() {
    let s = '';
    for (let i = 0; i < 8; i++) s += CODE_ALPHABET[crypto.randomInt(CODE_ALPHABET.length)];
    return `${s.slice(0, 4)}-${s.slice(4)}`;
}

const cleanText = (v, max) => String(v ?? '').replace(/\r\n/g, '\n').trim().slice(0, max);
function dateOrNull(v, field) {
    if (v === null || v === undefined || v === '') return null;
    const t = Date.parse(String(v));
    if (!Number.isFinite(t)) throw new OfferError(400, 'BAD_DATE', `The ${field} date is not valid.`);
    return new Date(t);
}

async function cleanPeople(db, ids) {
    const list = [...new Set((Array.isArray(ids) ? ids : []).map(int).filter((n) => n > 0))];
    if (list.length > MAX_PEOPLE) throw new OfferError(400, 'TOO_MANY_PEOPLE', `Choose at most ${MAX_PEOPLE} people at a time.`);
    if (!list.length) return [];
    const rows = await db.all(
        `SELECT id FROM users WHERE id = ANY($1::int[]) AND is_active = true AND role = ANY($2::text[]) AND organization_id IS NULL`,
        [list, GIFT_ROLES]);
    return rows.map((r) => r.id);
}

async function cleanPlans(db, codes) {
    if (codes === null || codes === undefined) return null;
    const list = [...new Set((Array.isArray(codes) ? codes : []).map((c) => String(c || '').trim()).filter(Boolean))];
    if (!list.length) return null;
    const rows = await db.all('SELECT code FROM learn_offers WHERE code = ANY($1::text[])', [list]);
    if (rows.length !== list.length) throw new OfferError(400, 'BAD_PLAN', 'One of the plans chosen does not exist.');
    return list;
}

// ── A voucher for a group of learners ──
// The administrator describes a group; the server finds its people, at that moment, and writes
// them down as the voucher's people. Nothing the page sends is a list of people: only the rule.

/**
 * The rule of a group, checked: { plans, signed_from, signed_to, seen, seen_days }.
 *   plans        what the account holds today, at least one of GROUP_PLANS
 *   signed_from  the account was made on or after this moment (optional)
 *   signed_to    … and on or before this one (optional)
 *   seen         'any' | 'active' (on the website in the last seen_days) | 'quiet' (not seen in them)
 * Anything this server does not know is refused, never replaced by a wider group.
 */
function cleanGroup(g) {
    const bad = (message) => new OfferError(400, 'BAD_GROUP', message);
    if (!g || typeof g !== 'object' || Array.isArray(g)) throw bad('Choose the group.');
    const asked = Array.isArray(g.plans) ? g.plans : [];
    if (asked.some((x) => typeof x !== 'string' || !GROUP_PLANS.includes(x))) throw bad('One of the kinds of account chosen is not known.');
    const plans = GROUP_PLANS.filter((x) => asked.includes(x));
    if (!plans.length) throw bad('Choose at least one kind of account.');
    const from = dateOrNull(g.signed_from, 'first sign-up');
    const to = dateOrNull(g.signed_to, 'last sign-up');
    const sane = (d) => !d || (d.getTime() >= Date.UTC(2015, 0, 1) && d.getTime() <= Date.now() + 2 * 864e5);
    if (!sane(from) || !sane(to)) throw new OfferError(400, 'BAD_DATE', 'The sign-up dates are not valid.');
    if (from && to && to < from) throw new OfferError(400, 'BAD_DATE', 'The last sign-up day must come after the first.');
    const seen = g.seen === undefined || g.seen === null || g.seen === '' ? 'any' : g.seen;
    if (!GROUP_SEEN.includes(seen)) throw bad('Unknown choice for the visits.');
    const days = seen === 'any' ? null : int(g.seen_days);
    if (seen !== 'any' && !GROUP_DAYS.includes(days)) throw bad(`The number of days must be one of ${GROUP_DAYS.join(', ')}.`);
    return { plans, signed_from: from ? from.toISOString() : null, signed_to: to ? to.toISOString() : null, seen, seen_days: days };
}

/**
 * Who an offer sent to many people may be emailed to: the rule of the other offer emails
 * (services/learnOfferEmails.js). Not an address that bounced, complained or unsubscribed, not a
 * learner who turned the learning emails off, not a locked or unconfirmed account.
 * { join, ok }: a join on users u, and the condition.
 */
async function mailRules(db) {
    const prefs = await hasTable(db, 'learn_reminder_prefs');
    const blocked = await hasTable(db, 'email_suppressions');
    return {
        join: prefs ? 'LEFT JOIN learn_reminder_prefs r ON r.user_id = u.id' : '',
        ok: `(u.email LIKE '%_@_%'
              AND ${prefs ? 'COALESCE(r.reminders, TRUE)' : 'TRUE'}
              AND NOT ${blocked ? 'EXISTS (SELECT 1 FROM email_suppressions s WHERE s.email = lower(u.email))' : 'FALSE'}
              AND NOT (u.account_locked_until IS NOT NULL AND u.account_locked_until > now())
              AND (u.signup_source IS NULL OR u.email_verified_at IS NOT NULL))`,
        // Why not, in one word, for the page that lists a voucher's people (the first reason that holds).
        why: `CASE WHEN u.email NOT LIKE '%_@_%' THEN 'address'
                   ${blocked ? `WHEN EXISTS (SELECT 1 FROM email_suppressions s WHERE s.email = lower(u.email))
                        THEN COALESCE((SELECT s.reason FROM email_suppressions s WHERE s.email = lower(u.email) LIMIT 1), 'blocked')` : ''}
                   ${prefs ? "WHEN NOT COALESCE(r.reminders, TRUE) THEN 'stopped'" : ''}
                   WHEN u.account_locked_until IS NOT NULL AND u.account_locked_until > now() THEN 'locked'
                   WHEN NOT (u.signup_source IS NULL OR u.email_verified_at IS NOT NULL) THEN 'unconfirmed'
                   ELSE NULL END`,
    };
}

/** The reasons the page knows how to say; anything else an address list may hold is "blocked". */
const NO_EMAIL_WHY = new Set(['unsubscribed', 'bounced', 'complaint', 'blocked', 'stopped', 'locked', 'unconfirmed', 'address']);
const noEmailWhy = (v) => (NO_EMAIL_WHY.has(v) ? v : 'blocked');

const HOLDS = (tiers) => `EXISTS (SELECT 1 FROM learn_licenses l WHERE l.user_id = u.id AND l.revoked_at IS NULL
                AND (l.ends_at IS NULL OR l.ends_at > now()) AND l.tier IN (${tiers}))`;

/**
 * A learner whose welcome voucher can still be used: not ended, not used, not stopped by the
 * team (the same test as learnWelcome.liveRow, which decides what the learner sees). They
 * already have an offer in front of them, so another voucher is not given to them meanwhile.
 */
const WELCOME_RUNNING = (id) => `EXISTS (SELECT 1 FROM learn_welcome_vouchers ww JOIN learn_vouchers wv ON wv.id = ww.voucher_id
                WHERE ww.user_id = ${id} AND ww.ends_at > now() AND wv.kind = 'welcome' AND wv.status = 'active'
                  AND NOT EXISTS (SELECT 1 FROM learn_voucher_uses wu WHERE wu.voucher_id = wv.id AND wu.user_id = ww.user_id AND wu.status = 'used'))`;

/** Among these people, those whose welcome voucher is still running: their id, and when it ends. */
async function welcomeRunning(db, ids) {
    const list = [...new Set((Array.isArray(ids) ? ids : []).map(int).filter((n) => n > 0))];
    if (!list.length || !(await welcomeReady(db))) return new Map();
    const rows = await db.all(
        `SELECT ww.user_id, max(ww.ends_at) AS ends_at FROM learn_welcome_vouchers ww JOIN learn_vouchers wv ON wv.id = ww.voucher_id
          WHERE ww.user_id = ANY($1::int[]) AND ww.ends_at > now() AND wv.kind = 'welcome' AND wv.status = 'active'
            AND NOT EXISTS (SELECT 1 FROM learn_voucher_uses wu WHERE wu.voucher_id = wv.id AND wu.user_id = ww.user_id AND wu.status = 'used')
          GROUP BY ww.user_id`, [list]);
    return new Map(rows.map((r) => [r.user_id, new Date(r.ends_at)]));
}

/** Whether people with a running welcome voucher are left out: yes, unless the administrator said otherwise. */
const skipsWelcome = (b) => (b || {}).skip_welcome !== false;
const WELCOME_ONLY = (group) => new OfferError(400, 'WELCOME_ONLY', group
    ? 'Everyone in this group still has their welcome voucher, so nobody would receive this one.'
    : 'Everyone you chose still has their welcome voucher, so nobody would receive this one.');
/** The first people left out, by name, for the page: no email address. */
async function namesOf(db, ids, max = 6) {
    if (!ids.length) return [];
    const rows = await db.all('SELECT id, first_name, last_name FROM users WHERE id = ANY($1::int[]) ORDER BY id LIMIT $2', [ids, max]);
    return rows.map((u) => nameOf(u) || `#${u.id}`);
}

/**
 * The people of a group, now: website learners only (not school students, not company or team
 * accounts), each with what they hold (the same words as the people list: holdingWord) and
 * whether an offer may be emailed to them. One more than MAX_GROUP at most: the sign of a group too large.
 */
async function groupPeople(db, rule) {
    const args = [rule.plans];
    const where = [];
    if (rule.signed_from) { args.push(rule.signed_from); where.push(`u.created_at >= $${args.length}::timestamptz`); }
    if (rule.signed_to) { args.push(rule.signed_to); where.push(`u.created_at <= $${args.length}::timestamptz`); }
    if (rule.seen !== 'any') {
        args.push(rule.seen_days);
        const seen = `EXISTS (SELECT 1 FROM user_sessions s WHERE s.user_id = u.id AND s.door = 'website'
                AND s.last_seen_at > now() - make_interval(days => $${args.length}::int))`;
        where.push(rule.seen === 'active' ? seen : `NOT ${seen}`);
    }
    const onTrial = (await hasTable(db, 'learn_trials'))
        ? 'EXISTS (SELECT 1 FROM learn_trials t WHERE t.user_id = u.id AND t.revoked_at IS NULL AND t.ends_at > now())'
        : 'FALSE';
    const mail = await mailRules(db);
    const courses = HOLDS("'standard', 'premium'");
    const exam = HOLDS("'exam', 'premium'");
    const welcome = (await welcomeReady(db)) ? WELCOME_RUNNING('u.id') : 'FALSE';
    return db.all(
        `SELECT x.id, x.first_name, x.last_name, x.email, x.plan, x.may_email, x.welcome FROM (
            SELECT u.id, u.first_name, u.last_name, u.email, ${mail.ok} AS may_email, ${welcome} AS welcome,
                   CASE WHEN ${courses} AND ${exam} THEN 'premium'
                        WHEN ${courses} THEN 'standard'
                        WHEN ${exam} THEN 'exam'
                        WHEN ${onTrial} THEN 'trial'
                        ELSE 'free' END AS plan
              FROM users u ${mail.join}
             WHERE u.role = 'learner' AND u.is_active = true AND u.organization_id IS NULL${where.map((w) => `\n               AND ${w}`).join('')}) x
          WHERE x.plan = ANY($1::text[]) ORDER BY x.id LIMIT ${MAX_GROUP + 1}`, args);
}

const GROUPS_NOT_READY = () => new OfferError(503, 'GROUPS_NOT_READY', 'Run the voucher groups migration first (backend/database/run-voucher-groups-migration.js).');
const GROUP_TOO_LARGE = () => new OfferError(400, 'GROUP_TOO_LARGE', `This group has more than ${MAX_GROUP.toLocaleString('en-US')} people. Make it smaller with the sign-up dates or the visits.`);

/** How many people a group holds now, before the voucher is made: nothing is written. */
async function previewGroup(db, body) {
    if (!(await ready(db))) throw new OfferError(503, 'NOT_READY', 'Run the special offers migration first (backend/database/run-special-offers-migration.js).');
    if (!(await groupsReady(db))) throw GROUPS_NOT_READY();
    const rule = cleanGroup((body || {}).group);
    const found = await groupPeople(db, rule);
    const over = found.length > MAX_GROUP;
    const people = over ? found.slice(0, MAX_GROUP) : found;
    const byPlan = Object.fromEntries(GROUP_PLANS.map((x) => [x, 0]));
    for (const u of people) byPlan[u.plan] += 1;
    // Those whose welcome voucher is still running are left out, unless the administrator said otherwise.
    const skip = skipsWelcome(body);
    const held = people.filter((u) => u.welcome);
    const get = skip ? people.filter((u) => !u.welcome) : people;
    return {
        group: rule,
        total: people.length,
        over_limit: over,
        limit: MAX_GROUP,
        by_plan: byPlan,
        // Members whose welcome voucher is still running, and how many people the voucher would go to.
        welcome: held.length,
        skip_welcome: skip,
        receive: get.length,
        // How many of them the email can go to (their own email choices, blocked addresses).
        emailable: get.filter((u) => u.may_email).length,
        names: get.slice(0, 6).map((u) => nameOf(u) || u.email),
    };
}

/** The rule a voucher was made with, for the pages (null: made for everyone, or for people chosen by hand). */
function groupOut(g) {
    if (!g) return null;
    try {
        const r = typeof g === 'string' ? JSON.parse(g) : g;
        return {
            plans: GROUP_PLANS.filter((x) => Array.isArray(r.plans) && r.plans.includes(x)),
            signed_from: r.signed_from || null,
            signed_to: r.signed_to || null,
            seen: GROUP_SEEN.includes(r.seen) ? r.seen : 'any',
            seen_days: r.seen_days == null ? null : Number(r.seen_days),
            people: Number(r.people) || 0,
            // Members left out when it was made: their welcome voucher was still running.
            left_out: Number(r.left_out) || 0,
            at: r.at || null,
        };
    } catch { return null; }
}

async function createVoucher(db, { actorId, body }) {
    if (!(await ready(db))) throw new OfferError(503, 'NOT_READY', 'Run the special offers migration first (backend/database/run-special-offers-migration.js).');
    const b = body || {};
    const name = cleanText(b.name, 80);
    if (!name) throw new OfferError(400, 'NAME_REQUIRED', 'Give the offer a name: people see it.');
    const message = cleanText(b.message, 1000) || null;
    const type = b.discount_type === 'fixed' ? 'fixed' : 'percent';
    const percent = type === 'percent' ? int(b.percent_off) : null;
    const amount = type === 'fixed' ? Math.round(Number(b.amount_off)) : null;
    if (type === 'percent' && !(percent >= 1 && percent <= 95)) throw new OfferError(400, 'BAD_DISCOUNT', 'The percentage must be between 1 and 95.');
    if (type === 'fixed' && !(amount >= 100 && amount <= 100000000)) throw new OfferError(400, 'BAD_DISCOUNT', 'The amount must be at least US$1.');
    // A group is found here, by the server, and kept as the voucher's people: 'group' is how the
    // people were chosen, not a third kind of voucher.
    const byGroup = b.audience === 'group';
    if (byGroup && !(await groupsReady(db))) throw GROUPS_NOT_READY();
    const rule = byGroup ? cleanGroup(b.group) : null;
    const audience = byGroup || b.audience === 'people' ? 'people' : 'everyone';
    let people = [];
    // One offer at a time: a learner whose welcome voucher is still running is left out of a
    // voucher given to people, unless the administrator asked to give it to them as well.
    const skipWelcome = audience === 'people' && skipsWelcome(b);
    let leftOut = [];
    if (byGroup) {
        const found = await groupPeople(db, rule);
        if (found.length > MAX_GROUP) throw GROUP_TOO_LARGE();
        if (!found.length) throw new OfferError(400, 'GROUP_EMPTY', 'Nobody is in this group right now.');
        leftOut = skipWelcome ? found.filter((u) => u.welcome).map((u) => u.id) : [];
        people = found.filter((u) => !(skipWelcome && u.welcome)).map((u) => u.id);
        if (!people.length) throw WELCOME_ONLY(true);
    } else if (audience === 'people') {
        const chosenPeople = await cleanPeople(db, b.people);
        if (!chosenPeople.length) throw new OfferError(400, 'PEOPLE_REQUIRED', 'Choose at least one person.');
        const running = skipWelcome ? await welcomeRunning(db, chosenPeople) : new Map();
        leftOut = chosenPeople.filter((id) => running.has(id));
        people = chosenPeople.filter((id) => !running.has(id));
        if (!people.length) throw WELCOME_ONLY(false);
    }
    const plans = await cleanPlans(db, b.plan_codes);
    const maxUses = b.max_uses === null || b.max_uses === undefined || b.max_uses === '' ? null : int(b.max_uses);
    if (maxUses !== null && !(maxUses >= 1 && maxUses <= 1000000)) throw new OfferError(400, 'BAD_LIMIT', 'The number of uses must be at least 1.');
    const perPerson = b.per_person === undefined || b.per_person === null || b.per_person === '' ? 1 : int(b.per_person);
    if (!(perPerson >= 1 && perPerson <= 20)) throw new OfferError(400, 'BAD_LIMIT', 'Uses per person must be between 1 and 20.');
    const startsAt = dateOrNull(b.starts_at, 'start') || new Date();
    const endsAt = dateOrNull(b.ends_at, 'end');
    if (endsAt && endsAt <= startsAt) throw new OfferError(400, 'BAD_DATE', 'The end must come after the start.');
    if (endsAt && endsAt <= new Date()) throw new OfferError(400, 'BAD_DATE', 'The end is already past.');
    // The occasion is only for the email: a code for everyone is not emailed.
    const chosen = audience === 'people' ? cleanOccasion(b) : cleanOccasion(null);
    await checkOccasion(db, chosen);
    // The columns that exist only after their own migration, each with its value.
    const extra = [];
    if (chosen.occasion) extra.push(['occasion', chosen.occasion], ['occasion_greeting', chosen.occasion_greeting]);
    if (rule) extra.push(['group_rule', JSON.stringify({ ...rule, people: people.length, left_out: leftOut.length, at: new Date().toISOString() })]);

    let code = b.code ? normCode(b.code) : null;
    if (code && !CODE_RE.test(code)) throw new OfferError(400, 'BAD_CODE', 'A code has 4 to 24 letters, digits or dashes, and starts with a letter or a digit.');
    let v = null;
    for (let attempt = 0; attempt < 5 && !v; attempt++) {
        const tryCode = code || newCode();
        // One code at a time, and never two codes with the same letters and digits (NEWYEAR25 and
        // NEW-YEAR25): a typed code is matched without its dashes, so it must name one voucher.
        v = await withLock('voucher-code', async () => {
            const twin = await db.get("SELECT 1 AS ok FROM learn_vouchers WHERE replace(upper(code), '-', '') = $1 LIMIT 1", [codeKey(tryCode)]);
            if (twin) return null;
            return db.get(
                `INSERT INTO learn_vouchers (code, name, message, discount_type, percent_off, amount_off, plan_codes, audience, max_uses, per_person, starts_at, ends_at, created_by, updated_by${extra.map(([column]) => `, ${column}`).join('')})
                 VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $13${extra.map(([column], i) => `, $${14 + i}${column === 'group_rule' ? '::jsonb' : ''}`).join('')})
                 ON CONFLICT ((upper(code))) DO NOTHING RETURNING *`,
                [tryCode, name, message, type, percent, amount, plans, audience, maxUses, perPerson, startsAt.toISOString(), endsAt ? endsAt.toISOString() : null, actorId, ...extra.map(([, value]) => value)]);
        });
        if (!v && code) throw new OfferError(409, 'CODE_TAKEN', 'This code is already used by another offer. Dashes do not count: NEW-YEAR and NEWYEAR are the same code.');
    }
    if (!v) throw new OfferError(500, 'FAILED', 'A code could not be made. Please try again.');
    if (people.length) {
        await db.run(
            `INSERT INTO learn_voucher_people (voucher_id, user_id, added_by${rule ? ', by_group' : ''})
             SELECT $1, unnest($2::int[]), $3${rule ? ', TRUE' : ''} ON CONFLICT DO NOTHING`, [v.id, people, actorId]);
    }
    await access.logAccess(db, { actorId, action: 'voucher_created', detail: { voucher: v.id, code: v.code, type, percent, amount, audience, people: people.length, plans, ...(leftOut.length ? { left_out: leftOut.length, why: 'welcome voucher running' } : {}), ...(rule ? { group: rule } : {}), ...(chosen.occasion ? { occasion: chosen.occasion } : {}) } });
    queuePolarSync(db, v.id);
    if (people.length && b.send_email !== false) queueVoucherEmails(db, v.id);
    // Said once, in the answer: who did not get it, and why.
    return { ...(await voucherDetail(db, v.id)), left_out: { count: leftOut.length, names: await namesOf(db, leftOut) } };
}

async function updateVoucher(db, { actorId, id, body }) {
    const v = await db.get('SELECT * FROM learn_vouchers WHERE id = $1', [id]);
    if (!v) throw new OfferError(404, 'NOT_FOUND', 'This offer no longer exists.');
    if (v.kind === 'welcome') throw new OfferError(409, 'WELCOME_VOUCHER', 'The welcome voucher of new accounts is set on its own tab.');
    const b = body || {};
    const set = {};
    if (b.name !== undefined) {
        set.name = cleanText(b.name, 80);
        if (!set.name) throw new OfferError(400, 'NAME_REQUIRED', 'Give the offer a name: people see it.');
    }
    if (b.message !== undefined) set.message = cleanText(b.message, 1000) || null;
    if (b.ends_at !== undefined) {
        const endsAt = dateOrNull(b.ends_at, 'end');
        if (endsAt && endsAt <= new Date(v.starts_at)) throw new OfferError(400, 'BAD_DATE', 'The end must come after the start.');
        set.ends_at = endsAt ? endsAt.toISOString() : null;
    }
    if (b.max_uses !== undefined) {
        const m = b.max_uses === null || b.max_uses === '' ? null : int(b.max_uses);
        if (m !== null && !(m >= 1 && m <= 1000000)) throw new OfferError(400, 'BAD_LIMIT', 'The number of uses must be at least 1.');
        set.max_uses = m;
    }
    if (b.per_person !== undefined) {
        const p = int(b.per_person);
        if (!(p >= 1 && p <= 20)) throw new OfferError(400, 'BAD_LIMIT', 'Uses per person must be between 1 and 20.');
        set.per_person = p;
    }
    if (b.plan_codes !== undefined) set.plan_codes = await cleanPlans(db, b.plan_codes);
    if (b.occasion !== undefined) {
        const chosen = cleanOccasion(b);
        await checkOccasion(db, chosen);
        if (await occasionsReady(db)) Object.assign(set, chosen);
    }
    if (b.status !== undefined) {
        if (!['active', 'paused', 'ended'].includes(b.status)) throw new OfferError(400, 'BAD_STATUS', 'Unknown status.');
        if (v.status === 'ended' && b.status !== 'ended') throw new OfferError(409, 'ENDED', 'An ended offer cannot start again: make a new one.');
        set.status = b.status;
    }
    const keys = Object.keys(set);
    if (!keys.length) return voucherDetail(db, id);
    await db.run(
        `UPDATE learn_vouchers SET ${keys.map((k, i) => `${k} = $${i + 2}`).join(', ')}, updated_at = now(), updated_by = $${keys.length + 2} WHERE id = $1`,
        [id, ...keys.map((k) => set[k]), actorId]);
    await access.logAccess(db, { actorId, action: 'voucher_changed', detail: { voucher: id, code: v.code, changes: set } });
    queuePolarSync(db, id);
    return voucherDetail(db, id);
}

async function addVoucherPeople(db, { actorId, id, people, sendEmail: send, skipWelcome = true }) {
    const v = await db.get('SELECT * FROM learn_vouchers WHERE id = $1', [id]);
    if (!v) throw new OfferError(404, 'NOT_FOUND', 'This offer no longer exists.');
    if (v.kind === 'welcome') throw new OfferError(409, 'WELCOME_VOUCHER', 'The welcome voucher of new accounts is set on its own tab.');
    if (v.audience !== 'people') throw new OfferError(400, 'FOR_EVERYONE', 'This code is for everyone: there is nobody to add.');
    const asked = await cleanPeople(db, people);
    if (!asked.length) throw new OfferError(400, 'PEOPLE_REQUIRED', 'Choose at least one person.');
    // The same rule as when the voucher is made: not while their welcome voucher is running.
    const running = skipWelcome !== false ? await welcomeRunning(db, asked) : new Map();
    const leftOut = asked.filter((x) => running.has(x));
    const ids = asked.filter((x) => !running.has(x));
    if (!ids.length) throw WELCOME_ONLY(false);
    await db.run(
        `INSERT INTO learn_voucher_people (voucher_id, user_id, added_by) SELECT $1, unnest($2::int[]), $3 ON CONFLICT DO NOTHING`,
        [id, ids, actorId]);
    await access.logAccess(db, { actorId, action: 'voucher_people_added', detail: { voucher: id, code: v.code, people: ids.length, ...(leftOut.length ? { left_out: leftOut.length, why: 'welcome voucher running' } : {}) } });
    if (send !== false && stateOf(v) !== 'ended') queueVoucherEmails(db, id);
    return { ...(await voucherDetail(db, id)), left_out: { count: leftOut.length, names: await namesOf(db, leftOut) } };
}

async function removeVoucherPerson(db, { actorId, id, userId }) {
    const gone = await db.get('DELETE FROM learn_voucher_people WHERE voucher_id = $1 AND user_id = $2 RETURNING user_id', [id, userId]);
    if (!gone) throw new OfferError(404, 'NOT_FOUND', 'This person is not on the list.');
    await db.run("UPDATE learn_voucher_uses SET status = 'released' WHERE voucher_id = $1 AND user_id = $2 AND status = 'reserved'", [id, userId]);
    await access.logAccess(db, { actorId, userId, action: 'voucher_person_removed', detail: { voucher: id } });
    return voucherDetail(db, id);
}

/** The email of a voucher for one person. offers: the plans it applies to, null when all of them. */
function voucherMail(v, u, offers) {
    const lang = MAIL_LANG;
    return templates.voucher({
        lang,
        name: u.first_name,
        title: v.name,
        message: v.message,
        code: v.code,
        discountLabel: discountLabel(v, lang),
        plansLabel: offers ? offers.map((o) => (lang === 'fr' ? o.name_fr : o.name_en) || o.code).join(', ') : (lang === 'fr' ? 'Toutes les formules' : 'Every plan'),
        untilLabel: dateLabel(v.ends_at, lang, u.timezone),
        uses: Number(v.per_person),
        applyUrl: billing().subscriptionUrl(langOf(u), `voucher=${encodeURIComponent(v.code)}`).replace(/^\/+/, `${siteBase()}/`),
        occasion: occasions.forEmail(v),
        // An offer sent to a whole group says where to stop these emails (the person's own choices).
        // (The sample person of the preview has no account: the line is shown with the page's plain address.)
        prefsUrl: !u.by_group ? null
            : u.id ? reminders().prefsUrl(u.id, langOf(u) === 'fr')
                : `${siteBase()}/${langOf(u) === 'fr' ? 'fr/apprendre/preferences-email' : 'learn/email-preferences'}/`,
    });
}

const plansOf = async (db, codes) => (Array.isArray(codes) && codes.length
    ? db.all('SELECT code, name_en, name_fr FROM learn_offers WHERE code = ANY($1::text[]) ORDER BY sort, id', [codes])
    : null);

/** The voucher email to the people of a voucher not told yet (or all of them again: resend). */
const mailing = new Set();
function queueVoucherEmails(db, id, { resend = false } = {}) {
    if (mailing.has(id)) return false;
    mailing.add(id);
    setImmediate(async () => {
        try {
            const v = await db.get('SELECT * FROM learn_vouchers WHERE id = $1', [id]);
            if (!v || stateOf(v) === 'ended') return;
            const rules = (await groupsReady(db)) ? await mailRules(db) : null;
            const people = await db.all(
                `SELECT u.id, u.email, u.first_name, u.last_name, u.preferred_lang, u.timezone,
                        ${rules ? `p.by_group, ${rules.ok} AS may_email` : 'FALSE AS by_group, TRUE AS may_email'}
                   FROM learn_voucher_people p JOIN users u ON u.id = p.user_id ${rules ? rules.join : ''}
                  WHERE p.voucher_id = $1 AND u.is_active = true ${resend ? '' : 'AND p.emailed_at IS NULL'}
                  ORDER BY p.added_at, u.id`, [id]);
            const offers = await plansOf(db, v.plan_codes);
            for (const u of people) {
                // An offer sent to a whole group follows each person's own email choices, read just
                // now: the code stays on their plans page. A person chosen by name is written to.
                if (u.by_group && !u.may_email) continue;
                const mail = voucherMail(v, u, offers);
                const headers = u.by_group ? reminders().unsubscribeHeaders(u.id) : null;
                if (await deliver(u.email, mail, `voucher ${v.id}`, headers)) {
                    await db.run('UPDATE learn_voucher_people SET emailed_at = now() WHERE voucher_id = $1 AND user_id = $2', [id, u.id]);
                }
                await pause(EMAIL_GAP_MS);
            }
        } catch (err) {
            console.error(`[learn-offers] voucher ${id} emails:`, err.message);
        } finally {
            mailing.delete(id);
        }
    });
    return true;
}

const voucherOut = (v, n = {}) => ({
    id: v.id,
    code: v.code,
    name: v.name,
    message: v.message || '',
    // The day it is sent for (null: the standard email), and the greeting of a day of one's own.
    occasion: v.occasion || null,
    occasion_greeting: v.occasion_greeting || null,
    discount_type: v.discount_type,
    percent_off: v.percent_off == null ? null : Number(v.percent_off),
    amount_off: v.amount_off == null ? null : Number(v.amount_off),
    plan_codes: Array.isArray(v.plan_codes) && v.plan_codes.length ? v.plan_codes : null,
    audience: v.audience,
    // The group its people were found with (null: chosen by hand, or for everyone).
    group: groupOut(v.group_rule),
    max_uses: v.max_uses == null ? null : Number(v.max_uses),
    per_person: Number(v.per_person),
    starts_at: v.starts_at,
    ends_at: v.ends_at || null,
    status: v.status,
    state: stateOf(v),
    created_at: v.created_at,
    created_by_name: v.created_by_name || null,
    used: Number(n.used) || 0,
    held: Number(n.held) || 0,
    people: Number(n.people) || 0,
    emailed: Number(n.emailed) || 0,
    discount_total: Number(n.discount_total) || 0,
    over_limit: Number(n.over_limit) || 0,
    polar: polar.config().enabled
        ? { state: v.polar_error ? 'error' : v.polar_discount_id && v.polar_env === polar.config().env ? 'ready' : 'pending', error: v.polar_error || null, synced_at: v.polar_synced_at || null }
        : null,
});

const COUNTS_SQL = `
    (SELECT count(*) FROM learn_voucher_uses u WHERE u.voucher_id = v.id AND u.status = 'used')::int AS used,
    (SELECT count(*) FROM learn_voucher_uses u WHERE u.voucher_id = v.id AND u.status = 'reserved' AND u.expires_at > now())::int AS held,
    (SELECT count(*) FROM learn_voucher_uses u WHERE u.voucher_id = v.id AND u.over_limit)::int AS over_limit,
    (SELECT COALESCE(sum(u.discount), 0) FROM learn_voucher_uses u WHERE u.voucher_id = v.id AND u.status = 'used')::bigint AS discount_total,
    (SELECT count(*) FROM learn_voucher_people p WHERE p.voucher_id = v.id)::int AS people,
    (SELECT count(*) FROM learn_voucher_people p WHERE p.voucher_id = v.id AND p.emailed_at IS NOT NULL)::int AS emailed`;

async function listVouchers(db, { state = 'all', q = '' } = {}) {
    // The welcome voucher of new accounts is set, and counted, on its own tab.
    const byHand = (await welcomeReady(db)) ? "AND v.kind <> 'welcome'" : '';
    const rows = await db.all(
        `SELECT v.*, trim(coalesce(c.first_name, '') || ' ' || coalesce(c.last_name, '')) AS created_by_name, ${COUNTS_SQL}
           FROM learn_vouchers v LEFT JOIN users c ON c.id = v.created_by
          WHERE ($1 = '' OR upper(v.code) LIKE '%' || upper($1) || '%' OR v.name ILIKE '%' || $1 || '%') ${byHand}
          ORDER BY v.created_at DESC LIMIT 300`, [String(q || '').trim().slice(0, 40)]);
    const list = rows.map((v) => voucherOut(v, v));
    return state === 'all' ? list : list.filter((v) => (state === 'active' ? v.state === 'active' || v.state === 'scheduled' : v.state === state));
}

/** One person of a voucher's list, as the team's panel shows them. */
const recipientOut = (p) => ({
    id: p.id, name: nameOf(p) || p.email, email: p.email, role: p.role, added_at: p.added_at, emailed_at: p.emailed_at, used: p.used,
    by_group: !!p.by_group, no_email: !!p.no_email && !p.emailed_at,
    // Why the email is not sent to them (they still see the offer on the website).
    ...(p.no_email && !p.emailed_at ? { no_email_why: noEmailWhy(p.no_email_why) } : {}),
});

/**
 * The people of a voucher, a page at a time, for the team's panel. A list may hold thousands of
 * people, so the search (name or email), the filter and the pages are done here:
 *   all · emailed · no_email (not written to: unsubscribed, blocked…) · waiting (email not left yet) · used.
 * The figures count the whole list, whatever is searched.
 */
const PEOPLE_FILTERS = ['all', 'emailed', 'no_email', 'waiting', 'used'];
async function voucherPeople(db, id, { q, status, page, size } = {}) {
    if (!(await db.get('SELECT id FROM learn_vouchers WHERE id = $1', [id]))) throw new OfferError(404, 'NOT_FOUND', 'This offer no longer exists.');
    const rules = (await groupsReady(db)) ? await mailRules(db) : null;
    const quiet = rules ? `(p.by_group AND NOT ${rules.ok})` : 'FALSE';
    const used = "(SELECT count(*) FROM learn_voucher_uses x WHERE x.voucher_id = p.voucher_id AND x.user_id = u.id AND x.status = 'used')";
    const is = {
        all: 'TRUE',
        emailed: 'p.emailed_at IS NOT NULL',
        no_email: `(p.emailed_at IS NULL AND ${quiet})`,
        waiting: `(p.emailed_at IS NULL AND NOT ${quiet})`,
        used: `${used} > 0`,
    };
    const filter = PEOPLE_FILTERS.includes(status) ? status : 'all';
    const words = String(q || '').trim().slice(0, 80);
    const per = Math.min(Math.max(parseInt(size, 10) || 10, 5), 50);
    const from = `FROM learn_voucher_people p JOIN users u ON u.id = p.user_id ${rules ? rules.join : ''} WHERE p.voucher_id = $1`;
    const full = "trim(coalesce(u.first_name, '') || ' ' || coalesce(u.last_name, ''))";
    // The words are looked for as typed: % and _ are letters like the others.
    const match = `($2 = '' OR u.email ILIKE $3 OR ${full} ILIKE $3)`;
    const args = [id, words, `%${words.replace(/[\\%_]/g, '\\$&')}%`];

    const n = await db.get(
        `SELECT ${PEOPLE_FILTERS.map((f) => `count(*) FILTER (WHERE ${is[f]})::int AS n_${f}`).join(', ')} ${from}`, [id]);
    const counts = Object.fromEntries(PEOPLE_FILTERS.map((f) => [f, n[`n_${f}`]]));
    const total = words ? (await db.get(`SELECT count(*)::int AS n ${from} AND ${is[filter]} AND ${match}`, args)).n : counts[filter];
    const at = Math.min(Math.max(parseInt(page, 10) || 1, 1), Math.max(1, Math.ceil(total / per)));
    const rows = total === 0 ? [] : await db.all(
        `SELECT u.id, u.first_name, u.last_name, u.email, u.role, p.added_at, p.emailed_at, ${rules ? 'p.by_group' : 'FALSE AS by_group'}, ${quiet} AS no_email,
                ${rules ? rules.why : 'NULL'} AS no_email_why, ${used}::int AS used
           ${from} AND ${is[filter]} AND ${match}
          ORDER BY p.added_at DESC, lower(${full}), u.id LIMIT ${per} OFFSET ${(at - 1) * per}`, args);
    return { counts, filter, q: words, total, page: at, size: per, people: rows.map(recipientOut) };
}

async function voucherDetail(db, id) {
    const v = await db.get(
        `SELECT v.*, trim(coalesce(c.first_name, '') || ' ' || coalesce(c.last_name, '')) AS created_by_name, ${COUNTS_SQL}
           FROM learn_vouchers v LEFT JOIN users c ON c.id = v.created_by WHERE v.id = $1`, [id]);
    if (!v) throw new OfferError(404, 'NOT_FOUND', 'This offer no longer exists.');
    // People who came through a group are written to only if they accept such emails: the page
    // says who gets none, so "not emailed yet" never waits for an email that will not leave.
    const rules = (await groupsReady(db)) ? await mailRules(db) : null;
    const quiet = rules ? `(p.by_group AND NOT ${rules.ok})` : 'FALSE';
    const noEmail = rules
        ? (await db.get(
            `SELECT count(*)::int AS n FROM learn_voucher_people p JOIN users u ON u.id = p.user_id ${rules.join}
              WHERE p.voucher_id = $1 AND p.emailed_at IS NULL AND ${quiet}`, [id])).n
        : 0;
    const [people, uses] = await Promise.all([
        db.all(
            `SELECT u.id, u.first_name, u.last_name, u.email, u.role, p.added_at, p.emailed_at, ${rules ? 'p.by_group' : 'FALSE AS by_group'}, ${quiet} AS no_email, ${rules ? rules.why : 'NULL'} AS no_email_why,
                    (SELECT count(*) FROM learn_voucher_uses x WHERE x.voucher_id = p.voucher_id AND x.user_id = u.id AND x.status = 'used')::int AS used
               FROM learn_voucher_people p JOIN users u ON u.id = p.user_id ${rules ? rules.join : ''}
              WHERE p.voucher_id = $1 ORDER BY p.added_at DESC, u.id LIMIT 500`, [id]),
        db.all(
            `SELECT x.id, x.user_id, u.first_name, u.last_name, u.email, x.offer_code, x.provider, x.amount_before, x.discount, x.amount_after,
                    CASE WHEN x.status = 'reserved' AND x.expires_at <= now() THEN 'released' ELSE x.status END AS status,
                    x.over_limit, x.created_at, x.used_at
               FROM learn_voucher_uses x JOIN users u ON u.id = x.user_id
              WHERE x.voucher_id = $1 ORDER BY x.created_at DESC LIMIT 200`, [id]),
    ]);
    return {
        ...voucherOut(v, v),
        // Of the people not emailed yet: how many get no email (they stopped these emails, or cannot be written to).
        no_email: noEmail,
        recipients: people.map(recipientOut),
        uses: uses.map((x) => ({
            id: x.id, user_id: x.user_id, name: nameOf(x) || x.email, email: x.email, offer: x.offer_code, provider: x.provider,
            amount_before: Number(x.amount_before), discount: Number(x.discount), amount_after: Number(x.amount_after),
            status: x.status, over_limit: !!x.over_limit, created_at: x.created_at, used_at: x.used_at,
        })),
    };
}

// ═══ Gifts of days ══════════════════════════════════════════════════════════

/** The two halves of the plan a person holds, now or later: each with its last day (null end: no end date). */
function halvesOf(rows) {
    const half = (tiers) => {
        const r = rows.filter((x) => tiers.includes(x.tier));
        if (!r.length) return null;
        if (r.some((x) => !x.ends_at)) return { end: null };
        return { end: new Date(Math.max(...r.map((x) => new Date(x.ends_at).getTime()))) };
    };
    return { courses: half(['standard', 'premium']), exam: half(['exam', 'premium']) };
}

async function licensesOf(db, ids, { notGift = null } = {}) {
    if (!ids.length) return new Map();
    // notGift: the plans this gift already gave are left out, so that running a person again
    // (after a restart) finds the same plan as the first time, and writes nothing new.
    const rows = await db.all(
        `SELECT user_id, tier, ends_at FROM learn_licenses
          WHERE user_id = ANY($1::int[]) AND revoked_at IS NULL AND (ends_at IS NULL OR ends_at > now())
            AND ($2::text IS NULL OR external_ref IS NULL OR external_ref NOT LIKE $2::text)`,
        [ids, notGift ? `gift:${Number(notGift)}:%` : null]);
    const out = new Map();
    for (const r of rows) {
        if (!out.has(r.user_id)) out.set(r.user_id, []);
        out.get(r.user_id).push(r);
    }
    return out;
}

/** What this person holds, as one word for the pages: free | trial | standard | exam | premium. */
function holdingWord(h, trial = null) {
    if (h.courses && h.exam) return 'premium';
    if (h.courses) return 'standard';
    if (h.exam) return 'exam';
    return trial ? 'trial' : 'free';
}

/** Whether gifts can open exam series on this database (migration 053). */
const seriesReady = (db) => examSeries.offersReady(db);

/**
 * What a gift does for one person (nothing is written):
 *   { outcome: 'granted'|'extended', parts: [{ tier, from }], series: { ce, co } | null, credits }
 *   or { outcome: 'skipped', reason }
 * granted: something new is opened (a plan, or exam series on their own: parts is then empty).
 * extended: more days on the plan the person has (and the series too, for the holder of the courses).
 * The series are for people without an exam plan: a plan already opens every one of them.
 * trial: their free trial (learnTrials.running), or null. Everything opens at once (`now`); the
 * days are counted from today, or from the end of a trial that already opens all of it
 * (learnTrials.countFrom): `from` for a plan, `seriesFrom` for the series.
 */
function planFor(user, h, gift, now = new Date(), trial = null) {
    if (!user.is_active) return { outcome: 'skipped', reason: 'inactive' };
    if (access.STAFF.has(user.role)) return { outcome: 'skipped', reason: 'staff' };
    if (!GIFT_ROLES.includes(user.role)) return { outcome: 'skipped', reason: 'role' };
    if (user.organization_id) return { outcome: 'skipped', reason: 'company' };
    const exam = Number(gift.ee_credits) > 0 || Number(gift.eo_credits) > 0;
    const asked = { ce: Number(gift.ce_series) || 0, co: Number(gift.co_series) || 0 };
    const some = asked.ce > 0 || asked.co > 0;
    // A student whose exams the school set up does them in the school's own space (exam_portal).
    const series = some && !h.exam && !user.exam_portal ? asked : null;
    const seriesFrom = series ? trials.countFrom(trial, { series }, now) : null;
    if (!h.courses && !h.exam) {
        const tier = gift.free_plan === 'none' ? null : PLAN_TIERS.includes(gift.free_plan) ? gift.free_plan : 'premium';
        const withExam = tier === 'exam' || tier === 'premium';
        if (!tier && !series) return { outcome: 'skipped', reason: some ? 'portal' : 'nothing' };
        return { outcome: 'granted', parts: tier ? [{ tier, from: trials.countFrom(trial, { tier }, now), now: true }] : [], series: withExam ? null : series, seriesFrom, credits: exam && withExam };
    }
    const onlySeries = { outcome: 'granted', parts: [], series, seriesFrom, credits: false };
    if (gift.plan_days === false) {
        if (series) return onlySeries;
        return { outcome: 'skipped', reason: some && h.exam ? 'has_series' : some ? 'portal' : 'nothing' };
    }
    let want;
    if (h.courses && h.exam) want = gift.premium_scope === 'courses' ? ['courses'] : gift.premium_scope === 'exam' ? ['exam'] : ['courses', 'exam'];
    else want = h.courses ? ['courses'] : ['exam'];
    const open = want.filter((w) => h[w].end);
    if (!open.length) return series ? onlySeries : { outcome: 'skipped', reason: 'no_end' };
    const later = (d) => (d > now ? d : now);
    let parts;
    if (open.length === 2 && h.courses.end.getTime() === h.exam.end.getTime()) parts = [{ tier: 'premium', from: later(h.courses.end) }];
    else parts = open.map((w) => ({ tier: w === 'courses' ? 'standard' : 'exam', from: later(h[w].end) }));
    return { outcome: 'extended', parts, series, seriesFrom, credits: exam && parts.some((p) => p.tier !== 'standard'), before: new Date(Math.max(...open.map((w) => h[w].end.getTime()))) };
}

function cleanGift(b) {
    const g = b || {};
    const name = cleanText(g.name, 80);
    if (!name) throw new OfferError(400, 'NAME_REQUIRED', 'Give the gift a name: people see it in the email.');
    const days = int(g.days);
    if (!(days >= 1 && days <= 90)) throw new OfferError(400, 'BAD_DAYS', 'Choose between 1 and 90 days.');
    const audience = AUDIENCES.includes(g.audience) ? g.audience : null;
    if (!audience) throw new OfferError(400, 'BAD_AUDIENCE', 'Choose who receives the gift.');
    const ee = g.ee_credits === undefined || g.ee_credits === '' ? 0 : int(g.ee_credits);
    const eo = g.eo_credits === undefined || g.eo_credits === '' ? 0 : int(g.eo_credits);
    if (!(ee >= 0 && ee <= 50 && eo >= 0 && eo <= 50)) throw new OfferError(400, 'BAD_CREDITS', 'Extra AI corrections: between 0 and 50 of each.');
    const seriesCount = (v) => {
        if (v === undefined || v === null || v === '') return 0;
        const n = v === 'all' ? examSeries.ALL_SERIES : int(v);
        if (!((n >= 0 && n <= examSeries.MAX_SERIES) || n === examSeries.ALL_SERIES)) throw new OfferError(400, 'BAD_SERIES', 'Reading and listening series: none, a number, or every series.');
        return n;
    };
    const ceSeries = seriesCount(g.ce_series);
    const coSeries = seriesCount(g.co_series);
    // A choice the server does not know is refused, never replaced by a larger gift.
    const freePlan = g.free_plan;
    if (freePlan !== 'none' && !PLAN_TIERS.includes(freePlan)) throw new OfferError(400, 'BAD_PLAN', 'Choose what free accounts receive: a plan, or no plan.');
    const planDays = g.plan_days ?? true;
    const scope = g.premium_scope ?? 'both';
    if (typeof planDays !== 'boolean' || !SCOPES.includes(scope)) throw new OfferError(400, 'BAD_CHOICE', 'Choose what plan holders receive.');
    if (freePlan === 'none' && !planDays && !ceSeries && !coSeries) throw new OfferError(400, 'EMPTY_GIFT', 'Choose what the gift gives: a plan, days, or reading and listening series.');
    return {
        name,
        message: cleanText(g.message, 1000) || null,
        days,
        audience,
        free_plan: freePlan,
        plan_days: planDays,
        ce_series: ceSeries,
        co_series: coSeries,
        premium_scope: scope,
        ee_credits: ee,
        eo_credits: eo,
        send_email: g.send_email !== false,
        ...cleanOccasion(g),
        people: g.people,
    };
}

/** The choices of migration 053 need its tables; a number of series cannot be more than there are to give. */
async function checkSeries(db, gift) {
    const isNew = gift.ce_series > 0 || gift.co_series > 0 || gift.free_plan === 'none' || !gift.plan_days;
    if (!isNew) return;
    if (!(await seriesReady(db))) throw new OfferError(503, 'SERIES_NOT_READY', 'Run the gift series migration first (backend/database/run-gift-series-migration.js).');
    if (!gift.ce_series && !gift.co_series) return;
    const there = await examSeries.offerable(db);
    for (const [skill, word] of [['ce', 'reading'], ['co', 'listening']]) {
        const n = gift[`${skill}_series`];
        const { more } = there[skill];
        if (n > 0 && !more) throw new OfferError(400, 'BAD_SERIES', `There is no ${word} series to give yet, apart from the free ones.`);
        if (n > more && n !== examSeries.ALL_SERIES) throw new OfferError(400, 'BAD_SERIES', `There are ${more} ${word} series to give, apart from the free ones: choose at most ${more}, or every series.`);
    }
}

/** The people a gift reaches: chosen ones, or every learner of a group. */
async function giftPeople(db, gift) {
    const cols = 'u.id, u.first_name, u.last_name, u.email, u.role, u.organization_id, u.is_active, u.preferred_lang, u.timezone';
    if (gift.audience === 'people') {
        const ids = [...new Set((Array.isArray(gift.people) ? gift.people : []).map(int).filter((n) => n > 0))];
        if (!ids.length) throw new OfferError(400, 'PEOPLE_REQUIRED', 'Choose at least one person.');
        if (ids.length > MAX_PEOPLE) throw new OfferError(400, 'TOO_MANY_PEOPLE', `Choose at most ${MAX_PEOPLE} people at a time, or a group.`);
        return db.all(`SELECT ${cols} FROM users u WHERE u.id = ANY($1::int[]) ORDER BY u.first_name, u.id`, [ids]);
    }
    const holds = "EXISTS (SELECT 1 FROM learn_licenses l WHERE l.user_id = u.id AND l.revoked_at IS NULL AND (l.ends_at IS NULL OR l.ends_at > now()))";
    const where = gift.audience === 'free' ? `AND NOT ${holds}` : gift.audience === 'paid' ? `AND ${holds}` : '';
    return db.all(
        `SELECT ${cols} FROM users u
          WHERE u.role = 'learner' AND u.is_active = true AND u.organization_id IS NULL ${where}
          ORDER BY u.id`);
}

/** Marks the students whose exams the school set up: the Exam pages of the website send them to the school's space. */
async function markPortal(db, people) {
    const ids = people.filter((p) => p.role === 'student').map((p) => p.id);
    if (!ids.length) return people;
    const rows = await db.all(
        `SELECT DISTINCT s.id FROM unnest($1::int[]) AS s(id)
           JOIN tcf_exam_assignments a ON (a.student_id = s.id OR a.batch_id IN (SELECT batch_id FROM batch_students WHERE student_id = s.id))
          WHERE a.expires_at IS NULL OR a.expires_at > now()`, [ids]).catch(() => []);
    const marked = new Set(rows.map((r) => Number(r.id)));
    return people.map((p) => (marked.has(p.id) ? { ...p, exam_portal: true } : p));
}

const ADD_DAYS = (from, days) => new Date(from.getTime() + days * 864e5);

/** What a gift would do, before it is sent: the counts, and each person when they were chosen by name. */
async function previewGift(db, body) {
    if (!(await ready(db))) throw new OfferError(503, 'NOT_READY', 'Run the special offers migration first (backend/database/run-special-offers-migration.js).');
    const gift = cleanGift(body);
    await checkSeries(db, gift);
    const people = await markPortal(db, await giftPeople(db, gift));
    const ids = people.map((p) => p.id);
    const [lic, trying] = [await licensesOf(db, ids), await trials.runningMany(db, ids)];
    const counts = { total: people.length, granted: 0, extended: 0, skipped: 0, series: 0, only_series: 0, by_plan: { free: 0, trial: 0, standard: 0, exam: 0, premium: 0 }, skipped_by: {} };
    const now = new Date();
    const list = [];
    for (const u of people) {
        const h = halvesOf(lic.get(u.id) || []);
        const trial = trying.get(u.id) || null;
        const word = holdingWord(h, trial);
        const plan = planFor(u, h, gift, now, trial);
        counts[plan.outcome] += 1;
        counts.by_plan[word] += 1;
        if (plan.series) counts.series += 1;
        if (plan.series && !plan.parts.length) counts.only_series += 1;
        if (plan.outcome === 'skipped') counts.skipped_by[plan.reason] = (counts.skipped_by[plan.reason] || 0) + 1;
        if (list.length < 200) {
            list.push({
                id: u.id,
                name: nameOf(u) || u.email,
                email: u.email,
                role: u.role,
                plan: word,
                outcome: plan.outcome,
                reason: plan.reason || null,
                tiers: plan.parts ? plan.parts.map((p) => p.tier) : [],
                until: plan.parts?.length ? new Date(Math.max(...plan.parts.map((p) => ADD_DAYS(p.from, gift.days).getTime()))).toISOString() : null,
                series: plan.series ? { ...plan.series, until: ADD_DAYS(plan.seriesFrom, gift.days).toISOString() } : null,
            });
        }
    }
    return { counts, people: list };
}

async function createGift(db, { actorId, body }) {
    if (!(await ready(db))) throw new OfferError(503, 'NOT_READY', 'Run the special offers migration first (backend/database/run-special-offers-migration.js).');
    const gift = cleanGift(body);
    await checkSeries(db, gift);
    await checkOccasion(db, gift);
    const people = await giftPeople(db, gift);
    if (!people.length) throw new OfferError(400, 'NOBODY', 'Nobody is in this group today.');
    // The columns of later migrations are written only where they exist (053: the series, 055: the occasion).
    const columns = ['name', 'message', 'days', 'audience', 'free_plan', 'premium_scope', 'ee_credits', 'eo_credits', 'send_email',
        ...(await seriesReady(db) ? ['ce_series', 'co_series', 'plan_days'] : []),
        ...(gift.occasion ? ['occasion', 'occasion_greeting'] : [])];
    const row = await db.get(
        `INSERT INTO learn_gifts (people_count, created_by, ${columns.join(', ')})
         VALUES ($1, $2, ${columns.map((_, i) => `$${i + 3}`).join(', ')}) RETURNING *`,
        [people.length, actorId, ...columns.map((c) => gift[c])]);
    await db.run(
        'INSERT INTO learn_gift_grants (gift_id, user_id) SELECT $1, unnest($2::int[]) ON CONFLICT DO NOTHING',
        [row.id, people.map((p) => p.id)]);
    await access.logAccess(db, { actorId, action: 'gift_sent', detail: { gift: row.id, days: gift.days, audience: gift.audience, people: people.length, free_plan: gift.free_plan, premium_scope: gift.premium_scope, plan_days: gift.plan_days, ee: gift.ee_credits, eo: gift.eo_credits, ce_series: gift.ce_series, co_series: gift.co_series, ...(gift.occasion ? { occasion: gift.occasion } : {}) } });
    runGift(db, row.id, actorId);
    return giftDetail(db, row.id);
}

/** One person of a gift, once: their licenses, their credits, the history. Under their payment lock. */
async function grantOne(db, gift, userId, actorId) {
    return billing().withUserLock(userId, async () => {
        const line = await db.get('SELECT outcome FROM learn_gift_grants WHERE gift_id = $1 AND user_id = $2', [gift.id, userId]);
        if (!line || line.outcome !== 'pending') return null;
        const u = await db.get('SELECT id, first_name, last_name, email, role, organization_id, is_active, preferred_lang, timezone FROM users WHERE id = $1', [userId]);
        if (!u) {
            await db.run("UPDATE learn_gift_grants SET outcome = 'skipped', skip_reason = 'gone', handled_at = now() WHERE gift_id = $1 AND user_id = $2", [gift.id, userId]);
            return null;
        }
        const lic = await licensesOf(db, [userId], { notGift: gift.id });
        const dbNow = new Date((await db.get('SELECT now() AS now')).now);
        const held = halvesOf(lic.get(userId) || []);
        const trying = await trials.running(db, userId);
        const plan = planFor((await markPortal(db, [u]))[0], held, gift, dbNow, trying);
        if (plan.outcome === 'skipped') {
            await db.run("UPDATE learn_gift_grants SET outcome = 'skipped', skip_reason = $3, handled_at = now() WHERE gift_id = $1 AND user_id = $2", [gift.id, userId, plan.reason]);
            return { user: u, plan };
        }
        const written = [];
        for (const part of plan.parts) {
            const from = part.from > dbNow ? part.from : dbNow;
            const start = part.now ? dbNow : from;
            const end = ADD_DAYS(from, gift.days);
            const ref = `gift:${gift.id}:${userId}:${part.tier}`;
            let lic1 = await db.get(
                `INSERT INTO learn_licenses (user_id, tier, source, starts_at, ends_at, reason, external_ref, created_by)
                 VALUES ($1, $2, 'gift', $3, $4, $5, $6, $7)
                 ON CONFLICT (source, external_ref) WHERE external_ref IS NOT NULL DO NOTHING
                 RETURNING id, tier, ends_at`,
                [userId, part.tier, start.toISOString(), end.toISOString(), `Gift: ${gift.name}`.slice(0, 200), ref, actorId]);
            if (!lic1) lic1 = await db.get("SELECT id, tier, ends_at FROM learn_licenses WHERE source = 'gift' AND external_ref = $1", [ref]);
            written.push(lic1);
        }
        // The series start now, whatever the plan does: a number per skill, once per gift and person.
        let series = null;
        if (plan.series) {
            await db.run(
                `INSERT INTO learn_exam_series_grants (user_id, gift_id, ce_series, co_series, starts_at, ends_at, created_by)
                 VALUES ($1, $2, $3, $4, $5, $6, $7) ON CONFLICT (gift_id, user_id) DO NOTHING`,
                [userId, gift.id, plan.series.ce, plan.series.co, dbNow.toISOString(), ADD_DAYS(plan.seriesFrom, gift.days).toISOString(), actorId]);
            const row = await db.get('SELECT ce_series, co_series, ends_at FROM learn_exam_series_grants WHERE gift_id = $1 AND user_id = $2', [gift.id, userId]);
            series = { ce: Number(row.ce_series), co: Number(row.co_series), ends_at: row.ends_at };
        }
        const ee = plan.credits ? Number(gift.ee_credits) || 0 : 0;
        const eo = plan.credits ? Number(gift.eo_credits) || 0 : 0;
        const creditOpts = { reason: 'admin_grant', actor_id: actorId, related_entity_type: 'learn_gift', related_entity_id: gift.id, notes: `Gift: ${gift.name}`.slice(0, 200) };
        // Once per gift and person: a restart between the credits and the line below runs this
        // person again (resumeGifts), and the credits already given must not be given twice.
        const given = async (type) => !!(await db.get(
            "SELECT 1 AS x FROM ai_credit_transactions WHERE user_id = $1 AND credit_type = $2 AND related_entity_type = 'learn_gift' AND related_entity_id = $3 LIMIT 1",
            [userId, type, gift.id]));
        if (ee && !(await given('ee'))) await aiCredits.grantCredits(db, userId, 'ee', ee, creditOpts);
        if (eo && !(await given('eo'))) await aiCredits.grantCredits(db, userId, 'eo', eo, creditOpts);
        // The end of the plan part; the series carry their own (learn_exam_series_grants).
        const after = written.length ? new Date(Math.max(...written.map((l) => new Date(l.ends_at).getTime()))).toISOString() : null;
        await db.run(
            `UPDATE learn_gift_grants SET outcome = $3, tiers = $4, ends_before = $5, ends_after = $6, ee_credits = $7, eo_credits = $8, handled_at = now()
              WHERE gift_id = $1 AND user_id = $2`,
            [gift.id, userId, plan.outcome, written.map((l) => l.tier), plan.before ? plan.before.toISOString() : null, after, ee, eo]);
        await access.logAccess(db, { userId, actorId, action: 'gift_days', detail: { gift: gift.id, days: gift.days, outcome: plan.outcome, tiers: written.map((l) => l.tier), licenses: written.map((l) => l.id), ends_at: after, ee, eo, ...(series ? { series } : {}) } });
        learnEvents.notifyUser(userId, written.length ? 'premium_granted' : 'exam_series');
        const trial = trying && { until: trying.until, after: (plan.parts[0]?.from || plan.seriesFrom) > dbNow };
        return { user: u, plan, written, series, ee, eo, held, trial };
    });
}

/** The email of one person, from what they were really given. */
function giftMail(gift, done) {
    const { user: u, plan, written, series, held } = done;
    const lang = MAIL_LANG;
    const fr = langOf(u) === 'fr'; // for the links only
    const site = siteBase();
    const learn = `${site}${fr ? '/fr/apprendre/' : '/learn/'}`;
    const practice = `${learn}${fr ? 'entrainement-examen/' : 'exam-practice/'}`;
    const common = { lang, name: u.first_name, title: gift.name, message: gift.message, days: gift.days, occasion: occasions.forEmail(gift), lines: giftLines(gift, done, lang, u.timezone).map((l) => ({ ...l, value: l.value.charAt(0).toUpperCase() + l.value.slice(1) })) };
    if (!written.length) {
        return templates.examSeries({ ...common, untilLabel: dateLabel(series.ends_at, lang, u.timezone), hasPlan: !!held.courses, startUrl: practice });
    }
    if (plan.outcome === 'granted') {
        const { tier, ends_at: end } = written[0];
        return templates.freeAccess({ ...common, planLabel: planName(tier, lang), untilLabel: dateLabel(end, lang, u.timezone), startUrl: tier === 'exam' ? practice : learn });
    }
    // Someone who holds both halves is told which one the days are for.
    const only = written.length === 1 && written[0].tier !== 'premium' && held.courses && held.exam;
    return templates.extension({ ...common, on: only ? written[0].tier : 'plan', accountUrl: `${site}${fr ? '/fr/apprendre/abonnement/' : '/learn/subscription/'}` });
}

async function giftEmail(db, gift, done) {
    const u = done.user;
    const mail = giftMail(gift, done);
    if (await deliver(u.email, mail, `gift ${gift.id}`)) {
        await db.run('UPDATE learn_gift_grants SET emailed_at = now() WHERE gift_id = $1 AND user_id = $2', [gift.id, u.id]);
    }
}

/** Handles every person still waiting in a gift, one after the other (and again after a restart: see resumeGifts). */
const running = new Set();
function runGift(db, giftId, actorId) {
    if (running.has(giftId)) return;
    running.add(giftId);
    setImmediate(async () => {
        try {
            const gift = await db.get('SELECT * FROM learn_gifts WHERE id = $1', [giftId]);
            if (!gift) return;
            // People whose grant stopped half way (a license written, then an error): left
            // waiting, so the next start finishes them, and not tried again in this run.
            const retryLater = [];
            for (;;) {
                const batch = await db.all(
                    "SELECT user_id FROM learn_gift_grants WHERE gift_id = $1 AND outcome = 'pending' AND NOT (user_id = ANY($2::int[])) ORDER BY id LIMIT 50",
                    [giftId, retryLater]);
                if (!batch.length) break;
                for (const { user_id: uid } of batch) {
                    try {
                        const done = await grantOne(db, gift, uid, actorId || gift.created_by);
                        if (done && done.plan.outcome !== 'skipped' && gift.send_email) {
                            await giftEmail(db, gift, done);
                            await pause(EMAIL_GAP_MS);
                        }
                    } catch (err) {
                        console.error(`[learn-offers] gift ${giftId}, person ${uid}:`, err.message);
                        const started = await db.get(
                            "SELECT 1 AS x FROM learn_licenses WHERE source = 'gift' AND external_ref = ANY($1::text[]) LIMIT 1",
                            [PLAN_TIERS.map((t) => `gift:${giftId}:${uid}:${t}`)]).catch(() => null)
                            || (await seriesReady(db) && await db.get(
                                'SELECT 1 AS x FROM learn_exam_series_grants WHERE gift_id = $1 AND user_id = $2', [giftId, uid]).catch(() => null));
                        if (started) retryLater.push(uid);
                        else await db.run("UPDATE learn_gift_grants SET outcome = 'skipped', skip_reason = 'error', handled_at = now() WHERE gift_id = $1 AND user_id = $2 AND outcome = 'pending'", [giftId, uid]).catch(() => {});
                    }
                }
            }
            if (retryLater.length) {
                console.error(`[learn-offers] gift ${giftId}: ${retryLater.length} person(s) to finish at the next start`);
                return;
            }
            await db.run("UPDATE learn_gifts SET status = 'done', finished_at = now() WHERE id = $1", [giftId]);
        } catch (err) {
            console.error(`[learn-offers] gift ${giftId} stopped:`, err.message);
        } finally {
            running.delete(giftId);
        }
    });
}

/** A gift left half done by a restart carries on (called when the server starts). */
async function resumeGifts(db) {
    try {
        if (!(await ready(db))) return;
        const open = await db.all("SELECT id, created_by FROM learn_gifts WHERE status = 'sending'");
        for (const g of open) runGift(db, g.id, g.created_by);
    } catch (err) {
        console.error('[learn-offers] gifts not resumed:', err.message);
    }
}

const giftOut = (g) => ({
    id: g.id,
    name: g.name,
    message: g.message || '',
    occasion: g.occasion || null,
    occasion_greeting: g.occasion_greeting || null,
    days: Number(g.days),
    audience: g.audience,
    free_plan: g.free_plan,
    premium_scope: g.premium_scope,
    plan_days: g.plan_days !== false,
    // How many series of reading and of listening (999: every series).
    ce_series: Number(g.ce_series) || 0,
    co_series: Number(g.co_series) || 0,
    ee_credits: Number(g.ee_credits),
    eo_credits: Number(g.eo_credits),
    send_email: !!g.send_email,
    status: g.status,
    people_count: Number(g.people_count),
    granted: Number(g.granted) || 0,
    extended: Number(g.extended) || 0,
    skipped: Number(g.skipped) || 0,
    pending: Number(g.pending) || 0,
    emailed: Number(g.emailed) || 0,
    created_at: g.created_at,
    finished_at: g.finished_at || null,
    created_by_name: g.created_by_name || null,
});

const GIFT_COUNTS_SQL = `
    (SELECT count(*) FROM learn_gift_grants x WHERE x.gift_id = g.id AND x.outcome = 'granted')::int AS granted,
    (SELECT count(*) FROM learn_gift_grants x WHERE x.gift_id = g.id AND x.outcome = 'extended')::int AS extended,
    (SELECT count(*) FROM learn_gift_grants x WHERE x.gift_id = g.id AND x.outcome = 'skipped')::int AS skipped,
    (SELECT count(*) FROM learn_gift_grants x WHERE x.gift_id = g.id AND x.outcome = 'pending')::int AS pending,
    (SELECT count(*) FROM learn_gift_grants x WHERE x.gift_id = g.id AND x.emailed_at IS NOT NULL)::int AS emailed`;

async function listGifts(db) {
    const rows = await db.all(
        `SELECT g.*, trim(coalesce(c.first_name, '') || ' ' || coalesce(c.last_name, '')) AS created_by_name, ${GIFT_COUNTS_SQL}
           FROM learn_gifts g LEFT JOIN users c ON c.id = g.created_by ORDER BY g.created_at DESC LIMIT 200`);
    return rows.map(giftOut);
}

async function giftDetail(db, id) {
    const g = await db.get(
        `SELECT g.*, trim(coalesce(c.first_name, '') || ' ' || coalesce(c.last_name, '')) AS created_by_name, ${GIFT_COUNTS_SQL}
           FROM learn_gifts g LEFT JOIN users c ON c.id = g.created_by WHERE g.id = $1`, [id]);
    if (!g) throw new OfferError(404, 'NOT_FOUND', 'This gift no longer exists.');
    const withSeries = await seriesReady(db);
    const lines = await db.all(
        `SELECT x.user_id, u.first_name, u.last_name, u.email, x.outcome, x.tiers, x.ends_before, x.ends_after, x.ee_credits, x.eo_credits, x.skip_reason, x.handled_at, x.emailed_at
                ${withSeries ? ', s.ce_series, s.co_series, s.ends_at AS series_until, s.revoked_at AS series_ended, (s.revoked_at IS NULL AND s.ends_at > now()) AS series_open' : ''}
           FROM learn_gift_grants x JOIN users u ON u.id = x.user_id
                ${withSeries ? 'LEFT JOIN learn_exam_series_grants s ON s.gift_id = x.gift_id AND s.user_id = x.user_id' : ''}
          WHERE x.gift_id = $1 ORDER BY x.id LIMIT 1000`, [id]);
    return {
        ...giftOut(g),
        people: lines.map((x) => ({
            id: x.user_id, name: nameOf(x) || x.email, email: x.email, outcome: x.outcome, tiers: x.tiers || [],
            ends_before: x.ends_before, ends_after: x.ends_after, ee_credits: Number(x.ee_credits), eo_credits: Number(x.eo_credits),
            series: x.series_until ? { ce: Number(x.ce_series), co: Number(x.co_series), until: x.series_until, open: !!x.series_open, ended_at: x.series_ended || null } : null,
            reason: x.skip_reason, handled_at: x.handled_at, emailed_at: x.emailed_at,
        })),
    };
}

// ── The email, before it is sent ──
/** Somebody made up, for the previews: never a real account. */
const SAMPLE = { id: 0, first_name: 'Marie', last_name: '', email: null, role: 'learner', organization_id: null, is_active: true, preferred_lang: 'en', timezone: null };
const SAMPLE_CODE = 'K7QP-M2XD';
/** The people a gift email can differ for, by the plan they hold. */
const READERS = [
    { key: 'free', holds: [] },
    { key: 'standard', holds: ['standard'] },
    { key: 'exam', holds: ['exam'] },
    { key: 'premium', holds: ['premium'] },
];

/**
 * The emails of an offer being prepared, made by the code that sends them, for somebody made up.
 * Nothing is written and nobody is emailed.
 *   body  { kind: 'voucher' | 'gift', … the fields of the form }
 * Returns { emails: [{ key, subject, html }] }: one for a voucher; for a gift, one for each plan
 * a person can hold and receive something with.
 */
async function previewEmail(db, body) {
    const b = body || {};
    const now = new Date();
    if (b.kind === 'voucher') {
        const type = b.discount_type === 'fixed' ? 'fixed' : 'percent';
        const percent = int(b.percent_off);
        const amount = Math.round(Number(b.amount_off));
        const code = normCode(b.code);
        const v = {
            name: cleanText(b.name, 80) || 'Special offer',
            message: cleanText(b.message, 1000) || null,
            code: CODE_RE.test(code) ? code : SAMPLE_CODE,
            discount_type: type,
            percent_off: percent >= 1 && percent <= 95 ? percent : 20,
            amount_off: amount >= 100 && amount <= 100000000 ? amount : 1000,
            per_person: Math.min(20, Math.max(1, int(b.per_person) || 1)),
            ends_at: dateOrNull(b.ends_at, 'end'),
            ...cleanOccasion(b),
        };
        // A voucher for a group: its email carries the line that says where to stop these emails.
        const mail = voucherMail(v, b.audience === 'group' ? { ...SAMPLE, by_group: true } : SAMPLE, await plansOf(db, await cleanPlans(db, b.plan_codes)));
        return { emails: [{ key: 'voucher', subject: mail.subject, html: mail.html, text: mail.text }] };
    }
    if (b.kind !== 'gift') throw new OfferError(400, 'BAD_KIND', 'Choose a voucher or a gift.');
    const gift = { id: 0, ...cleanGift({ ...b, name: cleanText(b.name, 80) || 'Gift', people: [] }) };
    await checkSeries(db, gift);
    const planEnd = ADD_DAYS(now, 30);
    const emails = [];
    for (const { key, holds } of READERS) {
        if ((gift.audience === 'free' && holds.length) || (gift.audience === 'paid' && !holds.length)) continue;
        const held = halvesOf(holds.map((tier) => ({ tier, ends_at: planEnd })));
        const plan = planFor(SAMPLE, held, gift, now);
        if (plan.outcome === 'skipped') continue;
        const mail = giftMail(gift, {
            user: SAMPLE,
            plan,
            written: plan.parts.map((p) => ({ tier: p.tier, ends_at: ADD_DAYS(p.from, gift.days) })),
            series: plan.series ? { ...plan.series, ends_at: ADD_DAYS(plan.seriesFrom, gift.days) } : null,
            ee: plan.credits ? gift.ee_credits : 0,
            eo: plan.credits ? gift.eo_credits : 0,
            held,
            trial: null,
        });
        emails.push({ key, subject: mail.subject, html: mail.html, text: mail.text });
    }
    return { emails };
}

/** The exam series gifts open for one person today, for their page in the administration. */
async function seriesOf(db, userId) {
    if (!(await seriesReady(db))) return [];
    const rows = await db.all(
        `SELECT s.gift_id, g.name, s.ce_series, s.co_series, s.starts_at, s.ends_at
           FROM learn_exam_series_grants s JOIN learn_gifts g ON g.id = s.gift_id
          WHERE s.user_id = $1 AND s.revoked_at IS NULL AND s.ends_at > now() ORDER BY s.ends_at DESC LIMIT 50`, [userId]);
    return rows.map((r) => ({ gift_id: r.gift_id, name: r.name, ce: Number(r.ce_series), co: Number(r.co_series), starts_at: r.starts_at, ends_at: r.ends_at }));
}

/**
 * Closes, now, the exam series gifts opened for one person: those of one gift, or all of them,
 * with the time left after the end to finish a test. Returns how many gifts.
 */
async function endSeries(db, { actorId = null, userId, giftId = null, reason = null }) {
    if (!(await seriesReady(db))) return 0;
    const rows = await db.all(
        `UPDATE learn_exam_series_grants SET revoked_at = now(), revoked_by = $2
          WHERE user_id = $1 AND revoked_at IS NULL AND ends_at > now() - INTERVAL '${examSeries.CLOSING}' AND ($3::int IS NULL OR gift_id = $3::int)
          RETURNING gift_id, ce_series, co_series, ends_at`, [userId, actorId, giftId]);
    if (rows.length) {
        await access.logAccess(db, { userId, actorId, action: 'exam_series_ended', detail: { gifts: rows.map((r) => r.gift_id), reason } });
        learnEvents.notifyUser(userId, 'exam_series');
    }
    return rows.length;
}

/** The team ends the series of one person of a gift: the gift as it stands after. */
async function endGiftSeries(db, { actorId, giftId, userId }) {
    if (!(await endSeries(db, { actorId, userId, giftId }))) throw new OfferError(409, 'NOTHING_OPEN', 'These series are already closed.');
    return giftDetail(db, giftId);
}

// ── Administrators: people to choose, and the summary ──
async function searchPeople(db, q) {
    const term = String(q || '').trim().slice(0, 80);
    const rows = await db.all(
        `SELECT u.id, u.first_name, u.last_name, u.email, u.role FROM users u
          WHERE u.is_active = true AND u.role = ANY($2::text[]) AND u.organization_id IS NULL
            AND ($1 = '' OR u.email ILIKE '%' || $1 || '%' OR (coalesce(u.first_name, '') || ' ' || coalesce(u.last_name, '')) ILIKE '%' || $1 || '%')
          ORDER BY u.first_name, u.last_name, u.id LIMIT 30`, [term, GIFT_ROLES]);
    const ids = rows.map((r) => r.id);
    const [lic, trying] = [await licensesOf(db, ids), await trials.runningMany(db, ids)];
    const welcome = await welcomeRunning(db, ids);
    return rows.map((r) => {
        const h = halvesOf(lic.get(r.id) || []);
        const word = holdingWord(h, trying.get(r.id));
        const ends = word === 'trial' ? [trying.get(r.id).until.getTime()] : [h.courses?.end, h.exam?.end].filter(Boolean).map((d) => d.getTime());
        return {
            id: r.id, name: nameOf(r) || r.email, email: r.email, role: r.role, plan: word,
            until: ends.length ? new Date(Math.max(...ends)).toISOString() : null,
            no_end: !!((h.courses && !h.courses.end) || (h.exam && !h.exam.end)),
            // Their welcome voucher is still running until then: a voucher given to people leaves them out.
            welcome_until: welcome.has(r.id) ? welcome.get(r.id).toISOString() : null,
        };
    });
}

async function summary(db) {
    const byHand = (await welcomeReady(db)) ? "AND kind <> 'welcome'" : '';
    const row = await db.get(
        `SELECT (SELECT count(*) FROM learn_vouchers WHERE status = 'active' AND (ends_at IS NULL OR ends_at > now()) ${byHand})::int AS active_vouchers,
                (SELECT count(*) FROM learn_voucher_uses WHERE status = 'used')::int AS uses,
                (SELECT COALESCE(sum(discount), 0) FROM learn_voucher_uses WHERE status = 'used')::bigint AS discount_total,
                (SELECT count(*) FROM learn_gift_grants WHERE outcome IN ('granted', 'extended'))::int AS gifted_people,
                (SELECT count(*) FROM learn_gifts WHERE status = 'sending')::int AS gifts_sending`);
    const offers = await db.all("SELECT code, name_en, name_fr, plan_tier, amount, currency, recurring, active FROM learn_offers ORDER BY sort, id");
    const running = (await welcomeReady(db))
        ? await db.get(`SELECT count(*)::int AS n FROM users u WHERE u.is_active = true AND ${WELCOME_RUNNING('u.id')}`)
        : null;
    return {
        active_vouchers: Number(row.active_vouchers) || 0,
        uses: Number(row.uses) || 0,
        discount_total: Number(row.discount_total) || 0,
        gifted_people: Number(row.gifted_people) || 0,
        gifts_sending: Number(row.gifts_sending) || 0,
        polar: polar.config().enabled ? { mode: polar.config().mode } : null,
        // How many reading and listening series a gift can open (null before migration 053).
        series: (await seriesReady(db)) ? await examSeries.offerable(db) : null,
        // The days an offer can be sent for, the nearest first (null before migration 055).
        occasions: (await occasionsReady(db)) ? occasions.upcoming() : null,
        // Whether the welcome voucher of new accounts can be set (false before migration 056).
        welcome: await welcomeReady(db),
        // How many learners have a welcome voucher still running: a voucher given to people leaves them out.
        welcome_running: Number(running?.n) || 0,
        // Whether a voucher can be given to a group of learners (false before migration 059).
        groups: await groupsReady(db),
        plans: offers.map((o) => ({
            code: o.code, name: { en: o.name_en, fr: o.name_fr }, tier: o.plan_tier || 'premium',
            amount: Number(o.amount), currency: o.currency, recurring: !!o.recurring, active: !!o.active,
        })),
    };
}

module.exports = {
    OfferError, ready, normCode, quote, reserve, adjustHeld, release, claimUse, myVouchers, polarDiscountFor,
    createVoucher, updateVoucher, addVoucherPeople, removeVoucherPerson, queueVoucherEmails, listVouchers, voucherDetail, voucherPeople,
    previewGroup, groupsReady, welcomeRunning, givenTo, planPrice,
    previewGift, previewEmail, createGift, listGifts, giftDetail, resumeGifts, searchPeople, summary,
    seriesOf, endSeries, endGiftSeries,
    // for the tests
    priceWith, planFor, halvesOf, stateOf, giftLines, giftMail, voucherMail, cleanOccasion, cleanGroup, codeKey,
    // shared with services/planNotices.js
    deliver, dateLabel, langOf, planName, creditsLabel, siteBase,
    // shared with services/learnWelcome.js
    welcomeReady, withLock, queuePolarSync, MIN_CHARGE, CODE_ALPHABET,
};
