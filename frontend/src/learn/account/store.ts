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

export type PlanTier = 'visitor' | 'free' | 'standard' | 'exam' | 'premium';
export interface SiteAccess {
  level: AccessLevel;
  plan?: PlanTier;
  website: boolean;
  staff: boolean;
  premium: { until: string | null; via: string; tier?: 'standard' | 'premium' } | null;
  exam?: { until: string | null; via: string; tier?: 'exam' | 'premium' } | null;
}
export interface AccountState {
  status: 'unknown' | 'ready' | 'offline';
  user: SiteUser | null;
  portalUser: PortalUser | null;
  access: SiteAccess;
  premiumRequest: { status: string; created_at: string } | null;
  google: boolean;
  /** Online payment (Paystack) is available. */
  payments: boolean;
  /** free: everything open to everyone (set by an administrator); premium: the access levels apply; null: not known yet. */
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
  revokedNotice: { at: number; reason: 'mode' | 'access' } | null;
}

const VISITOR: SiteAccess = { level: 'visitor', website: false, staff: false, premium: null };
const INITIAL: AccountState = {
  status: 'unknown',
  user: null,
  portalUser: null,
  access: VISITOR,
  premiumRequest: null,
  google: false,
  payments: false,
  mode: null,
  examSalesEnabled: false,
  certificatesEnabled: true,
  modulePassPercent: 80,
  finalPassPercent: 80,
  revokedNotice: null,
};

const RANK: Record<AccessLevel, number> = { visitor: 0, free: 1, premium: 2 };

let state: AccountState = INITIAL;
const listeners = new Set<() => void>();
const revokeListeners = new Set<(nextLevel: AccessLevel, mode: 'free' | 'premium' | null) => void>();
const emit = () => listeners.forEach(l => l());
const subscribe = (l: () => void) => { listeners.add(l); return () => { listeners.delete(l); }; };

export const getAccountSnapshot = (): AccountState => state;
export const isSignedIn = (): boolean => !!state.user;
export const signedInUserId = (): number | null => state.user?.id ?? null;
export const subscribeAccount = subscribe;

export const effectiveLevel = (s: AccountState): AccessLevel => (s.mode === 'free' ? 'premium' : s.access.level);
export const currentPlan = (s: AccountState): PlanTier => {
  if (s.access.staff) return 'premium';
  if (s.access.level === 'premium') {
    if (s.access.plan === 'standard' || s.access.premium?.tier === 'standard') return 'standard';
    return 'premium';
  }
  if (s.access.exam) return 'exam';
  return s.user ? 'free' : 'visitor';
};
export const freeForAllCopy = (s: AccountState) => s.mode !== 'premium';
export const isTierLocked = (s: AccountState, tier: Tier): boolean => s.mode === 'premium' && !canOpen(effectiveLevel(s), tier);

/** Subscribes a cache/registry cleanup callback invoked immediately when access drops. */
export function registerAccessRevokeListener(fn: (nextLevel: AccessLevel, mode: 'free' | 'premium' | null) => void) {
  revokeListeners.add(fn);
  return () => { revokeListeners.delete(fn); };
}

function applyState(patch: Partial<AccountState>) {
  const prev = state;
  const prevLevel = effectiveLevel(prev);
  const next: AccountState = { ...prev, ...patch, status: patch.status ?? 'ready' };
  const nextLevel = effectiveLevel(next);
  const downgraded = (prev.status === 'ready' && RANK[nextLevel] < RANK[prevLevel])
    || (prev.mode === 'free' && next.mode === 'premium' && RANK[nextLevel] < RANK.premium);
  if (downgraded) {
    next.revokedNotice = { at: Date.now(), reason: prev.mode !== next.mode ? 'mode' : 'access' };
  }
  if (prev.mode !== next.mode || prev.payments !== next.payments || prev.examSalesEnabled !== next.examSalesEnabled) {
    invalidateBillingCatalogCache();
  }
  state = next;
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
  if (state.mode && state.mode !== hdrMode) {
    applyState({ mode: hdrMode });
    void loadAccount(true);
  }
});

let loading: Promise<void> | null = null;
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
      applyState({
        status: 'ready',
        user: me.user,
        portalUser: me.user ? null : (me.portal_user ?? null),
        access: me.user ? (me.access || VISITOR) : VISITOR,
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
      // Server unreachable: fail closed on paid content while preserving public Google/config flags when reachable.
      applyState({
        status: 'offline',
        user: null,
        portalUser: null,
        access: VISITOR,
        mode: cfg?.mode === 'free' ? 'free' : 'premium',
        examSalesEnabled: Boolean(cfg?.exam_sales_enabled),
        ...(cfg ? { google: !!cfg.google, payments: !!cfg.payments } : {}),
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
  mode?: 'free' | 'premium';
  exam_sales_enabled?: boolean;
  google?: boolean;
  payments?: boolean;
  certificates_enabled?: boolean;
  module_pass_percent?: number;
  final_pass_percent?: number;
}) {
  invalidateBillingCatalogCache();
  applyState({
    status: 'ready',
    user: data.user,
    portalUser: null,
    access: data.access,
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
