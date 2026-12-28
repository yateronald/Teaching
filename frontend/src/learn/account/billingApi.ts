// Payment helpers shared by the account pages (see Billing.tsx & SubscriptionPage.tsx).
import type { Lang } from '../types';
import { locale } from '../../locale/core';
import { apiUrl, siteApi } from './api';
import { errorText } from './copy';

export type PaidPlanTier = 'standard' | 'exam' | 'premium';
export type BillingPeriod = 'monthly' | 'quarterly' | 'semiannual' | 'yearly';

export interface Offer {
  code: string;
  name: { en: string; fr: string };
  description: { en: string; fr: string };
  plan_tier?: PaidPlanTier;
  billing_period?: BillingPeriod | null;
  discount_pct?: number;
  ee_credits?: number;
  eo_credits?: number;
  days: number;
  amount: number;
  currency: string;
  recurring: boolean;
}

export interface PlanPeriodOffer {
  code: string;
  amount: number;
  currency: string;
  days: number;
  discount_pct: number;
  ee_credits?: number;
  eo_credits?: number;
  recurring: boolean;
  active: boolean;
  configured?: boolean;
}

/** A plan's price shown as a special offer, set by the administrator: it ends at `ends_at` (the close of `ends_on`, UTC). */
export interface PlanSpecialOffer {
  ends_on: string;
  ends_at: string;
}

export interface PlanCatalog {
  configured: boolean;
  currency: string;
  discounts: { quarterly: number; semiannual?: number; yearly: number };
  premium_ai_credits: number;
  premium_ee_credits?: number;
  premium_eo_credits?: number;
  tiers: {
    free: { active: boolean };
    standard: { active: boolean; periods: Record<BillingPeriod, PlanPeriodOffer>; special?: PlanSpecialOffer | null };
    exam?: { active: boolean; periods: Record<BillingPeriod, PlanPeriodOffer>; special?: PlanSpecialOffer | null };
    premium: { active: boolean; periods: Record<BillingPeriod, PlanPeriodOffer>; special?: PlanSpecialOffer | null };
  };
}

/** The special offer of a plan, while it lasts (a page left open past its end stops showing it). */
export function specialOfferOf(catalog: PlanCatalog | null | undefined, tier: PaidPlanTier): PlanSpecialOffer | null {
  const s = catalog?.tiers?.[tier]?.special;
  if (!s || !s.ends_at) return null;
  return Date.parse(s.ends_at) > Date.now() ? s : null;
}

const readingIndex = (lang: Lang) => (lang === 'fr' ? 1 : locale() === 'hi' ? 2 : locale() === 'pa' ? 3 : 0);

/**
 * The words of a special offer, in the four reading languages of the learner's space:
 * the red label, and the line under a price ("Special offer price, valid until 31 December 2026.").
 */
