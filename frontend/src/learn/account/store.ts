// Who is signed in on the website, and what they may open. Read on mount,
// kept live across Admin mode switches & entitlement updates via SSE,
// BroadcastChannel, visibility re-checks, and response headers.
import { useSyncExternalStore } from 'react';
import { canOpen, type AccessLevel, type Tier } from '../access';
import { apiUrl, setModeHeaderObserver, siteApi } from './api';
import { invalidateBillingCatalogCache } from './billingApi';

export interface SiteUser {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  role: string;
  country: string | null;
  whatsapp: string | null;
  french_level: string | null;
  /** The learner's goal in their own words. Absent while the server cannot keep it yet. */
  goal?: string | null;
  lang: 'en' | 'fr' | null;
  marketing_opt_in: boolean;
  email_verified: boolean;
  google_linked: boolean;
  has_password: boolean;
  portal: boolean;
  created_at: string;
}

export interface PortalUser {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  role: string;
}

export type PlanTier = 'visitor' | 'free' | 'trial' | 'standard' | 'exam' | 'premium';
export type PaidPlan = 'standard' | 'exam' | 'premium';
/**
 * What the server lets this person do with a plan (see planRules.ts):
 * `new`, `add` and `extend` open a payment; `included`, `covered` and `current` do not.
 */
export type BuyState = 'new' | 'add' | 'extend' | 'included' | 'covered' | 'current';
/**
 * The free trial of a new account: running, or ended not long ago. It opens every course, and
 * the parts of the exam practice the administrator chose: series of reading and listening on
 * top of the free ones (999: all of them), AI corrections for writing and speaking (0: closed).
 */
export interface TrialAccess {
  state: 'running' | 'ended';
  days: number;
  starts_at: string;
  until: string;
  ce: number;
  co: number;
  ee: number;
  eo: number;
}
export interface SiteAccess {
  level: AccessLevel;
  /** The plan held in effect: Standard and Exam Simulator together are Premium. */
  plan?: PlanTier;
  website: boolean;
  staff: boolean;
  /** The courses half: a Standard or a Premium license. */
  premium: { until: string | null; via: string; tier?: 'standard' | 'premium' } | null;
  /** The exam half: an Exam Simulator or a Premium license. */
  exam?: { until: string | null; via: string; tier?: 'exam' | 'premium' } | null;
  /** Premium made of Standard + Exam Simulator bought separately: until `plan_until`, then `after`. */
  combined?: boolean;
  plan_until?: string | null;
  after?: PlanTier | null;
  buy?: Record<PaidPlan, BuyState>;
  /** The free trial given at sign-up. Not a plan that was bought: every plan stays on offer. */
  trial?: TrialAccess | null;
  /** A student with exams set up by an administrator: the portal page where they are done. */
  exam_portal?: string;
}
/**
 * The one-time welcome to the new learning space, kept on the account (server):
 * `new_ui` for someone who knew the previous design, `first` for a new account.
 * Null when there is nothing to show.
 */
export interface WelcomeState { pending: boolean; kind: 'new_ui' | 'first' }

/** One plan the welcome voucher can be used on, with the server's prices (in cents). */
export interface WelcomeVoucherPlan {
  offer: string;
  tier: 'standard' | 'exam' | 'premium';
  period: 'monthly' | 'quarterly' | 'semiannual' | 'yearly' | null;
  days: number;
  name: { en: string; fr: string };
  amount_before: number;
  discount: number;
  amount_after: number;
  currency: string;
}
/**
 * The welcome voucher of a new account, while it can still be used (set by an administrator in
 * Special offers). The server gives it with every account read: nothing here is worked out on the page.
 */
export interface WelcomeVoucher {
  code: string;
  percent_off: number;
  tiers: ('standard' | 'exam' | 'premium')[];
  ends_at: string;
  /** One day or less is left. */
  last_day: boolean;
  /** The window still to show: the welcome, the reminder of the last day, or none (already closed). */
  popup: 'welcome' | 'last_day' | null;
  /** The plans this person can buy with it today. */
  plans: WelcomeVoucherPlan[];
}

