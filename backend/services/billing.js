/**
 * Paying for Premium online (Paystack).
 *
 * How a payment becomes Premium, and why it is safe:
 *  1. checkout: the server creates the payment (our random reference, the
 *     price of the chosen offer from the database: the website only names the
 *     offer) and asks Paystack for a checkout page.
 *  2. The person pays on Paystack's own page (no card ever reaches us).
 *  3. Paystack calls back twice: the browser returns to /callback, and the
 *     signed webhook arrives. Neither is believed as such: both only trigger
 *     fulfil(), which asks Paystack's API (with our secret key) what really
 *     happened, and checks the status, the reference, the exact amount, the
 *     currency and the account.
 *  4. Premium is a license whose external_ref is the payment reference; the
 *     database refuses a second one, so a payment reported ten times grants
 *     Premium once.
 *  5. A refund or a dispute ends the Premium that payment gave.
 *
 * Two payment companies can serve the checkout, one at a time: the one an
 * administrator chose (Online courses → Configuration → Plans & pricing), else LEARN_PAYMENT_PROVIDER,
 * else Paystack. The rules above are the same for both; with Polar, step 3
 * asks Polar's API about the checkout and its order, and Polar (the seller of
 * record) sends the receipt. A payment keeps the company it was started with,
 * so changing the company never strands a payment on its way.
 *
 * With Polar, our catalog stays the only place where plans and prices are
 * decided: Polar's products are a copy, corrected after each change an
 * administrator makes and again before every checkout opens.
 */
const crypto = require('crypto');
const paystack = require('./paystack');
const polar = require('./polar');
const fxRate = require('./fxRate');
const invoicePdf = require('./invoicePdf');
const access = require('./learnAccess');
const creditRenewals = require('./creditRenewalService');
const offers = require('./learnOffers');
const { getExamSalesEnabled, isFreeForAll } = require('./learnMode');
const { maskEmail } = require('./emailIdentity');
const { paymentInvoice } = require('../emails/templates/learnInvoice');
const { sendEmail } = require('../emails/brevoService');
const { MAIL_LANG } = require('../emails/language');
const { hasColumn } = require('./schemaFeatures');

const CURRENCIES = ['NGN', 'GHS', 'ZAR', 'KES', 'USD', 'XOF', 'EGP', 'RWF'];
const COMPANY_ROLES = new Set(['candidate', 'org_admin']);
const PLAN_TIERS = ['standard', 'exam', 'premium'];
const BILLING_PERIODS = ['monthly', 'quarterly', 'semiannual', 'yearly'];
const PERIOD_DAYS = { monthly: 30, quarterly: 90, semiannual: 180, yearly: 365 };
const CANONICAL_PLAN_CODES = [
    'standard-monthly', 'standard-quarterly', 'standard-semiannual', 'standard-yearly',
    'exam-monthly', 'exam-quarterly', 'exam-semiannual', 'exam-yearly',
    'premium-monthly', 'premium-quarterly', 'premium-semiannual', 'premium-yearly',
];
const PLAN_SETTINGS_KEYS = [
    'plan_currency', 'plan_quarterly_discount', 'plan_semiannual_discount', 'plan_yearly_discount',
    'plan_premium_ai_credits', 'plan_premium_ee_credits', 'plan_premium_eo_credits',
    'plan_special_standard', 'plan_special_exam', 'plan_special_premium',
];

/**
 * A plan's price shown as a special offer (the administrator ticks it on the plan prices):
 * the last day of the offer, YYYY-MM-DD, kept in learn_settings (plan_special_<tier>; empty =
 * no offer). It ends at the close of that day, UTC; past that day nothing shows it any more.
 * Only the label: the price itself is the one set for the plan.
 */
const SPECIAL_DAY_RE = /^\d{4}-\d{2}-\d{2}$/;
const specialEndOf = (day) => {
    if (!SPECIAL_DAY_RE.test(String(day || ''))) return null;
    const end = new Date(`${day}T23:59:59.999Z`);
    return Number.isNaN(end.getTime()) || end.toISOString().slice(0, 10) !== day ? null : end;
};
function specialOf(value, { forAdmin = false } = {}) {
    const day = String(value || '').trim();
    const end = specialEndOf(day);
    if (!end) return null;
    const active = end.getTime() > Date.now();
    if (!active && !forAdmin) return null;
    return { ends_on: day, ends_at: end.toISOString(), ...(forAdmin ? { active } : {}) };
}
const DEFAULT_PLAN_CONFIG = {
    currency: 'USD',
    discounts: { quarterly: 10, semiannual: 15, yearly: 20 },
    premium_ai_credits: 30,
    premium_ee_credits: 30,
    premium_eo_credits: 30,
    standard: { active: true, monthly: 999, quarterly: 2697, semiannual: 5095, yearly: 9590 },
    exam: {
        active: true,
        monthly: { amount: 1299, ee_credits: 15, eo_credits: 15, active: true },
        quarterly: { amount: 3507, ee_credits: 35, eo_credits: 35, active: false },
        semiannual: { amount: 6625, ee_credits: 60, eo_credits: 60, active: true },
        yearly: { amount: 12470, ee_credits: 120, eo_credits: 120, active: true },
    },
    premium: { active: true, monthly: 1499, quarterly: 4047, semiannual: 7645, yearly: 14390 },
};
const CANONICAL_COPY = {
    standard: {
        en: {
            name: {
                monthly: 'Standard · Monthly',
                quarterly: 'Standard · 3 Months',
                semiannual: 'Standard · 6 Months',
                yearly: 'Standard · Yearly',
            },
            desc: 'Full access to all 844+ guided French courses (A1-C2), practice & listening labs, studio dictations and certificates.',
        },
        fr: {
            name: {
                monthly: 'Standard · Mensuel',
                quarterly: 'Standard · 3 mois',
                semiannual: 'Standard · 6 mois',
                yearly: 'Standard · Annuel',
            },
            desc: 'Accès complet aux 844+ cours de français (A1-C2), ateliers d’écoute, dictées studio et certificats.',
        },
        sortBase: 10,
    },
    exam: {
        en: {
            name: {
                monthly: 'Exam Simulator · 1 Month',
                quarterly: 'Exam Simulator · 3 Months',
                semiannual: 'Exam Simulator · 6 Months',
                yearly: 'Exam Simulator · 12 Months',
            },
            desc: 'Exam Simulator Portal access (CE & CO series + configured EE & EO AI credits). Courses not included.',
        },
        fr: {
            name: {
                monthly: 'Simulateur d’examen · 1 mois',
                quarterly: 'Simulateur d’examen · 3 mois',
                semiannual: 'Simulateur d’examen · 6 mois',
                yearly: 'Simulateur d’examen · 12 mois',
            },
            desc: 'Accès au portail Simulateur TCF (séries CE & CO + crédits IA EE & EO). Cours non inclus.',
        },
        sortBase: 60,
    },
    premium: {
        en: {
            name: {
                monthly: 'Premium · Monthly',
                quarterly: 'Premium · 3 Months',
                semiannual: 'Premium · 6 Months',
                yearly: 'Premium · Yearly',
            },
            desc: 'All Standard courses plus TCF Exam Simulator Portal access and monthly renewing EE & EO AI credits.',
        },
        fr: {
            name: {
                monthly: 'Premium · Mensuel',
                quarterly: 'Premium · 3 mois',
                semiannual: 'Premium · 6 mois',
                yearly: 'Premium · Annuel',
            },
            desc: 'Tous les cours Standard plus Simulateur d’examen TCF et crédits IA EE & EO renouvelés chaque mois.',
        },
        sortBase: 110,
    },
};

const siteBase = () => String(process.env.LEARN_SITE_URL || process.env.FRONTEND_URL || '').trim().replace(/\/+$/, '');
/**
 * This API's public address (API_PUBLIC_URL), always complete: the payment companies send the
 * buyer back to it, and Polar refuses to open its page for an address without "https://…".
 * A server where the setting is missing or unreadable uses the live address.
 */
