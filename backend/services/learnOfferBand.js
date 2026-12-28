/**
 * The offer kept in a line at the top of a learner's pages when the team gave them a voucher
 * (chosen by name, or as a member of a group): someone who missed the email still sees it on
 * the platform. Their email is sent as before (learnOffers.queueVoucherEmails).
 *
 * One offer at a time. The welcome voucher of a new account comes first (routes/siteAuth.js
 * asks for this one only when there is none); among several vouchers, the one that saves
 * this person the most, then the one that ends first.
 *
 * Shown while the person can use it: the voucher is running, they have a use left, and there
 * is at least one plan they can buy today with it. A voucher with no end date leaves the top
 * of the pages NO_END_DAYS after it was given (it stays among the learner's codes).
 *
 * Nothing here gives a right: the code, its price and its limits are checked again by the
 * server when the payment is opened (learnOffers.reserve). Figures only, no personal data.
 */
const offers = require('./learnOffers');
const access = require('./learnAccess');
const billing = require('./billing');
const { isFreeForAll, getExamSalesEnabled } = require('./learnMode');

const TIERS = ['standard', 'exam', 'premium'];
const LAST_DAY_MS = 24 * 3600e3;
const NO_END_DAYS = 30;

/** What the website shows this person, or null.  a: their access (learnAccess.accessFor). */
async function givenOfferFor(db, user, a) {
    try {
        if (!user?.id || access.STAFF.has(user.role) || user.role === 'candidate' || user.role === 'org_admin') return null;
        const now = Date.now();
        const given = (await offers.givenTo(db, user.id, 10))
            .filter((v) => v.ends_at || now - new Date(v.given_at).getTime() < NO_END_DAYS * 864e5);
        if (!given.length || !(await billing.enabled(db))) return null;
        // One after the other: the server keeps a single connection to the database.
        const coursesFree = await isFreeForAll(db, { fresh: true });
        const examSalesEnabled = await getExamSalesEnabled(db, { fresh: true });
        const company = await billing.activeProvider(db);
        const sold = await billing.activeOffers(db, { coursesFree, examSalesEnabled });
        let best = null;
        for (const v of given) {
            const plans = [];
            for (const o of sold) {
                const tier = TIERS.includes(o.plan_tier) ? o.plan_tier : 'premium';
                // The same rules as the payment itself: a plan of the voucher, that this person can buy.
                if (!access.canBuy(a, tier)) continue;
                if (company === 'polar' && String(o.currency || '').toUpperCase() !== 'USD') continue;
                const price = offers.planPrice(v, o);
                if (!price) continue;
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
            if (!plans.length) continue;
            const saving = Math.max(...plans.map((p) => p.discount));
            const ends = v.ends_at ? new Date(v.ends_at).getTime() : Infinity;
            if (!best || saving > best.saving || (saving === best.saving && ends < best.ends)) best = { v, plans, saving, ends };
        }
        if (!best) return null;
        const { v, plans, ends } = best;
        const fixed = v.discount_type === 'fixed';
        return {
            kind: 'offer',
            code: v.code,
            name: v.name,
            discount_type: fixed ? 'fixed' : 'percent',
            percent_off: fixed ? null : Number(v.percent_off),
            // In cents of US dollars: an amount is only taken off plans priced in dollars.
            amount_off: fixed ? Number(v.amount_off) : null,
            currency: plans[0].currency,
            tiers: TIERS.filter((t) => plans.some((p) => p.tier === t)),
            ends_at: v.ends_at || null,
            last_day: Number.isFinite(ends) && ends - now <= LAST_DAY_MS,
            plans,
        };
    } catch (err) {
        console.error('[learn-offers] line of a given voucher not read:', err.message);
        return null;
    }
}

module.exports = { givenOfferFor, NO_END_DAYS };