/**
 * A voucher the team gave this learner (chosen by name, or as a member of a group), kept in a
 * line at the top of their pages while they can use it. The server sends it only when there is
 * no welcome voucher to show: one offer at a time.
 */
export interface OfferVoucher {
  kind: 'offer';
  code: string;
  /** The name the team gave the offer. */
  name: string;
  discount_type: 'percent' | 'fixed';
  percent_off: number | null;
  /** In cents, for a voucher of a fixed amount. */
  amount_off: number | null;
  currency: string;
  /** The kinds of plan this person can buy with it today. */
  tiers: ('standard' | 'exam' | 'premium')[];
  /** Null: no end date. */
  ends_at: string | null;
  last_day: boolean;
  plans: WelcomeVoucherPlan[];
}

export interface AccountState {
  status: 'unknown' | 'ready' | 'offline';
  user: SiteUser | null;
  portalUser: PortalUser | null;
  access: SiteAccess;
  welcome: WelcomeState | null;
  /** The welcome voucher of a new account, until it is used or ends. */
  welcomeVoucher: WelcomeVoucher | null;
  /** A voucher the team gave this learner, while there is no welcome voucher to show. */
  offerVoucher: OfferVoucher | null;
  premiumRequest: { status: string; created_at: string } | null;
  google: boolean;
  /** Online payment (Paystack) is available. */
  payments: boolean;
  /**
   * free: everything open to everyone (set by an administrator); premium: the access levels apply.
   * null: not known yet on a device where someone signed in: nothing is said to be open or locked.
   */
  mode: 'free' | 'premium' | null;
  /** Independent toggle: true when Admin opened self-serve Exam Simulator Only purchases. */
  examSalesEnabled: boolean;
  /** Admin controls: whether final path certificates are currently enabled. */
  certificatesEnabled: boolean;
  /** Required score (%) on each module assessment to unlock the next module. */
  modulePassPercent: number;
  /** Required score (%) on the final path exam to earn the certificate. */
  finalPassPercent: number;
  /** Non-null right after an active session was downgraded (e.g. Admin enabled Premium mid-lesson). */
  revokedNotice: { at: number; reason: 'mode' | 'access' | 'trial' } | null;
}

const VISITOR: SiteAccess = { level: 'visitor', website: false, staff: false, premium: null };
/**
 * Before the account is known, in the pre-rendered pages and at hydration: a visitor of the site
 * as it runs (Premium courses, Google sign-in). The page then says the truth to search engines,
 * and nothing moves for a visitor when the answer arrives. It is only for display: the lessons
 * themselves come from the server, which checks the access every time.
 */
const INITIAL: AccountState = {
  status: 'unknown',
  user: null,
  portalUser: null,
  access: VISITOR,
  welcome: null,
  welcomeVoucher: null,
  offerVoucher: null,
  premiumRequest: null,
  google: true,
  payments: false,
  mode: 'premium',
  examSalesEnabled: false,
  certificatesEnabled: true,
  modulePassPercent: 80,
  finalPassPercent: 80,
  revokedNotice: null,
};

const RANK: Record<AccessLevel, number> = { visitor: 0, free: 1, premium: 2 };

/**
 * Someone is signed in on this device. index.html reads it (only that: no
 * name, no access level) to keep a learning page hidden until the account is
 * known, so a signed-in learner does not see the public page first.
 */
export const MEMBER_HINT = 'lfwn-member';
const hasMemberHint = () => {
  try { return typeof window !== 'undefined' && localStorage.getItem(MEMBER_HINT) === '1'; } catch { return false; }
};

/** There, no lock is shown either while the account is on its way: the learner may well have the plan. */
let state: AccountState = hasMemberHint() ? { ...INITIAL, mode: null } : INITIAL;
const listeners = new Set<() => void>();
const revokeListeners = new Set<(nextLevel: AccessLevel, mode: 'free' | 'premium' | null) => void>();
const emit = () => listeners.forEach(l => l());
const subscribe = (l: () => void) => { listeners.add(l); return () => { listeners.delete(l); }; };

export const getAccountSnapshot = (): AccountState => state;
export const isSignedIn = (): boolean => !!state.user;
export const signedInUserId = (): number | null => state.user?.id ?? null;
export const subscribeAccount = subscribe;

