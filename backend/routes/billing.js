/**
 * Online payment of Premium (Paystack): the website's side and Paystack's.
 *
 *   GET  /api/learn/billing/offers              prices (public)
 *   GET  /api/learn/billing/me                  my payments and subscription
 *   POST /api/learn/billing/checkout            { offer } → Paystack's checkout address
 *   POST /api/learn/billing/subscription/cancel stop the renewals (Premium stays until the end)
 *   POST /api/learn/billing/subscription/card   Paystack's page to change the card
 *   GET  /api/learn/billing/callback            where Paystack or Polar sends the browser back
 *   POST /api/learn/billing/webhook/paystack    Paystack's signed notifications
 *   POST /api/learn/billing/webhook/polar       Polar's signed notifications
 *   POST /api/learn/billing/welcome-voucher/seen   a window of the welcome voucher was closed
 *
 * One payment company serves the checkout at a time (chosen by an administrator);
 * earlier payments keep the company they were made with.
 *
 * Nothing the browser says is believed: see services/billing.js.
 */
const express = require('express');
const site = require('../services/siteSession');
const paystack = require('../services/paystack');
const polar = require('../services/polar');
const billing = require('../services/billing');
const offers = require('../services/learnOffers');
const welcomeVoucher = require('../services/learnWelcome');
const rateLimit = require('express-rate-limit');
const learnMode = require('../services/learnMode');
const aiCredits = require('../services/aiCreditService');
const creditRenewals = require('../services/creditRenewalService');
const { hasColumn } = require('../services/schemaFeatures');

const router = express.Router();
const noStore = (req, res, next) => { res.setHeader('Cache-Control', 'no-store'); next(); };
const ipOf = (req) => String(req.ip || '').replace('::ffff:', '');
const REF_RE = /^[A-Za-z0-9._=-]{6,100}$/;

const fail = (res, err) => {
    if (err instanceof billing.BillingError) return res.status(err.status).json({ error: err.message, code: err.code });
    if (err instanceof offers.OfferError) return res.status(err.status).json({ error: err.message, code: err.code, ...err.extra });
    console.error('[billing]', err.message);
    return res.status(500).json({ error: 'Something went wrong. Please try again.', code: 'FAILED' });
};

// ── Prices & Plan Catalog ──
router.get('/offers', noStore, async (req, res) => {
    try {
        const [mode, examSalesEnabled] = await Promise.all([
            learnMode.getMode(req.db, { fresh: true }),
            learnMode.getExamSalesEnabled(req.db, { fresh: true }),
        ]);
        const checkoutEnabled = await billing.enabled(req.db);
        const [rawOffers, catalog] = await Promise.all([
            checkoutEnabled ? billing.activeOffers(req.db, { coursesFree: mode === 'free', examSalesEnabled }) : Promise.resolve([]),
            // Prices as the administrator set them (US dollars): the website never shows what
            // a payment company may debit in another currency.
            billing.getPlanCatalog(req.db, { includeInactive: false }),
        ]);
        const offers = checkoutEnabled ? rawOffers.map(o => billing.publicOffer(o)) : [];
        res.json({ enabled: checkoutEnabled, provider: await billing.activeProvider(req.db), mode, exam_sales_enabled: examSalesEnabled, offers, catalog });
    } catch (err) { fail(res, err); }
});

