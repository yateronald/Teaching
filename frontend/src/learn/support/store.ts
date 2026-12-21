// The red number on the Support entry of the menu, and the Support page, share
// one copy of "how many answers have I not read": fetched at most once a minute,
// and again at once when the server says something changed (an answer arrived,
// a ticket was read on another tab).
import { useEffect, useSyncExternalStore } from 'react';
import { getSupportSummary } from './api';

const FRESH_MS = 60 * 1000;
/** The window event sent when the server's live stream says "support changed" (account/store.ts). */
export const SUPPORT_CHANGED = 'lfwn:support-changed';

let state: { userId: number | null; at: number; unread: number } = { userId: null, at: 0, unread: 0 };
let inflight: { userId: number; request: Promise<void> } | null = null;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach(l => l());

function subscribe(l: () => void) {
  listeners.add(l);
  return () => { listeners.delete(l); };
}

export function loadSupportUnread(userId: number, { force = false } = {}) {
  if (!force && state.userId === userId && Date.now() - state.at < FRESH_MS) return Promise.resolve();
  if (inflight?.userId === userId && !force) return inflight.request;
  const request: Promise<void> = getSupportSummary()
    .then(summary => {
      if (inflight?.request === request) setSupportUnread(userId, summary.unread);
    })
    .catch(() => { /* Keep the last known number until the next refresh. */ })
    .finally(() => { if (inflight?.request === request) inflight = null; });
  inflight = { userId, request };
  return request;
}

/** After the page has read the tickets: it already knows the number. */
export function setSupportUnread(userId: number, unread: number) {
  if (inflight?.userId === userId) inflight = null;
  const next = Math.max(0, Math.floor(unread) || 0);
  if (state.userId === userId && state.unread === next) { state = { ...state, at: Date.now() }; return; }
  state = { userId, at: Date.now(), unread: next };
  emit();
}

/** Unread answers of the signed-in account (0 while unknown or signed out). */
export function useSupportUnread(userId: number | null | undefined): number {
  const snap = useSyncExternalStore(subscribe, () => state, () => state);
  useEffect(() => {
    if (!userId) return;
    void loadSupportUnread(userId);
    const refresh = () => { void loadSupportUnread(userId, { force: true }); };
    const onFocus = () => { void loadSupportUnread(userId); };
    window.addEventListener(SUPPORT_CHANGED, refresh);
    window.addEventListener('focus', onFocus);
    return () => {
      window.removeEventListener(SUPPORT_CHANGED, refresh);
      window.removeEventListener('focus', onFocus);
    };
  }, [userId]);
  return userId && snap.userId === userId ? snap.unread : 0;
}