/** The free trial while it runs, or null. */
export const runningTrial = (a: SiteAccess): TrialAccess | null => (a.trial?.state === 'running' ? a.trial : null);
/** The courses are open thanks to a plan (bought, offered, or the company's), and not only to the free trial. */
export const holdsCourses = (a: SiteAccess): boolean => a.level === 'premium' && (a.staff || !!a.premium || !runningTrial(a));

export const effectiveLevel = (s: AccountState): AccessLevel => (s.mode === 'free' ? 'premium' : s.access.level);
export const currentPlan = (s: AccountState): PlanTier => {
  if (s.access.staff) return 'premium';
  // The server's word first: Standard and Exam Simulator held together are Premium.
  if (s.access.plan === 'premium') return 'premium';
  // The free trial opens the courses without being a plan: one bought meanwhile gives its name.
  if (runningTrial(s.access) && !s.access.premium) return s.access.exam ? 'exam' : 'trial';
  if (s.access.level === 'premium') {
    // The same rule from the two plans, for an answer that does not carry it yet.
    if (s.access.premium?.tier === 'standard' && s.access.exam && s.access.exam.tier !== 'premium') return 'premium';
    if (s.access.plan === 'standard' || s.access.premium?.tier === 'standard') return 'standard';
    return 'premium';
  }
  if (s.access.exam) return 'exam';
  return s.user ? 'free' : 'visitor';
};
export const freeForAllCopy = (s: AccountState) => s.mode === 'free';
export const isTierLocked = (s: AccountState, tier: Tier): boolean => s.mode === 'premium' && !canOpen(effectiveLevel(s), tier);

/** Subscribes a cache/registry cleanup callback invoked immediately when access drops. */
export function registerAccessRevokeListener(fn: (nextLevel: AccessLevel, mode: 'free' | 'premium' | null) => void) {
  revokeListeners.add(fn);
  return () => { revokeListeners.delete(fn); };
}

function rememberMember(on: boolean) {
  try {
    if (on) localStorage.setItem(MEMBER_HINT, '1');
    else localStorage.removeItem(MEMBER_HINT);
  } catch { /* storage unavailable */ }
}

let trialTimer = 0;
/** The account is read again just after the trial ends, so that an open page tells the truth (the server closes it by itself). */
function watchTrialEnd() {
  if (typeof window === 'undefined') return;
  window.clearTimeout(trialTimer);
  const trial = runningTrial(state.access);
  if (!trial) return;
  const wait = new Date(trial.until).getTime() - Date.now() + 1500;
  // Past already on a device whose clock is ahead: once a minute, not again and again. Never more than a day (the limit of a timer is near).
  trialTimer = window.setTimeout(() => { void loadAccount(true); }, wait > 0 ? Math.min(wait, 86_400_000) : 60_000);
}

function applyState(patch: Partial<AccountState>) {
  const prev = state;
  const prevLevel = effectiveLevel(prev);
  // Only the account read (loadAccount), a sign-in and the offline fallback say the account is known.
  // A partial change (the mode or the certificate settings sent by the live stream as soon as it
  // opens, a saved profile) keeps the status it finds: before, it made the account "known" with no
  // one signed in, so a refreshed page showed the public page for a moment (and forgot MEMBER_HINT).
  const next: AccountState = { ...prev, ...patch, status: patch.status ?? prev.status };
  const nextLevel = effectiveLevel(next);
  const downgraded = (prev.status === 'ready' && RANK[nextLevel] < RANK[prevLevel])
    || (prev.mode === 'free' && next.mode === 'premium' && RANK[nextLevel] < RANK.premium);
  if (downgraded) {
    const trialOver = !!runningTrial(prev.access) && !runningTrial(next.access) && prev.user?.id === next.user?.id;
    next.revokedNotice = { at: Date.now(), reason: prev.mode !== next.mode ? 'mode' : trialOver ? 'trial' : 'access' };
  }
  if (prev.mode !== next.mode || prev.payments !== next.payments || prev.examSalesEnabled !== next.examSalesEnabled) {
    invalidateBillingCatalogCache();
  }
  state = next;
  watchTrialEnd();
  if (next.status === 'ready' && (prev.status !== 'ready' || !prev.user !== !next.user)) rememberMember(!!next.user);
  if (downgraded) {
    revokeListeners.forEach(fn => {
      try { fn(nextLevel, next.mode); } catch { /* ignore */ }
    });
  }
  emit();
}