// ── My payments ──
router.get('/me', noStore, site.siteAuth({ required: true }), async (req, res) => {
    try {
        await billing.ensurePlanSchema(req.db);
        const [mode, examSalesEnabled] = await Promise.all([
            learnMode.getMode(req.db, { fresh: true }),
            learnMode.getExamSalesEnabled(req.db, { fresh: true }),
        ]);
        const checkoutEnabled = await billing.enabled(req.db);
        const uid = req.siteUser.id;
        const canPay = !['candidate', 'org_admin', 'admin', 'teacher'].includes(req.siteUser.role);
        await creditRenewals.syncUserCredits(req.db, uid).catch(() => []);
        // What a Polar payment cost in all, its sales tax included (kept since migration 058).
        const totalCol = (await hasColumn(req.db, 'learn_payments', 'total_amount')) ? 'p.total_amount' : 'NULL::bigint AS total_amount';
        const [rawOffers, catalog, payments, sub, creditSchedule, balance] = await Promise.all([
            checkoutEnabled ? billing.activeOffers(req.db, { coursesFree: mode === 'free', examSalesEnabled }) : Promise.resolve([]),
            billing.getPlanCatalog(req.db, { includeInactive: false }),
            req.db.all(
                `SELECT p.reference, p.provider, p.amount, p.currency, p.display_amount, p.display_currency, p.invoice_number,
                        p.days, p.status, p.created_at, p.paid_at, p.renewal, ${totalCol},
                        o.name_en, o.name_fr, o.plan_tier, o.billing_period, l.ends_at AS premium_until
                   FROM learn_payments p LEFT JOIN learn_offers o ON o.id = p.offer_id LEFT JOIN learn_licenses l ON l.id = p.license_id
                  WHERE p.user_id = $1
                    AND p.status <> 'initialized'
                    AND NOT (p.status = 'failed' AND p.provider_transaction_id IS NULL AND p.status_detail LIKE 'Paystack:%')
                  ORDER BY p.created_at DESC LIMIT 30`, [uid]).catch(() => []),
            req.db.get(
                `SELECT s.status, s.next_payment_date, s.plan_code, o.name_en, o.name_fr, o.plan_tier, o.billing_period
                   FROM learn_subscriptions s LEFT JOIN learn_offers o ON o.id = s.offer_id
                  WHERE s.user_id = $1 AND s.status IN ('active', 'non-renewing', 'attention') ORDER BY s.updated_at DESC LIMIT 1`, [uid]).catch(() => null),
            creditRenewals.getUserCreditScheduleSummary(req.db, uid).catch(() => null),
            aiCredits.getBalance(req.db, uid).catch(() => null),
        ]);
        const enrichedOffers = checkoutEnabled ? rawOffers.map(o => billing.publicOffer(o)) : [];
        res.json({
            enabled: checkoutEnabled,
            provider: await billing.activeProvider(req.db),
            mode,
            exam_sales_enabled: examSalesEnabled,
            catalog,
            offers: enrichedOffers,
            credits: balance ? { ee: balance.ee_credits, eo: balance.eo_credits } : null,
            credit_schedule: creditSchedule,
            payments: payments.map(p => ({
                reference: p.reference,
                // What was paid, in the currency the plan is sold in (US dollars): with Polar, its sales tax included.
                amount: Number(p.total_amount ?? p.display_amount ?? p.amount),
                currency: p.display_currency || p.currency,
                invoice_number: p.invoice_number || null,
                // Every paid payment has our PDF: our invoice with Paystack, our receipt with Polar
                // (the seller of record, which also emails its own tax invoice).
                has_invoice: p.status === 'success',
                document: p.provider === 'polar' ? 'receipt' : 'invoice',
                provider: p.provider === 'polar' ? 'polar' : 'paystack',
                days: p.days,
                status: p.status,
                created_at: p.created_at,
                paid_at: p.paid_at,
                renewal: p.renewal,
                plan_tier: p.plan_tier || 'premium',
                billing_period: p.billing_period || null,
                name: { en: p.name_en, fr: p.name_fr },
                premium_until: p.premium_until,
            })),
            subscription: sub ? {
                status: sub.status,
                next_payment_date: sub.next_payment_date,
                plan_tier: sub.plan_tier || 'premium',
                billing_period: sub.billing_period || null,
                name: { en: sub.name_en, fr: sub.name_fr },
            } : null,
            can_pay: canPay,
        });
    } catch (err) { fail(res, err); }
});

// ── Download the PDF of a payment: our invoice (Paystack) or our receipt (Polar) ──
// Only the signed-in person's own paid payments: any other reference answers "not found".
router.get('/payments/:reference/invoice.pdf', noStore, site.siteAuth({ required: true }), async (req, res) => {
    try {
        const reference = String(req.params.reference || '');
        if (!REF_RE.test(reference)) return res.status(400).json({ error: 'Invalid reference.', code: 'BAD_REF' });
        const row = await req.db.get(
            "SELECT id FROM learn_payments WHERE reference = $1 AND user_id = $2 AND status = 'success'",
            [reference, req.siteUser.id]);
        if (!row) return res.status(404).json({ error: 'Invoice not found.', code: 'NO_INVOICE' });
        const doc = await billing.buildInvoicePdfForPayment(req.db, row.id);
        if (!doc) return res.status(404).json({ error: 'Invoice not found.', code: 'NO_INVOICE' });
        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', `${req.query.inline === '1' ? 'inline' : 'attachment'}; filename="${doc.filename}"`);
        res.setHeader('Cache-Control', 'private, no-store');
        res.send(doc.buffer);
    } catch (err) { fail(res, err); }
});

