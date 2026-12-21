// Special offers (Admin → Online courses → Offers): what the server answers
// (backend/routes/adminOffers.js) and the words used to show it.

export type VoucherState = 'active' | 'scheduled' | 'paused' | 'ended';
export type PlanTier = 'standard' | 'exam' | 'premium';
export type GiftAudience = 'people' | 'free' | 'paid' | 'everyone';
export type GiftScope = 'courses' | 'exam' | 'both';

export interface OfferPlan {
  code: string;
  name: { en: string; fr: string };
  tier: PlanTier;
  amount: number;
  currency: string;
  recurring: boolean;
  active: boolean;
}

export interface OffersSummary {
  active_vouchers: number;
  uses: number;
  discount_total: number;
  gifted_people: number;
  gifts_sending: number;
  polar: { mode: 'test' | 'live' | 'off' } | null;
  plans: OfferPlan[];
}

export interface Voucher {
  id: number;
  code: string;
  name: string;
  message: string;
  discount_type: 'percent' | 'fixed';
  percent_off: number | null;
  amount_off: number | null;
  plan_codes: string[] | null;
  audience: 'everyone' | 'people';
  max_uses: number | null;
  per_person: number;
  starts_at: string;
  ends_at: string | null;
  status: 'active' | 'paused' | 'ended';
  state: VoucherState;
  created_at: string;
  created_by_name: string | null;
  used: number;
  held: number;
  people: number;
  emailed: number;
  discount_total: number;
  over_limit: number;
  polar: { state: 'ready' | 'pending' | 'error'; error: string | null; synced_at: string | null } | null;
}

export interface VoucherDetail extends Voucher {
  recipients: { id: number; name: string; email: string; role: string; added_at: string; emailed_at: string | null; used: number }[];
  uses: {
    id: number; user_id: number; name: string; email: string; offer: string | null; provider: string | null;
    amount_before: number; discount: number; amount_after: number;
    status: 'reserved' | 'used' | 'released'; over_limit: boolean; created_at: string; used_at: string | null;
  }[];
}

export interface Gift {
  id: number;
  name: string;
  message: string;
  days: number;
  audience: GiftAudience;
  free_plan: PlanTier;
  premium_scope: GiftScope;
  ee_credits: number;
  eo_credits: number;
  send_email: boolean;
  status: 'sending' | 'done';
  people_count: number;
  granted: number;
  extended: number;
  skipped: number;
  pending: number;
  emailed: number;
  created_at: string;
  finished_at: string | null;
  created_by_name: string | null;
}

export interface GiftLine {
  id: number; name: string; email: string;
  outcome: 'pending' | 'granted' | 'extended' | 'skipped';
  tiers: PlanTier[]; ends_before: string | null; ends_after: string | null;
  ee_credits: number; eo_credits: number; reason: string | null; handled_at: string | null; emailed_at: string | null;
}
export interface GiftDetail extends Gift { people: GiftLine[] }

export interface GiftPreview {
  counts: {
    total: number; granted: number; extended: number; skipped: number;
    by_plan: Record<'free' | PlanTier, number>;
    skipped_by: Record<string, number>;
  };
  people: { id: number; name: string; email: string; role: string; plan: 'free' | PlanTier; outcome: GiftLine['outcome']; reason: string | null; tiers: PlanTier[]; until: string | null }[];
}

export interface OfferPerson {
  id: number; name: string; email: string; role: string; plan: 'free' | PlanTier; until: string | null; no_end: boolean;
}

// ── Words ──
export const money = (cents: number, currency = 'USD') => {
  try {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: currency.toUpperCase() }).format((Number(cents) || 0) / 100);
  } catch {
    return `${((Number(cents) || 0) / 100).toFixed(2)} ${currency}`;
  }
};

export const discountText = (v: Pick<Voucher, 'discount_type' | 'percent_off' | 'amount_off'>) =>
  v.discount_type === 'percent' ? `${v.percent_off}% off` : `${money(v.amount_off || 0)} off`;

export const STATE_LABEL: Record<VoucherState, string> = {
  active: 'Active', scheduled: 'Starts later', paused: 'Paused', ended: 'Ended',
};

export const PLAN_LABEL: Record<'free' | PlanTier, string> = {
  free: 'Free', standard: 'Standard', exam: 'Exam Simulator', premium: 'Premium',
};

export const PART_LABEL: Record<PlanTier, string> = {
  standard: 'Courses (Standard)', exam: 'Exam Simulator', premium: 'Premium (courses and exam)',
};

export const AUDIENCE_LABEL: Record<GiftAudience, string> = {
  people: 'Chosen people',
  free: 'Every free learner',
  paid: 'Every learner with a plan',
  everyone: 'Every learner',
};

export const SKIP_LABEL: Record<string, string> = {
  no_end: 'Plan with no end date',
  company: 'Managed by a company',
  staff: 'Team account',
  role: 'Not a learner',
  inactive: 'Suspended account',
  gone: 'Account deleted',
  error: 'Could not be given',
};

export const fmtDate = (iso: string | null | undefined, withTime = false) => {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('en-GB', {
    day: 'numeric', month: 'short', year: 'numeric',
    ...(withTime ? { hour: '2-digit', minute: '2-digit' } : {}),
  });
};

export function planLine(p: Pick<OfferPerson, 'plan' | 'until' | 'no_end'>) {
  if (p.plan === 'free') return 'Free';
  return `${PLAN_LABEL[p.plan]}${p.no_end ? ', no end date' : p.until ? ` until ${fmtDate(p.until)}` : ''}`;
}

export const plural = (n: number, one: string, many = `${one}s`) => `${n.toLocaleString('en-US')} ${n === 1 ? one : many}`;

/** The plans a voucher can lower: one-time plans (a plan that renews by itself keeps its price). */
export const voucherPlans = (plans: OfferPlan[]) => plans.filter(p => !p.recurring && p.active);

export const plansText = (codes: string[] | null, plans: OfferPlan[]) => {
  if (!codes || !codes.length) return 'Every one-time plan';
  const names = codes.map(c => plans.find(p => p.code === c)?.name.en || c);
  return names.length > 2 ? `${names.slice(0, 2).join(', ')} +${names.length - 2}` : names.join(', ');
};

/** Messages of the server for the codes it sends, in the admin's words. */
export function offerError(err: unknown): string {
  const e = err as { message?: string; code?: string } | null;
  if (e?.code === 'NOT_READY') return 'The database update for special offers (052) has not been run yet.';
  return e?.message || 'Something went wrong. Check your connection and try again.';
}
