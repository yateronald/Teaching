// Special offers (Admin → Online courses → Offers): what the server answers
// (backend/routes/adminOffers.js) and the words used to show it.
import type { Dayjs } from 'dayjs';

export type VoucherState = 'active' | 'scheduled' | 'paused' | 'ended';
export type PlanTier = 'standard' | 'exam' | 'premium';
/** What a person holds today. */
export type HeldPlan = 'free' | 'trial' | PlanTier;
export type GiftAudience = 'people' | 'free' | 'paid' | 'everyone';
/** How lately a learner of a group was on the website: anyone, seen in the last days, or not seen in them. */
export type GroupSeen = 'any' | 'active' | 'quiet';
/** The group a voucher is made for: the server finds its people when the voucher is created. */
export interface VoucherGroup {
  /** What the account holds today (at least one). */
  plans: HeldPlan[];
  /** The account was made between these two moments (either may be open). */
  signed_from: string | null;
  signed_to: string | null;
  seen: GroupSeen;
  seen_days: number | null;
  /** On a voucher: how many people the group held when it was made, and when. */
  people?: number;
  /** On a voucher: members left out when it was made, their welcome voucher was still running. */
  left_out?: number;
  at?: string | null;
}
/** How many learners a group holds now (POST /admin/offers/groups/preview). */
export interface GroupCount {
  total: number;
  /** More people than one voucher may hold: the group must be made smaller. */
  over_limit: boolean;
  limit: number;
  by_plan: Record<HeldPlan, number>;
  /** Members whose welcome voucher is still running: left out, unless asked otherwise. */
  welcome?: number;
  /** How many people the voucher goes to. */
  receive?: number;
  /** How many of those the email can go to (their own email choices, blocked addresses). */
  emailable: number;
  names: string[];
}
/** How many people of a counted group get the voucher. */
export const groupReceives = (c: GroupCount) => c.receive ?? c.total;
/** Who did not get a voucher because their welcome voucher is still running (said once, in the server's answer). */
export interface LeftOut { count: number; names: string[] }
export const GROUP_PLANS: HeldPlan[] = ['free', 'trial', 'standard', 'exam', 'premium'];
export const GROUP_DAYS = [7, 14, 30, 60, 90];

/** What the form holds. */
export interface GroupDraft {
  plans: HeldPlan[];
  signedFrom: Dayjs | null;
  signedTo: Dayjs | null;
  seen: GroupSeen;
  days: number;
}
export const EMPTY_GROUP: GroupDraft = { plans: ['free'], signedFrom: null, signedTo: null, seen: 'any', days: 30 };

/** What is sent: whole days of the administrator's own clock, from their first second to their last. */
export const groupBody = (g: GroupDraft): VoucherGroup => ({
  plans: GROUP_PLANS.filter(p => g.plans.includes(p)),
  signed_from: g.signedFrom ? g.signedFrom.startOf('day').toISOString() : null,
  signed_to: g.signedTo ? g.signedTo.endOf('day').toISOString() : null,
  seen: g.seen,
  seen_days: g.seen === 'any' ? null : g.days,
});

/** What stops the group from being used, or null. */
export function groupProblem(g: GroupDraft, count: GroupCount | null): string | null {
  if (!g.plans.length) return 'Choose at least one kind of account for the group.';
  if (g.signedFrom && g.signedTo && g.signedTo.isBefore(g.signedFrom, 'day')) return 'The last sign-up day must come after the first.';
  if (!count) return 'The group is still being counted. Try again in a moment.';
  if (count.over_limit) return `This group has more than ${count.limit.toLocaleString('en-US')} people. Make it smaller with the sign-up dates or the visits.`;
  if (!count.total) return 'Nobody is in this group right now.';
  if (!groupReceives(count)) return 'Everyone in this group still has their welcome voucher, so nobody would receive this one.';
  return null;
}
export type GiftScope = 'courses' | 'exam' | 'both';
/** What a free account gets: a plan, or none (the exam series only). */
export type GiftPlan = PlanTier | 'none';
export type SeriesSkill = 'ce' | 'co';
/** How many reading (ce) and listening (co) series a gift opens; ALL_SERIES: every one of them. */
export type SeriesCount = Record<SeriesSkill, number>;
export const ALL_SERIES = 999;

export interface OfferPlan {
  code: string;
  name: { en: string; fr: string };
  tier: PlanTier;
  amount: number;
  currency: string;
  recurring: boolean;
  active: boolean;
}

/** A day an offer can be sent for (backend/services/learnOccasions.js), the nearest first. */
export interface Occasion {
  key: string; name: string;
  /** YYYY-MM-DD, null when it has no day of its own. */
  date: string | null;
  /** The day depends on the moon or on the country. */
  around: boolean;
  /** Any other day: the administrator writes the greeting. */
  custom: boolean;
  greeting: string | null; picture: string;
}
/** What the form chose: null, the standard email. greeting: only used by a day of one's own. */
export interface OccasionChoice { occasion: string | null; greeting: string }
export const NO_OCCASION: OccasionChoice = { occasion: null, greeting: '' };
export const occasionBody = (c: OccasionChoice) => ({ occasion: c.occasion, occasion_greeting: c.greeting.trim() || null });
/** One email of an offer being prepared; key: 'voucher', or the plan of the person ('free' when none). */
export interface EmailPreview { key: string; subject: string; html: string }