// ── Checkout ──
router.post('/checkout', noStore, site.siteWriteGuard, site.siteAuth({ required: true }), async (req, res) => {
    try {
        const user = await req.db.get('SELECT * FROM users WHERE id = $1', [req.siteUser.id]);
        const voucher = typeof req.body?.voucher === 'string' && req.body.voucher.trim() ? req.body.voucher.slice(0, 40) : null;
        const out = await billing.startCheckout(req.db, { user, offerCode: req.body?.offer, ip: ipOf(req), lang: req.body?.lang === 'fr' ? 'fr' : 'en', voucher });
        res.json({ url: out.url });
    } catch (err) { fail(res, err); }
});

// ── Vouchers (special offers) ──
// What a code does to a plan, before paying. Nothing is held here: the payment checks it again.
// A few tries per account (the address has its own limit in server.js): codes cannot be guessed one by one.
const voucherTries = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    keyGenerator: (req) => `u:${req.siteUser?.id || 0}`,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: { error: 'Too many codes tried. Please wait 15 minutes and try again.', code: 'TOO_MANY' },
});
router.post('/voucher', noStore, site.siteWriteGuard, site.siteAuth({ required: true }), voucherTries, async (req, res) => {
    try {
        const user = await req.db.get('SELECT id, role FROM users WHERE id = $1', [req.siteUser.id]);
        if (!user || user.role === 'admin' || user.role === 'teacher') return res.status(400).json({ error: 'Team accounts already have everything.', code: 'STAFF' });
        const code = typeof req.body?.code === 'string' ? req.body.code : '';
        res.json(await offers.quote(req.db, { user, code, offerCode: req.body?.offer }));
    } catch (err) { fail(res, err); }
});

/** The vouchers chosen for this person, still usable: shown on their Subscription page. */
router.get('/vouchers', noStore, site.siteAuth({ required: true }), async (req, res) => {
    try {
        const [welcome, mine] = await Promise.all([
            welcomeVoucher.asMyVoucher(req.db, req.siteUser.id),
            offers.myVouchers(req.db, { id: req.siteUser.id }),
        ]);
        // The welcome voucher of a new account comes first: it is the one applied by itself.
        res.json({ vouchers: welcome ? [welcome, ...mine] : mine });
    } catch (err) { fail(res, err); }
});

/**
 * The welcome voucher's window (the welcome, or the last day) was closed, or its button used:
 * kept on the account, so it is not shown again on another device. The voucher itself, its
 * price and its end are never taken from the page: see services/learnWelcome.js.
 */
router.post('/welcome-voucher/seen', noStore, site.siteWriteGuard, site.siteAuth({ required: true }), async (req, res) => {
    try {
        const which = req.body?.which === 'last_day' ? 'last_day' : 'welcome';
        res.json({ ok: true, stored: await welcomeVoucher.markSeen(req.db, req.siteUser.id, which) });
    } catch (err) { fail(res, err); }
});

// ── Subscription ──
async function mySubscription(req) {
    return req.db.get(
        "SELECT * FROM learn_subscriptions WHERE user_id = $1 AND status IN ('active', 'attention') ORDER BY updated_at DESC LIMIT 1", [req.siteUser.id]);
}

router.post('/subscription/cancel', noStore, site.siteWriteGuard, site.siteAuth({ required: true }), async (req, res) => {
    try {
        const sub = await mySubscription(req);
        if (!sub || !sub.email_token) return res.status(404).json({ error: 'No subscription to cancel.', code: 'NO_SUBSCRIPTION' });
        await paystack.disableSubscription(sub.subscription_code, sub.email_token);
        await req.db.run("UPDATE learn_subscriptions SET status = 'non-renewing', updated_at = now() WHERE id = $1", [sub.id]);
        res.json({ ok: true });
    } catch (err) {
        if (err instanceof paystack.PaystackError) return res.status(502).json({ error: 'Paystack could not be reached. Please try again in a moment.', code: 'PROVIDER' });
        fail(res, err);
    }
});

