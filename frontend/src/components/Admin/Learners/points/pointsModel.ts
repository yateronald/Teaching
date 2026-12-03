// Shapes and labels of /api/admin/learn-points (backend/routes/adminLearnPoints.js).

export type Period = 'monthly' | 'quarterly' | 'yearly';
export type Tier = 'standard' | 'premium';

export interface Reward { id: string; days: number; points: number; active: boolean }

export interface Policy {
  enabled: boolean;
  invite: { signup: number; lessons: number; module: number; welcome: number };
  qualify: { lessons: number; days: number; minutes: number; expireDays: number };
  paid: Record<Tier, Record<Period, number>>;
  renewal: { enabled: boolean; points: number; months: number };
  bonuses: { friends: number; points: number }[];
  premiumMultiplier: number;
  learning: { enabled: boolean; monthlyCap: number; dailyGoal: number; streak7: number; module: number; certificate: number };
  holdDays: number;
  paymentHoldDays: number;
  inviteMonthlyCap: number;
  shop: { mode: 'auto' | 'open' | 'closed'; tier: Tier; maxDaysPerYear: number; rewards: Reward[] };
  fraud: { sameNetwork: boolean; burstPerDay: number };
  expiryMonths: number;
}

export interface PolicyVersion { id: number; note: string | null; createdAt: string; by: string | null; changed: string[]; policy: Policy }
export interface PolicyAnswer { id: number; policy: Policy; createdAt: string; defaults: Policy; versions: PolicyVersion[] }

export interface Overview {
  policy: { id: number; enabled: boolean; shopMode: Policy['shop']['mode'] };
  shop: { open: boolean; reason: 'free_mode' | 'closed' | 'paused' | null };
  totals: { earned: number; pending: number; review: number; spent: number; days_given: number; exchanges: number; taken_back: number };
  wallets: { outstanding: number; holders: number; negative: number; frozen: number };
  owedDays: number | null;
  integrity: { ok: boolean; mismatches: number };
  funnel: { clicks: number; links: number; invited: number; verified: number; learning: number; module: number; paid: number; rejected: number; to_review: number };
  byKind: { kind: string; points: number; n: number }[];
  top: { id: number; name: string; email: string; invited: number; learning: number; paid: number; balance: number }[];
  recent: { id: number; userId: number; name: string; email: string; delta: number; kind: string; status: Status; createdAt: string }[];
}

export type Status = 'pending' | 'review' | 'available' | 'cancelled';

export interface WalletRow {
  id: number; name: string; email: string; role: string; is_active: boolean;
  balance: number; frozen: boolean; pending: number; earned: number; spent: number; last_at: string | null;
  invited: number; learning: number; paid: number;
}
export interface WalletsAnswer { total: number; page: number; limit: number; rows: WalletRow[] }

export interface ReviewRow {
  referralId: number; flag: string; flaggedAt: string | null; createdAt: string; held: number;
  steps: { lessons: string | null; module: string | null; paid: string | null };
  inviter: { id: number; name: string; email: string; invitations: number };
  friend: { id: number; name: string; email: string; createdAt: string };
}

export interface LearnerPoints {
  user: { id: number; name: string; email: string; role: string; is_active: boolean; created_at: string };
  wallet: { balance: number; frozen: boolean; frozenReason: string | null; frozenAt: string | null };
  totals: { pending: number; review: number; earned: number; spent: number; days: number; ledger_balance: number };
  integrity: { ok: boolean };
  code: { code: string; clicks: number; createdAt: string } | null;
  invitedBy: { referralId: number; userId: number; name: string; email: string; status: string; flag: string | null; reviewed: boolean; createdAt: string } | null;
  friends: {
    referralId: number; userId: number; name: string; email: string; active: boolean; status: string; note: string | null;
    createdAt: string; flag: string | null; flaggedAt: string | null; reviewed: boolean;
    steps: { signup: string | null; lessons: string | null; module: string | null; paid: string | null }; points: number;
  }[];
  entries: {
    id: number; delta: number; kind: string; status: Status; referralId: number | null; refId: number | null; days: number | null;
    note: string | null; createdAt: string; availableAt: string | null; settledAt: string | null; closedAt: string | null;
    friend: { id: number; name: string; email: string } | null; by: string | null;
  }[];
}

export type PeopleSummary = Record<string, { balance: number; pending: number; earned?: number; invited: number; learning: number; frozen: boolean }>;

export const KIND_LABEL: Record<string, string> = {
  invite_signup: 'Friend joined', invite_lessons: 'Friend learning', invite_module: 'Friend passed a module',
  invite_paid: 'Friend paid', invite_renewal: 'Friend renewed', invite_bonus: 'Ambassador bonus',
  welcome: 'Welcome (invited friend)', learn_goal: 'Daily goal', learn_streak: '7-day streak', learn_module: 'Module passed',
  learn_certificate: 'Certificate', redeem: 'Exchanged for Premium', redeem_refund: 'Exchange refunded',
  reversal: 'Taken back', adjust: 'Admin adjustment', expiry: 'Expired',
};