export interface OffersSummary {
  active_vouchers: number;
  uses: number;
  discount_total: number;
  gifted_people: number;
  gifts_sending: number;
  polar: { mode: 'test' | 'live' | 'off' } | null;
  /** The series there are to give (null until the database update 053 has been run). */
  series?: Record<SeriesSkill, { free: number; more: number }> | null;
  /** The days an offer can be sent for (null until the database update 055 has been run). */
  occasions?: Occasion[] | null;
  /** The welcome voucher of new accounts: can be set (database update 056 run), and on or off. */
  welcome?: boolean;
  welcome_on?: boolean;
  /** How many learners have a welcome voucher still running: a voucher given to people leaves them out. */
  welcome_running?: number;
  /** A voucher can be given to a group of learners (database update 059 run). */
  groups?: boolean;
  plans: OfferPlan[];
}

export interface Voucher {
  id: number;
  code: string;
  name: string;
  message: string;
  occasion: string | null;
  occasion_greeting: string | null;
  discount_type: 'percent' | 'fixed';
  percent_off: number | null;
  amount_off: number | null;
  plan_codes: string[] | null;
  audience: 'everyone' | 'people';
  /** The group its people were found with (null: chosen by hand, or a code for anyone). */
  group?: VoucherGroup | null;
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
  /** In the answer to a creation or to people added: who was left out, their welcome voucher is still running. */
  left_out?: LeftOut;
  /** Of the people not emailed yet: how many get no email (they stopped these emails, or cannot be written to). */
  no_email?: number;
  recipients: { id: number; name: string; email: string; role: string; added_at: string; emailed_at: string | null; used: number; by_group?: boolean; no_email?: boolean; no_email_why?: string }[];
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
  occasion: string | null;
  occasion_greeting: string | null;
  days: number;
  audience: GiftAudience;
  free_plan: GiftPlan;
  premium_scope: GiftScope;
  /** false: people who have a plan got no extra days (the holders of the courses, the series only). */
  plan_days: boolean;
  ce_series: number;
  co_series: number;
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
  series: (SeriesCount & { until: string; open: boolean; ended_at: string | null }) | null;
}
export interface GiftDetail extends Gift { people: GiftLine[] }

export interface GiftPreview {
  counts: {
    total: number; granted: number; extended: number; skipped: number;
    /** People who get exam series, and among them those who get nothing else. */
    series: number; only_series: number;
    by_plan: Record<HeldPlan, number>;
    skipped_by: Record<string, number>;
  };
  people: { id: number; name: string; email: string; role: string; plan: HeldPlan; outcome: GiftLine['outcome']; reason: string | null; tiers: PlanTier[]; until: string | null; series: (SeriesCount & { until: string }) | null }[];
}