export function setAccount(patch: Partial<AccountState>) {
  applyState(patch);
}

export function clearRevokedNotice() {
  if (!state.revokedNotice) return;
  state = { ...state, revokedNotice: null };
  emit();
}

function broadcastRefresh() {
  if (typeof window === 'undefined' || typeof BroadcastChannel === 'undefined') return;
  try {
    const ch = new BroadcastChannel('lfwn-learn-access');
    ch.postMessage({ type: 'refresh' });
    ch.close();
  } catch { /* ignore */ }
}

setModeHeaderObserver((hdrMode) => {
  // Before the first answer the mode is only an assumption, and that answer is already on its way.
  if (state.status !== 'unknown' && state.mode && state.mode !== hdrMode) {
    applyState({ mode: hdrMode });
    void loadAccount(true);
  }
});

let loading: Promise<void> | null = null;
/** Goes up at each sign-in: an account read that began before it is out of date and is dropped. */
let signInCount = 0;
let welcomeClosed = false;
/** The windows of the welcome voucher closed on this page: an answer read just before the server saved it must not open them again. */
const voucherClosed = new Set<'welcome' | 'last_day'>();
const withClosed = (v: WelcomeVoucher | null | undefined): WelcomeVoucher | null => {
  if (!v || !Array.isArray(v.plans) || !v.plans.length) return null;
  return v.popup && voucherClosed.has(v.popup) ? { ...v, popup: null } : v;
};
/** Only an offer with something to buy is kept. */
const givenOffer = (v: OfferVoucher | null | undefined): OfferVoucher | null =>
  (v && v.kind === 'offer' && typeof v.code === 'string' && Array.isArray(v.plans) && v.plans.length ? v : null);
let activeEs: EventSource | null = null;
let sseOpen = false;
let reconnectAccessStream: (() => void) | null = null;

function portalToken(): string | null {
  try { return localStorage.getItem('token'); } catch { return null; }
}

interface MePayload {
  user: SiteUser | null;
  portal_user?: PortalUser | null;
  access: SiteAccess;
  welcome?: WelcomeState | null;
  welcome_voucher?: WelcomeVoucher | null;
  offer_voucher?: OfferVoucher | null;
  premium_request: AccountState['premiumRequest'];
  mode?: 'free' | 'premium';
  exam_sales_enabled?: boolean;
  google?: boolean;
  payments?: boolean;
  certificates_enabled?: boolean;
  module_pass_percent?: number;
  final_pass_percent?: number;
}

