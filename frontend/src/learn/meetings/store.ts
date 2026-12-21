// The number on the Meetings line of the menu: the meetings live now (in red: someone is
// waiting for the learner), else the requests where our team suggested a time (in red too:
// the learner's answer is awaited), else the meetings to come. Fetched at most once a minute, and
// again at once when the server says something changed (a meeting was planned, moved,
// started or ended, a request was answered).
import { useEffect, useSyncExternalStore } from 'react';
import { getMeetingSummary } from './api';

const FRESH_MS = 60 * 1000;
/** The window event sent when the server's live stream says "meetings changed" (account/store.ts). */
export const MEETINGS_CHANGED = 'lfwn:meetings-changed';

interface Summary { live: number; upcoming: number; answer: number }
let state: { userId: number | null; at: number } & Summary = { userId: null, at: 0, live: 0, upcoming: 0, answer: 0 };
let inflight: { userId: number; request: Promise<void> } | null = null;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach(l => l());

function subscribe(l: () => void) {
  listeners.add(l);
  return () => { listeners.delete(l); };
}

export function loadMeetingSummary(userId: number, { force = false } = {}) {
  if (!force && state.userId === userId && Date.now() - state.at < FRESH_MS) return Promise.resolve();
  if (inflight?.userId === userId && !force) return inflight.request;
  const request: Promise<void> = getMeetingSummary()
    .then(s => { if (inflight?.request === request) setMeetingSummary(userId, { live: s.live, upcoming: s.upcoming, answer: s.answer ?? 0 }); })
    .catch(() => { /* Keep the last known numbers until the next refresh. */ })
    .finally(() => { if (inflight?.request === request) inflight = null; });
  inflight = { userId, request };
  return request;
}

/** After the page has read the meetings: it already knows the numbers. */
export function setMeetingSummary(userId: number, s: Summary) {
  if (inflight?.userId === userId) inflight = null;
  const live = Math.max(0, Math.floor(s.live) || 0);
  const upcoming = Math.max(0, Math.floor(s.upcoming) || 0);
  const answer = Math.max(0, Math.floor(s.answer) || 0);
  if (state.userId === userId && state.live === live && state.upcoming === upcoming && state.answer === answer) { state = { ...state, at: Date.now() }; return; }
  state = { userId, at: Date.now(), live, upcoming, answer };
  emit();
}

/** The signed-in account's numbers (0 while unknown or signed out). */
export function useMeetingSummary(userId: number | null | undefined): Summary {
  const snap = useSyncExternalStore(subscribe, () => state, () => state);
  useEffect(() => {
    if (!userId) return;
    void loadMeetingSummary(userId);
    const refresh = () => { void loadMeetingSummary(userId, { force: true }); };
    const onFocus = () => { void loadMeetingSummary(userId); };
    window.addEventListener(MEETINGS_CHANGED, refresh);
    window.addEventListener('focus', onFocus);
    return () => {
      window.removeEventListener(MEETINGS_CHANGED, refresh);
      window.removeEventListener('focus', onFocus);
    };
  }, [userId]);
  return userId && snap.userId === userId ? { live: snap.live, upcoming: snap.upcoming, answer: snap.answer } : { live: 0, upcoming: 0, answer: 0 };
}
