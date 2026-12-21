/**
 * Polar (polar.sh): the few calls the payments need, made from the server only.
 *
 *  - Polar is the seller of record: its hosted checkout takes the card, adds
 *    the sales tax of the buyer's country and sends the receipt. No payment
 *    detail ever reaches our servers.
 *  - The access keys never leave the server and are never logged. The website
 *    only ever receives Polar's checkout address.
 *  - Two separate worlds: production (real money) and the sandbox (test cards).
 *    POLAR_ENV=sandbox selects the sandbox, and is refused on the live server:
 *    there, a test card would hand out real access.
 *  - Webhooks are only believed with a valid signature (Standard Webhooks:
 *    HMAC-SHA256 of "id.timestamp.body"), and even then a payment is confirmed
 *    by asking Polar's API again (services/billing.js).
 *
 * Settings (backend/.env):
 *   POLAR_API_KEY            production access token   (polar_api_key also read)
 *   POLAR_WEBHOOK_SECRET     production webhook secret (whsec_…)
 *   POLAR_SANDBOX_API_KEY    sandbox access token      (polar_sandbox_api_key also read)
 *   POLAR_SANDBOX_WEBHOOK_SECRET
 *   POLAR_ENV                production (default) | sandbox
 */
const crypto = require('crypto');

const IS_PROD = process.env.NODE_ENV === 'production';
// The shape of Polar's answers we were written against; sent with every call.
const API_VERSION = '2026-10';
const SIGNATURE_TOLERANCE_S = 300;

const setting = (...names) => {
    for (const n of names) {
        const v = String(process.env[n] || '').trim();
        if (v) return v;
    }
    return '';
};

function config() {
    const env = setting('POLAR_ENV').toLowerCase() === 'sandbox' ? 'sandbox' : 'production';
    const sandboxRefused = env === 'sandbox' && IS_PROD;
    const key = env === 'sandbox'
        ? setting('POLAR_SANDBOX_API_KEY', 'polar_sandbox_api_key')
        : setting('POLAR_API_KEY', 'polar_api_key');
    const webhookSecret = env === 'sandbox' ? setting('POLAR_SANDBOX_WEBHOOK_SECRET') : setting('POLAR_WEBHOOK_SECRET');
    let base = env === 'sandbox' ? 'https://sandbox-api.polar.sh' : 'https://api.polar.sh';
    // Another API address only outside production (local tests against a stand-in).
    if (!IS_PROD && process.env.POLAR_API_BASE) base = String(process.env.POLAR_API_BASE).replace(/\/+$/, '');
    const keyOk = /^polar_(oat|pat)_[A-Za-z0-9]+$/.test(key);
    const enabled = keyOk && !sandboxRefused;
    return {
        env,
        key,
        base,
        webhookSecret,
        enabled,
        // The sandbox was asked for on the live server: refused, whatever the key.
        sandboxRefused,
        webhookReady: /^whsec_[A-Za-z0-9+/=_-]+$/.test(webhookSecret),
        mode: !enabled ? 'off' : env === 'sandbox' ? 'test' : 'live',
    };
}

class PolarError extends Error {
    constructor(message, { status = 0, transient = false, detail = '' } = {}) {
        super(message);
        this.status = status;
        this.transient = transient;
        this.detail = detail;
    }
}

const scrub = (s) => String(s || '')
    .replace(/polar_[a-z]+_[A-Za-z0-9]+/g, '<key>')
    .replace(/whsec_[A-Za-z0-9+/=_-]+/g, '<secret>');

/** Polar's reason in one line. A refused request lists its fields: they are named (never their values). */
function reasonOf(data, status) {
    if (typeof data?.detail === 'string') return data.detail;
    if (Array.isArray(data?.detail) && data.detail.length) {
        return [...new Set(data.detail.map((d) => `${(d?.loc || []).slice(-1)[0] ?? 'request'}: ${d?.msg || 'refused'}`))].slice(0, 3).join('; ');
    }
    return data?.error || `HTTP ${status}`;
}

const pause = (ms) => new Promise((r) => setTimeout(r, ms));

/**
 * One call to Polar's API. Polar limits how many calls an account makes per
 * minute and answers 429 with the time to wait (Retry-After): a learner's
 * payment waits a moment and tries once more; the product sync, which nobody
 * is waiting for ({ patient: true }), waits as long as Polar asks, a few times.
 */
