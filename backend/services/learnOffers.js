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
 * Emails: LEARN_EMAIL_DRY_RUN=true writes them to the log instead of sending them.
 */
const crypto = require('crypto');
const { hasTable } = require('./schemaFeatures');
const access = require('./learnAccess');
const polar = require('./polar');
const aiCredits = require('./aiCreditService');
const learnEvents = require('./learnEvents');
const invoicePdf = require('./invoicePdf');
const templates = require('../emails/templates/learnOffers');
const { sendEmail } = require('../emails/brevoService');
const { maskEmail } = require('./emailIdentity');

// billing.js loads this file: it is read when needed, not at the top.
const billing = () => require('./billing');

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
const EMAIL_GAP_MS = 250;

const normCode = (s) => String(s || '').trim().toUpperCase().replace(/[\s_]+/g, '').slice(0, 40);
const int = (v) => (Number.isInteger(Number(v)) ? Number(v) : NaN);
const pause = (ms) => new Promise((r) => setTimeout(r, ms));
const langOf = (u) => (u?.preferred_lang === 'fr' ? 'fr' : 'en');
const nameOf = (u) => `${u?.first_name || ''} ${u?.last_name || ''}`.trim();
const dryRun = () => String(process.env.LEARN_EMAIL_DRY_RUN || '').toLowerCase() === 'true';
const siteBase = () => String(process.env.LEARN_SITE_URL || process.env.FRONTEND_URL || 'https://www.learnfrenchwithnatives.com').trim().replace(/\/+$/, '');

