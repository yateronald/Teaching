// Helpers of the ear-training pages: plain transcripts, the slowed-down rate,
// checking a typed answer, and best scores persisted only while signed in.
import { signedInUserId } from '../../account/store';
import { notifyProgressChanged } from '../../account/progressSyncBus';

/** The text of a transcript without its marks (for titles and screen readers). */
export const plainOf = (text: string) => text.replace(/[{}]/g, '').replace(/~[^~]*~/g, '').replace(/‿/g, ' ').replace(/\s+/g, ' ').trim();

/** The slowed-down playback rate (the pitch is kept by the browser). */
export const SLOW = 0.7;

const tidy = (s: string) => s.toLowerCase().replace(/[’`]/g, '\'').replace(/[«»"“”.,!?;:()]/g, ' ').replace(/\s+/g, ' ').trim();
const bare = (s: string) => tidy(s).normalize('NFD').replace(/\p{M}/gu, '').replace(/['-]/g, ' ').replace(/\s+/g, ' ').trim();

/**
 * A typed answer: `ok` when it matches an accepted answer, ignoring case and
 * punctuation; `exact` when the accents and apostrophes are right too (a
 * near miss is accepted, with the right spelling shown).
 */
export function judge(given: string, answers: string[]): { ok: boolean; exact: boolean } {
  const g = tidy(given);
  if (!g) return { ok: false, exact: false };
  if (answers.some(a => tidy(a) === g)) return { ok: true, exact: true };
  return { ok: answers.some(a => bare(a) === bare(given)), exact: false };
}

// ── Best scores, only persisted while signed in ──
const KEY = 'lfwn-ear';
const AT_KEY = 'lfwn-ear-at';
const userKey = (base = KEY) => {
  const uid = signedInUserId();
  return uid ? `${base}:u:${uid}` : null;
};

export function readBest(): Record<string, number> {
  const k = userKey(KEY);
  if (!k || typeof window === 'undefined') return {};
  try { return JSON.parse(localStorage.getItem(k) || '{}') as Record<string, number>; } catch { return {}; }
}

export function saveBest(id: string, score: number) {
  const k = userKey(KEY);
  const ak = userKey(AT_KEY);
  if (!k || typeof window === 'undefined') return;
  try {
    const all = readBest();
    const prev = all[id];
    if (prev === undefined || score > prev) {
      all[id] = score;
      localStorage.setItem(k, JSON.stringify(all));
    }
    if (ak) {
      let atMap: Record<string, number> = {};
      try { atMap = JSON.parse(localStorage.getItem(ak) || '{}') as Record<string, number>; } catch { atMap = {}; }
      atMap[id] = Date.now();
      localStorage.setItem(ak, JSON.stringify(atMap));
    }
    notifyProgressChanged();
    window.dispatchEvent(new Event('lfwn-activity-update'));
  } catch { /* private window: nothing kept */ }
}
