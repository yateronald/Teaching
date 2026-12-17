// Calls to /api/learn/points (backend/routes/learnPoints.js). Amounts are
// always decided by the server: the page only shows them and asks to exchange.
import { siteApi } from '../account/api';
import { accountPath } from '../account/paths';
import type { Lang } from '../types';

export interface PointsSummary { enabled: boolean; balance: number; pending: number; earned?: number }

export type PlanPeriod = 'monthly' | 'quarterly' | 'yearly';
export interface ShopReward { id: string; days: number; points: number; active: boolean }

export interface PointsPolicyView {
  enabled: boolean;
  invite: { signup: number; lessons: number; module: number; welcome: number };
  qualify: { lessons: number; days: number; minutes: number };
  paid: Record<'standard' | 'premium', Record<PlanPeriod, number>>;
  renewal: { enabled: boolean; points: number; months: number };
  bonuses: { friends: number; points: number }[];
  premiumMultiplier: number;
  learning: { enabled: boolean; monthlyCap: number; dailyGoal: number; streak7: number; module: number; certificate: number };
  holdDays: number;
  paymentHoldDays: number;
  inviteMonthlyCap: number;
  expiryMonths: number;
  shop: { tier: 'standard' | 'premium'; maxDaysPerYear: number; rewards: ShopReward[] };
}

export type EntryKind =
  | 'invite_signup' | 'invite_lessons' | 'invite_module' | 'invite_paid' | 'invite_renewal' | 'invite_bonus'
  | 'welcome' | 'learn_goal' | 'learn_streak' | 'learn_module' | 'learn_certificate'
  | 'redeem' | 'redeem_refund' | 'reversal' | 'adjust' | 'expiry';
export type EntryStatus = 'pending' | 'review' | 'available' | 'cancelled';

export interface PointsEntry {
  id: number; delta: number; kind: EntryKind; status: EntryStatus; days: number | null;
  createdAt: string; availableAt: string | null; note: string | null; friend: string | null;
}

export interface FriendRow {
  id: number; name: string; joinedAt: string; status: 'pending' | 'qualified' | 'rewarded' | 'rejected';
  checking: boolean; steps: { signup: boolean; lessons: boolean; module: boolean; paid: boolean }; points: number;
}

export interface PointsMe {
  enabled: boolean;
  policy: PointsPolicyView;
  wallet: { balance: number; frozen: boolean; pending: number; earned: number; spent: number };
  multiplierActive: boolean;
  level: { qualified: number; thresholds: number[] };
  invite: { code: string; link: string; invited: number; qualified: number; clicks: number };
  friends: FriendRow[];
  invitedBy: { name: string; qualified: boolean } | null;
  history: PointsEntry[];
  shop: { open: boolean; reason: 'free_mode' | 'closed' | 'paused' | null; usedDays: number; perDay: number | null };
  mode: 'free' | 'premium';
  staff: boolean;
}

export interface RedeemAnswer {
  ok: true; balance: number; reward: ShopReward;
  license: { tier: 'standard' | 'premium'; starts_at: string; ends_at: string };
}

export const getPointsSummary = () => siteApi<PointsSummary>('/learn/points/summary');
export const getPointsMe = () => siteApi<PointsMe>('/learn/points/me');
export const redeemReward = (reward: string) => siteApi<RedeemAnswer>('/learn/points/redeem', { method: 'POST', body: { reward } });
export const countInviteVisit = (code: string) => siteApi<{ ok: true; welcome: number }>('/learn/points/visit', { method: 'POST', body: { code } });

/** The invitation link in the language of the page: the server gives the site address and the code. */
export function inviteLinkIn(link: string, lang: Lang): string {
  try {
    const url = new URL(link);
    url.pathname = accountPath('signUp', lang);
    return url.toString();
  } catch {
    return link;
  }
}