async function ready(db) {
    return (await hasTable(db, 'learn_vouchers')) && (await hasTable(db, 'learn_gift_grants'));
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
const PLAN_INCLUDES = {
    standard: { en: 'Every self-paced course, from A1 to C2', fr: 'Tous les cours en autonomie, de A1 à C2' },
    exam: { en: 'The Exam Simulator for the TCF Canada', fr: 'Le Simulateur d’examen pour le TCF Canada' },
    premium: { en: 'Every course and the Exam Simulator for the TCF Canada', fr: 'Tous les cours et le Simulateur d’examen pour le TCF Canada' },
};
const PART_LABEL = {
    standard: { en: 'Courses (Standard)', fr: 'Cours (Standard)' },
    exam: { en: 'Exam Simulator', fr: 'Simulateur d’examen' },
    premium: { en: 'Premium (courses and exam)', fr: 'Premium (cours et examen)' },
};
function creditsLabel(ee, eo, lang) {
    const fr = lang === 'fr';
    const parts = [];
    if (ee) parts.push(fr ? `${ee} en expression écrite` : `${ee} for writing`);
    if (eo) parts.push(fr ? `${eo} en expression orale` : `${eo} for speaking`);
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
const discountLabel = (v, lang) => (v.discount_type === 'percent'
    ? (lang === 'fr' ? `${v.percent_off} %` : `${v.percent_off}%`)
    : invoicePdf.formatMoney(Number(v.amount_off), 'USD', lang));

async function deliver(to, mail, what) {
    if (!to) return false;
    if (dryRun()) {
        console.log(`[learn-offers] (dry run) ${what} to ${maskEmail(to)}: ${mail.subject}`);
        return true;
    }
    const from = process.env.EMAIL_FROM || process.env.EMAIL_USER || 'support@learnfrenchwithnatives.com';
    const fromName = process.env.EMAIL_FROM_NAME || 'Learn French with Natives';
    try {
        await sendEmail({ from: from.includes('<') ? from : `${fromName} <${from}>`, to, subject: mail.subject, html: mail.html, text: mail.text });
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

/** The voucher of this code, when this account may use it. Anything else: the same "not valid". */
async function findFor(db, user, code) {
    const c = normCode(code);
    if (!CODE_RE.test(c) || !(await ready(db))) throw invalid();
    const v = await db.get('SELECT * FROM learn_vouchers WHERE upper(code) = $1', [c]);
    if (!v) throw invalid();
    if (v.audience === 'people') {
        const mine = await db.get('SELECT 1 AS ok FROM learn_voucher_people WHERE voucher_id = $1 AND user_id = $2', [v.id, user.id]);
        if (!mine) throw invalid();
    }
    return v;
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
    if (offer.recurring) throw new OfferError(400, 'VOUCHER_RECURRING', 'A code cannot be used with a plan that renews automatically. Choose a one-time plan.');
    const plans = Array.isArray(v.plan_codes) ? v.plan_codes : null;
    if (plans && plans.length && !plans.includes(offer.code)) throw new OfferError(400, 'VOUCHER_PLAN', 'This code does not apply to this plan.');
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
    return publicQuote(v, offer, price);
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
async function myVouchers(db, user) {
    if (!user || !(await ready(db))) return [];
    const rows = await db.all(
        `SELECT v.* FROM learn_vouchers v JOIN learn_voucher_people p ON p.voucher_id = v.id AND p.user_id = $1
          WHERE v.status = 'active' AND v.starts_at <= now() AND (v.ends_at IS NULL OR v.ends_at > now())
            AND (SELECT count(*) FROM learn_voucher_uses u WHERE u.voucher_id = v.id AND u.user_id = $1 AND u.status = 'used') < v.per_person
            AND (v.max_uses IS NULL OR (SELECT count(*) FROM learn_voucher_uses u WHERE u.voucher_id = v.id
                   AND (u.status = 'used' OR (u.status = 'reserved' AND u.expires_at > now() AND u.user_id <> $1))) < v.max_uses)
          ORDER BY v.ends_at NULLS LAST, v.id DESC LIMIT 5`, [user.id]);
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
    const audience = b.audience === 'people' ? 'people' : 'everyone';
    const people = audience === 'people' ? await cleanPeople(db, b.people) : [];
    if (audience === 'people' && !people.length) throw new OfferError(400, 'PEOPLE_REQUIRED', 'Choose at least one person.');
    const plans = await cleanPlans(db, b.plan_codes);
    const maxUses = b.max_uses === null || b.max_uses === undefined || b.max_uses === '' ? null : int(b.max_uses);
    if (maxUses !== null && !(maxUses >= 1 && maxUses <= 1000000)) throw new OfferError(400, 'BAD_LIMIT', 'The number of uses must be at least 1.');
    const perPerson = b.per_person === undefined || b.per_person === null || b.per_person === '' ? 1 : int(b.per_person);
    if (!(perPerson >= 1 && perPerson <= 20)) throw new OfferError(400, 'BAD_LIMIT', 'Uses per person must be between 1 and 20.');
    const startsAt = dateOrNull(b.starts_at, 'start') || new Date();
    const endsAt = dateOrNull(b.ends_at, 'end');
    if (endsAt && endsAt <= startsAt) throw new OfferError(400, 'BAD_DATE', 'The end must come after the start.');
    if (endsAt && endsAt <= new Date()) throw new OfferError(400, 'BAD_DATE', 'The end is already past.');

    let code = b.code ? normCode(b.code) : null;
    if (code && !CODE_RE.test(code)) throw new OfferError(400, 'BAD_CODE', 'A code has 4 to 24 letters, digits or dashes, and starts with a letter or a digit.');
    let v = null;
    for (let attempt = 0; attempt < 5 && !v; attempt++) {
        const tryCode = code || newCode();
        v = await db.get(
            `INSERT INTO learn_vouchers (code, name, message, discount_type, percent_off, amount_off, plan_codes, audience, max_uses, per_person, starts_at, ends_at, created_by, updated_by)
             VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $13)
             ON CONFLICT ((upper(code))) DO NOTHING RETURNING *`,
            [tryCode, name, message, type, percent, amount, plans, audience, maxUses, perPerson, startsAt.toISOString(), endsAt ? endsAt.toISOString() : null, actorId]);
        if (!v && code) throw new OfferError(409, 'CODE_TAKEN', 'This code is already used by another offer.');
    }
    if (!v) throw new OfferError(500, 'FAILED', 'A code could not be made. Please try again.');
    if (people.length) {
        await db.run(
            `INSERT INTO learn_voucher_people (voucher_id, user_id, added_by)
             SELECT $1, unnest($2::int[]), $3 ON CONFLICT DO NOTHING`, [v.id, people, actorId]);
    }
    await access.logAccess(db, { actorId, action: 'voucher_created', detail: { voucher: v.id, code: v.code, type, percent, amount, audience, people: people.length, plans } });
    queuePolarSync(db, v.id);
    if (people.length && b.send_email !== false) queueVoucherEmails(db, v.id);
    return voucherDetail(db, v.id);
}

async function updateVoucher(db, { actorId, id, body }) {
    const v = await db.get('SELECT * FROM learn_vouchers WHERE id = $1', [id]);
    if (!v) throw new OfferError(404, 'NOT_FOUND', 'This offer no longer exists.');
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

async function addVoucherPeople(db, { actorId, id, people, sendEmail: send }) {
    const v = await db.get('SELECT * FROM learn_vouchers WHERE id = $1', [id]);
    if (!v) throw new OfferError(404, 'NOT_FOUND', 'This offer no longer exists.');
    if (v.audience !== 'people') throw new OfferError(400, 'FOR_EVERYONE', 'This code is for everyone: there is nobody to add.');
    const ids = await cleanPeople(db, people);
    if (!ids.length) throw new OfferError(400, 'PEOPLE_REQUIRED', 'Choose at least one person.');
    await db.run(
        `INSERT INTO learn_voucher_people (voucher_id, user_id, added_by) SELECT $1, unnest($2::int[]), $3 ON CONFLICT DO NOTHING`,
        [id, ids, actorId]);
    await access.logAccess(db, { actorId, action: 'voucher_people_added', detail: { voucher: id, code: v.code, people: ids.length } });
    if (send !== false && stateOf(v) !== 'ended') queueVoucherEmails(db, id);
    return voucherDetail(db, id);
}

async function removeVoucherPerson(db, { actorId, id, userId }) {
    const gone = await db.get('DELETE FROM learn_voucher_people WHERE voucher_id = $1 AND user_id = $2 RETURNING user_id', [id, userId]);
    if (!gone) throw new OfferError(404, 'NOT_FOUND', 'This person is not on the list.');
    await db.run("UPDATE learn_voucher_uses SET status = 'released' WHERE voucher_id = $1 AND user_id = $2 AND status = 'reserved'", [id, userId]);
    await access.logAccess(db, { actorId, userId, action: 'voucher_person_removed', detail: { voucher: id } });
    return voucherDetail(db, id);
}

/** The voucher email to the people of a voucher not told yet (or all of them again: resend). */
const mailing = new Set();
function queueVoucherEmails(db, id, { resend = false } = {}) {
    if (mailing.has(id)) return false;
    mailing.add(id);
    setImmediate(async () => {
        try {
            const v = await db.get('SELECT * FROM learn_vouchers WHERE id = $1', [id]);
            if (!v || stateOf(v) === 'ended') return;
            const people = await db.all(
                `SELECT u.id, u.email, u.first_name, u.last_name, u.preferred_lang, u.timezone
                   FROM learn_voucher_people p JOIN users u ON u.id = p.user_id
                  WHERE p.voucher_id = $1 AND u.is_active = true ${resend ? '' : 'AND p.emailed_at IS NULL'}
                  ORDER BY p.added_at`, [id]);
            const offers = Array.isArray(v.plan_codes) && v.plan_codes.length
                ? await db.all('SELECT code, name_en, name_fr FROM learn_offers WHERE code = ANY($1::text[]) ORDER BY sort, id', [v.plan_codes])
                : null;
            for (const u of people) {
                const lang = langOf(u);
                const mail = templates.voucher({
                    lang,
                    name: u.first_name,
                    title: v.name,
                    message: v.message,
                    code: v.code,
                    discountLabel: discountLabel(v, lang),
                    plansLabel: offers ? offers.map((o) => (lang === 'fr' ? o.name_fr : o.name_en) || o.code).join(', ') : (lang === 'fr' ? 'Toutes les formules' : 'Every plan'),
                    untilLabel: dateLabel(v.ends_at, lang, u.timezone),
                    uses: Number(v.per_person),
                    applyUrl: billing().subscriptionUrl(lang, `voucher=${encodeURIComponent(v.code)}`).replace(/^\/+/, `${siteBase()}/`),
                });
                if (await deliver(u.email, mail, `voucher ${v.id}`)) {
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
    discount_type: v.discount_type,
    percent_off: v.percent_off == null ? null : Number(v.percent_off),
    amount_off: v.amount_off == null ? null : Number(v.amount_off),
    plan_codes: Array.isArray(v.plan_codes) && v.plan_codes.length ? v.plan_codes : null,
    audience: v.audience,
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
    const rows = await db.all(
        `SELECT v.*, trim(coalesce(c.first_name, '') || ' ' || coalesce(c.last_name, '')) AS created_by_name, ${COUNTS_SQL}
           FROM learn_vouchers v LEFT JOIN users c ON c.id = v.created_by
          WHERE ($1 = '' OR upper(v.code) LIKE '%' || upper($1) || '%' OR v.name ILIKE '%' || $1 || '%')
          ORDER BY v.created_at DESC LIMIT 300`, [String(q || '').trim().slice(0, 40)]);
    const list = rows.map((v) => voucherOut(v, v));
    return state === 'all' ? list : list.filter((v) => (state === 'active' ? v.state === 'active' || v.state === 'scheduled' : v.state === state));
}

async function voucherDetail(db, id) {
    const v = await db.get(
        `SELECT v.*, trim(coalesce(c.first_name, '') || ' ' || coalesce(c.last_name, '')) AS created_by_name, ${COUNTS_SQL}
           FROM learn_vouchers v LEFT JOIN users c ON c.id = v.created_by WHERE v.id = $1`, [id]);
    if (!v) throw new OfferError(404, 'NOT_FOUND', 'This offer no longer exists.');
    const [people, uses] = await Promise.all([
        db.all(
            `SELECT u.id, u.first_name, u.last_name, u.email, u.role, p.added_at, p.emailed_at,
                    (SELECT count(*) FROM learn_voucher_uses x WHERE x.voucher_id = p.voucher_id AND x.user_id = u.id AND x.status = 'used')::int AS used
               FROM learn_voucher_people p JOIN users u ON u.id = p.user_id
              WHERE p.voucher_id = $1 ORDER BY p.added_at DESC LIMIT 500`, [id]),
        db.all(
            `SELECT x.id, x.user_id, u.first_name, u.last_name, u.email, x.offer_code, x.provider, x.amount_before, x.discount, x.amount_after,
                    CASE WHEN x.status = 'reserved' AND x.expires_at <= now() THEN 'released' ELSE x.status END AS status,
                    x.over_limit, x.created_at, x.used_at
               FROM learn_voucher_uses x JOIN users u ON u.id = x.user_id
              WHERE x.voucher_id = $1 ORDER BY x.created_at DESC LIMIT 200`, [id]),
    ]);
    return {
        ...voucherOut(v, v),
        recipients: people.map((p) => ({ id: p.id, name: nameOf(p) || p.email, email: p.email, role: p.role, added_at: p.added_at, emailed_at: p.emailed_at, used: p.used })),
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

/** What this person holds, as one word for the pages: free | standard | exam | premium. */
function holdingWord(h) {
    if (h.courses && h.exam) return 'premium';
    if (h.courses) return 'standard';
    if (h.exam) return 'exam';
    return 'free';
}

/**
 * What a gift does for one person (nothing is written):
 *   { outcome: 'granted'|'extended', parts: [{ tier, from }], credits } or { outcome: 'skipped', reason }
 */
function planFor(user, h, gift, now = new Date()) {
    if (!user.is_active) return { outcome: 'skipped', reason: 'inactive' };
    if (access.STAFF.has(user.role)) return { outcome: 'skipped', reason: 'staff' };
    if (!GIFT_ROLES.includes(user.role)) return { outcome: 'skipped', reason: 'role' };
    if (user.organization_id) return { outcome: 'skipped', reason: 'company' };
    const exam = Number(gift.ee_credits) > 0 || Number(gift.eo_credits) > 0;
    if (!h.courses && !h.exam) {
        const tier = PLAN_TIERS.includes(gift.free_plan) ? gift.free_plan : 'premium';
        return { outcome: 'granted', parts: [{ tier, from: now }], credits: exam && tier !== 'standard' };
    }
    let want;
    if (h.courses && h.exam) want = gift.premium_scope === 'courses' ? ['courses'] : gift.premium_scope === 'exam' ? ['exam'] : ['courses', 'exam'];
    else want = h.courses ? ['courses'] : ['exam'];
    const open = want.filter((w) => h[w].end);
    if (!open.length) return { outcome: 'skipped', reason: 'no_end' };
    const later = (d) => (d > now ? d : now);
    let parts;
    if (open.length === 2 && h.courses.end.getTime() === h.exam.end.getTime()) parts = [{ tier: 'premium', from: later(h.courses.end) }];
    else parts = open.map((w) => ({ tier: w === 'courses' ? 'standard' : 'exam', from: later(h[w].end) }));
    return { outcome: 'extended', parts, credits: exam && parts.some((p) => p.tier !== 'standard'), before: new Date(Math.max(...open.map((w) => h[w].end.getTime()))) };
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
    return {
        name,
        message: cleanText(g.message, 1000) || null,
        days,
        audience,
        free_plan: PLAN_TIERS.includes(g.free_plan) ? g.free_plan : 'premium',
        premium_scope: SCOPES.includes(g.premium_scope) ? g.premium_scope : 'both',
        ee_credits: ee,
        eo_credits: eo,
        send_email: g.send_email !== false,
        people: g.people,
    };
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

const ADD_DAYS = (from, days) => new Date(from.getTime() + days * 864e5);

/** What a gift would do, before it is sent: the counts, and each person when they were chosen by name. */
async function previewGift(db, body) {
    if (!(await ready(db))) throw new OfferError(503, 'NOT_READY', 'Run the special offers migration first (backend/database/run-special-offers-migration.js).');
    const gift = cleanGift(body);
    const people = await giftPeople(db, gift);
    const lic = await licensesOf(db, people.map((p) => p.id));
    const counts = { total: people.length, granted: 0, extended: 0, skipped: 0, by_plan: { free: 0, standard: 0, exam: 0, premium: 0 }, skipped_by: {} };
    const now = new Date();
    const list = [];
    for (const u of people) {
        const h = halvesOf(lic.get(u.id) || []);
        const plan = planFor(u, h, gift, now);
        counts[plan.outcome] += 1;
        counts.by_plan[holdingWord(h)] += 1;
        if (plan.outcome === 'skipped') counts.skipped_by[plan.reason] = (counts.skipped_by[plan.reason] || 0) + 1;
        if (list.length < 200) {
            list.push({
                id: u.id,
                name: nameOf(u) || u.email,
                email: u.email,
                role: u.role,
                plan: holdingWord(h),
                outcome: plan.outcome,
                reason: plan.reason || null,
                tiers: plan.parts ? plan.parts.map((p) => p.tier) : [],
                until: plan.parts ? new Date(Math.max(...plan.parts.map((p) => ADD_DAYS(p.from, gift.days).getTime()))).toISOString() : null,
            });
        }
    }
    return { counts, people: list };
}

async function createGift(db, { actorId, body }) {
    if (!(await ready(db))) throw new OfferError(503, 'NOT_READY', 'Run the special offers migration first (backend/database/run-special-offers-migration.js).');
    const gift = cleanGift(body);
    const people = await giftPeople(db, gift);
    if (!people.length) throw new OfferError(400, 'NOBODY', 'Nobody is in this group today.');
    const row = await db.get(
        `INSERT INTO learn_gifts (name, message, days, audience, free_plan, premium_scope, ee_credits, eo_credits, send_email, people_count, created_by)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11) RETURNING *`,
        [gift.name, gift.message, gift.days, gift.audience, gift.free_plan, gift.premium_scope, gift.ee_credits, gift.eo_credits, gift.send_email, people.length, actorId]);
    await db.run(
        'INSERT INTO learn_gift_grants (gift_id, user_id) SELECT $1, unnest($2::int[]) ON CONFLICT DO NOTHING',
        [row.id, people.map((p) => p.id)]);
    await access.logAccess(db, { actorId, action: 'gift_sent', detail: { gift: row.id, days: gift.days, audience: gift.audience, people: people.length, free_plan: gift.free_plan, premium_scope: gift.premium_scope, ee: gift.ee_credits, eo: gift.eo_credits } });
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
        const plan = planFor(u, halvesOf(lic.get(userId) || []), gift, dbNow);
        if (plan.outcome === 'skipped') {
            await db.run("UPDATE learn_gift_grants SET outcome = 'skipped', skip_reason = $3, handled_at = now() WHERE gift_id = $1 AND user_id = $2", [gift.id, userId, plan.reason]);
            return { user: u, plan };
        }
        const written = [];
        for (const part of plan.parts) {
            const start = part.from > dbNow ? part.from : dbNow;
            const end = ADD_DAYS(start, gift.days);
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
        const after = new Date(Math.max(...written.map((l) => new Date(l.ends_at).getTime())));
        await db.run(
            `UPDATE learn_gift_grants SET outcome = $3, tiers = $4, ends_before = $5, ends_after = $6, ee_credits = $7, eo_credits = $8, handled_at = now()
              WHERE gift_id = $1 AND user_id = $2`,
            [gift.id, userId, plan.outcome, written.map((l) => l.tier), plan.before ? plan.before.toISOString() : null, after.toISOString(), ee, eo]);
        await access.logAccess(db, { userId, actorId, action: 'gift_days', detail: { gift: gift.id, days: gift.days, outcome: plan.outcome, tiers: written.map((l) => l.tier), licenses: written.map((l) => l.id), ends_at: after.toISOString(), ee, eo } });
        learnEvents.notifyUser(userId, 'premium_granted');
        return { user: u, plan, written, ee, eo };
    });
}

async function giftEmail(db, gift, done) {
    const { user: u, plan, written, ee, eo } = done;
    const lang = langOf(u);
    const credits = ee || eo ? creditsLabel(ee, eo, lang) : '';
    let mail;
    if (plan.outcome === 'granted') {
        const tier = written[0].tier;
        mail = templates.freeAccess({
            lang,
            name: u.first_name,
            title: gift.name,
            message: gift.message,
            days: gift.days,
            planLabel: planName(tier, lang),
            includes: PLAN_INCLUDES[tier][lang],
            untilLabel: dateLabel(written[0].ends_at, lang, u.timezone),
            credits,
            startUrl: `${siteBase()}${lang === 'fr' ? '/fr/apprendre/' : '/learn/'}`,
        });
    } else {
        mail = templates.extension({
            lang,
            name: u.first_name,
            title: gift.name,
            message: gift.message,
            days: gift.days,
            lines: written.map((l) => ({ label: PART_LABEL[l.tier][lang], untilLabel: dateLabel(l.ends_at, lang, u.timezone) })),
            credits,
            accountUrl: `${siteBase()}${lang === 'fr' ? '/fr/apprendre/abonnement/' : '/learn/subscription/'}`,
        });
    }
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
                            [PLAN_TIERS.map((t) => `gift:${giftId}:${uid}:${t}`)]).catch(() => null);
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
    days: Number(g.days),
    audience: g.audience,
    free_plan: g.free_plan,
    premium_scope: g.premium_scope,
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
    const lines = await db.all(
        `SELECT x.user_id, u.first_name, u.last_name, u.email, x.outcome, x.tiers, x.ends_before, x.ends_after, x.ee_credits, x.eo_credits, x.skip_reason, x.handled_at, x.emailed_at
           FROM learn_gift_grants x JOIN users u ON u.id = x.user_id
          WHERE x.gift_id = $1 ORDER BY x.id LIMIT 1000`, [id]);
    return {
        ...giftOut(g),
        people: lines.map((x) => ({
            id: x.user_id, name: nameOf(x) || x.email, email: x.email, outcome: x.outcome, tiers: x.tiers || [],
            ends_before: x.ends_before, ends_after: x.ends_after, ee_credits: Number(x.ee_credits), eo_credits: Number(x.eo_credits),
            reason: x.skip_reason, handled_at: x.handled_at, emailed_at: x.emailed_at,
        })),
    };
}

// ── Administrators: people to choose, and the summary ──
async function searchPeople(db, q) {
    const term = String(q || '').trim().slice(0, 80);
    const rows = await db.all(
        `SELECT u.id, u.first_name, u.last_name, u.email, u.role FROM users u
          WHERE u.is_active = true AND u.role = ANY($2::text[]) AND u.organization_id IS NULL
            AND ($1 = '' OR u.email ILIKE '%' || $1 || '%' OR (coalesce(u.first_name, '') || ' ' || coalesce(u.last_name, '')) ILIKE '%' || $1 || '%')
          ORDER BY u.first_name, u.last_name, u.id LIMIT 30`, [term, GIFT_ROLES]);
    const lic = await licensesOf(db, rows.map((r) => r.id));
    return rows.map((r) => {
        const h = halvesOf(lic.get(r.id) || []);
        const ends = [h.courses?.end, h.exam?.end].filter(Boolean).map((d) => d.getTime());
        return {
            id: r.id, name: nameOf(r) || r.email, email: r.email, role: r.role, plan: holdingWord(h),
            until: ends.length ? new Date(Math.max(...ends)).toISOString() : null,
            no_end: !!((h.courses && !h.courses.end) || (h.exam && !h.exam.end)),
        };
    });
}

async function summary(db) {
    const row = await db.get(
        `SELECT (SELECT count(*) FROM learn_vouchers WHERE status = 'active' AND (ends_at IS NULL OR ends_at > now()))::int AS active_vouchers,
                (SELECT count(*) FROM learn_voucher_uses WHERE status = 'used')::int AS uses,
                (SELECT COALESCE(sum(discount), 0) FROM learn_voucher_uses WHERE status = 'used')::bigint AS discount_total,
                (SELECT count(*) FROM learn_gift_grants WHERE outcome IN ('granted', 'extended'))::int AS gifted_people,
                (SELECT count(*) FROM learn_gifts WHERE status = 'sending')::int AS gifts_sending`);
    const offers = await db.all("SELECT code, name_en, name_fr, plan_tier, amount, currency, recurring, active FROM learn_offers ORDER BY sort, id");
    return {
        active_vouchers: Number(row.active_vouchers) || 0,
        uses: Number(row.uses) || 0,
        discount_total: Number(row.discount_total) || 0,
        gifted_people: Number(row.gifted_people) || 0,
        gifts_sending: Number(row.gifts_sending) || 0,
        polar: polar.config().enabled ? { mode: polar.config().mode } : null,
        plans: offers.map((o) => ({
            code: o.code, name: { en: o.name_en, fr: o.name_fr }, tier: o.plan_tier || 'premium',
            amount: Number(o.amount), currency: o.currency, recurring: !!o.recurring, active: !!o.active,
        })),
    };
}

module.exports = {
    OfferError, ready, normCode, quote, reserve, adjustHeld, release, claimUse, myVouchers, polarDiscountFor,
    createVoucher, updateVoucher, addVoucherPeople, removeVoucherPerson, queueVoucherEmails, listVouchers, voucherDetail,
    previewGift, createGift, listGifts, giftDetail, resumeGifts, searchPeople, summary,
    // for the tests
    priceWith, planFor, halvesOf, stateOf,
};
