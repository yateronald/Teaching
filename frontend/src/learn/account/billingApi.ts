// Payment helpers shared by the account pages (see Billing.tsx & SubscriptionPage.tsx).
import type { Lang } from '../types';
import { apiUrl, siteApi } from './api';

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
  charge?: { amount: number; currency: string; fx_rate: number } | null;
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
  charge?: { amount: number; currency: string; fx_rate: number } | null;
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
    standard: { active: boolean; periods: Record<BillingPeriod, PlanPeriodOffer> };
    exam?: { active: boolean; periods: Record<BillingPeriod, PlanPeriodOffer> };
    premium: { active: boolean; periods: Record<BillingPeriod, PlanPeriodOffer> };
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
    return cur === 'USD' && lang === 'fr' ? out.replace(/\s*US\b/, '') : out;
  } catch {
    return `${(amount / 100).toFixed(digits)} ${cur}`;
  }
};

export interface PublicCatalogResponse {
  enabled: boolean;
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

/** Starts the payment of an offer: the server opens Paystack's checkout, we go there. */
export async function startCheckout(code: string, lang: Lang): Promise<void> {
  const { url } = await siteApi<{ url: string }>('/learn/billing/checkout', { body: { offer: code, lang } });
  if (!/^https:\/\/checkout\.paystack\.com\//.test(url)) throw { code: 'PROVIDER', error: '' };
  window.location.assign(url);
}

/** Downloads an official PDF invoice for a confirmed payment. */
export async function downloadInvoicePdf(reference: string, filename?: string): Promise<void> {
  const res = await fetch(apiUrl(`/learn/billing/payments/${encodeURIComponent(reference)}/invoice.pdf`), {
    credentials: 'include',
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw { code: data.code || 'NO_INVOICE', error: data.error || '' };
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

/** Mints a revocable portal JWT for a signed-in subscriber and opens the Exam Simulator Portal. */
export async function launchExamPortal(signOutOthers = false): Promise<void> {
  const res = await siteApi<{ token: string; redirect: string }>('/site-auth/exam-portal-token', {
    body: signOutOthers ? { sign_out_others: true } : {},
  });
  if (res.token) {
    try { localStorage.setItem('token', res.token); } catch { /* ignore */ }
  }
  window.location.assign(res.redirect || '/app/exam-home');
}

/**
 * Opens the Exam Simulator Portal and handles the 2-device session limit prompt cleanly
 * without requiring heavy modal dependencies in lightweight header components.
 */
export async function launchExamPortalWithConfirm(
  lang: Lang,
): Promise<{ ok: true } | { ok: false; cancelled?: boolean; error?: string }> {
  try {
    await launchExamPortal(false);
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
          await launchExamPortal(true);
          return { ok: true };
        } catch (retryRaw) {
          const retryErr = (retryRaw || {}) as { message?: string; error?: string };
          return {
            ok: false,
            error: retryErr.message || retryErr.error || (lang === 'fr'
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
        error: err.message || (lang === 'fr'
          ? 'Limite de 2 appareils atteinte sur le portail Simulateur d’examen.'
          : 'The 2-device limit on the Exam Simulator Portal has been reached.'),
      };
    }
    return {
      ok: false,
      error: err.message || err.error || (lang === 'fr'
        ? 'Impossible d’ouvrir le portail Simulateur d’examen.'
        : 'Could not open the Exam Simulator Portal.'),
    };
  }
}

