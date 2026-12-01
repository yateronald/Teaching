// Helpers of the dialogue pages: the order of the options and the best scores
// persisted only for signed-in learners.
import { signedInUserId } from '../../account/store';
import { notifyProgressChanged } from '../../account/progressSyncBus';

/**
 * The options of a question in a fixed, mixed order (the right answer is
 * written first in the content files). Seeded by the dialogue and the
 * question, so the pre-rendered page and the browser agree.
 */
export function optionOrder(n: number, seed: string): number[] {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) { h ^= seed.charCodeAt(i); h = Math.imul(h, 16777619); }
  const order = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    h ^= h << 13; h ^= h >>> 17; h ^= h << 5;
    const j = (h >>> 0) % (i + 1);
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

// ── Best scores (right answers, questions), only persisted while signed in ──
const KEY = 'lfwn-dialogue';
const AT_KEY = 'lfwn-dialogue-at';
const userKey = (base = KEY) => {
  const uid = signedInUserId();
  return uid ? `${base}:u:${uid}` : null;
};

export function readBest(): Record<string, [number, number]> {
  const k = userKey(KEY);
  if (!k || typeof window === 'undefined') return {};
  try { return JSON.parse(localStorage.getItem(k) || '{}') as Record<string, [number, number]>; } catch { return {}; }
}

export function saveBest(id: string, score: number, total: number) {
  const k = userKey(KEY);
  const ak = userKey(AT_KEY);
  if (!k || typeof window === 'undefined') return;
  try {
    const all = readBest();
    const prev = all[id];
    const nextScore = Math.max(prev?.[0] ?? 0, score);
    const nextTotal = Math.max(prev?.[1] ?? 1, total);
    if (!prev || nextScore !== prev[0] || nextTotal !== prev[1]) {
      all[id] = [nextScore, nextTotal];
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
