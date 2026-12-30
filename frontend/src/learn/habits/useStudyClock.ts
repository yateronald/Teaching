// Counts the time a learner actually studies: only while a study screen is
// open (a lesson player, an exercise, a game, a review), the tab is visible,
// and the learner did something in the last few minutes or a recording/video
// is playing. Nothing is sent anywhere but the learner's own progress (seconds per day).
//
// The time is measured with the real clock between checks (a slowed-down tab
// does not lose time, a sleeping computer adds none), and when two windows are
// open only one of them counts.
import { useEffect } from 'react';
import { addStudySeconds } from './store';

const TICK_MS = 5_000;
/** Reading or thinking without touching anything counts this long; a tab left open does not. */
const IDLE_MS = 150_000;
const FLUSH_EVERY_S = 60;
/** The longest step one check may count (a late timer), so a pause never turns into study time. */
const MAX_STEP_MS = 2 * TICK_MS;
/** Which window counts when several are open: the last one that counted, if it is still counting. */
const CLAIM_KEY = 'lfwn-study-clock';
const TAB = Math.random().toString(36).slice(2, 10);

let open = 0;
let lastInput = 0;
let lastTick = 0;
let pending = 0;
let timer: number | null = null;
let listening = false;
/** Recordings played without being in the page (new Audio()): they count while they play. */
const detached = new Set<HTMLMediaElement>();

const markInput = () => { lastInput = Date.now(); };
/** A course video that plays counts as studying, hands off the keyboard. */
export const markWatching = markInput;
/** A recording played outside the page (new Audio()) counts as studying while it plays. */
export function trackMedia(el: HTMLMediaElement) {
  for (const m of detached) if (m.paused && !m.isConnected) detached.delete(m);
  detached.add(el);
}

/** A recording or video is playing (decorative silent loops do not count). */
function mediaPlaying(): boolean {
  if (typeof document === 'undefined') return false;
  const playing = (m: HTMLMediaElement) => !m.paused && !m.ended && m.readyState > 2 && !(m.muted && m.loop);
  for (const m of detached) if (playing(m)) return true;
  for (const m of document.querySelectorAll<HTMLMediaElement>('audio, video')) if (playing(m)) return true;
  return false;
}

/** True when this window may count now (no other window counted a moment ago). */
function claim(now: number): boolean {
  try {
    const [tab, at] = (localStorage.getItem(CLAIM_KEY) ?? '').split(':');
    if (tab && tab !== TAB && now - Number(at) < TICK_MS * 1.5) return false;
    localStorage.setItem(CLAIM_KEY, `${TAB}:${now}`);
  } catch { /* private mode: count */ }
  return true;
}

const hearers = new Set<(seconds: number) => void>();
/** Also told of each piece of study time that is counted: an open book adds it to its own (books/store.ts). */
export function onStudied(fn: (seconds: number) => void) { hearers.add(fn); }

function flush() {
  const s = Math.floor(pending);
  if (s <= 0) return;
  pending -= s;
  try { addStudySeconds(s); hearers.forEach(fn => fn(s)); } catch { /* never break the page */ }
}

function tick() {
  if (open <= 0) { stop(); return; }
  const now = Date.now();
  const step = Math.min(Math.max(0, now - lastTick), MAX_STEP_MS);
  lastTick = now;
  if (typeof document !== 'undefined' && document.visibilityState !== 'visible') return;
  if (mediaPlaying()) markInput();
  if (now - lastInput > IDLE_MS) return;
  if (!claim(now)) return;
  pending += step / 1000;
  if (pending >= FLUSH_EVERY_S) flush();
}

function stop() {
  tick0();
  flush();
  if (timer !== null) window.clearInterval(timer);
  timer = null;
}

/** Counts the time since the last check before the screen closes (if it counts). */
function tick0() {
  if (open > 0 || lastTick === 0) return;
  const now = Date.now();
  const step = Math.min(Math.max(0, now - lastTick), MAX_STEP_MS);
  lastTick = now;
  if (typeof document !== 'undefined' && document.visibilityState === 'visible' && now - lastInput <= IDLE_MS && claim(now)) pending += step / 1000;
}

function listen() {
  if (listening || typeof window === 'undefined') return;
  listening = true;
  for (const ev of ['pointerdown', 'keydown', 'touchstart', 'wheel', 'scroll'] as const) {
    window.addEventListener(ev, markInput, { passive: true, capture: true });
  }
  window.addEventListener('pagehide', flush);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') flush();
    else lastTick = Date.now(); // the time away is not study time
  });
}

/** Call in a study screen: time counts while it is mounted (and `active`). */
export function useStudyClock(active = true) {
  useEffect(() => {
    if (!active || typeof window === 'undefined') return;
    listen();
    open += 1;
    markInput();
    if (timer === null) { lastTick = Date.now(); timer = window.setInterval(tick, TICK_MS); }
    return () => {
      open = Math.max(0, open - 1);
      if (open === 0) stop();
      else flush();
    };
  }, [active]);
}