export function specialOfferCopy(lang: Lang, s: PlanSpecialOffer) {
  const i = readingIndex(lang);
  let day = s.ends_on;
  try {
    day = new Intl.DateTimeFormat(['en-GB', 'fr-FR', 'hi-IN', 'pa-IN'][i], { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
      .format(new Date(`${s.ends_on}T12:00:00Z`));
  } catch { /* the plain date */ }
  return {
    tag: ['Special offer', 'Offre spéciale', 'विशेष ऑफ़र', 'ਵਿਸ਼ੇਸ਼ ਪੇਸ਼ਕਸ਼'][i],
    until: [
      `Special offer price, valid until ${day}.`,
      `Tarif spécial, valable jusqu’au ${day}.`,
      `यह विशेष ऑफ़र कीमत ${day} तक है।`,
      `ਇਹ ਵਿਸ਼ੇਸ਼ ਪੇਸ਼ਕਸ਼ ਵਾਲੀ ਕੀਮਤ ${day} ਤੱਕ ਹੈ।`,
    ][i],
  };
}

export interface CreditScheduleSummary {
  tier: 'exam' | 'premium';
  grant_mode: 'upfront' | 'monthly_drip';
  monthly_ee: number;
  monthly_eo: number;
  cycles_granted: number;
  total_cycles: number;
  cycles_remaining: number;
  last_granted_at: string | null;
  next_renewal_at: string | null;
  expires_at: string | null;
}

export const DEFAULT_PLAN_CATALOG: PlanCatalog = {
  configured: false,
  currency: 'USD',
  discounts: { quarterly: 10, semiannual: 15, yearly: 20 },
  premium_ai_credits: 30,
  premium_ee_credits: 30,
  premium_eo_credits: 30,
  tiers: {
    free: { active: true },
    standard: {
      active: true,
      periods: {
        monthly: { code: 'standard-monthly', amount: 999, currency: 'USD', days: 30, discount_pct: 0, ee_credits: 0, eo_credits: 0, recurring: false, active: true },
        quarterly: { code: 'standard-quarterly', amount: 2697, currency: 'USD', days: 90, discount_pct: 10, ee_credits: 0, eo_credits: 0, recurring: false, active: true },
        semiannual: { code: 'standard-semiannual', amount: 5095, currency: 'USD', days: 180, discount_pct: 15, ee_credits: 0, eo_credits: 0, recurring: false, active: true },
        yearly: { code: 'standard-yearly', amount: 9590, currency: 'USD', days: 365, discount_pct: 20, ee_credits: 0, eo_credits: 0, recurring: false, active: true },
      },
    },
    exam: {
      active: true,
      periods: {
        monthly: { code: 'exam-monthly', amount: 1299, currency: 'USD', days: 30, discount_pct: 0, ee_credits: 15, eo_credits: 15, recurring: false, active: true },
        quarterly: { code: 'exam-quarterly', amount: 3507, currency: 'USD', days: 90, discount_pct: 10, ee_credits: 35, eo_credits: 35, recurring: false, active: false },
        semiannual: { code: 'exam-semiannual', amount: 6625, currency: 'USD', days: 180, discount_pct: 15, ee_credits: 60, eo_credits: 60, recurring: false, active: true },
        yearly: { code: 'exam-yearly', amount: 12470, currency: 'USD', days: 365, discount_pct: 20, ee_credits: 120, eo_credits: 120, recurring: false, active: true },
      },
    },
    premium: {
      active: true,
      periods: {
        monthly: { code: 'premium-monthly', amount: 1499, currency: 'USD', days: 30, discount_pct: 0, ee_credits: 30, eo_credits: 30, recurring: false, active: true },
        quarterly: { code: 'premium-quarterly', amount: 4047, currency: 'USD', days: 90, discount_pct: 10, ee_credits: 30, eo_credits: 30, recurring: false, active: true },
        semiannual: { code: 'premium-semiannual', amount: 7645, currency: 'USD', days: 180, discount_pct: 15, ee_credits: 30, eo_credits: 30, recurring: false, active: true },
        yearly: { code: 'premium-yearly', amount: 14390, currency: 'USD', days: 365, discount_pct: 20, ee_credits: 30, eo_credits: 30, recurring: false, active: true },
      },
    },
  },
};

/** A price as Paystack counts it (the currency's smallest unit), for display. */
export const formatPrice = (amount: number, currency: string, lang: Lang) => {
  const cur = currency.toUpperCase();
  const locale = cur === 'USD' ? (lang === 'fr' ? 'fr-CA' : 'en-US') : (lang === 'fr' ? 'fr-CA' : 'en-CA');
  const digits = amount % 100 === 0 ? 0 : 2;
  try {
    const out = new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: cur,
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    }).format(amount / 100);
    return cur === 'USD' ? (lang === 'fr' ? out.replace(/\s*US\b/, '') : out.replace(/^\$\s/, '$')) : out;
  } catch {
    return `${(amount / 100).toFixed(digits)} ${cur}`;
  }
};

/** The payment company that serves the checkout. */
export type PayProvider = 'paystack' | 'polar';