/** Reads the live account, mode, and portal bridge (`force` re-reads fresh from server). */
export function loadAccount(force = false): Promise<void> {
  if (typeof window === 'undefined') return Promise.resolve();
  if (loading && !force) return loading;
  const run = (async () => {
    const asked = signInCount;
    try {
      let me = await siteApi<MePayload>('/site-auth/me');
      // Fallback for older API responses that omit mode/google/payments/certificates on /me.
      let config: {
        google?: boolean;
        payments?: boolean;
        mode?: 'free' | 'premium';
        exam_sales_enabled?: boolean;
        certificates_enabled?: boolean;
        module_pass_percent?: number;
        final_pass_percent?: number;
      } | null = null;
      if (me.mode === undefined || me.exam_sales_enabled === undefined || me.google === undefined || me.certificates_enabled === undefined) {
        config = await siteApi<{
          google: boolean;
          payments?: boolean;
          mode?: 'free' | 'premium';
          exam_sales_enabled?: boolean;
          certificates_enabled?: boolean;
          module_pass_percent?: number;
          final_pass_percent?: number;
        }>('/site-auth/config').catch(() => null);
      }
      // If no website cookie yet, check if the person is logged into the portal (Admin / Teacher / Student).
      let syncedPortal = false;
      if (!me.user) {
        const tok = portalToken();
        if (tok) {
          const synced = await siteApi<MePayload>('/site-auth/portal-sync', {
            method: 'POST',
            headers: { Authorization: `Bearer ${tok}` },
            body: {},
          }).catch(() => null);
          if (synced) {
            me = synced;
            syncedPortal = !!synced.user;
          }
        }
      }
      const rawMode = me.mode ?? config?.mode;
      // Fail closed: unless server explicitly returns 'free', enforce 'premium'.
      const mode: 'free' | 'premium' = rawMode === 'free' ? 'free' : 'premium';
      const examSales = me.exam_sales_enabled ?? config?.exam_sales_enabled;
      const certEnabled = me.certificates_enabled ?? config?.certificates_enabled;
      const modPass = me.module_pass_percent ?? config?.module_pass_percent;
      const finPass = me.final_pass_percent ?? config?.final_pass_percent;
      // Someone signed in while this was on its way: what the sign-in said stands.
      if (asked !== signInCount) return;
      applyState({
        status: 'ready',
        user: me.user,
        portalUser: me.user ? null : (me.portal_user ?? null),
        access: me.user ? (me.access || VISITOR) : VISITOR,
        // Closed on this page already: an answer read just before the server saved it must not open it again.
        welcome: me.user && me.welcome ? { ...me.welcome, pending: me.welcome.pending && !welcomeClosed } : null,
        welcomeVoucher: me.user ? withClosed(me.welcome_voucher) : null,
        offerVoucher: me.user ? givenOffer(me.offer_voucher) : null,
        premiumRequest: me.premium_request ?? null,
        google: me.google ?? !!config?.google,
        payments: me.payments ?? !!config?.payments,
        mode,
        ...(typeof examSales === 'boolean' ? { examSalesEnabled: examSales } : {}),
        ...(typeof certEnabled === 'boolean' ? { certificatesEnabled: certEnabled } : {}),
        ...(typeof modPass === 'number' && Number.isFinite(modPass) ? { modulePassPercent: modPass } : {}),
        ...(typeof finPass === 'number' && Number.isFinite(finPass) ? { finalPassPercent: finPass } : {}),
      });
      if (syncedPortal) reconnectAccessStream?.();
    } catch {
      const cfg = await siteApi<{
        google?: boolean;
        payments?: boolean;
        mode?: 'free' | 'premium';
        exam_sales_enabled?: boolean;
        certificates_enabled?: boolean;
        module_pass_percent?: number;
        final_pass_percent?: number;
      }>('/site-auth/config').catch(() => null);
      if (asked !== signInCount) return;
      // Server unreachable: fail closed on paid content while preserving public Google/config flags when reachable.
      applyState({
        status: 'offline',
        user: null,
        portalUser: null,
        access: VISITOR,
        welcome: null,
        welcomeVoucher: null,
        offerVoucher: null,
        mode: cfg?.mode === 'free' ? 'free' : 'premium',
        examSalesEnabled: Boolean(cfg?.exam_sales_enabled),
        // Nothing answers since the page opened: the Google button would lead nowhere.
        ...(cfg ? { google: !!cfg.google, payments: !!cfg.payments } : state.status === 'unknown' ? { google: false } : {}),
        ...(typeof cfg?.certificates_enabled === 'boolean' ? { certificatesEnabled: cfg.certificates_enabled } : {}),
        ...(typeof cfg?.module_pass_percent === 'number' && Number.isFinite(cfg.module_pass_percent) ? { modulePassPercent: cfg.module_pass_percent } : {}),
        ...(typeof cfg?.final_pass_percent === 'number' && Number.isFinite(cfg.final_pass_percent) ? { finalPassPercent: cfg.final_pass_percent } : {}),
      });
    }
  })();
  loading = run;
  return run;
}