export interface OfferPerson {
  id: number; name: string; email: string; role: string; plan: HeldPlan; until: string | null; no_end: boolean;
  /** Their welcome voucher is still running until then. */
  welcome_until?: string | null;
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

export const PLAN_LABEL: Record<HeldPlan, string> = {
  free: 'Free', trial: 'Free trial', standard: 'Standard', exam: 'Exam Simulator', premium: 'Premium',
};

/** The part of a plan that gets more days. */
export const PART_LABEL: Record<PlanTier, string> = {
  standard: 'the courses', exam: 'the exam', premium: 'the courses and the exam',
};

const SKILL_WORD: Record<SeriesSkill, string> = { ce: 'reading', co: 'listening' };
/** "5 reading series and every listening series" ('' when there are none). */
export const seriesText = (s: SeriesCount | null | undefined) => (['ce', 'co'] as SeriesSkill[])
  .filter(k => (s?.[k] ?? 0) > 0)
  .map(k => `${s![k] >= ALL_SERIES ? 'every' : s![k]} ${SKILL_WORD[k]} series`)
  .join(' and ');

export const AUDIENCE_LABEL: Record<GiftAudience, string> = {
  people: 'Chosen people',
  free: 'Every free learner',
  paid: 'Every learner with a plan',
  everyone: 'Every learner',
};

export const SKIP_LABEL: Record<string, string> = {
  no_end: 'Plan with no end date',
  nothing: 'Nothing chosen for this account',
  has_series: 'Already has every series',
  portal: 'Exams set up by the school',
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

/** The email an offer uses, in words: "Standard", "Christmas", or the greeting written for another day. */
export const occasionText = (x: { occasion: string | null; occasion_greeting: string | null }, list: Occasion[] | null | undefined) => {
  if (!x.occasion) return 'Standard';
  const o = list?.find(i => i.key === x.occasion);
  return o && !o.custom ? o.name : x.occasion_greeting || o?.name || x.occasion;
};

export const plural = (n: number, one: string, many = `${one}s`) => `${n.toLocaleString('en-US')} ${n === 1 ? one : many}`;

/** "2 people were left out, their welcome voucher is still running: Maya D., Li W." — or null when nobody was. */
export const leftOutText = (l: LeftOut | null | undefined): string | null => {
  if (!l || !l.count) return null;
  const more = l.count - l.names.length;
  return `${plural(l.count, 'person was', 'people were')} left out, their welcome voucher is still running: ${l.names.join(', ')}${more > 0 ? ` and ${plural(more, 'other')}` : ''}.`;
};

/**
 * Why the voucher email is not sent to a person who came in through a group: [short reason, full
 * sentence]. The address is on file; the email is held back because of the person's own choice
 * or the state of their address.
 */
const NO_EMAIL: Record<string, [string, string]> = {
  unsubscribed: ['unsubscribed', 'They clicked “unsubscribe” in one of our emails, so offer emails are no longer sent to this address.'],
  bounced: ['address bounced', 'An earlier email to this address came back, so nothing more is sent to it.'],
  complaint: ['marked us as spam', 'They marked one of our emails as spam, so nothing more is sent to this address.'],
  blocked: ['address blocked', 'This address is on the “do not email” list of Email campaigns.'],
  stopped: ['reminders turned off', 'They turned off reminder and offer emails in their settings.'],
  locked: ['account locked', 'Their account is locked for the moment.'],
  unconfirmed: ['address not confirmed', 'They signed up but never confirmed this email address.'],
  address: ['no valid address', 'The address on file cannot be written to.'],
};
const NO_EMAIL_STILL = 'They still see the offer at the top of their pages and under “Your offer codes”.';
/** "Not emailed: unsubscribed" */
export const noEmailLabel = (why?: string): string => `Not emailed: ${(NO_EMAIL[why || ''] || ['stopped these emails'])[0]}`;
/** The full sentence behind the label, with what the person still sees. */
export const noEmailHelp = (why?: string): string =>
  `${(NO_EMAIL[why || ''] || ['', 'They stopped these emails, or their address cannot be written to.'])[1]} ${NO_EMAIL_STILL}`;

/** The people of a voucher, a page at a time (GET /admin/offers/vouchers/:id/people). */
export type PeopleFilter = 'all' | 'emailed' | 'no_email' | 'waiting' | 'used';
export type VoucherPerson = VoucherDetail['recipients'][number];
export interface VoucherPeoplePage {
  /** Over the whole list, whatever is searched. */
  counts: Record<PeopleFilter, number>;
  filter: PeopleFilter; q: string; total: number; page: number; size: number;
  people: VoucherPerson[];
}
/** The figures of the list, in the order shown; each one is also the filter of the list. */
export const PEOPLE_FILTERS: { value: PeopleFilter; label: string; help: string }[] = [
  { value: 'all', label: 'On the list', help: 'Everyone who can use this code.' },
  { value: 'emailed', label: 'Emailed', help: 'The voucher email was sent to them.' },
  { value: 'no_email', label: 'Not emailed', help: 'They unsubscribed, or their address cannot be written to. They still see the offer on the website.' },
  { value: 'waiting', label: 'Not sent yet', help: 'Their email has not left yet.' },
  { value: 'used', label: 'Used the code', help: 'They paid with this code.' },
];

/** The kinds of account of a group, as the form names them. */
export const GROUP_PLAN_LABEL: Record<HeldPlan, string> = {
  free: 'Free plan', trial: 'Free trial', standard: 'Standard', exam: 'Exam Simulator', premium: 'Premium',
};
const listOf = (parts: string[]) => (parts.length < 2 ? parts.join('') : `${parts.slice(0, -1).join(', ')} and ${parts[parts.length - 1]}`);
/** A group in words: "Free plan and Free trial · signed up from 1 Dec 2026 · seen in the last 30 days". */
export function groupText(g: VoucherGroup): string {
  const parts = [g.plans.length === GROUP_PLANS.length ? 'Every learner' : listOf(g.plans.map(p => GROUP_PLAN_LABEL[p]))];
  if (g.signed_from && g.signed_to) parts.push(`signed up ${fmtDate(g.signed_from)} – ${fmtDate(g.signed_to)}`);
  else if (g.signed_from) parts.push(`signed up from ${fmtDate(g.signed_from)}`);
  else if (g.signed_to) parts.push(`signed up until ${fmtDate(g.signed_to)}`);
  if (g.seen === 'active') parts.push(`seen in the last ${g.seen_days} days`);
  if (g.seen === 'quiet') parts.push(`not seen for ${g.seen_days} days`);
  return parts.join(' · ');
}
/** Who a voucher is for, in a few words (the lists). */
export const voucherFor = (v: Pick<Voucher, 'audience' | 'people' | 'group'>) =>
  (v.audience !== 'people' ? 'Anyone with the code' : v.group ? `Group · ${plural(v.people, 'person', 'people')}` : plural(v.people, 'person', 'people'));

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
  if (e?.code === 'GROUPS_NOT_READY') return 'The database update for voucher groups (059) has not been run yet.';
  return e?.message || 'Something went wrong. Check your connection and try again.';
}