/** The payment page must be the payment company's own checkout, nothing else. */
export const isCheckoutUrl = (url: string): boolean =>
  /^https:\/\/checkout\.paystack\.com\//.test(url) || /^https:\/\/(sandbox\.|buy\.)?polar\.sh\//.test(url);

export interface PublicCatalogResponse {
  enabled: boolean;
  provider: PayProvider;
  mode: 'free' | 'premium';
  exam_sales_enabled: boolean;
  offers: Offer[];
  catalog: PlanCatalog | null;
}

export const PERIOD_MONTHS: Record<BillingPeriod, number> = {
  monthly: 1,
  quarterly: 3,
  semiannual: 6,
  yearly: 12,
};

export function formatPeriodMeta(period: BillingPeriod, lang: Lang) {
  if (lang === 'fr') {
    if (period === 'quarterly') {
      return { label: '3 mois', shortLabel: '3 mois', unit: '/mois', billed: (p: string) => `Facturé ${p} pour 3 mois` };
    }
    if (period === 'semiannual') {
      return { label: '6 mois', shortLabel: '6 mois', unit: '/mois', billed: (p: string) => `Facturé ${p} pour 6 mois` };
    }
    if (period === 'yearly') {
      return { label: '12 mois', shortLabel: '12 mois', unit: '/mois', billed: (p: string) => `Facturé ${p} par an` };
    }
    return { label: '1 mois', shortLabel: '1 mois', unit: '/mois', billed: (p: string) => `Facturé ${p} par mois` };
  }
  if (period === 'quarterly') {
    return { label: '3 Months', shortLabel: '3 mo', unit: '/mo', billed: (p: string) => `Billed ${p} every 3 months` };
  }
  if (period === 'semiannual') {
    return { label: '6 Months', shortLabel: '6 mo', unit: '/mo', billed: (p: string) => `Billed ${p} every 6 months` };
  }
  if (period === 'yearly') {
    return { label: '12 Months', shortLabel: '12 mo', unit: '/mo', billed: (p: string) => `Billed ${p} per year` };
  }
  return { label: '1 Month', shortLabel: '1 mo', unit: '/mo', billed: (p: string) => `Billed ${p} monthly` };
}

/** Lowest active monthly-equivalent price across paid tiers for display in banners and cards. */
export function getLowestMonthlyPrice(catalog: PlanCatalog | null | undefined, lang: Lang): string | null {
  if (!catalog) return null;
  let bestAmount = Infinity;
  let bestCurrency = catalog.currency || 'USD';
  for (const tierKey of ['standard', 'exam', 'premium'] as PaidPlanTier[]) {
    const tier = catalog.tiers[tierKey];
    if (!tier?.active) continue;
    for (const p of ['yearly', 'semiannual', 'quarterly', 'monthly'] as BillingPeriod[]) {
      const offer = tier.periods[p];
      if (!offer?.active || offer.amount <= 0) continue;
      const perMo = Math.round(offer.amount / PERIOD_MONTHS[p]);
      if (perMo < bestAmount) {
        bestAmount = perMo;
        bestCurrency = offer.currency;
      }
    }
  }
  return Number.isFinite(bestAmount) ? formatPrice(bestAmount, bestCurrency, lang) : null;
}

/** Lowest monthly-equivalent price across active Exam Simulator Only periods. */
export function getLowestExamMonthlyPrice(catalog: PlanCatalog | null | undefined, lang: Lang): string | null {
  const examTier = catalog?.tiers?.exam;
  if (!examTier?.active) return null;
  let bestAmount = Infinity;
  let bestCurrency = catalog?.currency || 'USD';
  for (const p of ['yearly', 'semiannual', 'quarterly', 'monthly'] as BillingPeriod[]) {
    const offer = examTier.periods?.[p];
    if (!offer?.active || offer.amount <= 0) continue;
    const perMo = Math.round(offer.amount / PERIOD_MONTHS[p]);
    if (perMo < bestAmount) {
      bestAmount = perMo;
      bestCurrency = offer.currency;
    }
  }
  return Number.isFinite(bestAmount) ? formatPrice(bestAmount, bestCurrency, lang) : null;
}