/** After a website sign-in or sign-up. */
export function signedIn(data: {
  user: SiteUser;
  access: SiteAccess;
  welcome?: WelcomeState | null;
  welcome_voucher?: WelcomeVoucher | null;
  offer_voucher?: OfferVoucher | null;
  mode?: 'free' | 'premium';
  exam_sales_enabled?: boolean;
  google?: boolean;
  payments?: boolean;
  certificates_enabled?: boolean;
  module_pass_percent?: number;
  final_pass_percent?: number;
}) {
  invalidateBillingCatalogCache();
  signInCount += 1;
  voucherClosed.clear();
  applyState({
    status: 'ready',
    user: data.user,
    portalUser: null,
    access: data.access,
    welcome: data.welcome ?? null,
    welcomeVoucher: withClosed(data.welcome_voucher),
    offerVoucher: givenOffer(data.offer_voucher),
    premiumRequest: null,
    revokedNotice: null,
    ...(data.mode ? { mode: data.mode } : {}),
    ...(typeof data.exam_sales_enabled === 'boolean' ? { examSalesEnabled: data.exam_sales_enabled } : {}),
    ...(data.google !== undefined ? { google: data.google } : {}),
    ...(data.payments !== undefined ? { payments: data.payments } : {}),
    ...(typeof data.certificates_enabled === 'boolean' ? { certificatesEnabled: data.certificates_enabled } : {}),
    ...(typeof data.module_pass_percent === 'number' ? { modulePassPercent: data.module_pass_percent } : {}),
    ...(typeof data.final_pass_percent === 'number' ? { finalPassPercent: data.final_pass_percent } : {}),
  });
  loading = Promise.resolve();
  reconnectAccessStream?.();
  broadcastRefresh();
}

/**
 * The welcome was seen (tour finished, or closed): kept on the account, so it is
 * not shown again on any device. Closed here at once, whatever the network does.
 */
export async function markWelcomeSeen(): Promise<void> {
  welcomeClosed = true;
  if (state.welcome?.pending) {
    state = { ...state, welcome: { ...state.welcome, pending: false } };
    emit();
  }
  try { await siteApi('/site-auth/welcome', { body: {} }); } catch { /* shown again next time */ }
}

/**
 * A window of the welcome voucher was closed, or its button used: kept on the account, so it is
 * not shown again on any device (the line at the top of the pages stays). The reminder of the
 * last day closes the welcome too. Closed here at once, whatever the network does.
 */
export async function markWelcomeVoucherSeen(which: 'welcome' | 'last_day'): Promise<void> {
  voucherClosed.add(which);
  if (which === 'last_day') voucherClosed.add('welcome');
  if (state.welcomeVoucher?.popup) {
    state = { ...state, welcomeVoucher: { ...state.welcomeVoucher, popup: null } };
    emit();
  }
  try { await siteApi('/learn/billing/welcome-voucher/seen', { body: { which } }); } catch { /* shown again next time */ }
}

/** Signs out of both website and bridged portal token (so reload stays signed out). */
export async function signOut(everywhere = false) {
  const tok = portalToken();
  if (tok) {
    try { localStorage.removeItem('token'); } catch { /* ignore */ }
    try {
      await fetch(apiUrl('/auth/logout'), {
        method: 'POST',
        credentials: 'include',
        headers: { Authorization: `Bearer ${tok}` },
      });
    } catch { /* signed out anyway */ }
  }
  try { await siteApi(everywhere ? '/site-auth/logout-all' : '/site-auth/logout', { body: {} }); } catch { /* signed out anyway */ }
  rememberMember(false);
  broadcastRefresh();
  window.location.reload();
}

let watcherStarted = false;
let lastRefreshAt = 0;