function apiBase() {
    const raw = String(process.env.API_PUBLIC_URL || '').trim().replace(/\/+$/, '').replace(/\/api$/, '');
    if (raw) {
        try {
            const u = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`);
            if (u.hostname === 'localhost' || u.hostname.includes('.')) return `${u.origin}${u.pathname}`.replace(/\/+$/, '');
        } catch { /* unreadable: as if it were missing */ }
    }
    return process.env.NODE_ENV === 'production' ? 'https://api.learnfrenchwithnatives.com' : `http://localhost:${process.env.PORT || 5000}`;
}
const ACCOUNT_PAGE = { en: '/learn/account/', fr: '/fr/apprendre/compte/' };
const SUBSCRIPTION_PAGE = { en: '/learn/subscription/', fr: '/fr/apprendre/abonnement/' };
const accountUrl = (lang, query) => `${siteBase()}${ACCOUNT_PAGE[lang === 'fr' ? 'fr' : 'en']}${query ? `?${query}` : ''}`;
const subscriptionUrl = (lang, query) => `${siteBase()}${SUBSCRIPTION_PAGE[lang === 'fr' ? 'fr' : 'en']}${query ? `?${query}` : ''}`;
const sha256 = (b) => crypto.createHash('sha256').update(b).digest('hex');

class BillingError extends Error {
    constructor(status, code, message) { super(message); this.status = status; this.code = code; }
}

let planSchemaReady = false;
/** Ensures migration 034 & 045 columns, constraints & credit schedule tables exist (idempotent, memoized once applied). */
async function ensurePlanSchema(db) {
    if (planSchemaReady) return true;
    try {
        const hasOffers = await db.get("SELECT 1 AS ok FROM information_schema.tables WHERE table_schema = 'public' AND table_name = 'learn_offers'");
        if (!hasOffers) return false;
        const [eeCol, schedTbl] = await Promise.all([
            db.get("SELECT 1 AS ok FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'learn_offers' AND column_name = 'ee_credits'"),
            db.get("SELECT 1 AS ok FROM information_schema.tables WHERE table_schema = 'public' AND table_name = 'learn_credit_schedules'"),
        ]);
        if (!eeCol || !schedTbl) {
            await db.run(`
                ALTER TABLE learn_licenses DROP CONSTRAINT IF EXISTS learn_licenses_tier_check;
                ALTER TABLE learn_licenses ADD CONSTRAINT learn_licenses_tier_check CHECK (tier IN ('standard', 'exam', 'premium'));
                ALTER TABLE learn_offers
                    ADD COLUMN IF NOT EXISTS plan_tier VARCHAR(20) NOT NULL DEFAULT 'premium',
                    ADD COLUMN IF NOT EXISTS billing_period VARCHAR(20),
                    ADD COLUMN IF NOT EXISTS discount_pct SMALLINT NOT NULL DEFAULT 0,
                    ADD COLUMN IF NOT EXISTS ee_credits INTEGER NOT NULL DEFAULT 0,
                    ADD COLUMN IF NOT EXISTS eo_credits INTEGER NOT NULL DEFAULT 0;
                ALTER TABLE learn_offers DROP CONSTRAINT IF EXISTS learn_offers_plan_tier_check;
                ALTER TABLE learn_offers ADD CONSTRAINT learn_offers_plan_tier_check CHECK (plan_tier IN ('standard', 'exam', 'premium'));
                ALTER TABLE learn_offers DROP CONSTRAINT IF EXISTS learn_offers_billing_period_check;
                ALTER TABLE learn_offers ADD CONSTRAINT learn_offers_billing_period_check CHECK (billing_period IS NULL OR billing_period IN ('monthly', 'quarterly', 'semiannual', 'yearly'));
                ALTER TABLE learn_offers DROP CONSTRAINT IF EXISTS learn_offers_discount_pct_check;
                ALTER TABLE learn_offers ADD CONSTRAINT learn_offers_discount_pct_check CHECK (discount_pct BETWEEN 0 AND 95);
                ALTER TABLE learn_offers DROP CONSTRAINT IF EXISTS learn_offers_ee_credits_check;
                ALTER TABLE learn_offers ADD CONSTRAINT learn_offers_ee_credits_check CHECK (ee_credits BETWEEN 0 AND 9999);
                ALTER TABLE learn_offers DROP CONSTRAINT IF EXISTS learn_offers_eo_credits_check;
                ALTER TABLE learn_offers ADD CONSTRAINT learn_offers_eo_credits_check CHECK (eo_credits BETWEEN 0 AND 9999);
                CREATE TABLE IF NOT EXISTS learn_credit_schedules (
                    id SERIAL PRIMARY KEY,
                    license_id INTEGER NOT NULL UNIQUE REFERENCES learn_licenses(id) ON DELETE CASCADE,
                    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
                    tier VARCHAR(20) NOT NULL CHECK (tier IN ('exam', 'premium')),
                    grant_mode VARCHAR(20) NOT NULL CHECK (grant_mode IN ('upfront', 'monthly_drip')),
                    ee_per_cycle INTEGER NOT NULL DEFAULT 0 CHECK (ee_per_cycle BETWEEN 0 AND 9999),
                    eo_per_cycle INTEGER NOT NULL DEFAULT 0 CHECK (eo_per_cycle BETWEEN 0 AND 9999),
                    cycle_days SMALLINT NOT NULL DEFAULT 30 CHECK (cycle_days BETWEEN 1 AND 3660),
                    total_cycles INTEGER NOT NULL DEFAULT 1 CHECK (total_cycles BETWEEN 1 AND 120),
                    cycles_granted INTEGER NOT NULL DEFAULT 0 CHECK (cycles_granted >= 0),
                    starts_at TIMESTAMPTZ NOT NULL DEFAULT now(),
                    last_granted_at TIMESTAMPTZ,
                    next_grant_at TIMESTAMPTZ,
                    expires_at TIMESTAMPTZ,
                    status VARCHAR(20) NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'completed', 'revoked')),
                    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
                    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
                );
                CREATE INDEX IF NOT EXISTS idx_learn_credit_schedules_due ON learn_credit_schedules (next_grant_at) WHERE status = 'active' AND next_grant_at IS NOT NULL;
                CREATE INDEX IF NOT EXISTS idx_learn_credit_schedules_user ON learn_credit_schedules (user_id, status, created_at DESC);
                CREATE TABLE IF NOT EXISTS learn_settings (
                    key VARCHAR(40) PRIMARY KEY,
                    value VARCHAR(200) NOT NULL,
                    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
                    updated_by INTEGER REFERENCES users(id) ON DELETE SET NULL
                );
            `);
        }
        planSchemaReady = true;
        return true;
    } catch (err) {
        console.warn('[billing] ensurePlanSchema skipped:', err.message);
        return false;
    }
}

// ── The payment company in use ──
// Chosen by an administrator and kept in learn_settings ('payment_provider').
// Until one chooses: LEARN_PAYMENT_PROVIDER, else Paystack. Read on every
// request (kept one second in memory, and set at once when it is changed in
// this process), like the courses' mode.
const PROVIDERS = ['paystack', 'polar'];
const PROVIDER_TTL = 1000;
const envProvider = () => {
    const v = String(process.env.LEARN_PAYMENT_PROVIDER || '').trim().toLowerCase();
    return PROVIDERS.includes(v) ? v : null;
};
let providerCache = { value: null, source: null, at: 0 };

/** 'paystack' or 'polar'. Pass { fresh: true } to read the database again now. */
async function activeProvider(db, { fresh = false } = {}) {
    if (!fresh && providerCache.value && Date.now() - providerCache.at < PROVIDER_TTL) return providerCache.value;
    let value = envProvider();
    let source = value ? 'env' : 'default';
    value = value || 'paystack';
    try {
        const row = db ? await db.get("SELECT value FROM learn_settings WHERE key = 'payment_provider'") : null;
        if (row && PROVIDERS.includes(row.value)) { value = row.value; source = 'admin'; }
    } catch {
        // The setting could not be read (no table yet, or the database is busy):
        // what was known a moment ago is kept rather than changing company by accident.
        if (providerCache.value) {
            providerCache = { ...providerCache, at: Date.now() };
            return providerCache.value;
        }
    }
    providerCache = { value, source, at: Date.now() };
    return value;
}

/** What each payment company still needs before it can serve the checkout. */
async function providerStatus(db) {
    const ps = paystack.config();
    const pc = polar.config();
    const schemaReady = await polarSchemaReady(db);
    const polarMissing = [];
    if (pc.sandboxRefused) polarMissing.push('sandbox_on_live_server');
    else if (!pc.enabled) polarMissing.push('api_key');
    if (!pc.webhookReady) polarMissing.push('webhook_secret');
    if (!schemaReady) polarMissing.push('migration_048');
    return {
        paystack: { ready: !!ps.enabled, mode: ps.mode, missing: ps.enabled ? [] : ['api_key'] },
        polar: { ready: polarMissing.length === 0, mode: pc.mode, missing: polarMissing, webhook_ready: pc.webhookReady, schema_ready: schemaReady },
    };
}

/** The company in use, who chose it and when ('admin'), or where the default comes from ('env' | 'default'). */
async function providerInfo(db) {
    const provider = await activeProvider(db, { fresh: true });
    let row = null;
    try {
        row = await db.get(
            `SELECT s.updated_at, u.first_name || ' ' || u.last_name AS by
               FROM learn_settings s LEFT JOIN users u ON u.id = s.updated_by
              WHERE s.key = 'payment_provider'`);
    } catch { /* no table yet */ }
    return {
        provider,
        source: providerCache.source || 'default',
        updated_at: providerCache.source === 'admin' ? row?.updated_at || null : null,
        updated_by: providerCache.source === 'admin' ? row?.by || null : null,
    };
}

const MISSING_TEXT = {
    paystack: { api_key: 'the Paystack secret key (PAYSTACK_SECRET_KEY) is not set on the server' },
    polar: {
        api_key: 'the Polar access key (POLAR_API_KEY) is not set on the server',
        webhook_secret: 'the Polar webhook secret (POLAR_WEBHOOK_SECRET) is not set on the server',
        migration_048: 'database migration 048 has not been run',
        sandbox_on_live_server: 'the Polar sandbox (POLAR_ENV=sandbox) is refused on the live server',
    },
};

/**
 * An administrator chooses the payment company. Refused while that company is
 * not ready (key, webhook secret, migration): the checkout would only break.
 * Payments already started with the other company still complete.
 */
async function setProvider(db, which, actorId) {
    if (!PROVIDERS.includes(which)) throw new BillingError(400, 'BAD_PROVIDER', 'Choose Paystack or Polar.');
    const status = await providerStatus(db);
    if (!status[which].ready) {
        const why = status[which].missing.map(m => MISSING_TEXT[which][m] || m).join('; ');
        throw new BillingError(409, 'PROVIDER_NOT_READY', `${which === 'polar' ? 'Polar' : 'Paystack'} cannot be activated yet: ${why}.`);
    }
    if (!(await ensurePlanSchema(db))) throw new BillingError(503, 'NOT_READY', 'The payment settings cannot be saved yet.');
    const before = await activeProvider(db, { fresh: true });
    await db.run(
        `INSERT INTO learn_settings (key, value, updated_by) VALUES ('payment_provider', $1, $2)
         ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = now(), updated_by = EXCLUDED.updated_by`,
        [which, actorId]);
    providerCache = { value: which, source: 'admin', at: Date.now() };
    if (before !== which) await access.logAccess(db, { actorId, action: 'payment_provider', detail: { from: before, to: which } });
    // Open pages read the prices again, and with them the company that takes the payment.
    const learnMode = require('./learnMode');
    require('./learnEvents').broadcastMode(await learnMode.getMode(db, { fresh: true }), new Date().toISOString(), await learnMode.getExamSalesEnabled(db, { fresh: true }));
    if (which === 'polar') queuePolarSync(db, 'provider');
    return which;
}

let polarSchemaOk = false;
/** Migration 048 (where a Polar checkout and its order are kept) has been run. */
async function polarSchemaReady(db) {
    if (polarSchemaOk) return true;
    const c = await db.get("SELECT 1 AS ok FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'learn_payments' AND column_name = 'provider_order_id'").catch(() => null);
    polarSchemaOk = !!c;
    return polarSchemaOk;
}

/** Payments are possible: the payment company configured and its migrations applied. (Available in free-courses mode for Exam Simulator & Premium.) */
async function enabled(db) {
    const which = await activeProvider(db);
    if (!(which === 'polar' ? polar.config().enabled : paystack.config().enabled)) return false;
    const t = await db.get("SELECT 1 AS ok FROM information_schema.tables WHERE table_schema = 'public' AND table_name = 'learn_offers'").catch(() => null);
    if (!t) return false;
    return which === 'polar' ? polarSchemaReady(db) : true;
}

/** The currencies the checkout can charge: Polar charges our US dollar prices as they are. */
const chargeCurrencies = async (db) => ((await activeProvider(db)) === 'polar' ? ['USD'] : paystack.supportedCurrencies().catch(() => []));

// One payment at a time per person: two payments arriving together still
// queue their Premium periods one after the other. (The API runs as one process.)
const locks = new Map();
async function withUserLock(userId, fn) {
    const prev = locks.get(userId) || Promise.resolve();
    let release;
    const mine = new Promise(r => { release = r; });
    const chain = prev.then(() => mine);
    locks.set(userId, chain);
    await prev;
    try { return await fn(); } finally {
        release();
        if (locks.get(userId) === chain) locks.delete(userId);
    }
}

// ── Offers ──
const publicOffer = (o, chargePreview = null) => ({
    code: o.code,
    name: { en: o.name_en, fr: o.name_fr },
    description: { en: o.description_en || '', fr: o.description_fr || '' },
    plan_tier: PLAN_TIERS.includes(o.plan_tier) ? o.plan_tier : 'premium',
    billing_period: BILLING_PERIODS.includes(o.billing_period) ? o.billing_period : null,
    discount_pct: Number(o.discount_pct || 0),
    ee_credits: Number(o.ee_credits || 0),
    eo_credits: Number(o.eo_credits || 0),
    days: o.days,
    amount: Number(o.amount),
    currency: o.currency,
    recurring: !!o.recurring,
    ...(chargePreview?.converted ? {
        charge: {
            amount: chargePreview.chargeAmount,
            currency: chargePreview.chargeCurrency,
            fx_rate: chargePreview.fxRate,
        },
    } : {}),
});
const activeOffers = async (db, { coursesFree = false, examSalesEnabled = true } = {}) => {
    await ensurePlanSchema(db);
    if (coursesFree && !examSalesEnabled) return [];
    const hasCanonical = await db.get(
        'SELECT 1 AS ok FROM learn_offers WHERE code = ANY($1::text[]) LIMIT 1',
        [CANONICAL_PLAN_CODES],
    );
    const filters = [];
    if (coursesFree) {
        filters.push("COALESCE(plan_tier, 'premium') <> 'standard'");
        filters.push("COALESCE(plan_tier, 'premium') <> 'premium'");
    }
    if (!examSalesEnabled) {
        filters.push("COALESCE(plan_tier, 'premium') <> 'exam'");
    }
    const extraWhere = filters.length ? ` AND ${filters.join(' AND ')}` : '';
    if (hasCanonical) {
        return db.all(
            `SELECT * FROM learn_offers WHERE active AND code = ANY($1::text[])${extraWhere} ORDER BY sort, amount`,
            [CANONICAL_PLAN_CODES],
        );
    }
    return db.all(`SELECT * FROM learn_offers WHERE active${extraWhere} ORDER BY sort, amount`);
};

/** Reads the structured 4-tier x 4-period plan catalog from learn_settings + learn_offers (with sensible defaults). */
async function getPlanCatalog(db, { includeInactive = false, withCharge = false } = {}) {
    const schemaOk = await ensurePlanSchema(db);
    const settingsMap = {};
    try {
        const sRows = await db.all('SELECT key, value FROM learn_settings WHERE key = ANY($1::text[])', [PLAN_SETTINGS_KEYS]);
        for (const r of sRows) settingsMap[r.key] = r.value;
    } catch { /* learn_settings not created yet */ }

    const rawCurrency = String(settingsMap.plan_currency || DEFAULT_PLAN_CONFIG.currency).toUpperCase();
    const defaultCurrency = CURRENCIES.includes(rawCurrency) ? rawCurrency : DEFAULT_PLAN_CONFIG.currency;
    const parseClamp = (v, fallback, min, max) => {
        if (v === undefined || v === null || v === '') return fallback;
        const n = Number(v);
        return Number.isInteger(n) && n >= min && n <= max ? n : fallback;
    };
    const discounts = {
        quarterly: parseClamp(settingsMap.plan_quarterly_discount, DEFAULT_PLAN_CONFIG.discounts.quarterly, 0, 80),
        semiannual: parseClamp(settingsMap.plan_semiannual_discount, DEFAULT_PLAN_CONFIG.discounts.semiannual, 0, 80),
        yearly: parseClamp(settingsMap.plan_yearly_discount, DEFAULT_PLAN_CONFIG.discounts.yearly, 0, 80),
    };
    const legacyAiCredits = parseClamp(settingsMap.plan_premium_ai_credits, DEFAULT_PLAN_CONFIG.premium_ai_credits, 0, 9999);
    const premium_ee_credits = parseClamp(settingsMap.plan_premium_ee_credits, legacyAiCredits, 0, 9999);
    const premium_eo_credits = parseClamp(settingsMap.plan_premium_eo_credits, legacyAiCredits, 0, 9999);
    const premium_ai_credits = Math.max(premium_ee_credits, premium_eo_credits);

    let rows = [];
    if (schemaOk) {
        rows = await db.all('SELECT * FROM learn_offers WHERE code = ANY($1::text[]) ORDER BY sort, id', [CANONICAL_PLAN_CODES]).catch(() => []);
    }
    const byCode = new Map(rows.map(r => [r.code, r]));
    const configured = rows.length > 0;
    const merchantCurrencies = withCharge ? await chargeCurrencies(db) : [];

    const buildTier = async (tier) => {
        const tierRows = BILLING_PERIODS.map(p => byCode.get(`${tier}-${p}`)).filter(Boolean);
        const tierActive = tierRows.length > 0 ? tierRows.some(r => r.active) : true;
        const periods = {};
        for (const period of BILLING_PERIODS) {
            const code = `${tier}-${period}`;
            const row = byCode.get(code);
            const defEntry = DEFAULT_PLAN_CONFIG[tier][period];
            const fallbackAmount = typeof defEntry === 'object' ? defEntry.amount : defEntry;
            const fallbackActive = typeof defEntry === 'object' ? defEntry.active !== false : true;
            const fallbackEe = tier === 'exam' && typeof defEntry === 'object'
                ? defEntry.ee_credits
                : tier === 'premium' ? premium_ee_credits : 0;
            const fallbackEo = tier === 'exam' && typeof defEntry === 'object'
                ? defEntry.eo_credits
                : tier === 'premium' ? premium_eo_credits : 0;
            const discountFallback = period === 'monthly' ? 0 : (discounts[period] ?? 0);
            const isPeriodActive = row ? !!row.active : (tierActive && fallbackActive);
            const offerObj = {
                amount: row ? Number(row.amount) : fallbackAmount,
                currency: row ? String(row.currency).toUpperCase() : defaultCurrency,
                days: row ? Number(row.days) : PERIOD_DAYS[period],
                recurring: row ? !!row.recurring : false,
            };
            let charge = null;
            if (withCharge && isPeriodActive) {
                const conv = await fxRate.convertOfferForCharge(offerObj, merchantCurrencies).catch(() => null);
                if (conv?.converted) {
                    charge = { amount: conv.chargeAmount, currency: conv.chargeCurrency, fx_rate: conv.fxRate };
                }
            }
            periods[period] = {
                code,
                amount: offerObj.amount,
                currency: offerObj.currency,
                days: offerObj.days,
                discount_pct: row ? Number(row.discount_pct ?? discountFallback) : discountFallback,
                ee_credits: row ? Number(row.ee_credits ?? fallbackEe) : fallbackEe,
                eo_credits: row ? Number(row.eo_credits ?? fallbackEo) : fallbackEo,
                recurring: offerObj.recurring,
                active: isPeriodActive,
                configured: !!row,
                ...(charge ? { charge } : {}),
                ...(includeInactive ? { paystack_plan_code: row?.paystack_plan_code || null } : {}),
            };
        }
        return { active: tierActive, periods, special: specialOf(settingsMap[`plan_special_${tier}`], { forAdmin: includeInactive }) };
    };

    const [standard, exam, premium] = await Promise.all([
        buildTier('standard'),
        buildTier('exam'),
        buildTier('premium'),
    ]);
    return {
        configured,
        currency: premium.periods.monthly.currency || defaultCurrency,
        discounts,
        premium_ai_credits,
        premium_ee_credits,
        premium_eo_credits,
        tiers: {
            free: { active: true },
            standard,
            exam,
            premium,
        },
    };
}

/** Validates and saves the 4-tier x 4-period plan catalog into learn_settings & learn_offers. */
async function savePlanCatalog(db, body, actorId) {
    const schemaOk = await ensurePlanSchema(db);
    if (!schemaOk) throw new BillingError(503, 'NOT_READY', 'Run backend/database/run-exam-plan-migration.js first.');

    const currency = String(body?.currency || DEFAULT_PLAN_CONFIG.currency).trim().toUpperCase();
    if (!CURRENCIES.includes(currency)) {
        throw new BillingError(400, 'BAD_CURRENCY', `Currency: one of ${CURRENCIES.join(', ')}.`);
    }

    const qDisc = Number(body?.discounts?.quarterly ?? DEFAULT_PLAN_CONFIG.discounts.quarterly);
    const sDisc = Number(body?.discounts?.semiannual ?? DEFAULT_PLAN_CONFIG.discounts.semiannual);
    const yDisc = Number(body?.discounts?.yearly ?? DEFAULT_PLAN_CONFIG.discounts.yearly);
    if (!Number.isInteger(qDisc) || qDisc < 0 || qDisc > 80) {
        throw new BillingError(400, 'BAD_DISCOUNT', '3-month discount must be a whole number from 0% to 80%.');
    }
    if (!Number.isInteger(sDisc) || sDisc < 0 || sDisc > 80) {
        throw new BillingError(400, 'BAD_DISCOUNT', '6-month discount must be a whole number from 0% to 80%.');
    }
    if (!Number.isInteger(yDisc) || yDisc < 0 || yDisc > 80) {
        throw new BillingError(400, 'BAD_DISCOUNT', '12-month discount must be a whole number from 0% to 80%.');
    }

    const legacyCreditsIn = Number(body?.premium_ai_credits ?? DEFAULT_PLAN_CONFIG.premium_ai_credits);
    const premEeCredits = Number(body?.premium_ee_credits ?? legacyCreditsIn);
    const premEoCredits = Number(body?.premium_eo_credits ?? legacyCreditsIn);
    if (!Number.isInteger(premEeCredits) || premEeCredits < 0 || premEeCredits > 9999) {
        throw new BillingError(400, 'BAD_CREDITS', 'Monthly Premium EE credits must be an integer between 0 and 9999.');
    }
    if (!Number.isInteger(premEoCredits) || premEoCredits < 0 || premEoCredits > 9999) {
        throw new BillingError(400, 'BAD_CREDITS', 'Monthly Premium EO credits must be an integer between 0 and 9999.');
    }
    const aiCredits = Math.max(premEeCredits, premEoCredits);

    const discounts = { quarterly: qDisc, semiannual: sDisc, yearly: yDisc };

    // Special offers: only changed when the form sends them (an older app that does not know
    // them leaves them as they are). Ticked = a last day is required, from today to a year ahead.
    const specials = [];
    const today = new Date().toISOString().slice(0, 10);
    const yearAhead = new Date(Date.now() + 366 * 864e5).toISOString().slice(0, 10);
    const TIER_NAMES = { standard: 'Standard', exam: 'Exam Simulator', premium: 'Premium' };
    for (const tier of PLAN_TIERS) {
        const s = (body?.tiers?.[tier] || body?.[tier] || {}).special;
        if (s === undefined) continue;
        // { on: true, ends_on: 'YYYY-MM-DD' } (on may be left out when a date is given); null or false = none.
        const on = !!s && typeof s === 'object' && (s.on === true || (s.on === undefined && !!s.ends_on));
        if (!on) { specials.push([tier, '']); continue; }
        const day = String((s && s.ends_on) || '').trim();
        if (!day) throw new BillingError(400, 'SPECIAL_DATE_REQUIRED', `${TIER_NAMES[tier]}: choose the date the special offer ends.`);
        if (!specialEndOf(day)) throw new BillingError(400, 'SPECIAL_DATE_BAD', `${TIER_NAMES[tier]}: the end date of the special offer is not a valid date.`);
        if (day < today) throw new BillingError(400, 'SPECIAL_DATE_PAST', `${TIER_NAMES[tier]}: the special offer must end today or later.`);
        if (day > yearAhead) throw new BillingError(400, 'SPECIAL_DATE_FAR', `${TIER_NAMES[tier]}: a special offer lasts one year at most.`);
        specials.push([tier, day]);
    }

    const validatedOffers = [];
    for (const tier of PLAN_TIERS) {
        const tierIn = body?.tiers?.[tier] || body?.[tier] || {};
        const tierActive = tierIn.active === true;
        const periodsIn = tierIn.periods || tierIn;
        BILLING_PERIODS.forEach((period, pIdx) => {
            const pIn = periodsIn?.[period] || {};
            const amount = Number(pIn.amount);
            if (!Number.isSafeInteger(amount) || amount < 1 || amount > 1e12) {
                throw new BillingError(400, 'BAD_AMOUNT', `${tier} (${period}) price must be a positive whole subunit amount.`);
            }
            const days = Number(pIn.days ?? PERIOD_DAYS[period]);
            if (!Number.isInteger(days) || days < 1 || days > 3660) {
                throw new BillingError(400, 'BAD_DAYS', `${tier} (${period}) duration must be between 1 and 3660 days.`);
            }
            const discount_pct = period === 'monthly'
                ? 0
                : Number.isInteger(Number(pIn.discount_pct)) && Number(pIn.discount_pct) >= 0 && Number(pIn.discount_pct) <= 95
                    ? Number(pIn.discount_pct)
                    : discounts[period];
            let ee_credits = 0;
            let eo_credits = 0;
            if (tier === 'exam') {
                ee_credits = Number(pIn.ee_credits ?? 0);
                eo_credits = Number(pIn.eo_credits ?? 0);
                if (!Number.isInteger(ee_credits) || ee_credits < 0 || ee_credits > 9999) {
                    throw new BillingError(400, 'BAD_CREDITS', `exam (${period}) EE credits must be an integer between 0 and 9999.`);
                }
                if (!Number.isInteger(eo_credits) || eo_credits < 0 || eo_credits > 9999) {
                    throw new BillingError(400, 'BAD_CREDITS', `exam (${period}) EO credits must be an integer between 0 and 9999.`);
                }
            } else if (tier === 'premium') {
                ee_credits = premEeCredits;
                eo_credits = premEoCredits;
            }
            const periodActive = tierActive && (pIn.active !== false);
            const recurring = pIn.recurring === true;
            const rawPlan = String(pIn.paystack_plan_code || '').trim();
            if (rawPlan && !/^PLN_[A-Za-z0-9]+$/.test(rawPlan)) {
                throw new BillingError(400, 'BAD_PLAN', `${tier} (${period}) Paystack plan code must look like PLN_...`);
            }
            if (recurring && !rawPlan) {
                throw new BillingError(400, 'PLAN_REQUIRED', `${tier} (${period}) needs a Paystack plan code (PLN_...) when recurring is enabled.`);
            }
            const copy = CANONICAL_COPY[tier];
            validatedOffers.push({
                code: `${tier}-${period}`,
                name_en: copy.en.name[period],
                name_fr: copy.fr.name[period],
                description_en: copy.en.desc,
                description_fr: copy.fr.desc,
                plan_tier: tier,
                billing_period: period,
                discount_pct,
                ee_credits,
                eo_credits,
                days,
                amount,
                currency,
                recurring,
                paystack_plan_code: rawPlan || null,
                active: periodActive,
                sort: copy.sortBase + (pIdx + 1) * 10,
            });
        });
    }

    const settingsPairs = [
        ['plan_currency', currency],
        ['plan_quarterly_discount', String(qDisc)],
        ['plan_semiannual_discount', String(sDisc)],
        ['plan_yearly_discount', String(yDisc)],
        ['plan_premium_ai_credits', String(aiCredits)],
        ['plan_premium_ee_credits', String(premEeCredits)],
        ['plan_premium_eo_credits', String(premEoCredits)],
        ...specials.map(([tier, day]) => [`plan_special_${tier}`, day]),
    ];
    for (const [k, v] of settingsPairs) {
        await db.run(
            `INSERT INTO learn_settings (key, value, updated_by) VALUES ($1, $2, $3)
             ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = now(), updated_by = EXCLUDED.updated_by`,
            [k, v, actorId]);
    }

    for (const o of validatedOffers) {
        await db.run(
            `INSERT INTO learn_offers (code, name_en, name_fr, description_en, description_fr, days, amount, currency, recurring, paystack_plan_code, active, sort, plan_tier, billing_period, discount_pct, ee_credits, eo_credits)
             VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17)
             ON CONFLICT (code) DO UPDATE SET
                 name_en = EXCLUDED.name_en,
                 name_fr = EXCLUDED.name_fr,
                 description_en = EXCLUDED.description_en,
                 description_fr = EXCLUDED.description_fr,
                 days = EXCLUDED.days,
                 amount = EXCLUDED.amount,
                 currency = EXCLUDED.currency,
                 recurring = EXCLUDED.recurring,
                 paystack_plan_code = EXCLUDED.paystack_plan_code,
                 active = EXCLUDED.active,
                 sort = EXCLUDED.sort,
                 plan_tier = EXCLUDED.plan_tier,
                 billing_period = EXCLUDED.billing_period,
                 discount_pct = EXCLUDED.discount_pct,
                 ee_credits = EXCLUDED.ee_credits,
                 eo_credits = EXCLUDED.eo_credits,
                 updated_at = now()`,
            [o.code, o.name_en, o.name_fr, o.description_en, o.description_fr, o.days, o.amount, o.currency, o.recurring, o.paystack_plan_code, o.active, o.sort, o.plan_tier, o.billing_period, o.discount_pct, o.ee_credits, o.eo_credits]);
    }

    // Deactivate legacy non-canonical rows so old test offers never leak alongside the catalog.
    await db.run(
        'UPDATE learn_offers SET active = false, updated_at = now() WHERE code <> ALL($1::text[]) AND active = true',
        [CANONICAL_PLAN_CODES],
    );

    await access.logAccess(db, {
        actorId,
        action: 'plans_updated',
        detail: {
            currency,
            discounts,
            premium_ee_credits: premEeCredits,
            premium_eo_credits: premEoCredits,
            standard_active: validatedOffers.some(x => x.plan_tier === 'standard' && x.active),
            exam_active: validatedOffers.some(x => x.plan_tier === 'exam' && x.active),
            premium_active: validatedOffers.some(x => x.plan_tier === 'premium' && x.active),
            ...(specials.length ? { special_offers: Object.fromEntries(specials.map(([tier, day]) => [tier, day || null])) } : {}),
        },
    });
    require('./learnEvents').broadcastMode(await require('./learnMode').getMode(db, { fresh: true }));
    // Polar's products follow our catalog; a failure there never blocks the save
    // (each checkout corrects its own product again before it opens).
    queuePolarSync(db, 'plans');
    return getPlanCatalog(db, { includeInactive: true, withCharge: true });
}

/** Checks an offer sent by the administrator. Returns the clean values or throws. */
function cleanOffer(b, { partial = false } = {}) {
    const out = {};
    const text = (v, max) => String(v ?? '').replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, max);
    if (!partial || b.code !== undefined) {
        const code = String(b.code || '').trim().toLowerCase();
        if (!/^[a-z0-9][a-z0-9-]{1,38}$/.test(code)) throw new BillingError(400, 'BAD_CODE', 'Code: 2 to 39 lower-case letters, digits or dashes.');
        out.code = code;
    }
    for (const k of ['name_en', 'name_fr']) {
        if (!partial || b[k] !== undefined) {
            out[k] = text(b[k], 80);
            if (!out[k]) throw new BillingError(400, 'BAD_NAME', 'Give the offer a name in English and in French.');
        }
    }
    for (const k of ['description_en', 'description_fr']) if (!partial || b[k] !== undefined) out[k] = text(b[k], 300) || null;
    if (!partial || b.plan_tier !== undefined) {
        const pt = String(b.plan_tier || 'premium').toLowerCase();
        if (!PLAN_TIERS.includes(pt)) throw new BillingError(400, 'BAD_TIER', 'Plan tier must be standard, exam, or premium.');
        out.plan_tier = pt;
    }
    if (!partial || b.billing_period !== undefined) {
        const bp = b.billing_period === null || b.billing_period === '' ? null : String(b.billing_period).toLowerCase();
        if (bp !== null && !BILLING_PERIODS.includes(bp)) throw new BillingError(400, 'BAD_PERIOD', 'Billing period must be monthly, quarterly, semiannual, or yearly.');
        out.billing_period = bp;
    }
    if (!partial || b.ee_credits !== undefined) {
        const ee = Number(b.ee_credits ?? 0);
        if (!Number.isInteger(ee) || ee < 0 || ee > 9999) throw new BillingError(400, 'BAD_CREDITS', 'EE credits must be an integer between 0 and 9999.');
        out.ee_credits = ee;
    }
    if (!partial || b.eo_credits !== undefined) {
        const eo = Number(b.eo_credits ?? 0);
        if (!Number.isInteger(eo) || eo < 0 || eo > 9999) throw new BillingError(400, 'BAD_CREDITS', 'EO credits must be an integer between 0 and 9999.');
        out.eo_credits = eo;
    }
    if (!partial || b.discount_pct !== undefined) {
        const dp = Number(b.discount_pct ?? 0);
        if (!Number.isInteger(dp) || dp < 0 || dp > 95) throw new BillingError(400, 'BAD_DISCOUNT', 'Discount % must be an integer between 0 and 95.');
        out.discount_pct = dp;
    }
    if (!partial || b.days !== undefined) {
        const d = Number(b.days);
        if (!Number.isInteger(d) || d < 1 || d > 3660) throw new BillingError(400, 'BAD_DAYS', 'Premium period: 1 to 3660 days.');
        out.days = d;
    }
    if (!partial || b.amount !== undefined) {
        const a = Number(b.amount);
        if (!Number.isSafeInteger(a) || a < 1 || a > 1e12) throw new BillingError(400, 'BAD_AMOUNT', 'Price: a whole number of the currency’s smallest unit (e.g. 500000 = 5,000.00).');
        out.amount = a;
    }
    if (!partial || b.currency !== undefined) {
        const c = String(b.currency || '').toUpperCase();
        if (!CURRENCIES.includes(c)) throw new BillingError(400, 'BAD_CURRENCY', `Currency: one of ${CURRENCIES.join(', ')} (as enabled on your Paystack account).`);
        out.currency = c;
    }
    if (!partial || b.recurring !== undefined) out.recurring = b.recurring === true;
    if (!partial || b.paystack_plan_code !== undefined) {
        const p = String(b.paystack_plan_code || '').trim();
        if (p && !/^PLN_[A-Za-z0-9]+$/.test(p)) throw new BillingError(400, 'BAD_PLAN', 'Plan code: as shown in Paystack (PLN_…).');
        out.paystack_plan_code = p || null;
    }
    if (!partial || b.active !== undefined) out.active = b.active === true;
    if (!partial || b.sort !== undefined) out.sort = Math.max(0, Math.min(999, Number(b.sort) || 0));
    if (out.recurring && out.paystack_plan_code === null) throw new BillingError(400, 'PLAN_REQUIRED', 'A recurring offer needs its Paystack plan code (PLN_…).');
    return out;
}

// ── Checkout ──
async function startCheckout(db, { user, offerCode, ip, lang, voucher = null }) {
    if (!(await enabled(db))) throw new BillingError(503, 'PAYMENTS_OFF', 'Online payment is not available yet.');
    if (access.STAFF.has(user.role)) throw new BillingError(400, 'STAFF', 'Team accounts already have everything.');
    if (COMPANY_ROLES.has(user.role)) throw new BillingError(403, 'COMPANY_ACCOUNT', 'Your Premium is managed by your company.');
    if (user.signup_source && !user.email_verified_at) throw new BillingError(403, 'EMAIL_UNVERIFIED', 'Confirm your email first.');
    const offer = await db.get('SELECT * FROM learn_offers WHERE code = $1 AND active', [String(offerCode || '')]);
    if (!offer) throw new BillingError(404, 'NO_OFFER', 'This offer is not available.');
    const [coursesFree, examSalesEnabled] = await Promise.all([
        isFreeForAll(db, { fresh: true }),
        getExamSalesEnabled(db, { fresh: true }),
    ]);
    if (offer.plan_tier === 'exam' && !examSalesEnabled) {
        throw new BillingError(403, 'EXAM_SALES_OFF', 'Online Exam Simulator passes are not currently open for direct purchase.');
    }
    if ((offer.plan_tier === 'standard' || offer.plan_tier === 'premium') && coursesFree) {
        throw new BillingError(400, 'COURSES_FREE', 'All website courses are currently free. Choose an Exam Simulator pass if you want exam portal access.');
    }
    // The plan rule (learnAccess.planState): nobody pays again for what they hold. The holder
    // of the courses adds the Exam Simulator, the holder of the exam adds Standard (the two
    // together are Premium), and a Premium holder buys neither half. The pages only show what
    // this allows; the refusal here is what makes it a rule.
    const holding = await access.accessFor(db, user);
    const wanted = PLAN_TIERS.includes(offer.plan_tier) ? offer.plan_tier : 'premium';
    if (!access.canBuy(holding, wanted)) {
        const why = holding.buy?.[wanted];
        if (why === 'covered') {
            throw new BillingError(409, 'PLAN_COVERED', holding.exam
                ? 'You already have the Exam Simulator: add Standard to open the courses, and your plan becomes Premium.'
                : 'You already have the courses: add the Exam Simulator, and your plan becomes Premium.');
        }
        if (why === 'current') {
            throw new BillingError(409, 'PLAN_CURRENT', 'Your Standard and Exam Simulator plans already make Premium: extend one of them instead.');
        }
        throw new BillingError(409, 'PLAN_INCLUDED', 'Your plan already includes this.');
    }
    const company = await activeProvider(db, { fresh: true });
    if (offer.recurring && company === 'paystack') {
        const sub = await db.get("SELECT 1 AS x FROM learn_subscriptions WHERE user_id = $1 AND plan_code = $2 AND status IN ('active', 'attention')", [user.id, offer.paystack_plan_code]);
        if (sub) throw new BillingError(409, 'ALREADY_SUBSCRIBED', 'You already have this subscription.');
    }
    const recent = await db.get("SELECT COUNT(*)::int AS n FROM learn_payments WHERE user_id = $1 AND created_at > now() - INTERVAL '1 hour'", [user.id]);
    if (recent.n >= 10) throw new BillingError(429, 'TOO_MANY', 'Too many payment attempts. Please try again later.');

    const reference = `lfwn-${Date.now().toString(36)}-${crypto.randomBytes(12).toString('hex')}`;
    // A voucher (special offer): checked again here and one use held for this payment. The
    // price is worked out on the server, never taken from the page (services/learnOffers.js).
    let deal = null;
    if (voucher) {
        try {
            deal = await offers.reserve(db, { user, code: voucher, offer, provider: company, reference, ip });
        } catch (err) {
            if (err instanceof offers.OfferError) throw new BillingError(err.status, err.code, err.message);
            throw err;
        }
    }
    try {
        if (company === 'polar') return await startPolarCheckout(db, { user, offer, ip, lang, reference, deal });
        return await startPaystackCheckout(db, { user, offer, ip, lang, reference, deal });
    } catch (err) {
        if (deal) await offers.release(db, reference);
        throw err;
    }
}

async function startPaystackCheckout(db, { user, offer, ip, lang, reference, deal }) {
    const merchantCurrencies = await paystack.supportedCurrencies().catch(() => []);
    // With a voucher, Paystack is asked for the lowered price: it confirms that amount, or nothing is granted (fulfil).
    const charge = await fxRate.convertOfferForCharge(deal ? { ...offer, amount: deal.price.after } : offer, merchantCurrencies);
    if (!charge.supported) {
        const msg = offer.recurring && merchantCurrencies.length
            ? `Recurring plans must use a currency enabled on Paystack (${merchantCurrencies.join(', ')}).`
            : `Online checkout in ${offer.currency} is not enabled on the payment account yet. Please contact support or choose another plan.`;
        throw new BillingError(400, 'CURRENCY_UNSUPPORTED', msg);
    }

    let session;
    try {
        session = await paystack.initialize({
            email: user.email,
            amount: charge.chargeAmount,
            currency: charge.chargeCurrency,
            reference,
            callbackUrl: `${apiBase()}/api/learn/billing/callback`,
            plan: offer.recurring ? offer.paystack_plan_code : undefined,
            metadata: {
                user_id: user.id,
                offer: offer.code,
                display_amount: charge.displayAmount,
                display_currency: charge.displayCurrency,
                fx_rate: charge.fxRate,
                ...(deal ? { voucher: deal.voucher.code } : {}),
                cancel_action: subscriptionUrl(lang, 'payment=cancelled'),
                custom_fields: [
                    { display_name: 'Offer', variable_name: 'offer', value: lang === 'fr' ? offer.name_fr : offer.name_en },
                    { display_name: 'Invoice Amount', variable_name: 'invoice_amount', value: invoicePdf.formatMoney(charge.displayAmount, charge.displayCurrency, lang) },
                ],
            },
        });
    } catch (err) {
        console.error('[billing] checkout init failed:', err.message);
        if (/currency/i.test(String(err.message || ''))) {
            throw new BillingError(400, 'CURRENCY_UNSUPPORTED', `Online checkout in ${charge.chargeCurrency} is not enabled on the payment account yet. Please contact support or choose another plan.`);
        }
        throw new BillingError(502, 'PROVIDER', 'The payment page could not be opened. Please try again in a moment.');
    }
    if (!paystack.isCheckoutUrl(session?.authorization_url)) {
        console.error('[billing] checkout init failed: unexpected checkout URL');
        throw new BillingError(502, 'PROVIDER', 'The payment page could not be opened. Please try again in a moment.');
    }
    const voucherCols = deal ? ', voucher_id, list_amount, discount_amount' : '';
    const voucherVals = deal ? ', $11, $12, $13' : '';
    await db.run(
        `INSERT INTO learn_payments (user_id, offer_id, reference, amount, currency, display_amount, display_currency, fx_rate, days, ip${voucherCols})
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10${voucherVals})`,
        [
            user.id,
            offer.id,
            reference,
            charge.chargeAmount,
            charge.chargeCurrency,
            charge.displayAmount,
            charge.displayCurrency,
            charge.fxRate,
            offer.days,
            String(ip || '').replace('::ffff:', '').slice(0, 45) || null,
            ...(deal ? [deal.voucher.id, deal.price.before, deal.price.discount] : []),
        ]);
    return { url: session.authorization_url, reference };
}

// ── Checkout with Polar ──
const POLAR_PERIOD = { 30: '1 month', 90: '3 months', 180: '6 months', 365: '12 months' };
const POLAR_TITLE = { standard: 'Standard', exam: 'Exam Simulator', premium: 'Premium' };

/** How one offer of our catalog reads as a Polar product (name, wording, price). */
async function polarProductSpec(db, offer) {
    const tier = PLAN_TIERS.includes(offer.plan_tier) ? offer.plan_tier : 'premium';
    const days = Number(offer.days);
    let ee = Number(offer.ee_credits) || 0;
    let eo = Number(offer.eo_credits) || 0;
    if (tier === 'premium' && ee === 0 && eo === 0) {
        const cat = await getPlanCatalog(db).catch(() => null);
        ee = Number(cat?.premium_ee_credits) || 0;
        eo = Number(cat?.premium_eo_credits) || 0;
    }
    const tail = `Access for ${days} days. One-time payment, no automatic renewal.`;
    const credits = ee || eo ? `Includes ${ee} writing and ${eo} speaking AI corrections` : '';
    const canonical = CANONICAL_PLAN_CODES.includes(offer.code);
    let description;
    if (!canonical) description = `${offer.description_en || offer.name_en}\n\n${tail}`;
    else if (tier === 'standard') description = `Full access to every self-paced French course on Learn French with Natives, from A1 to C2: lessons, practice and listening labs, dictations with native audio, progress tracking and learning-path certificates.\n\n${tail}`;
    else if (tier === 'exam') description = `Access to the Exam Simulator for TCF Canada preparation: timed reading (CE) and listening (CO) practice series, and writing (EE) and speaking (EO) practice corrected by AI, with score analysis.\n\n${credits ? `${credits}. ` : ''}${tail}`;
    else description = `Everything in one plan: every self-paced French course from A1 to C2, plus the Exam Simulator for TCF Canada preparation (reading, listening, writing and speaking practice with AI correction).\n\n${credits ? `${credits}${days > 30 ? ' every 30 days' : ''}. ` : ''}${tail}`;
    return {
        planCode: offer.code,
        name: canonical ? `${POLAR_TITLE[tier]} – ${POLAR_PERIOD[days] || `${days} days`}` : String(offer.name_en || offer.code),
        description,
        amount: Number(offer.amount),
        currency: String(offer.currency || 'USD').toUpperCase(),
        metadata: { plan_tier: tier, billing_period: offer.billing_period || 'custom', days, ee_credits: ee, eo_credits: eo },
    };
}

// ── Polar's products follow our catalog ──
// After every change an administrator makes (the plans and their percentages,
// one offer, the payment company), each plan on sale is compared with its
// Polar product and corrected: name, wording, price. A plan taken off sale has
// its product archived (never deleted), and comes back when the plan does.
// Done whenever the Polar key is set, whichever company is in use, so Polar is
// already right on the day it is activated.
let polarSync = { running: false, at: null, ok: null, reason: null, results: [], error: null };
let polarSyncTail = Promise.resolve();
let polarSyncWaiting = false;

/** The last comparison with Polar, for the admin page. */
function polarSyncState() {
    const count = (c) => polarSync.results.filter(r => r.change === c).length;
    return {
        configured: polar.config().enabled,
        running: polarSync.running || polarSyncWaiting,
        at: polarSync.at,
        ok: polarSync.ok,
        reason: polarSync.reason,
        error: polarSync.error,
        created: count('created'),
        updated: count('updated'),
        unchanged: count('unchanged'),
        archived: count('archived'),
        failed: count('error'),
        results: polarSync.results,
    };
}

async function runPolarSync(db, reason) {
    polarSync = { ...polarSync, running: true };
    const results = [];
    let error = null;
    try {
        // Polar charges our US dollar prices once: other offers have no product there.
        const offers = await db.all("SELECT * FROM learn_offers WHERE NOT recurring AND upper(currency) = 'USD' ORDER BY sort, id");
        // Polar's products are read once for the whole catalog; only a product that differs costs another call.
        const products = await polar.listPlanProducts({ patient: true });
        for (const offer of offers) {
            const line = { code: offer.code, amount: Number(offer.amount) };
            const known = products.get(offer.code) || null;
            try {
                if (offer.active) {
                    const { product, change } = await polar.syncProduct(await polarProductSpec(db, offer), { known, patient: true });
                    results.push({ ...line, change, product: product.id });
                } else {
                    const change = await polar.archiveProduct(offer.code, { known, patient: true });
                    if (change !== 'none') results.push({ ...line, change });
                }
            } catch (err) {
                results.push({ ...line, change: 'error', error: String(err.message || err).slice(0, 160) });
            }
        }
    } catch (err) {
        error = String(err.message || err).slice(0, 200);
    }
    const failed = results.filter(r => r.change === 'error').length;
    polarSync = {
        running: false,
        at: new Date().toISOString(),
        ok: !error && failed === 0,
        reason,
        results,
        error: error || (failed ? `${failed} product${failed > 1 ? 's' : ''} could not be updated on Polar` : null),
    };
    if (!polarSync.ok) console.error('[billing] Polar product sync:', polarSync.error);
    return polarSyncState();
}

/** Brings Polar's products in line with our offers now (one run at a time), and answers what changed. */
function syncPolarProducts(db, { reason = 'manual' } = {}) {
    if (!polar.config().enabled) return Promise.resolve(polarSyncState());
    const run = polarSyncTail.then(() => runPolarSync(db, reason));
    polarSyncTail = run.catch(() => {});
    return run;
}

/** The same in the background, after a change: several changes in a row make one more run, not several. */
function queuePolarSync(db, reason) {
    if (!polar.config().enabled || polarSyncWaiting) return;
    polarSyncWaiting = true;
    polarSyncTail = polarSyncTail
        .then(() => { polarSyncWaiting = false; return runPolarSync(db, reason); })
        .catch((err) => { polarSyncWaiting = false; console.error('[billing] Polar product sync failed:', err.message); });
}

async function startPolarCheckout(db, { user, offer, ip, lang, reference, deal }) {
    // Polar charges our US dollar price as it is, once: no conversion, no renewal.
    if (offer.recurring) throw new BillingError(400, 'RECURRING_UNSUPPORTED', 'This plan cannot be paid online right now. Please choose another plan.');
    if (String(offer.currency || '').toUpperCase() !== 'USD') {
        throw new BillingError(400, 'CURRENCY_UNSUPPORTED', `Online checkout in ${offer.currency} is not enabled on the payment account yet. Please contact support or choose another plan.`);
    }
    let session;
    let discountId = null;
    try {
        const product = await polar.ensureProduct(await polarProductSpec(db, offer));
        // The voucher's own discount on Polar, which has no code: only this call can apply it.
        if (deal) discountId = await offers.polarDiscountFor(db, deal.voucher.id);
        session = await polar.createCheckout({
            productId: product.id,
            reference,
            userId: user.id,
            offerCode: offer.code,
            email: user.email,
            name: `${user.first_name || ''} ${user.last_name || ''}`.trim(),
            ip,
            lang,
            // {CHECKOUT_ID} is filled in by Polar. The address is only a hint: see fulfil().
            successUrl: `${apiBase()}/api/learn/billing/callback?reference=${encodeURIComponent(reference)}&checkout_id={CHECKOUT_ID}`,
            returnUrl: subscriptionUrl(lang, 'payment=cancelled'),
            discountId,
        });
    } catch (err) {
        console.error('[billing] checkout init failed:', err.message);
        throw new BillingError(502, 'PROVIDER', 'The payment page could not be opened. Please try again in a moment.');
    }
    // The page must be Polar's own, for this payment, and ask our exact price (before the tax Polar adds as the seller).
    let sound = polar.isCheckoutUrl(session?.url) && polar.isId(session?.id)
        && Number(session.amount) === Number(offer.amount)
        && String(session.currency || '').toUpperCase() === 'USD'
        && session.metadata?.reference === reference;
    // With a voucher: our discount and no other, within a cent of the one we worked out (Polar rounds percentages itself).
    const discount = Number(session?.discount_amount) || 0;
    if (deal) {
        sound = sound && session.discount_id === discountId
            && Math.abs(discount - deal.price.discount) <= 1
            && Number(session.net_amount) === Number(offer.amount) - discount;
    } else {
        sound = sound && discount === 0;
    }
    if (!sound) {
        console.error('[billing] checkout init failed: unexpected checkout from Polar');
        throw new BillingError(502, 'PROVIDER', 'The payment page could not be opened. Please try again in a moment.');
    }
    const ipText = String(ip || '').replace('::ffff:', '').slice(0, 45) || null;
    if (deal) {
        const after = Number(offer.amount) - discount;
        await offers.adjustHeld(db, reference, { discount, after });
        await db.run(
            `INSERT INTO learn_payments (user_id, offer_id, provider, reference, amount, currency, display_amount, display_currency, days, ip, provider_checkout_id,
                                         voucher_id, list_amount, discount_amount, provider_discount_id)
             VALUES ($1, $2, 'polar', $3, $4, 'USD', $4, 'USD', $5, $6, $7, $8, $9, $10, $11)`,
            [user.id, offer.id, reference, after, offer.days, ipText, session.id, deal.voucher.id, Number(offer.amount), discount, discountId]);
    } else {
        await db.run(
            `INSERT INTO learn_payments (user_id, offer_id, provider, reference, amount, currency, display_amount, display_currency, days, ip, provider_checkout_id)
             VALUES ($1, $2, 'polar', $3, $4, 'USD', $4, 'USD', $5, $6, $7)`,
            [user.id, offer.id, reference, Number(offer.amount), offer.days, ipText, session.id]);
    }
    return { url: session.url, reference };
}

const metaOf = (tx) => {
    let m = tx?.metadata;
    if (typeof m === 'string') { try { m = JSON.parse(m); } catch { m = null; } }
    return m && typeof m === 'object' ? m : {};
};

/**
 * Confirms a payment with Paystack's API and grants its Premium (once).
 * Outcome: success | already | pending | failed | abandoned | review | refunded | disputed | unknown.
 */
async function fulfil(db, reference, { via = 'verify' } = {}) {
    const payment = await db.get('SELECT * FROM learn_payments WHERE reference = $1', [reference]);
    if (!payment) return { outcome: 'unknown' };
    if (payment.status === 'success') return { outcome: 'already', payment };
    if (['refunded', 'disputed'].includes(payment.status)) return { outcome: payment.status, payment };
    if (payment.provider === 'polar') return fulfilPolar(db, payment, { via });

    const tx = await paystack.verify(reference); // throws when Paystack cannot answer: try again later
    const status = String(tx?.status || '');
    if (status !== 'success') {
        if (['failed', 'abandoned', 'reversed'].includes(status) && payment.status === 'initialized') {
            await db.run("UPDATE learn_payments SET status = $2, status_detail = $3, updated_at = now() WHERE id = $1 AND status = 'initialized'",
                [payment.id, status === 'reversed' ? 'failed' : status, String(tx?.gateway_response || status).slice(0, 200)]);
            if (payment.voucher_id) await offers.release(db, reference);
        }
        return { outcome: ['failed', 'abandoned', 'reversed'].includes(status) ? (status === 'reversed' ? 'failed' : status) : 'pending', payment };
    }

    // Paystack says paid: it must be this payment, in full, for this account.
    const meta = metaOf(tx);
    const problems = [];
    if (tx.reference !== reference) problems.push('reference');
    if (Number(tx.amount) !== Number(payment.amount)) problems.push(`amount ${tx.amount} instead of ${payment.amount}`);
    if (String(tx.currency || '').toUpperCase() !== payment.currency) problems.push(`currency ${tx.currency}`);
    if (!payment.renewal && meta.user_id !== undefined && Number(meta.user_id) !== Number(payment.user_id)) problems.push('account');
    if (payment.renewal && payment.customer_code && tx.customer?.customer_code && tx.customer.customer_code !== payment.customer_code) problems.push('customer');
    if (problems.length) {
        await db.run("UPDATE learn_payments SET status = 'review', status_detail = $2, provider_transaction_id = COALESCE(provider_transaction_id, $3), updated_at = now() WHERE id = $1 AND status <> 'success'",
            [payment.id, `Paid but not matching: ${problems.join(', ')}`.slice(0, 200), Number(tx.id) || null]);
        console.error(`[billing] payment ${payment.id} needs review: ${problems.join(', ')}`);
        return { outcome: 'review', payment };
    }

    const paidAt = tx.paid_at || tx.paidAt || new Date().toISOString();
    return grantPaid(db, payment, {
        source: 'paystack',
        via,
        paidAt,
        invoice: true,
        hold: (detail) => db.run("UPDATE learn_payments SET status = 'review', status_detail = $2, provider_transaction_id = COALESCE(provider_transaction_id, $3), updated_at = now() WHERE id = $1 AND status <> 'success'",
            [payment.id, detail.slice(0, 200), Number(tx.id) || null]),
        save: (licenseId, invoiceNumber) => db.run(
            `UPDATE learn_payments SET status = 'success', status_detail = NULL, paid_at = $2, provider_transaction_id = $3,
                    customer_code = COALESCE($4, customer_code), channel = $5, license_id = $6,
                    invoice_number = COALESCE(invoice_number, $7), updated_at = now()
              WHERE id = $1`,
            [payment.id, paidAt, Number(tx.id) || null,
                tx.customer?.customer_code || null, String(tx.channel || '').slice(0, 30) || null, licenseId, invoiceNumber]),
    });
}

/**
 * The plan a confirmed payment gives. One license per payment reference: the
 * database refuses a second, so a payment confirmed ten times grants once.
 *   source   the payment company, kept on the license ('paystack' | 'polar')
 *   save     records the confirmation on the payment row (licenseId, invoiceNumber)
 *   invoice  our own document is numbered and emailed: our invoice with Paystack, our receipt
 *            with Polar (the seller of record, which also sends its own tax invoice)
 */
async function grantPaid(db, payment, { source, via, paidAt, invoice, save, hold }) {
    const reference = payment.reference;
    return withUserLock(payment.user_id, async () => {
        await ensurePlanSchema(db);
        // Paid with a code: its use is counted before anything is granted. A payment the
        // code had no use left for (a one-time code paid on two pages, the last places taken
        // while a page was left open) waits for the team instead of being granted.
        if (payment.voucher_id) {
            const now = await db.get('SELECT status FROM learn_payments WHERE id = $1', [payment.id]);
            if (now?.status !== 'success' && !(await offers.claimUse(db, payment))) {
                await hold('Paid with a voucher that had no use left for it');
                console.error(`[billing] payment ${payment.id} needs review: voucher ${payment.voucher_id} had no use left`);
                return { outcome: 'review', payment };
            }
        }
        const offer = payment.offer_id
            ? await db.get('SELECT name_en, plan_tier, ee_credits, eo_credits FROM learn_offers WHERE id = $1', [payment.offer_id])
            : null;
        const grantTier = PLAN_TIERS.includes(offer?.plan_tier) ? offer.plan_tier : 'premium';
        // Stack only within the same plan tier so upgrading or buying Exam alongside Standard activates immediately.
        const [last, dbClock] = await Promise.all([
            db.get(
                'SELECT max(ends_at) AS end FROM learn_licenses WHERE user_id = $1 AND tier = $2 AND revoked_at IS NULL AND ends_at > now()',
                [payment.user_id, grantTier]),
            db.get('SELECT now() AS now'),
        ]);
        const dbNow = dbClock?.now ? new Date(dbClock.now) : new Date();
        const start = last?.end && new Date(last.end) > dbNow ? new Date(last.end) : dbNow;
        const end = new Date(start.getTime() + payment.days * 864e5);
        const tierLabel = grantTier === 'standard' ? 'Standard' : grantTier === 'exam' ? 'Exam Simulator' : 'Premium';
        let license = await db.get(
            `INSERT INTO learn_licenses (user_id, tier, source, starts_at, ends_at, reason, external_ref)
             VALUES ($1, $2, $7, $3, $4, $5, $6)
             ON CONFLICT (source, external_ref) WHERE external_ref IS NOT NULL DO NOTHING
             RETURNING id, tier, starts_at, ends_at`,
            [payment.user_id, grantTier, start.toISOString(), end.toISOString(), `Paid online: ${offer?.name_en || tierLabel}`.slice(0, 200), reference, source]);
        if (!license) license = await db.get('SELECT id, tier, starts_at, ends_at FROM learn_licenses WHERE source = $2 AND external_ref = $1', [reference, source]);
        // First confirmation of this payment: read under the lock, so that a callback and a
        // notification arriving together count once, and a grant interrupted half way
        // (license written, the rest not) is finished on the next try instead of left half done.
        const recorded = await db.get('SELECT status FROM learn_payments WHERE id = $1', [payment.id]);
        const fresh = recorded?.status !== 'success';
        if (fresh && (grantTier === 'exam' || grantTier === 'premium')) {
            let eeCredits = Number(offer?.ee_credits) || 0;
            let eoCredits = Number(offer?.eo_credits) || 0;
            if (grantTier === 'premium' && eeCredits === 0 && eoCredits === 0) {
                const cat = await getPlanCatalog(db).catch(() => null);
                eeCredits = Number(cat?.premium_ee_credits) || 0;
                eoCredits = Number(cat?.premium_eo_credits) || 0;
            }
            await creditRenewals.createScheduleForLicense(db, {
                licenseId: license.id,
                userId: payment.user_id,
                tier: grantTier,
                days: payment.days,
                startsAt: license.starts_at,
                endsAt: license.ends_at,
                eeCredits,
                eoCredits,
            });
        }
        const invoiceNumber = invoice ? (payment.invoice_number || invoicePdf.formatInvoiceNumber(payment.id, paidAt)) : null;
        await save(license.id, invoiceNumber);
        if (fresh) {
            await access.logAccess(db, { userId: payment.user_id, action: 'premium_paid', detail: { payment: payment.id, reference, provider: source, tier: grantTier, amount: Number(payment.amount), currency: payment.currency, display_amount: Number(payment.display_amount ?? payment.amount), display_currency: payment.display_currency || payment.currency, invoice_number: invoiceNumber, ends_at: license.ends_at, via, ...(payment.voucher_id ? { voucher: payment.voucher_id, discount: Number(payment.discount_amount) || 0 } : {}) } });
            await db.run("UPDATE learn_premium_requests SET status = 'done', handled_at = now() WHERE user_id = $1 AND status = 'open'", [payment.user_id]);
            require('./learnEvents').notifyUser(payment.user_id, 'premium_paid');
        }
        // Sent once: two confirmations arriving together (the return page and the notification)
        // both come here, and the email itself is claimed by the first (sendInvoiceEmail).
        if (invoice && (fresh || !payment.invoice_emailed_at)) {
            sendInvoiceEmail(db, payment.id).catch(err => console.error('[billing] invoice email failed:', err.message));
        }
        return { outcome: fresh ? 'success' : 'already', payment: { ...payment, invoice_number: invoiceNumber }, license };
    });
}

/**
 * The same proof with Polar: its API is asked about the checkout this payment
 * opened, then about the order that checkout produced. The order must be
 * paid, for this checkout, this plan, this account, at our price.
 */
async function fulfilPolar(db, payment, { via }) {
    const reference = payment.reference;
    if (!polar.isId(payment.provider_checkout_id)) return { outcome: 'unknown', payment };
    const checkout = await polar.getCheckout(payment.provider_checkout_id); // throws when Polar cannot answer: try again later
    const state = String(checkout?.status || '');
    if (state === 'expired' || state === 'failed') {
        const to = state === 'expired' ? 'abandoned' : 'failed';
        if (payment.status === 'initialized') {
            await db.run("UPDATE learn_payments SET status = $2, status_detail = $3, updated_at = now() WHERE id = $1 AND status = 'initialized'",
                [payment.id, to, `Polar: checkout ${state}`]);
            if (payment.voucher_id) await offers.release(db, reference);
        }
        return { outcome: to, payment };
    }
    if (state !== 'confirmed' && state !== 'succeeded') return { outcome: 'pending', payment }; // still open on Polar's page

    const orders = await polar.ordersOfCheckout(checkout.id);
    const order = orders.find(o => ['paid', 'partially_refunded', 'refunded'].includes(String(o.status)));
    if (!order) return { outcome: 'pending', payment, settling: true }; // paid a moment ago: Polar is still writing the order
    if (order.status === 'refunded') {
        if (payment.status !== 'success') {
            await db.run("UPDATE learn_payments SET status = 'refunded', status_detail = 'Refunded on Polar', provider_order_id = COALESCE(provider_order_id, $2), updated_at = now() WHERE id = $1 AND status <> 'success'",
                [payment.id, order.id]);
            return { outcome: 'refunded', payment };
        }
    }

    const offer = payment.offer_id ? await db.get('SELECT code FROM learn_offers WHERE id = $1', [payment.offer_id]) : null;
    const meta = checkout.metadata && typeof checkout.metadata === 'object' ? checkout.metadata : {};
    const problems = [];
    if (meta.reference !== reference) problems.push('reference');
    if (Number(meta.user_id) !== Number(payment.user_id)) problems.push('account');
    if (order.checkout_id !== checkout.id) problems.push('order');
    if (!order.product_id || order.product_id !== checkout.product_id) problems.push('product');
    if (offer && order.product?.metadata?.plan_code !== offer.code) problems.push(`plan ${order.product?.metadata?.plan_code || 'unknown'}`);
    // Our price before the tax Polar adds or takes out. No discount but the voucher's own, at the
    // figure recorded when the page was opened (nothing can be typed on Polar's page).
    const listAmount = payment.list_amount != null ? Number(payment.list_amount) : Number(payment.amount);
    const expectedDiscount = Number(payment.discount_amount) || 0;
    if (Number(order.subtotal_amount) !== listAmount) problems.push(`amount ${order.subtotal_amount} instead of ${listAmount}`);
    if (Number(order.discount_amount) !== expectedDiscount) problems.push(`discount ${order.discount_amount} instead of ${expectedDiscount}`);
    if (expectedDiscount && order.discount_id !== payment.provider_discount_id) problems.push('discount id');
    if (String(order.currency || '').toUpperCase() !== payment.currency) problems.push(`currency ${order.currency}`);
    if (problems.length) {
        await db.run("UPDATE learn_payments SET status = 'review', status_detail = $2, provider_order_id = COALESCE(provider_order_id, $3), updated_at = now() WHERE id = $1 AND status <> 'success'",
            [payment.id, `Paid but not matching: ${problems.join(', ')}`.slice(0, 200), order.id]);
        console.error(`[billing] payment ${payment.id} needs review: ${problems.join(', ')}`);
        return { outcome: 'review', payment };
    }

    const paidAt = order.created_at || new Date().toISOString();
    return grantPaid(db, payment, {
        source: 'polar',
        via,
        paidAt,
        invoice: true,
        hold: (detail) => db.run("UPDATE learn_payments SET status = 'review', status_detail = $2, provider_order_id = COALESCE(provider_order_id, $3), updated_at = now() WHERE id = $1 AND status <> 'success'",
            [payment.id, detail.slice(0, 200), order.id]),
        save: async (licenseId, receiptNumber) => {
            await db.run(
                `UPDATE learn_payments SET status = 'success', status_detail = NULL, paid_at = $2, provider_order_id = $3,
                        customer_code = COALESCE($4, customer_code), channel = $5, license_id = $6,
                        invoice_number = COALESCE(invoice_number, $7), updated_at = now()
                  WHERE id = $1`,
                [payment.id, paidAt, order.id, order.customer_id ? String(order.customer_id).slice(0, 60) : null,
                    String(checkout.payment_method_type || 'card').slice(0, 30), licenseId, receiptNumber]);
            // What Polar added on top of our price, for our receipt.
            await keepPolarFigures(db, payment.id, order);
        },
    });
}

// ── What Polar charged, for our receipt ──
const RECEIPT_LATER = () => new BillingError(503, 'RECEIPT_LATER', 'This receipt cannot be prepared right now. Please try again in a moment.');

/** The sales tax Polar added and what the card was charged in all, as Polar's order says them. */
function figuresOfOrder(order) {
    const cents = (v) => (v != null && Number.isFinite(Number(v)) && Number(v) >= 0 ? Math.round(Number(v)) : null);
    return {
        tax: cents(order?.tax_amount),
        total: cents(order?.total_amount),
        number: String(order?.invoice_number || order?.receipt_number || '').replace(/[^\w .\/#-]/g, '').trim().slice(0, 60) || null,
    };
}

/**
 * Keeps them with the payment (migration 058). Never stops a confirmation: when they
 * could not be kept, the receipt asks Polar again.
 */
async function keepPolarFigures(db, paymentId, order) {
    try {
        if (!(await hasColumn(db, 'learn_payments', 'total_amount'))) return false;
        const f = figuresOfOrder(order);
        if (f.total == null) return false;
        await db.run(
            `UPDATE learn_payments SET tax_amount = $2, total_amount = $3,
                    provider_invoice_number = COALESCE($4, provider_invoice_number)
              WHERE id = $1 AND provider = 'polar'`,
            [paymentId, f.tax ?? 0, f.total, f.number]);
        return true;
    } catch (err) {
        console.error(`[billing] the tax and total of payment ${paymentId} were not kept:`, err.message);
        return false;
    }
}

/**
 * The figures of a Polar payment for our receipt: the ones kept at its confirmation, or,
 * for a payment confirmed before they were kept, Polar's own order asked once more.
 * A receipt is never built on a guess: when Polar cannot answer, it is asked for later.
 */
async function polarFiguresFor(db, row) {
    if (row.total_amount != null) {
        return { tax: Number(row.tax_amount) || 0, total: Number(row.total_amount), number: row.provider_invoice_number || null };
    }
    if (!polar.isId(row.provider_order_id)) throw RECEIPT_LATER();
    let order;
    try {
        order = await polar.getOrder(row.provider_order_id);
    } catch (err) {
        console.error(`[billing] receipt of payment ${row.id}: Polar could not be asked:`, err.message);
        throw RECEIPT_LATER();
    }
    const f = figuresOfOrder(order);
    // The order of this very payment, in its currency, or nothing.
    if (!order || order.id !== row.provider_order_id || f.total == null
        || (row.provider_checkout_id && order.checkout_id !== row.provider_checkout_id)
        || String(order.currency || '').toUpperCase() !== String(row.currency || '').toUpperCase()) {
        console.error(`[billing] receipt of payment ${row.id}: Polar's order does not match`);
        throw RECEIPT_LATER();
    }
    await keepPolarFigures(db, row.id, order);
    return { tax: f.tax ?? 0, total: f.total, number: f.number };
}

/** How a voucher is named on the invoice or receipt. A welcome voucher's code is not printed. */
function voucherLine(voucher, lang) {
    const fr = lang === 'fr';
    const pct = voucher?.discount_type === 'percent' && Number(voucher.percent_off) > 0 ? Number(voucher.percent_off) : 0;
    const tail = pct ? (fr ? ` (-${pct} %)` : ` (-${pct}%)`) : '';
    if (voucher?.kind === 'welcome') return `${fr ? 'Bon de bienvenue' : 'Welcome voucher'}${tail}`;
    if (voucher?.code) return `${fr ? 'Code' : 'Voucher'} ${voucher.code}${tail}`;
    return fr ? 'Réduction' : 'Discount';
}

/** Ends the license, credit schedule, and portal access that a payment gave (refund, dispute). */
async function reversePayment(db, reference, status, reason) {
    const p = await db.get("UPDATE learn_payments SET status = $2, status_detail = $3, updated_at = now() WHERE reference = $1 AND status IN ('success', 'review', 'initialized') RETURNING id, user_id, provider", [reference, status, reason.slice(0, 200)]);
    if (!p) return false;
    const revoked = await db.all(
        'UPDATE learn_licenses SET revoked_at = now(), revoke_reason = $2 WHERE source = $3 AND external_ref = $1 AND revoked_at IS NULL RETURNING id',
        [reference, status, p.provider === 'polar' ? 'polar' : 'paystack']);
    if (revoked.length) {
        await creditRenewals.revokeSchedulesForLicenses(db, revoked.map(r => r.id), { reason: status }).catch(() => []);
        const u = await db.get('SELECT id, role FROM users WHERE id = $1', [p.user_id]).catch(() => null);
        if (u?.role === 'learner') {
            const stillExam = await access.examPass(db, { id: p.user_id, organization_id: null }).catch(() => null);
            if (!stillExam) {
                await require('./sessionService').endAllForUser(db, p.user_id, status, null, { portal: true }).catch(() => 0);
            }
        }
    }
    await access.logAccess(db, { userId: p.user_id, action: status === 'refunded' ? 'premium_refunded' : 'premium_disputed', detail: { reference, reason } });
    require('./learnEvents').notifyUser(p.user_id, status);
    return true;
}

// ── Webhook ──
const planCodeOf = (plan) => (plan && typeof plan === 'object' ? plan.plan_code : typeof plan === 'string' ? plan : null) || null;

/** The website account behind a Paystack customer (subscription, earlier payment, then email). */
async function userForCustomer(db, customer) {
    const code = customer?.customer_code;
    if (code) {
        const s = await db.get('SELECT user_id FROM learn_subscriptions WHERE customer_code = $1 ORDER BY updated_at DESC LIMIT 1', [code]);
        if (s) return s.user_id;
        const p = await db.get('SELECT user_id FROM learn_payments WHERE customer_code = $1 ORDER BY created_at DESC LIMIT 1', [code]);
        if (p) return p.user_id;
    }
    if (customer?.email) {
        const u = await db.get("SELECT id FROM users WHERE email_key = lfwn_email_key($1) AND role IN ('learner', 'student') LIMIT 1", [customer.email]);
        if (u) return u.id;
    }
    return null;
}

/**
 * A signed notification from Paystack (signature already checked). Returns
 * the outcome; throws on a temporary problem so Paystack sends it again.
 */
async function handleWebhook(db, raw, body) {
    const event = String(body?.event || '').slice(0, 60);
    const data = body?.data || {};
    const reference = String(data.reference || data.transaction_reference || data.transaction?.reference || '').slice(0, 100) || null;
    const hash = sha256(raw);
    const row = await db.get(
        `INSERT INTO learn_payment_events (body_hash, event, reference) VALUES ($1, $2, $3)
         ON CONFLICT (body_hash) DO UPDATE SET received_at = learn_payment_events.received_at
         RETURNING id, processed_at`, [hash, event || 'unknown', reference]);
    if (row.processed_at) return 'duplicate';

    let outcome = 'ignored';
    try {
        switch (event) {
            case 'charge.success': {
                if (!reference) break;
                let payment = await db.get('SELECT id FROM learn_payments WHERE reference = $1', [reference]);
                const plan = planCodeOf(data.plan);
                if (!payment && plan) {
                    // A subscription renewal: Paystack made this charge, we record it, then check it like any other.
                    const offer = await db.get('SELECT * FROM learn_offers WHERE paystack_plan_code = $1 ORDER BY active DESC, id LIMIT 1', [plan]);
                    const userId = await userForCustomer(db, data.customer);
                    if (!offer || !userId) { outcome = 'unmatched'; break; }
                    payment = await db.get(
                        `INSERT INTO learn_payments (user_id, offer_id, reference, amount, currency, display_amount, display_currency, days, renewal, customer_code)
                         VALUES ($1, $2, $3, $4, $5, $4, $5, $6, true, $7) ON CONFLICT (reference) DO NOTHING RETURNING id`,
                        [userId, offer.id, reference, offer.amount, offer.currency, offer.days, data.customer?.customer_code || null]);
                }
                if (!payment && !(await db.get('SELECT id FROM learn_payments WHERE reference = $1', [reference]))) { outcome = 'unknown'; break; }
                outcome = (await fulfil(db, reference, { via: 'webhook' })).outcome;
                break;
            }
            case 'subscription.create': {
                const userId = await userForCustomer(db, data.customer);
                const plan = planCodeOf(data.plan);
                if (!userId || !data.subscription_code) { outcome = 'unmatched'; break; }
                const offer = plan ? await db.get('SELECT id FROM learn_offers WHERE paystack_plan_code = $1 ORDER BY active DESC, id LIMIT 1', [plan]) : null;
                await db.run(
                    `INSERT INTO learn_subscriptions (user_id, offer_id, subscription_code, email_token, plan_code, customer_code, status, next_payment_date)
                     VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
                     ON CONFLICT (subscription_code) DO UPDATE SET status = EXCLUDED.status, next_payment_date = EXCLUDED.next_payment_date,
                         email_token = COALESCE(EXCLUDED.email_token, learn_subscriptions.email_token), updated_at = now()`,
                    [userId, offer?.id || null, String(data.subscription_code).slice(0, 60), data.email_token ? String(data.email_token).slice(0, 100) : null,
                        plan, data.customer?.customer_code || null, String(data.status || 'active').slice(0, 20), data.next_payment_date || null]);
                outcome = 'subscription';
                break;
            }
            case 'subscription.not_renew':
            case 'subscription.disable':
            case 'subscription.expiring_cards':
            case 'invoice.payment_failed':
            case 'invoice.update': {
                const code = data.subscription_code || data.subscription?.subscription_code;
                if (!code) break;
                const status = event === 'subscription.not_renew' ? 'non-renewing'
                    : event === 'subscription.disable' ? (data.status === 'complete' ? 'completed' : 'cancelled')
                    : event === 'invoice.payment_failed' ? 'attention'
                    : null;
                await db.run(
                    `UPDATE learn_subscriptions SET status = COALESCE($2, status),
                            next_payment_date = COALESCE($3, next_payment_date), updated_at = now() WHERE subscription_code = $1`,
                    [String(code).slice(0, 60), status, data.next_payment_date || data.subscription?.next_payment_date || null]);
                outcome = 'subscription';
                break;
            }
            case 'refund.processed': {
                if (!reference) break;
                const p = await db.get('SELECT amount FROM learn_payments WHERE reference = $1', [reference]);
                if (!p) { outcome = 'unknown'; break; }
                const refunded = Number(data.amount);
                // A partial refund keeps Premium (the team decides); a full one ends it.
                if (!refunded || refunded >= Number(p.amount)) outcome = (await reversePayment(db, reference, 'refunded', 'Refunded on Paystack')) ? 'refunded' : 'already';
                else outcome = 'partial_refund';
                break;
            }
            case 'charge.dispute.create': {
                if (!reference) break;
                outcome = (await reversePayment(db, reference, 'disputed', `Dispute opened on Paystack (${String(data.category || '').slice(0, 40)})`)) ? 'disputed' : 'already';
                break;
            }
            default:
                break;
        }
        await db.run('UPDATE learn_payment_events SET processed_at = now(), outcome = $2, error = NULL WHERE id = $1', [row.id, outcome]);
        return outcome;
    } catch (err) {
        await db.run('UPDATE learn_payment_events SET outcome = $2, error = $3 WHERE id = $1', [row.id, 'error', String(err.message).slice(0, 300)]).catch(() => {});
        throw err;
    }
}

/** The payment a Polar notification is about: by its order, its checkout, then our reference. */
async function polarPaymentOf(db, { orderId, checkoutId, reference }) {
    if (polar.isId(orderId)) {
        const p = await db.get("SELECT id, reference FROM learn_payments WHERE provider = 'polar' AND provider_order_id = $1", [orderId]);
        if (p) return p;
    }
    if (polar.isId(checkoutId)) {
        const p = await db.get("SELECT id, reference FROM learn_payments WHERE provider = 'polar' AND provider_checkout_id = $1 ORDER BY id DESC LIMIT 1", [checkoutId]);
        if (p) return p;
    }
    if (reference) return db.get("SELECT id, reference FROM learn_payments WHERE provider = 'polar' AND reference = $1", [reference]);
    return null;
}

/**
 * A signed notification from Polar (signature already checked). The event's
 * own id makes it count once, however often Polar sends it again. Returns the
 * outcome; throws on a temporary problem so Polar sends it again.
 */
async function handlePolarWebhook(db, body, webhookId) {
    const event = String(body?.type || '').slice(0, 60);
    const data = body?.data && typeof body.data === 'object' ? body.data : {};
    const hinted = typeof data.metadata?.reference === 'string' ? data.metadata.reference.slice(0, 100) : null;
    const row = await db.get(
        `INSERT INTO learn_payment_events (provider, body_hash, event, reference) VALUES ('polar', $1, $2, $3)
         ON CONFLICT (body_hash) DO UPDATE SET received_at = learn_payment_events.received_at
         RETURNING id, processed_at`, [sha256(`polar:${webhookId}`), event || 'unknown', hinted]);
    if (row.processed_at) return 'duplicate';

    let outcome = 'ignored';
    try {
        switch (event) {
            case 'order.paid': {
                const payment = await polarPaymentOf(db, { orderId: data.id, checkoutId: data.checkout_id, reference: hinted });
                if (!payment) { outcome = 'unknown'; break; }
                outcome = (await fulfil(db, payment.reference, { via: 'webhook' })).outcome;
                // Polar's API has not caught up with its own notification yet: have it sent again.
                if (outcome === 'pending') throw new Error('order not confirmed by the API yet');
                break;
            }
            case 'order.refunded': {
                const payment = await polarPaymentOf(db, { orderId: data.id, checkoutId: data.checkout_id, reference: hinted });
                if (!payment) { outcome = 'unknown'; break; }
                const order = await polar.getOrder(String(data.id)); // what Polar says now, not what the notification said
                // A partial refund keeps the plan (the team decides); a full one ends it.
                if (order?.status === 'refunded') outcome = (await reversePayment(db, payment.reference, 'refunded', 'Refunded on Polar')) ? 'refunded' : 'already';
                else outcome = 'partial_refund';
                break;
            }
            case 'dispute.created':
            case 'dispute.updated': {
                const payment = await polarPaymentOf(db, { orderId: data.order_id });
                if (!payment) { outcome = 'unknown'; break; }
                // A real chargeback ends the plan. A dispute Polar prevented (it refunds the buyer
                // itself: the refund notification ends the plan) or one that was won changes nothing here.
                const state = String(data.status || '');
                if (['needs_response', 'under_review', 'lost'].includes(state)) {
                    outcome = (await reversePayment(db, payment.reference, 'disputed', `Dispute opened on Polar (${String(data.reason || state).slice(0, 40)})`)) ? 'disputed' : 'already';
                } else {
                    outcome = `dispute_${state.replace(/[^a-z_]/g, '').slice(0, 20) || 'unknown'}`;
                }
                break;
            }
            default:
                break;
        }
        await db.run('UPDATE learn_payment_events SET processed_at = now(), outcome = $2, error = NULL WHERE id = $1', [row.id, outcome]);
        return outcome;
    } catch (err) {
        await db.run('UPDATE learn_payment_events SET outcome = $2, error = $3 WHERE id = $1', [row.id, 'error', String(err.message).slice(0, 300)]).catch(() => {});
        throw err;
    }
}

// ── Invoices and receipts (PDF generation & email delivery) ──
/**
 * The PDF of a paid payment: our invoice when Paystack took it, our receipt when Polar did
 * (Polar is the seller of record and issues the tax invoice; ours confirms the payment with
 * the figures Polar charged).
 */
async function buildInvoicePdfForPayment(db, paymentId, inLang = null) {
    const row = await db.get(
        `SELECT p.*,
                u.first_name, u.last_name, u.email, u.country, u.whatsapp, u.preferred_lang,
                o.name_en, o.name_fr, o.description_en, o.description_fr, o.plan_tier,
                l.starts_at, l.ends_at
           FROM learn_payments p
           JOIN users u ON u.id = p.user_id
           LEFT JOIN learn_offers o ON o.id = p.offer_id
           LEFT JOIN learn_licenses l ON l.id = p.license_id
          WHERE p.id = $1 AND p.status = 'success'`,
        [paymentId]);
    if (!row) return null;

    const kind = row.provider === 'polar' ? 'receipt' : 'invoice';
    // Asked before a number is given: a receipt that cannot be built yet takes none.
    const figures = kind === 'receipt' ? await polarFiguresFor(db, row) : null;
    const discountAmount = Math.max(0, Number(row.discount_amount) || 0);
    const voucher = discountAmount && row.voucher_id
        ? await db.get('SELECT * FROM learn_vouchers WHERE id = $1', [row.voucher_id]).catch(() => null)
        : null;

    let invoiceNumber = row.invoice_number || invoicePdf.formatInvoiceNumber(row.id, row.paid_at || row.created_at);
    if (!row.invoice_number) {
        const assigned = await db.get(
            `UPDATE learn_payments SET invoice_number = $2
              WHERE id = $1 AND invoice_number IS NULL
             RETURNING invoice_number`,
            [row.id, invoiceNumber]);
        if (!assigned) {
            const current = await db.get('SELECT invoice_number FROM learn_payments WHERE id = $1', [row.id]);
            if (current?.invoice_number) invoiceNumber = current.invoice_number;
        }
    }

    const siteLang = row.preferred_lang === 'fr' ? 'fr' : 'en';
    const lang = inLang || siteLang;
    const customerName = `${row.first_name || ''} ${row.last_name || ''}`.trim() || row.email;
    const displayAmount = Number(row.display_amount ?? row.amount);
    const displayCurrency = row.display_currency || row.currency;
    // The price before the voucher, what it took off, the tax Polar added, what was paid in all.
    const amounts = {
        list: discountAmount && row.list_amount != null ? Number(row.list_amount) : displayAmount + discountAmount,
        discount: discountAmount,
        discountLabel: discountAmount ? voucherLine(voucher, lang) : null,
        tax: figures ? figures.tax : null,
        total: figures ? figures.total : displayAmount,
    };
    const buffer = await invoicePdf.generateInvoicePdf({
        kind,
        company: kind === 'receipt' ? 'Polar' : 'Paystack',
        tier: row.plan_tier,
        listAmount: amounts.list,
        discountAmount: amounts.discount,
        discountLabel: amounts.discountLabel,
        taxAmount: amounts.tax,
        totalAmount: amounts.total,
        sellerNumber: figures?.number || null,
        invoiceNumber,
        reference: row.reference,
        providerTransactionId: row.provider_transaction_id,
        paidAt: row.paid_at || row.created_at,
        lang,
        customer: {
            name: customerName,
            email: row.email,
            country: row.country,
            whatsapp: row.whatsapp,
        },
        offer: {
            name: (lang === 'fr' ? row.name_fr : row.name_en) || row.name_en || 'Learn French with Natives Premium',
            description: (lang === 'fr' ? row.description_fr : row.description_en) || null,
            days: row.days,
        },
        displayAmount,
        displayCurrency,
        chargeAmount: Number(row.amount),
        chargeCurrency: row.currency,
        fxRate: row.fx_rate ? Number(row.fx_rate) : null,
        channel: row.channel,
        startsAt: row.starts_at || row.paid_at || row.created_at,
        endsAt: row.ends_at,
    });

    return {
        buffer,
        invoiceNumber,
        kind,
        filename: `${kind === 'receipt' ? 'Receipt' : 'Invoice'}-${invoiceNumber}.pdf`,
        row,
        lang,
        siteLang,
        amounts,
    };
}

/**
 * Emails the invoice or receipt of a paid payment, once (the payment row is claimed first).
 * A sending that fails is tried again by itself, after 1 and then 5 minutes: the mail service,
 * or Polar asked for the tax, may only be busy. The PDF stays downloadable whatever happens.
 */
async function sendInvoiceEmail(db, paymentId, attempt = 1) {
    const claimed = await db.get(
        `UPDATE learn_payments SET invoice_emailed_at = now()
          WHERE id = $1 AND status = 'success' AND invoice_emailed_at IS NULL
         RETURNING id`,
        [paymentId]);
    if (!claimed) return { skipped: true };

    try {
        const built = await buildInvoicePdfForPayment(db, paymentId, MAIL_LANG);
        if (!built) {
            await db.run('UPDATE learn_payments SET invoice_emailed_at = NULL WHERE id = $1', [paymentId]).catch(() => {});
            return { skipped: true };
        }

        const { buffer, invoiceNumber, filename, row, lang, siteLang, kind, amounts } = built;
        const base = siteBase() || 'https://www.learnfrenchwithnatives.com';
        const coursesUrl = `${base}${siteLang === 'fr' ? '/fr/apprendre/' : '/learn/'}`;
        const subscriptionUrlVal = `${base}${SUBSCRIPTION_PAGE[siteLang]}`;
        const displayCurrency = row.display_currency || row.currency;
        // What was paid in all: with Polar, its sales tax included.
        const displayAmount = Number(amounts.total ?? row.display_amount ?? row.amount);
        const money = (v) => invoicePdf.formatMoney(v, displayCurrency, lang);
        const formattedDisplay = money(displayAmount);
        const amountLabel = displayCurrency === 'USD' && !formattedDisplay.includes('USD')
            ? `${formattedDisplay} USD`
            : formattedDisplay;
        // Shown line by line only when something changed the price (a voucher, a tax).
        const detailed = amounts.discount > 0 || amounts.tax > 0;
        const chargedLabel = displayCurrency !== row.currency
            ? invoicePdf.formatMoney(row.amount, row.currency, lang)
            : null;
        const paidDate = invoicePdf.formatDate(row.paid_at || row.created_at, lang);
        const validUntil = row.ends_at ? invoicePdf.formatDate(row.ends_at, lang) : null;
        const offerName = (lang === 'fr' ? row.name_fr : row.name_en) || row.name_en || 'Premium';
        const mail = paymentInvoice({
            lang,
            kind,
            company: kind === 'receipt' ? 'Polar' : 'Paystack',
            priceLabel: detailed ? money(amounts.list) : null,
            discountLabel: amounts.discount > 0 ? amounts.discountLabel : null,
            discountValue: amounts.discount > 0 ? `-${money(amounts.discount)}` : null,
            taxValue: kind === 'receipt' && detailed ? money(amounts.tax || 0) : null,
            name: row.first_name || row.email.split('@')[0],
            invoiceNumber,
            offerName,
            amountLabel,
            chargedLabel,
            paidDate,
            validUntil,
            reference: row.reference,
            coursesUrl,
            subscriptionUrl: subscriptionUrlVal,
        });

        if (String(process.env.LEARN_EMAIL_DRY_RUN || '').toLowerCase() === 'true') {
            console.log(`[learn-invoice-email] dry-run to ${maskEmail(row.email)}: ${mail.subject} (${filename}, ${buffer.length} bytes)`);
            return { ok: true, dryRun: true, invoiceNumber, filename, ...mail };
        }

        const from = process.env.EMAIL_FROM || process.env.EMAIL_USER || 'support@learnfrenchwithnatives.com';
        const fromName = process.env.EMAIL_FROM_NAME || 'Learn French with Natives';
        await sendEmail({
            from: from.includes('<') ? from : `${fromName} <${from}>`,
            to: row.email,
            subject: mail.subject,
            html: mail.html,
            text: mail.text,
            attachments: [{ filename, content: buffer }],
            // The proof of a payment: it may use the places kept back when the day's emails are
            // nearly all sent, and waits rather than being lost (emails/brevoService.js).
            important: true,
        });
        return { ok: true, invoiceNumber, filename };
    } catch (err) {
        await db.run('UPDATE learn_payments SET invoice_emailed_at = NULL WHERE id = $1', [paymentId]).catch(() => {});
        console.error(`[billing] invoice email failed for payment ${paymentId} (try ${attempt} of 3):`, err.message);
        if (attempt < 3) {
            const again = setTimeout(() => {
                sendInvoiceEmail(db, paymentId, attempt + 1).catch(() => {}); // logged above, at its own try
            }, (attempt === 1 ? 60 : 300) * 1000);
            if (typeof again.unref === 'function') again.unref();
        }
        throw err;
    }
}

module.exports = {
    CURRENCIES, PLAN_TIERS, BILLING_PERIODS, PERIOD_DAYS, CANONICAL_PLAN_CODES, DEFAULT_PLAN_CONFIG,
    BillingError, ensurePlanSchema, enabled, publicOffer, activeOffers,
    getPlanCatalog, savePlanCatalog, cleanOffer, startCheckout, fulfil, reversePayment, handleWebhook,
    apiBase, accountUrl, subscriptionUrl, buildInvoicePdfForPayment, sendInvoiceEmail, withUserLock,
    PROVIDERS, activeProvider, providerStatus, providerInfo, setProvider,
    polarSchemaReady, polarProductSpec, syncPolarProducts, queuePolarSync, polarSyncState, handlePolarWebhook,
};