const CATALOG_TTL_MS = 30_000;
let catalogCache: { at: number; data: PublicCatalogResponse } | null = null;
let catalogInflight: Promise<PublicCatalogResponse | null> | null = null;

export function invalidateBillingCatalogCache() {
  catalogCache = null;
}

/** Fetches the public Admin-configured billing catalog with a short 30s TTL cache. */
export async function fetchPublicBillingCatalog(force = false): Promise<PublicCatalogResponse | null> {
  if (typeof window === 'undefined') return null;
  if (!force && catalogCache && Date.now() - catalogCache.at < CATALOG_TTL_MS) {
    return catalogCache.data;
  }
  if (!catalogInflight) {
    catalogInflight = siteApi<Partial<PublicCatalogResponse>>('/learn/billing/offers')
      .then((res) => {
        const normalized: PublicCatalogResponse = {
          enabled: !!res.enabled,
          provider: res.provider === 'polar' ? 'polar' : 'paystack',
          mode: res.mode === 'free' ? 'free' : 'premium',
          exam_sales_enabled: Boolean(res.exam_sales_enabled),
          offers: Array.isArray(res.offers) ? res.offers : [],
          catalog: res.catalog ?? null,
        };
        catalogCache = { at: Date.now(), data: normalized };
        return normalized;
      })
      .catch(() => catalogCache?.data ?? null)
      .finally(() => {
        catalogInflight = null;
      });
  }
  return catalogInflight;
}

/**
 * Starts the payment of an offer: the server opens the checkout (Paystack's or Polar's), we go there.
 * With a voucher, the server checks it again and opens the payment at the lowered price itself.
 */
export async function startCheckout(code: string, lang: Lang, voucher?: string | null): Promise<void> {
  const { url } = await siteApi<{ url: string }>('/learn/billing/checkout', { body: { offer: code, lang, ...(voucher ? { voucher } : {}) } });
  if (!isCheckoutUrl(url)) throw { code: 'PROVIDER', error: '' };
  window.location.assign(url);
}

// ── Vouchers (special offers) ──
/** What a code does to one plan, as the server works it out (amounts in cents). */
export interface VoucherQuote {
  code: string;
  name: string;
  discount_type: 'percent' | 'fixed';
  percent_off: number | null;
  amount_off: number | null;
  offer: string;
  amount_before: number;
  discount: number;
  amount_after: number;
  currency: string;
  ends_at: string | null;
  /** 'welcome': the welcome voucher of a new account (its name is said in the reader's language). */
  kind?: 'code' | 'welcome';
}

/** A code chosen for this account by the team, still usable. */
export interface MyVoucher {
  code: string;
  name: string;
  discount_type: 'percent' | 'fixed';
  percent_off: number | null;
  amount_off: number | null;
  plan_codes: string[] | null;
  ends_at: string | null;
  kind?: 'code' | 'welcome';
  /** The kinds of plan a welcome voucher applies to. */
  plan_tiers?: PaidPlanTier[];
}

/** Codes are letters, digits and dashes: anything else is dropped before asking. */
export const cleanVoucherCode = (v: string) => v.toUpperCase().replace(/[^A-Z0-9-]/g, '').slice(0, 32);

/**
 * What the code box shows as the learner types. The codes we make read XXXX-XXXX, so the dash
 * comes by itself after the fourth character (and in a code of up to eight characters pasted
 * without it). A dash the learner typed, a longer code and a deletion are left as they are:
 * the dash can be removed again. The server reads a code with or without its dashes, so a code
 * that has none (NEWYEAR25) still works when the box has added one.
 */