/** Connects live SSE stream + multi-tab broadcast + focus re-check (once per browser session). */
export function startAccessWatcher() {
  if (typeof window === 'undefined' || watcherStarted) return;
  watcherStarted = true;

  const refreshThrottled = () => {
    const now = Date.now();
    if (now - lastRefreshAt < 2500) return;
    lastRefreshAt = now;
    void loadAccount(true);
  };

  const openStream = () => {
    if (typeof EventSource === 'undefined') return;
    try {
      activeEs?.close();
      sseOpen = false;
      const es = new EventSource(apiUrl('/site-auth/events'), { withCredentials: true });
      activeEs = es;
      es.onopen = () => { sseOpen = true; };
      es.onerror = () => { sseOpen = false; };
      es.addEventListener('mode', (ev: MessageEvent) => {
        try {
          const data = JSON.parse(String(ev.data || '{}')) as { mode?: string; exam_sales_enabled?: boolean };
          const patch: Partial<AccountState> = {};
          if (data.mode === 'free' || data.mode === 'premium') patch.mode = data.mode;
          if (typeof data.exam_sales_enabled === 'boolean') patch.examSalesEnabled = data.exam_sales_enabled;
          if (Object.keys(patch).length) {
            applyState(patch);
            void loadAccount(true);
          }
        } catch { /* ignore */ }
      });
      es.addEventListener('state', (ev: MessageEvent) => {
        try {
          const data = JSON.parse(String(ev.data || '{}')) as {
            mode?: string;
            certificates_enabled?: boolean;
            module_pass_percent?: number;
            final_pass_percent?: number;
          };
          const certPatch: Partial<AccountState> = {};
          if (typeof data.certificates_enabled === 'boolean') certPatch.certificatesEnabled = data.certificates_enabled;
          if (typeof data.module_pass_percent === 'number') certPatch.modulePassPercent = data.module_pass_percent;
          if (typeof data.final_pass_percent === 'number') certPatch.finalPassPercent = data.final_pass_percent;
          if ((data.mode === 'free' || data.mode === 'premium') && state.status === 'ready' && state.mode !== data.mode) {
            applyState({ mode: data.mode, ...certPatch });
            void loadAccount(true);
          } else if (Object.keys(certPatch).length) {
            applyState(certPatch);
          }
        } catch { /* ignore */ }
      });
      es.addEventListener('certificates', (ev: MessageEvent) => {
        try {
          const data = JSON.parse(String(ev.data || '{}')) as {
            certificatesEnabled?: boolean;
            certificates_enabled?: boolean;
            modulePassPercent?: number;
            module_pass_percent?: number;
            finalPassPercent?: number;
            passPercent?: number;
            final_pass_percent?: number;
          };
          const enabled = data.certificatesEnabled ?? data.certificates_enabled;
          const modPass = data.modulePassPercent ?? data.module_pass_percent;
          const finPass = data.finalPassPercent ?? data.passPercent ?? data.final_pass_percent;
          applyState({
            ...(typeof enabled === 'boolean' ? { certificatesEnabled: enabled } : {}),
            ...(typeof modPass === 'number' && Number.isFinite(modPass) ? { modulePassPercent: modPass } : {}),
            ...(typeof finPass === 'number' && Number.isFinite(finPass) ? { finalPassPercent: finPass } : {}),
          });
        } catch { /* ignore */ }
      });
      es.addEventListener('access', () => { void loadAccount(true); });
      es.addEventListener('points', () => {
        if (es === activeEs && state.user) window.dispatchEvent(new Event('lfwn:points-changed'));
      });
      // Support: an answer arrived, or a ticket was read on another tab (a hint: the numbers are read again).
      es.addEventListener('support', () => {
        if (es === activeEs && state.user) window.dispatchEvent(new Event('lfwn:support-changed'));
      });
      // Meetings: one was planned, moved, started, ended or cancelled, or a request was answered.
      es.addEventListener('meetings', () => {
        if (es === activeEs && state.user) window.dispatchEvent(new Event('lfwn:meetings-changed'));
      });
    } catch { /* SSE unavailable */ }
  };

  reconnectAccessStream = openStream;
  openStream();

  if (typeof BroadcastChannel !== 'undefined') {
    try {
      const ch = new BroadcastChannel('lfwn-learn-access');
      ch.onmessage = (e) => {
        if (e.data?.type === 'refresh') refreshThrottled();
      };
    } catch { /* ignore */ }
  }

  window.addEventListener('focus', refreshThrottled);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') refreshThrottled();
  });
  window.addEventListener('storage', (e) => {
    if (e.key === 'token') refreshThrottled();
  });
  // Fallback poll only if SSE is disconnected while the tab is visible.
  window.setInterval(() => {
    if (!sseOpen && document.visibilityState === 'visible') refreshThrottled();
  }, 20000);
}

/** The account: a visitor on the server and at hydration, then live state. */
export function useAccount(): AccountState {
  return useSyncExternalStore(subscribe, () => state, () => INITIAL);
}