export const STATUS_TAG: Record<Status, { color: string; label: string }> = {
  pending: { color: 'gold', label: 'On hold' },
  review: { color: 'orange', label: 'In review' },
  available: { color: 'green', label: 'Counted' },
  cancelled: { color: 'default', label: 'Cancelled' },
};

export const FLAG_LABEL: Record<string, string> = {
  same_network: 'Same network as the inviter',
  burst: 'Many sign-ups in one day',
};

export const REF_STATUS: Record<string, { color: string; label: string }> = {
  // The steps column shows how far the friend went; this is the state of the invitation itself.
  pending: { color: 'blue', label: 'Not yet learning' },
  qualified: { color: 'green', label: 'Real learner' },
  rewarded: { color: 'green', label: 'Real learner' },
  rejected: { color: 'red', label: 'Rejected' },
};

export const num = (v: number | null | undefined) => (Number(v) || 0).toLocaleString('en-CA');
export const signed = (v: number) => `${v > 0 ? '+' : v < 0 ? '−' : ''}${num(Math.abs(v))}`;

/** Points needed for one Premium day with the cheapest active reward (null: no reward). */
export function pointsPerDay(p: Policy): number | null {
  const r = p.shop.rewards.filter(x => x.active && x.days > 0);
  if (!r.length) return null;
  return Math.min(...r.map(x => x.points / x.days));
}

/** The paths that differ between two policies (same rule as the server). */
export function changedPaths(a: unknown, b: unknown, prefix = ''): string[] {
  const out: string[] = [];
  const x = (a ?? {}) as Record<string, unknown>;
  const y = (b ?? {}) as Record<string, unknown>;
  const keys = new Set([...Object.keys(x), ...Object.keys(y)]);
  for (const k of keys) {
    const path = prefix ? `${prefix}.${k}` : k;
    const u = x[k];
    const v = y[k];
    if (u && v && typeof u === 'object' && typeof v === 'object') out.push(...changedPaths(u, v, path));
    else if (JSON.stringify(u) !== JSON.stringify(v)) out.push(path);
  }
  return out;
}

/** The value at "a.b.0.c". */
export function getPath(obj: unknown, path: string): unknown {
  return path.split('.').reduce<unknown>((o, k) => (o && typeof o === 'object' ? (o as Record<string, unknown>)[k] : undefined), obj);
}

/** A copy with the value at "a.b.0.c" replaced. */
export function setPath<T>(obj: T, path: string, value: unknown): T {
  const copy = JSON.parse(JSON.stringify(obj)) as T;
  const keys = path.split('.');
  let o = copy as unknown as Record<string, unknown>;
  keys.slice(0, -1).forEach(k => { o = o[k] as Record<string, unknown>; });
  o[keys[keys.length - 1]] = value;
  return copy;
}

const PATH_LABEL: Record<string, string> = {
  enabled: 'Program on',
  'invite.signup': 'Friend joins', 'invite.lessons': 'Friend learning', 'invite.module': 'Friend passes a module', 'invite.welcome': 'Welcome points (friend)',
  'qualify.lessons': 'Lessons to qualify', 'qualify.days': 'Different days', 'qualify.minutes': 'Study minutes', 'qualify.expireDays': 'Invitation expiry (days)',
  'renewal.enabled': 'Renewals on', 'renewal.points': 'Points per month renewed', 'renewal.months': 'Renewal months counted',
  premiumMultiplier: 'Premium multiplier',
  'learning.enabled': 'Learning points on', 'learning.monthlyCap': 'Learning monthly cap', 'learning.dailyGoal': 'Daily goal', 'learning.streak7': '7-day streak',
  'learning.module': 'Module passed', 'learning.certificate': 'Certificate',
  holdDays: 'Hold (days)', paymentHoldDays: 'Payment hold (days)', inviteMonthlyCap: 'Invitation monthly cap',
  'shop.mode': 'Shop', 'shop.tier': 'Plan given', 'shop.maxDaysPerYear': 'Max days per year', 'shop.rewards': 'Rewards',
  'fraud.sameNetwork': 'Same-network check', 'fraud.burstPerDay': 'Sign-ups per day before review', expiryMonths: 'Expiry (months)',
};

/** "Friend's payment · Premium · 1 year" from "paid.premium.yearly". */
export function pathLabel(path: string): string {
  if (PATH_LABEL[path]) return PATH_LABEL[path];
  const paid = /^paid\.(standard|premium)\.(monthly|quarterly|yearly)$/.exec(path);
  if (paid) return `Payment · ${paid[1] === 'premium' ? 'Premium' : 'Standard'} · ${{ monthly: '1 month', quarterly: '3 months', yearly: '1 year' }[paid[2] as Period]}`;
  const bonus = /^bonuses\.(\d)\.(friends|points)$/.exec(path);
  if (bonus) return `${['Silver', 'Gold', 'Ambassador'][Number(bonus[1])] ?? 'Level'} · ${bonus[2]}`;
  if (path.startsWith('shop.rewards')) return 'Rewards';
  return path;
}

export const LEVELS = ['Silver', 'Gold', 'Ambassador'] as const;