export function typeVoucherCode(next: string, previous = ''): string {
  // No dash before the first character, and never two in a row (the box added one, the learner types theirs).
  const v = cleanVoucherCode(next).replace(/^-+/, '').replace(/-{2,}/g, '-');
  if (v.length < previous.length || v.includes('-') || v.length < 4 || v.length > 8) return v;
  return `${v.slice(0, 4)}-${v.slice(4)}`;
}

export function quoteVoucher(code: string, offer: string): Promise<VoucherQuote> {
  return siteApi<VoucherQuote>('/learn/billing/voucher', { body: { code: cleanVoucherCode(code), offer } });
}

export async function fetchMyVouchers(): Promise<MyVoucher[]> {
  const res = await siteApi<{ vouchers?: MyVoucher[] }>('/learn/billing/vouchers');
  return Array.isArray(res.vouchers) ? res.vouchers : [];
}

/** Downloads the PDF of a confirmed payment: our invoice (Paystack) or our receipt (Polar). */
export async function downloadInvoicePdf(reference: string, filename?: string): Promise<void> {
  const res = await fetch(apiUrl(`/learn/billing/payments/${encodeURIComponent(reference)}/invoice.pdf`), {
    credentials: 'include',
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw { code: data.code || (res.status === 429 ? 'DOWNLOAD_WAIT' : 'NO_INVOICE'), error: data.error || '' };
  }
  const blob = await res.blob();
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename || `Invoice-${reference}.pdf`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 10000);
}

/** Only the Exam Simulator's own pages (and a student's Exam Preparation) may be named as the place to open. */
const portalTarget = (target?: string) => (target && /^\/app\/(exam-(home|practice|results)|my-exams)(\?[\w=&-]*)?$/.test(target) ? target : null);

/** Asks the server for an Exam Simulator sign-in for this website account, and keeps it on this device. */
async function mintExamPortalToken(signOutOthers: boolean): Promise<{ token: string | null; redirect: string }> {
  const res = await siteApi<{ token: string | null; redirect: string }>('/site-auth/exam-portal-token', {
    body: signOutOthers ? { sign_out_others: true } : {},
  });
  if (res.token) {
    try { localStorage.setItem('token', res.token); } catch { /* ignore */ }
  }
  return res;
}

/** Mints a revocable portal JWT for a signed-in subscriber and opens the Exam Simulator Portal (on `target`, one of its pages). */
export async function launchExamPortal(signOutOthers = false, target?: string): Promise<void> {
  const res = await mintExamPortalToken(signOutOthers);
  window.location.assign(portalTarget(target) || res.redirect || '/app/exam-home');
}

export type ExamRoomSession =
  | { ok: true }
  /** A team account: its exam pages open in the portal itself, behind the portal's own sign-in. */
  | { ok: false; portalOnly: true; redirect: string }
  | { ok: false; portalOnly?: false; cancelled?: boolean; error?: string };

/** Why the Exam Simulator did not open: its refusals carry the sentence for the reader in `message`. */
function refusalText(lang: Lang, raw: unknown, failed: string): string {
  const e = (raw || {}) as { code?: string; message?: string; error?: string };
  return errorText(lang, { code: e.code, error: e.message || e.error }, failed);
}

/**
 * An Exam Simulator sign-in on this device for the website account `userId`,
 * without leaving the page: the exam pages shown inside the learner's space use it.
 * The sign-in already on this device is kept when the server still accepts it AND
 * it belongs to the same account (no new session is opened, so the device limit is
 * not used up); otherwise a new one is asked for, with the same 2-device rule.
 */
