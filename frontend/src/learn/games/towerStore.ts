// What La Tour remembers in the browser: best score, the highest gate passed,
// stars per floor, today's tower and the questions seen lately (so the next
// climb asks others first). The best score also goes to the progress
// (recordGame) for signed-in learners.
import type { Lang } from '../types';
import { dayStamp } from './words';

/** How numbers are written (a map of locales, never a text to translate). */
const NUMBER_LOCALE: Record<Lang, string> = { en: 'en-GB', fr: 'fr-FR' };
export const towerNumber = (n: number, lang: Lang) => n.toLocaleString(NUMBER_LOCALE[lang]);

const STORE = 'lfn.laTour.v1';
const FLOOR_COUNT = 6;

export interface TowerDaily { day: string; score: number; top: number; grid: string }
export interface TowerMemory {
  best: number;
  /** Index of the highest floor whose gate was passed (-1: none). */
  top: number;
  stars: number[];
  plays: number;
  daily: TowerDaily | null;
  seen: string[];
}

const blank = (): TowerMemory => ({ best: 0, top: -1, stars: Array(FLOOR_COUNT).fill(0), plays: 0, daily: null, seen: [] });

export function readTower(): TowerMemory {
  if (typeof window === 'undefined') return blank();
  try {
    const raw = JSON.parse(window.localStorage.getItem(STORE) || 'null') as Partial<TowerMemory> | null;
    if (!raw || typeof raw !== 'object') return blank();
    const base = blank();
    return {
      best: Number(raw.best) || 0,
      top: Number.isInteger(raw.top) ? Math.max(-1, Math.min(FLOOR_COUNT - 1, raw.top as number)) : -1,
      stars: base.stars.map((_, i) => Math.max(0, Math.min(3, Number(raw.stars?.[i]) || 0))),
      plays: Number(raw.plays) || 0,
      daily: raw.daily && typeof raw.daily.day === 'string' ? raw.daily : null,
      seen: Array.isArray(raw.seen) ? raw.seen.filter(s => typeof s === 'string').slice(-120) : [],
    };
  } catch {
    return blank();
  }
}

function write(m: TowerMemory) {
  try { window.localStorage.setItem(STORE, JSON.stringify(m)); } catch { /* private mode: nothing kept */ }
}

/** The floors a climb may start from: the ground floor, and each floor above a passed gate. */
export const startableFloors = (m: TowerMemory) => Array.from({ length: Math.min(FLOOR_COUNT, m.top + 2) }, (_, i) => i);

export const dailyDoneToday = (m: TowerMemory) => m.daily?.day === dayStamp();

/** Keeps what a finished climb taught us. */
export function saveTowerRun(run: {
  mode: 'climb' | 'daily';
  practice: boolean;
  score: number;
  top: number;
  stars: { floor: number; stars: number }[];
  seen: string[];
  grid: string;
}): { best: boolean } {
  const m = readTower();
  const seen = [...m.seen.filter(id => !run.seen.includes(id)), ...run.seen].slice(-120);
  if (run.practice) { write({ ...m, seen }); return { best: false }; }
  const stars = [...m.stars];
  // Stars are for the full floors of a climb (today's tower asks one question a floor).
  if (run.mode === 'climb') run.stars.forEach(s => { stars[s.floor] = Math.max(stars[s.floor] ?? 0, s.stars); });
  const best = run.mode === 'climb' && run.score > m.best;
  write({
    best: run.mode === 'climb' ? Math.max(m.best, run.score) : m.best,
    top: Math.max(m.top, run.top),
    stars,
    plays: m.plays + 1,
    daily: run.mode === 'daily' ? { day: dayStamp(), score: run.score, top: run.top, grid: run.grid } : m.daily,
    seen,
  });
  return { best };
}
