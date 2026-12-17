// The points badge in the header and the "My points" page share one copy of
// the balance: fetched at most once a minute, refreshed after an exchange.
import { useEffect, useSyncExternalStore } from 'react';
import { getPointsSummary, type PointsSummary } from './api';

const FRESH_MS = 60 * 1000;
let state: { userId: number | null; at: number; summary: PointsSummary | null } = { userId: null, at: 0, summary: null };
let inflight: { userId: number; request: Promise<void> } | null = null;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach(l => l());

function subscribe(l: () => void) {
  listeners.add(l);
  return () => { listeners.delete(l); };
}

/** Loads the balance of this account (unless a fresh copy is already here). */
export function loadPoints(userId: number, { force = false } = {}) {
  if (!force && state.userId === userId && Date.now() - state.at < FRESH_MS) return Promise.resolve();
  if (inflight?.userId === userId && !force) return inflight.request;
  // A forced refresh or an account change can overtake a slow request.
  const request: Promise<void> = getPointsSummary()
    .then(summary => {
      if (inflight?.request === request) setPoints(userId, summary);
    })
    .catch(() => { /* Keep the last confirmed totals until the next refresh. */ })
    .finally(() => { if (inflight?.request === request) inflight = null; });
  inflight = { userId, request };
  return request;
}

/** After an exchange or a page load that already knows the numbers. */
export function setPoints(userId: number, summary: PointsSummary) {
  if (inflight?.userId === userId) inflight = null;
  state = { userId, at: Date.now(), summary };
  emit();
}

/** The balance of the signed-in website account (null while unknown or signed out). */
export function usePoints(userId: number | null | undefined): PointsSummary | null {
  const snap = useSyncExternalStore(subscribe, () => state, () => state);
  useEffect(() => {
    if (!userId) return;
    void loadPoints(userId);
    const onFocus = () => { void loadPoints(userId); };
    window.addEventListener('focus', onFocus);
    return () => window.removeEventListener('focus', onFocus);
  }, [userId]);
  return userId && snap.userId === userId ? snap.summary : null;
}

const SEEN_KEY = (userId: number) => `lfwn-points-seen:${userId}`;
/** The balance the person last saw (to celebrate new points once). */
export function lastSeenBalance(userId: number): number | null {
  try { const v = localStorage.getItem(SEEN_KEY(userId)); return v === null ? null : Number(v); } catch { return null; }
}
export function markSeenBalance(userId: number, balance: number) {
  try { localStorage.setItem(SEEN_KEY(userId), String(balance)); } catch { /* private window */ }
}