async function call(method, path, body, { patient = false } = {}) {
    const { key, base, enabled } = config();
    if (!enabled) throw new PolarError('Payments are not configured (Polar access key).');
    const retries = patient ? 4 : 1;
    const longest = patient ? 65000 : 3000;
    let res;
    for (let attempt = 0; ; attempt++) {
        try {
            res = await fetch(`${base}${path}`, {
                method,
                headers: {
                    Authorization: `Bearer ${key}`,
                    Accept: 'application/json',
                    'Polar-Version': API_VERSION,
                    ...(body === undefined ? {} : { 'Content-Type': 'application/json' }),
                },
                body: body === undefined ? undefined : JSON.stringify(body),
                signal: AbortSignal.timeout(15000),
            });
        } catch (err) {
            throw new PolarError(`Polar unreachable (${err.name})`, { transient: true });
        }
        if (res.status !== 429 || attempt >= retries) break;
        const asked = Number(res.headers.get('retry-after'));
        const wait = Number.isFinite(asked) && asked > 0 ? asked * 1000 + 250 : 1500 * (attempt + 1);
        if (wait > longest) break;
        await res.arrayBuffer().catch(() => {});
        await pause(wait);
    }
    const text = await res.text().catch(() => '');
    let data = null;
    try { data = text ? JSON.parse(text) : null; } catch { /* not JSON */ }
    if (!res.ok) {
        // Polar's message never contains the key; it is scrubbed and kept short all the same.
        const detail = scrub(text).slice(0, 600);
        const msg = res.status === 429
            ? 'too many requests for the moment (try again in a minute)'
            : scrub(reasonOf(data, res.status)).slice(0, 240);
        throw new PolarError(`Polar: ${msg}`, { status: res.status, transient: res.status >= 500 || res.status === 429, detail });
    }
    return data;
}

// ── Products: one per plan of our catalog, found by the plan code we stored on it ──
const PLAN_CODE_RE = /^[a-z0-9][a-z0-9-]{1,38}$/;
const livePrice = (product) => (product?.prices || []).filter((p) => !p.is_archived);

async function findProduct(planCode) {
    if (!PLAN_CODE_RE.test(String(planCode || ''))) return null;
    const out = await call('GET', `/v1/products/?${new URLSearchParams({ 'metadata[plan_code]': planCode, limit: '20' })}`);
    // The filter is only a hint: the stored plan code is read again here.
    const mine = (out?.items || []).filter((p) => p?.metadata?.plan_code === planCode);
    return mine.find((p) => !p.is_archived) || mine[0] || null;
}

/**
 * Every product of the account that carries one of our plan codes, by plan
 * code (the one on sale first, when a plan has an archived twin). One call for
 * the whole catalog, where findProduct() costs one call per plan.
 */
async function listPlanProducts(opts) {
    const byCode = new Map();
    for (let page = 1; page <= 30; page++) {
        const out = await call('GET', `/v1/products/?${new URLSearchParams({ limit: '100', page: String(page) })}`, undefined, opts);
        for (const p of out?.items || []) {
            const code = p?.metadata?.plan_code;
            if (typeof code !== 'string' || !PLAN_CODE_RE.test(code)) continue;
            const had = byCode.get(code);
            if (!had || (had.is_archived && !p.is_archived)) byCode.set(code, p);
        }
        if (page >= Number(out?.pagination?.max_page || 1)) break;
    }
    return byCode;
}

/**
 * The Polar product of one plan, as our catalog describes it: created when
 * missing, corrected when its price or wording no longer match. Our database
 * stays the only place where prices are decided.
 *   spec: { planCode, name, description, amount (cents), currency, metadata }
 * Answers { product, change }: created | updated | unchanged.
 * known: the plan's product when the caller already listed them (null: none).
 */
async function syncProduct(spec, { known, patient = false } = {}) {
    const opts = { patient };
    const currency = String(spec.currency || '').toLowerCase();
    const amount = Number(spec.amount);
    if (!PLAN_CODE_RE.test(String(spec.planCode || '')) || !Number.isSafeInteger(amount) || amount < 50 || !/^[a-z]{3}$/.test(currency)) {
        throw new PolarError('Polar: this plan cannot be described as a product');
    }
    const price = { amount_type: 'fixed', price_amount: amount, price_currency: currency };
    const metadata = { ...(spec.metadata || {}), plan_code: spec.planCode };
    const name = String(spec.name || spec.planCode).slice(0, 64);
    const description = String(spec.description || '').slice(0, 2000) || null;

    const found = known === undefined ? await findProduct(spec.planCode) : known;
    if (!found) {
        const product = await call('POST', '/v1/products/', { name, description, visibility: 'private', prices: [price], metadata }, opts);
        return { product, change: 'created' };
    }
    const prices = livePrice(found);
    const samePrice = prices.length === 1 && prices[0].amount_type === 'fixed'
        && Number(prices[0].price_amount) === amount && String(prices[0].price_currency).toLowerCase() === currency;
    const sameMeta = Object.entries(metadata).every(([k, v]) => String(found.metadata?.[k]) === String(v));
    if (samePrice && sameMeta && !found.is_archived && found.is_recurring === false
        && found.name === name && (found.description || null) === description && found.visibility === 'private') {
        return { product: found, change: 'unchanged' };
    }
    // A one-time product cannot become recurring (or the reverse): Polar would need a new product.
    if (found.is_recurring !== false) throw new PolarError('Polar: the product of this plan is a subscription; archive it in Polar first');
    const product = await call('PATCH', `/v1/products/${encodeURIComponent(found.id)}`, {
        name,
        description,
        visibility: 'private',
        is_archived: false,
        metadata: { ...(found.metadata || {}), ...metadata },
        ...(samePrice ? {} : { prices: [price] }),
    }, opts);
    return { product, change: 'updated' };
}

