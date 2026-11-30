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
const userKey = () => {
  const uid = signedInUserId();
  return uid ? `${KEY}:u:${uid}` : null;
};

export function readBest(): Record<string, [number, number]> {
  const k = userKey();
  if (!k || typeof window === 'undefined') return {};
  try { return JSON.parse(localStorage.getItem(k) || '{}') as Record<string, [number, number]>; } catch { return {}; }
}

export function saveBest(id: string, score: number, total: number) {
  const k = userKey();
  if (!k || typeof window === 'undefined') return;
  try {
    const all = readBest();
    if (!(all[id]?.[0] >= score)) {
      all[id] = [score, total];
      localStorage.setItem(k, JSON.stringify(all));
      notifyProgressChanged();
    }
    window.dispatchEvent(new Event('lfwn-activity-update'));
  } catch { /* private window: nothing kept */ }
}
