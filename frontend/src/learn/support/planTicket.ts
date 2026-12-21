// A plan that cannot be paid online is asked for in a support ticket. Its button
// (the plans page, a lock card, the Exam plans window) opens the new-ticket form
// with the topic, the subject and the text already written; the learner reads
// them, completes them if they wish, and sends the ticket themselves.
// The address carries names only, never text:
//   ?new=1&category=billing&plan=premium&period=quarterly
// The Support page checks each name and writes the words in its own language
// (support/copy.ts, planAsk); anything it does not know is left out.
import type { BillingPeriod, PaidPlanTier } from '../account/billingApi';
import { habitPath } from '../paths';
import type { Lang } from '../types';
import { CATEGORIES, type TicketCategory } from './api';

const PLANS: PaidPlanTier[] = ['standard', 'exam', 'premium'];
const PERIODS: BillingPeriod[] = ['monthly', 'quarterly', 'semiannual', 'yearly'];

/** The new ticket asking for this plan, for this duration when one was chosen. */
export function planTicketPath(lang: Lang, plan: PaidPlanTier, period?: BillingPeriod | null): string {
  const q = new URLSearchParams({ new: '1', category: 'billing', plan });
  if (period) q.set('period', period);
  return `${habitPath('support', lang)}?${q.toString()}`;
}

export interface TicketPrefill {
  category: TicketCategory | null;
  plan: PaidPlanTier | null;
  period: BillingPeriod | null;
}

/** What a link asks the new ticket to hold, or null when it asks nothing the page knows. */
export function readTicketPrefill(params: URLSearchParams): TicketPrefill | null {
  const plan = PLANS.find(p => p === params.get('plan')) ?? null;
  const period = plan ? PERIODS.find(p => p === params.get('period')) ?? null : null;
  // A plan is a payment matter even when the link does not say it.
  const category = CATEGORIES.find(k => k === params.get('category')) ?? (plan ? 'billing' : null);
  return category || plan ? { category, plan, period } : null;
}