export async function ensureExamRoomSession(lang: Lang, userId: number): Promise<ExamRoomSession> {
  const fr = lang === 'fr';
  const failed = fr ? 'Impossible d’ouvrir le Simulateur d’examen. Réessayez.' : 'Could not open the Exam Simulator. Please try again.';
  let stored: string | null = null;
  try { stored = localStorage.getItem('token'); } catch { /* private mode */ }
  if (stored) {
    try {
      const res = await fetch(apiUrl('/auth/verify'), { headers: { Authorization: `Bearer ${stored}` }, cache: 'no-store' });
      if (res.ok) {
        const body = await res.json().catch(() => null) as { user?: { id?: number } } | null;
        if (Number(body?.user?.id) === Number(userId)) return { ok: true };
      }
    } catch {
      return { ok: false, error: failed };
    }
  }
  const mint = async (signOutOthers: boolean): Promise<ExamRoomSession> => {
    const res = await mintExamPortalToken(signOutOthers);
    if (res.token) return { ok: true };
    return { ok: false, portalOnly: true, redirect: /^\/app\/[\w/-]*$/.test(String(res.redirect || '')) ? res.redirect : '/app/' };
  };
  try {
    return await mint(false);
  } catch (raw) {
    const err = (raw || {}) as { code?: string; message?: string; error?: string; can_sign_out_others?: boolean };
    if (err.code === 'SESSION_LIMIT' && err.can_sign_out_others && typeof window !== 'undefined') {
      const msg = fr
        ? 'Votre compte Simulateur d’examen est déjà ouvert sur 2 appareils. Déconnecter les autres appareils pour continuer ici ?'
        : 'Your Exam Simulator account is already active on 2 devices. Sign out the other devices and continue here?';
      if (!window.confirm(msg)) return { ok: false, cancelled: true };
      try {
        return await mint(true);
      } catch (again) {
        return { ok: false, error: refusalText(lang, again, failed) };
      }
    }
    if (err.code === 'SESSION_LIMIT' || err.code === 'SESSION_TAKEOVER_BLOCKED') {
      return { ok: false, error: refusalText(lang, err, fr ? 'Limite de 2 appareils atteinte sur le Simulateur d’examen.' : 'The 2-device limit of the Exam Simulator has been reached.') };
    }
    return { ok: false, error: refusalText(lang, err, failed) };
  }
}

/**
 * Opens the Exam Simulator Portal and handles the 2-device session limit prompt cleanly
 * without requiring heavy modal dependencies in lightweight header components.
 */
export async function launchExamPortalWithConfirm(
  lang: Lang,
  target?: string,
): Promise<{ ok: true } | { ok: false; cancelled?: boolean; error?: string }> {
  try {
    await launchExamPortal(false, target);
    return { ok: true };
  } catch (raw) {
    const err = (raw || {}) as {
      code?: string;
      message?: string;
      error?: string;
      can_sign_out_others?: boolean;
    };
    if (err.code === 'SESSION_LIMIT' && err.can_sign_out_others && typeof window !== 'undefined') {
      const msg = lang === 'fr'
        ? 'Votre compte Simulateur d’examen est déjà ouvert sur 2 appareils. Déconnecter les autres appareils pour continuer ici ?'
        : 'Your Exam Simulator account is already active on 2 devices. Sign out the other devices and open here now?';
      if (window.confirm(msg)) {
        try {
          await launchExamPortal(true, target);
          return { ok: true };
        } catch (retryRaw) {
          return {
            ok: false,
            error: refusalText(lang, retryRaw, lang === 'fr'
              ? 'Impossible d’ouvrir le portail Simulateur d’examen.'
              : 'Could not open the Exam Simulator Portal.'),
          };
        }
      }
      return { ok: false, cancelled: true };
    }
    if (err.code === 'SESSION_LIMIT' || err.code === 'SESSION_TAKEOVER_BLOCKED') {
      return {
        ok: false,
        error: refusalText(lang, err, lang === 'fr'
          ? 'Limite de 2 appareils atteinte sur le portail Simulateur d’examen.'
          : 'The 2-device limit on the Exam Simulator Portal has been reached.'),
      };
    }
    return {
      ok: false,
      error: refusalText(lang, err, lang === 'fr'
        ? 'Impossible d’ouvrir le portail Simulateur d’examen.'
        : 'Could not open the Exam Simulator Portal.'),
    };
  }
}