router.post('/subscription/card', noStore, site.siteWriteGuard, site.siteAuth({ required: true }), async (req, res) => {
    try {
        const sub = await mySubscription(req);
        if (!sub) return res.status(404).json({ error: 'No subscription.', code: 'NO_SUBSCRIPTION' });
        const data = await paystack.manageLink(sub.subscription_code);
        if (!/^https:\/\/([a-z0-9-]+\.)*paystack\.com\//.test(String(data?.link || ''))) throw new Error('unexpected manage link');
        res.json({ url: data.link });
    } catch (err) {
        if (err instanceof paystack.PaystackError) return res.status(502).json({ error: 'Paystack could not be reached. Please try again in a moment.', code: 'PROVIDER' });
        fail(res, err);
    }
});

// ── Back from Paystack or Polar (the browser) ──
// The address in the query is only a hint: the payment is checked with the
// payment company's API before anything happens, then the person lands on
// their Subscription page.
const pause = (ms) => new Promise(r => setTimeout(r, ms));
router.get('/callback', noStore, async (req, res) => {
    const reference = String(req.query.reference || req.query.trxref || '');
    let outcome = 'pending';
    let lang = 'en';
    if (REF_RE.test(reference)) {
        try {
            const p = await req.db.get('SELECT u.preferred_lang FROM learn_payments p JOIN users u ON u.id = p.user_id WHERE p.reference = $1', [reference]);
            lang = p?.preferred_lang === 'fr' ? 'fr' : 'en';
            let r = await billing.fulfil(req.db, reference, { via: 'callback' });
            // Polar sends the browser back the instant the card is accepted, a few seconds before
            // its order is written (seen in the sandbox): wait for it rather than answer "still
            // pending". Only then: a checkout nobody paid answers at once.
            for (let i = 0; i < 10 && r.outcome === 'pending' && r.settling; i++) {
                await pause(1500);
                r = await billing.fulfil(req.db, reference, { via: 'callback' });
            }
            outcome = { success: 'success', already: 'success', failed: 'failed', abandoned: 'cancelled', review: 'review', unknown: 'failed' }[r.outcome] || 'pending';
        } catch (err) {
            console.error('[billing] callback check failed:', err.message);
            outcome = 'pending';
        }
    } else {
        outcome = 'failed';
    }
    res.redirect(302, billing.subscriptionUrl(lang, `payment=${outcome}`));
});

// ── Paystack's notifications ──
// Mounted with the raw body (server.js): the signature covers the exact bytes.
router.post('/webhook/paystack', async (req, res) => {
    const raw = req.body;
    if (!Buffer.isBuffer(raw) || !paystack.webhookIpAllowed(req.ip)) return res.status(401).end();
    if (!paystack.validSignature(raw, req.headers['x-paystack-signature'])) {
        console.warn('[billing] webhook refused: bad signature');
        return res.status(401).end();
    }
    let body;
    try { body = JSON.parse(raw.toString('utf8')); } catch { return res.status(400).end(); }
    try {
        const outcome = await billing.handleWebhook(req.db, raw, body);
        res.status(200).json({ ok: true, outcome });
    } catch (err) {
        // A temporary problem (database, Paystack's API): a non-200 answer makes Paystack retry.
        console.error('[billing] webhook failed:', err.message);
        res.status(503).end();
    }
});

// ── Polar's notifications ──
// Same raw body (server.js). The signature covers "id.timestamp.body" with our
// webhook secret; the event's id makes a notification count once.
router.post('/webhook/polar', async (req, res) => {
    const raw = req.body;
    if (!Buffer.isBuffer(raw)) return res.status(400).end();
    if (!polar.validSignature(raw, req.headers)) {
        console.warn('[billing] Polar webhook refused: bad signature');
        return res.status(403).end();
    }
    let body;
    try { body = JSON.parse(raw.toString('utf8')); } catch { return res.status(400).end(); }
    try {
        const outcome = await billing.handlePolarWebhook(req.db, body, String(req.headers['webhook-id']));
        res.status(200).json({ ok: true, outcome });
    } catch (err) {
        // A temporary problem (database, Polar's API): a non-2xx answer makes Polar send it again.
        console.error('[billing] Polar webhook failed:', err.message);
        res.status(503).end();
    }
});

module.exports = router;