/** The product of one plan, brought in line with our catalog first (see syncProduct). */
const ensureProduct = async (spec) => (await syncProduct(spec)).product;

/**
 * Takes the product of a plan we no longer sell off Polar's shelves (archived,
 * never deleted: its past orders stay). Only a product that carries our plan
 * code is ever touched. Answers archived | unchanged | none (no such product).
 */
async function archiveProduct(planCode, { known, patient = false } = {}) {
    const found = known === undefined ? await findProduct(planCode) : known;
    if (!found) return 'none';
    if (found.is_archived) return 'unchanged';
    await call('PATCH', `/v1/products/${encodeURIComponent(found.id)}`, { is_archived: true }, { patient });
    return 'archived';
}

// ── Checkout ──
const publicIp = (ip) => {
    const v = String(ip || '').replace('::ffff:', '');
    if (!v || v === '::1' || /^(127\.|10\.|192\.168\.|169\.254\.|172\.(1[6-9]|2\d|3[01])\.)/.test(v) || /^(fc|fd|fe80)/i.test(v)) return null;
    return /^[0-9a-fA-F:.]{3,45}$/.test(v) ? v : null;
};

/**
 * Opens Polar's checkout page for one product and one of our payment references.
 * The reference, the account and the plan travel in the checkout's metadata:
 * only our key can write them, and Polar copies them to the order.
 */
async function createCheckout({ productId, reference, userId, offerCode, email, name, ip, lang, successUrl, returnUrl, discountId }) {
    const required = {
        products: [productId],
        external_customer_id: String(userId),
        metadata: { reference, user_id: String(userId), offer: offerCode },
        success_url: successUrl,
        return_url: returnUrl,
        // Polar's own code box stays closed. A voucher checked by our server comes as
        // discount_id: Polar applies it, and the buyer can neither change it nor add one.
        allow_discount_codes: false,
        ...(discountId ? { discount_id: discountId } : {}),
    };
    const comfort = {
        ...(email ? { customer_email: email } : {}),
        ...(name ? { customer_name: String(name).slice(0, 120) } : {}),
        ...(publicIp(ip) ? { customer_ip_address: publicIp(ip) } : {}),
        ...(lang === 'fr' ? { locale: 'fr' } : {}),
    };
    try {
        return await call('POST', '/v1/checkouts/', { ...required, ...comfort });
    } catch (err) {
        // Polar refuses some addresses (a domain that takes no mail, an odd name): the page
        // then asks the buyer for them instead. Everything that matters stays as it was.
        if (err instanceof PolarError && err.status === 422 && /customer_|locale/.test(err.detail)) {
            return call('POST', '/v1/checkouts/', required);
        }
        throw err;
    }
}

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const isId = (id) => UUID_RE.test(String(id || ''));

// ── Discounts: one per voucher (services/learnOffers.js) ──
// Made WITHOUT a code: nobody can type it on Polar's page, so it only reaches a checkout
// our server opens (discount_id) for an account it has checked. That is what lets a
// voucher be for chosen people only. No limits are set here: they are counted on our side,
// where a payment page left open or abandoned is understood.
//   spec  { voucherId, name, type: 'percent'|'fixed', percent, amount (US cents), productIds, endsAt }
function discountBody(spec) {
    return {
        name: String(spec.name || 'Special offer').slice(0, 80),
        duration: 'once',
        ...(spec.type === 'percent'
            ? { type: 'percentage', basis_points: Math.round(Number(spec.percent) * 100) }
            : { type: 'fixed', amounts: { usd: Math.round(Number(spec.amount)) } }),
        products: spec.productIds && spec.productIds.length ? spec.productIds : null,
        ends_at: spec.endsAt ? new Date(spec.endsAt).toISOString() : null,
        metadata: { voucher_id: String(spec.voucherId), source: 'lfwn-voucher' },
    };
}

