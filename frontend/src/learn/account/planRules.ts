// What a learner may still buy, from what they hold.
//
// A plan has two halves: the courses (Standard) and the exam (Exam Simulator).
// Premium is both in one purchase. Someone who holds one half is offered the
// other half only: together the two are Premium until one of them ends, and
// then the plan is the one that is left. So nobody pays twice for what they have.
//
// The server decides (learnAccess.planState, sent with the account as
// `access.buy`) and refuses a payment that breaks the rule; this file only
// reads its answer, and works it out the same way from the two licenses when an
// older answer does not carry it.
import type { BuyState, PaidPlan, SiteAccess } from './store';

const BUYABLE: BuyState[] = ['new', 'add', 'extend'];

export function buyStates(access: SiteAccess): Record<PaidPlan, BuyState> {
  if (access.buy) return access.buy;
  if (access.staff) return { standard: 'included', exam: 'included', premium: 'included' };
  const { premium, exam } = access;
  if (exam?.tier === 'premium') return { standard: 'included', exam: 'included', premium: 'extend' };
  const courses: BuyState = premium?.tier === 'standard' ? 'extend' : 'included';
  if (premium && exam) return { standard: courses, exam: 'extend', premium: 'current' };
  if (premium) return { standard: courses, exam: 'add', premium: 'covered' };
  if (exam) return { standard: 'add', exam: 'extend', premium: 'covered' };
  return { standard: 'new', exam: 'new', premium: 'new' };
}

/** A payment (or a request to the team) may be opened for this plan. */
export const canBuyPlan = (access: SiteAccess, plan: PaidPlan): boolean => BUYABLE.includes(buyStates(access)[plan]);

/** The half that is missing and would make Premium: 'exam' for a Standard holder, 'standard' for an Exam Simulator holder. */
export function missingHalf(access: SiteAccess): 'standard' | 'exam' | null {
  const buy = buyStates(access);
  return buy.exam === 'add' ? 'exam' : buy.standard === 'add' ? 'standard' : null;
}

/** Premium held as Standard + Exam Simulator bought separately. */
export const isCombinedPremium = (access: SiteAccess): boolean =>
  access.combined ?? (access.premium?.tier === 'standard' && !!access.exam && access.exam.tier !== 'premium');

const endOf = (until: string | null | undefined) => (until ? new Date(until).getTime() : Infinity);

/**
 * For a combined Premium: when it ends (the first of its two dates) and the plan that is left then.
 * `until` null: neither half has an end date.
 */
export function combinedEnd(access: SiteAccess): { until: string | null; after: 'standard' | 'exam' | 'free' | null } | null {
  if (!isCombinedPremium(access) || !access.premium || !access.exam) return null;
  if (access.plan_until !== undefined && access.after !== undefined) {
    const after = access.after === 'standard' || access.after === 'exam' || access.after === 'free' ? access.after : null;
    return { until: access.plan_until ?? null, after };
  }
  const c = endOf(access.premium.until);
  const e = endOf(access.exam.until);
  if (c === Infinity && e === Infinity) return { until: null, after: null };
  return { until: c <= e ? access.premium.until : access.exam.until, after: c === e ? 'free' : c < e ? 'exam' : 'standard' };
}
