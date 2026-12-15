// Counts the time a learner actually studies: only while a study screen is
// open (a lesson player, an exercise, a game, a review), the tab is visible,
// and the learner did something in the last few minutes. Nothing is sent
// anywhere but the learner's own progress (seconds per day).
import { useEffect } from 'react';
import { addStudySeconds } from './store';

const TICK_MS = 5_000;
/** Listening to a long recording counts, a tab left open does not. */
const IDLE_MS = 150_000;
const FLUSH_EVERY_S = 60;

let open = 0;
let lastInput = 0;
let pending = 0;
let timer: number | null = null;
let listening = false;

const markInput = () => { lastInput = Date.now(); };
/** A course video that plays counts as studying, hands off the keyboard. */
export const markWatching = markInput;

function flush() {
  if (pending <= 0) return;
  const s = pending;
  pending = 0;
  try { addStudySeconds(s); } catch { /* never break the page */ }
}

function tick() {
  if (open <= 0) { stop(); return; }
  if (typeof document !== 'undefined' && document.visibilityState !== 'visible') return;
  if (Date.now() - lastInput > IDLE_MS) return;
  pending += TICK_MS / 1000;
  if (pending >= FLUSH_EVERY_S) flush();
}

function stop() {
  flush();
  if (timer !== null) window.clearInterval(timer);
  timer = null;
}

function listen() {
  if (listening || typeof window === 'undefined') return;
  listening = true;
  for (const ev of ['pointerdown', 'keydown', 'touchstart', 'wheel'] as const) {
    window.addEventListener(ev, markInput, { passive: true, capture: true });
  }
  window.addEventListener('pagehide', flush);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flush(); });
}

/** Call in a study screen: time counts while it is mounted (and `active`). */
export function useStudyClock(active = true) {
  useEffect(() => {
    if (!active || typeof window === 'undefined') return;
    listen();
    open += 1;
    markInput();
    if (timer === null) timer = window.setInterval(tick, TICK_MS);
    return () => {
      open = Math.max(0, open - 1);
      flush();
      if (open === 0) stop();
    };
  }, [active]);
}