async function createDiscount(spec, opts) {
    const d = await call('POST', '/v1/discounts/', discountBody(spec), opts);
    if (!isId(d?.id)) throw new PolarError('Polar: unexpected discount');
    return d;
}

async function updateDiscount(id, spec, opts) {
    if (!isId(id)) throw new PolarError('Polar: not a discount id');
    // The kind of discount cannot change on Polar: name, value, products and end only.
    const { type, ...rest } = discountBody(spec);
    return call('PATCH', `/v1/discounts/${id}`, { type, ...rest }, opts);
}

async function getDiscount(id) {
    if (!isId(id)) throw new PolarError('Polar: not a discount id');
    return call('GET', `/v1/discounts/${id}`);
}

/** Ends a discount on Polar (kept, for the orders that used it). */
async function endDiscount(id, opts) {
    if (!isId(id)) throw new PolarError('Polar: not a discount id');
    return call('PATCH', `/v1/discounts/${id}`, { ends_at: new Date(Date.now() + 1000).toISOString() }, opts);
}

/** What Polar itself says about a checkout (the only proof we accept, with its order). */
const getCheckout = (id) => {
    if (!isId(id)) throw new PolarError('Polar: not a checkout id');
    return call('GET', `/v1/checkouts/${id}`);
};

const getOrder = (id) => {
    if (!isId(id)) throw new PolarError('Polar: not an order id');
    return call('GET', `/v1/orders/${id}`);
};

/** The orders a checkout produced (normally one). */
async function ordersOfCheckout(checkoutId) {
    if (!isId(checkoutId)) throw new PolarError('Polar: not a checkout id');
    const out = await call('GET', `/v1/orders/?${new URLSearchParams({ checkout_id: checkoutId, limit: '20' })}`);
    return (out?.items || []).filter((o) => o?.checkout_id === checkoutId);
}

// ── Webhook signature (Standard Webhooks) ──
const header = (headers, name) => {
    const v = headers?.[name];
    return typeof v === 'string' ? v : Array.isArray(v) ? String(v[0] || '') : '';
};

/** True when the notification was signed with our webhook secret, recently, over these exact bytes. */
function validSignature(rawBody, headers, now = Date.now()) {
    const { webhookSecret, webhookReady, enabled } = config();
    if (!enabled || !webhookReady || !Buffer.isBuffer(rawBody)) return false;
    const id = header(headers, 'webhook-id');
    const ts = header(headers, 'webhook-timestamp');
    const given = header(headers, 'webhook-signature');
    if (!id || id.length > 200 || !/^\d{1,12}$/.test(ts) || !given || given.length > 2000) return false;
    if (Math.abs(Math.floor(now / 1000) - Number(ts)) > SIGNATURE_TOLERANCE_S) return false;
    const signed = Buffer.concat([Buffer.from(`${id}.${ts}.`, 'utf8'), rawBody]);
    // Secrets made since September 2026 are Standard Webhooks keys (base64 after "whsec_");
    // older ones sign with the bytes of the whole string. Both are accepted, as Polar's own SDK does.
    const keys = [Buffer.from(webhookSecret, 'utf8')];
    const standard = Buffer.from(webhookSecret.slice('whsec_'.length), 'base64');
    if (standard.length) keys.unshift(standard);
    const expected = keys.map((k) => crypto.createHmac('sha256', k).update(signed).digest());
    for (const part of given.split(' ')) {
        const [version, value] = part.split(',');
        if (version !== 'v1' || !value) continue;
        const sig = Buffer.from(value, 'base64');
        if (expected.some((e) => e.length === sig.length && crypto.timingSafeEqual(e, sig))) return true;
    }
    return false;
}

/** Polar's own checkout pages only: the website refuses to send anyone elsewhere. */
function isCheckoutUrl(url) {
    const { env } = config();
    const s = String(url || '');
    if (!IS_PROD && process.env.POLAR_API_BASE && /^http:\/\/(127\.0\.0\.1|localhost):\d+\//.test(s)) return true; // local stand-in
    return env === 'sandbox'
        ? /^https:\/\/sandbox\.polar\.sh\/checkout\/[A-Za-z0-9_-]{8,200}$/.test(s)
        : /^https:\/\/(buy\.)?polar\.sh\/(checkout\/)?[A-Za-z0-9_-]{8,200}$/.test(s);
}

module.exports = {
    API_VERSION, config, findProduct, listPlanProducts, syncProduct, ensureProduct, archiveProduct, createCheckout, getCheckout, getOrder, ordersOfCheckout,
    createDiscount, updateDiscount, getDiscount, endDiscount,
    validSignature, isCheckoutUrl, isId, PolarError,
};
