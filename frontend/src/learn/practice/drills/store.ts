// Best results of the grammar and vocabulary practice, kept only while signed in
// (this device, and the account through account/progressSync.ts).
import { signedInUserId } from '../../account/store';
import { notifyProgressChanged } from '../../account/progressSyncBus';

export interface DrillBest { got: number; of: number; at: number }

export const DRILL_KEY = 'lfwn-drills';
const userKey = () => {
  const uid = signedInUserId();
  return uid ? `${DRILL_KEY}:u:${uid}` : null;
};

export function readDrills(): Record<string, DrillBest> {
  const k = userKey();
  if (!k || typeof window === 'undefined') return {};
  try { return JSON.parse(localStorage.getItem(k) || '{}') as Record<string, DrillBest>; } catch { return {}; }
}

export const pctOf = (b: { got: number; of: number }) => (b.of > 0 ? Math.round((b.got * 100) / b.of) : 0);

/** Of two results of the same practice, the better one, with the later date. */
export function betterDrill(a: DrillBest | undefined, b: DrillBest): DrillBest {
  if (!a) return b;
  const best = pctOf(b) > pctOf(a) ? b : a;
  return { got: best.got, of: best.of, at: Math.max(a.at, b.at) };
}

/** Keeps the best result; returns whether this one is the first or a better one. */
export function saveDrill(id: string, got: number, of: number): boolean {
  const k = userKey();
  if (!k || typeof window === 'undefined') return false;
  const all = readDrills();
  const prev = all[id];
  const better = !prev || pctOf({ got, of }) > pctOf(prev);
  all[id] = better ? { got, of, at: Date.now() } : { ...prev, at: Date.now() };
  try {
    localStorage.setItem(k, JSON.stringify(all));
    notifyProgressChanged();
    window.dispatchEvent(new Event('lfwn-activity-update'));
  } catch { /* private window: nothing kept */ }
  return better;
}
