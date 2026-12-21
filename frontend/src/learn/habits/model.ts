// The learner's study habits, kept in their progress (synced with the account):
// a daily goal in minutes, the time studied each day, streak freezes, the
// answers of the welcome flow, the modules already celebrated, the personal
// word deck (spaced repetition) and the mistakes notebook.
//
// Everything here is pure: no storage, no React. Merging is monotonic so two
// devices (or a stale tab) can never erase each other's work: the most recent
// review of a word wins, days are unions, counters keep their maximum.
// backend/services/learnHabitsMerge.js applies the same rules on the server.
import type { Level } from '../types';

export const DAY_MS = 24 * 60 * 60 * 1000;
export const DAILY_GOALS = [5, 10, 15, 20, 30, 45, 60] as const;
/** A learner's own goal: whole minutes, 5 to 240 (the server checks the same). */
export const MIN_DAILY_GOAL = 5;
export const MAX_DAILY_GOAL = 240;
export const isDailyGoal = (g: unknown): g is number => Number.isInteger(Number(g)) && Number(g) >= MIN_DAILY_GOAL && Number(g) <= MAX_DAILY_GOAL;
export const DEFAULT_DAILY_GOAL = 10;
/** Freezes a learner can hold at once; one is earned per 7 days of streak. */
export const MAX_FREEZES = 2;
export const MAX_WORDS = 2000;
export const MAX_MISTAKES = 400;
export const TIME_DAYS = 120;
/** Seconds a single day may count (anything above is a clock left running). */
export const MAX_DAY_SECONDS = 6 * 60 * 60;
/** New words introduced per day in reviews (due reviews always come first). */
export const NEW_PER_DAY = 15;

export type OnboardReason = 'exam' | 'work' | 'travel' | 'life' | 'school' | 'culture';
export const ONBOARD_REASONS: OnboardReason[] = ['exam', 'work', 'travel', 'life', 'school', 'culture'];

export interface Onboarding {
  reason: OnboardReason;
  /** The level picked, or "test" when the learner took the level test. */
  level: Level | 'test';
  minutes: number;
  at: number;
}

/** One word of the learner's deck. Short keys: the deck is synced on every change. */
export interface WordCard {
  /** The French word or phrase. */
  w: string;
  /** Meaning in English / explanation in French (either may be missing). */
  e?: string;
  f?: string;
  /** An example sentence. */
  x?: string;
  /** Where it was met: lesson id and address. */
  s?: string;
  p?: string;
  /** Added, due, last reviewed (ms). t = 0: never reviewed. */
  a: number;
  d: number;
  t: number;
  /** Interval (days), ease ×100, successful reviews in a row, lapses. */
  i: number;
  z: number;
  r: number;
  l: number;
  /** Saved by hand (not collected from a lesson). */
  m?: 1;
  /** First review (ms): counts the new words of the day. */
  o?: number;
  /** Removed by the learner (kept as a marker so another device does not bring it back). */
  x0?: 1;
}

/** A question answered wrong in a lesson, to practise again. */
export interface MistakeEntry {
  /** Lesson id, course id, index of the step among the playable steps, its kind. */
  l: string;
  c: string;
  i: number;
  k: string;
  /** The question as shown, and the right answer. */
  q: string;
  ans?: string;
  /** The lesson's address and title. */
  p: string;
  lt?: string;
  /** Times missed, first and last time (ms), fixed at (ms, 0 = still to fix). */
  n: number;
  a: number;
  t: number;
  fx: number;
}

export interface FreezeState { earned: string[]; used: string[] }

export interface HabitFields {
  dailyGoal?: number;
  dailyGoalAt?: number;
  time?: Record<string, number>;
  freeze?: FreezeState;
  onboarding?: Onboarding;
  celebrated?: string[];
  words?: Record<string, WordCard>;
  mistakes?: Record<string, MistakeEntry>;
}

// ── Days ──

export const dayKey = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const todayKey = () => dayKey(new Date());
const DAY_RE = /^\d{4}-\d{2}-\d{2}$/;
export const isDay = (s: unknown): s is string => typeof s === 'string' && DAY_RE.test(s);

/** The `n` days before `day` (exclusive), newest first. */
export function daysBefore(day: string, n: number): string[] {
  const [y, m, d] = day.split('-').map(Number);
  const out: string[] = [];
  for (let k = 1; k <= n; k++) out.push(dayKey(new Date(y, m - 1, d - k)));
  return out;
}

/** Days between two day keys (b - a). */
export function dayGap(a: string, b: string): number {
  const [y1, m1, d1] = a.split('-').map(Number);
  const [y2, m2, d2] = b.split('-').map(Number);
  return Math.round((Date.UTC(y2, m2 - 1, d2) - Date.UTC(y1, m1 - 1, d1)) / DAY_MS);
}

// ── Streak with freezes ──

/** Days that count for the streak: active days and days covered by a freeze. */
export function streakDays(days: string[], freeze?: FreezeState): Set<string> {
  return new Set([...(days ?? []), ...(freeze?.used ?? [])]);
}

/** Consecutive days up to today (or yesterday: the streak is not lost before midnight). */
export function streakFrom(days: string[], freeze?: FreezeState, today = todayKey()): number {
  const set = streakDays(days, freeze);
  let cursor = set.has(today) ? today : daysBefore(today, 1)[0];
  let n = 0;
  while (set.has(cursor)) { n++; cursor = daysBefore(cursor, 1)[0]; }
  return n;
}

export const freezesAvailable = (f?: FreezeState) =>
  Math.max(0, Math.min(MAX_FREEZES, (f?.earned.length ?? 0) - (f?.used.length ?? 0)));

/**
 * Called when the learner is active today. If the last active day was 2 or 3
 * days ago, freezes (if any) cover the missed days so the streak survives.
 * Then, each 7 days of streak earns a freeze (up to MAX_FREEZES held).
 */
export function applyFreezes(days: string[], freeze: FreezeState | undefined, today = todayKey()): FreezeState {
  const f: FreezeState = { earned: [...(freeze?.earned ?? [])], used: [...(freeze?.used ?? [])] };
  const covered = streakDays(days, f);
  const before = [...covered].filter(d => d < today).sort();
  const last = before[before.length - 1];
  if (last) {
    const missed = dayGap(last, today) - 1;
    if (missed >= 1 && missed <= MAX_FREEZES && freezesAvailable(f) >= missed) {
      for (const d of daysBefore(today, missed)) if (!covered.has(d)) f.used.push(d);
    }
  }
  // One freeze per 7 days of this streak (keyed by the streak's first day, so a new streak earns again).
  const s = streakFrom([...days, today], f, today);
  if (s >= 7 && s % 7 === 0 && freezesAvailable(f) < MAX_FREEZES) {
    const key = `${daysBefore(today, s - 1)[s - 2] ?? today}+${s}`;
    if (!f.earned.includes(key)) f.earned.push(key);
  }
  f.used = [...new Set(f.used)].sort().slice(-60);
  f.earned = [...new Set(f.earned)].slice(-60);
  return f;
}

// ── Time ──

export function addSeconds(time: Record<string, number> | undefined, seconds: number, day = todayKey()): Record<string, number> {
  const out: Record<string, number> = { ...(time ?? {}) };
  out[day] = Math.min(MAX_DAY_SECONDS, Math.max(0, (out[day] ?? 0) + Math.max(0, Math.round(seconds))));
  const keys = Object.keys(out).filter(isDay).sort();
  for (const k of keys.slice(0, Math.max(0, keys.length - TIME_DAYS))) delete out[k];
  return out;
}

export const minutesOn = (time: Record<string, number> | undefined, day = todayKey()) => Math.floor((time?.[day] ?? 0) / 60);

export function minutesInLast(time: Record<string, number> | undefined, n: number, today = todayKey()): number {
  const days = [today, ...daysBefore(today, n - 1)];
  return Math.floor(days.reduce((acc, d) => acc + (time?.[d] ?? 0), 0) / 60);
}

// ── Spaced repetition (a small SM-2) ──

export type Grade = 'again' | 'hard' | 'good' | 'easy';

/** FNV-1a, base 36: stable short keys the server accepts ([a-z0-9]). */
export function hashKey(s: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193); }
  return (h >>> 0).toString(36);
}

export const normalizeWord = (w: string) => w.normalize('NFC').replace(/\s+/g, ' ').trim().toLowerCase().slice(0, 80);
export const wordKey = (w: string) => `w${hashKey(normalizeWord(w))}`;

export function newCard(input: { w: string; e?: string; f?: string; x?: string; s?: string; p?: string; manual?: boolean }, now = Date.now()): WordCard {
  return {
    w: input.w.replace(/\s+/g, ' ').trim().slice(0, 80),
    ...(input.e ? { e: input.e.slice(0, 120) } : {}),
    ...(input.f ? { f: input.f.slice(0, 120) } : {}),
    ...(input.x ? { x: input.x.slice(0, 160) } : {}),
    ...(input.s ? { s: input.s.slice(0, 120) } : {}),
    ...(input.p ? { p: input.p.slice(0, 240) } : {}),
    a: now, d: now, t: 0, i: 0, z: 250, r: 0, l: 0,
    ...(input.manual ? { m: 1 as const } : {}),
  };
}

/** The card after a review, and when it comes back. */
export function review(card: WordCard, grade: Grade, now = Date.now()): WordCard {
  let { i, z, r, l } = card;
  const o = card.o || now;
  if (grade === 'again') {
    l += 1; r = 0; i = 0; z = Math.max(130, z - 20);
    return { ...card, i, z, r, l, o, t: now, d: now + 10 * 60 * 1000 };
  }
  if (grade === 'hard') { i = Math.max(1, Math.round((i || 1) * 1.2)); z = Math.max(130, z - 15); }
  if (grade === 'good') i = r === 0 ? 1 : r === 1 ? 3 : Math.round(i * (z / 100));
  if (grade === 'easy') { i = r === 0 ? 4 : Math.round(Math.max(i, 1) * (z / 100) * 1.3); z = Math.min(300, z + 15); }
  i = Math.min(730, Math.max(1, i));
  r += 1;
  // Due a few hours early: a word due "in 1 day" is ready the next morning.
  return { ...card, i, z, r, l, o, t: now, d: now + i * DAY_MS - 4 * 60 * 60 * 1000 };
}

/** What each grade would give, for the buttons ("1 d", "4 d"…). */
export function previewIntervals(card: WordCard, now = Date.now()): Record<Grade, number> {
  return {
    again: 0,
    hard: review(card, 'hard', now).i,
    good: review(card, 'good', now).i,
    easy: review(card, 'easy', now).i,
  };
}

export const liveWords = (words: Record<string, WordCard> | undefined) =>
  Object.entries(words ?? {}).filter(([, c]) => !c.x0);

export const isMastered = (c: WordCard) => !c.x0 && c.i >= 21;
export const isLearned = (c: WordCard) => !c.x0 && c.r >= 1;

/** End of today (local), in ms. */
export function endOfToday(now = Date.now()): number {
  const d = new Date(now);
  d.setHours(23, 59, 59, 999);
  return d.getTime();
}

/** New cards already shown today (first review today). */
export function newShownToday(words: Record<string, WordCard> | undefined, now = Date.now()): number {
  const start = new Date(now); start.setHours(0, 0, 0, 0);
  return liveWords(words).filter(([, c]) => (c.o ?? 0) >= start.getTime()).length;
}

/** The session queue: due reviews first (oldest due first), then new words up to today's allowance. */
export function dueQueue(words: Record<string, WordCard> | undefined, now = Date.now(), max = 20): string[] {
  const end = endOfToday(now);
  const all = liveWords(words);
  const due = all.filter(([, c]) => c.t > 0 && c.d <= end).sort((a, b) => a[1].d - b[1].d).map(([k]) => k);
  const allowance = Math.max(0, NEW_PER_DAY - newShownToday(words, now));
  const fresh = all.filter(([, c]) => c.t === 0).sort((a, b) => a[1].a - b[1].a).slice(0, allowance).map(([k]) => k);
  return [...due, ...fresh].slice(0, max);
}

export function dueCount(words: Record<string, WordCard> | undefined, now = Date.now()): number {
  return dueQueue(words, now, 9999).length;
}

// ── Merging (local copy + server copy) ──

const newerCard = (a: WordCard | undefined, b: WordCard | undefined): WordCard | undefined => {
  if (!a) return b;
  if (!b) return a;
  const ta = Math.max(a.t, a.x0 ? a.d : 0);
  const tb = Math.max(b.t, b.x0 ? b.d : 0);
  const pick = tb > ta || (tb === ta && b.r > a.r) ? b : a;
  return { ...pick, a: Math.min(a.a || pick.a, b.a || pick.a) };
};

function capRecord<V>(rec: Record<string, V>, max: number, at: (v: V) => number): Record<string, V> {
  const entries = Object.entries(rec);
  if (entries.length <= max) return rec;
  entries.sort((x, y) => at(y[1]) - at(x[1]));
  return Object.fromEntries(entries.slice(0, max));
}

export function mergeWords(a?: Record<string, WordCard>, b?: Record<string, WordCard>): Record<string, WordCard> | undefined {
  if (!a && !b) return undefined;
  const out: Record<string, WordCard> = { ...(a ?? {}) };
  for (const [k, c] of Object.entries(b ?? {})) {
    if (!c || typeof c.w !== 'string') continue;
    out[k] = newerCard(out[k], c)!;
  }
  return capRecord(out, MAX_WORDS, c => (c.x0 ? 0 : Math.max(c.t, c.a)));
}

export function mergeMistakes(a?: Record<string, MistakeEntry>, b?: Record<string, MistakeEntry>): Record<string, MistakeEntry> | undefined {
  if (!a && !b) return undefined;
  const out: Record<string, MistakeEntry> = { ...(a ?? {}) };
  for (const [k, m] of Object.entries(b ?? {})) {
    if (!m || typeof m.l !== 'string') continue;
    const prev = out[k];
    if (!prev) { out[k] = m; continue; }
    const latest = m.t >= prev.t ? m : prev;
    out[k] = { ...latest, n: Math.max(prev.n, m.n), a: Math.min(prev.a, m.a), t: Math.max(prev.t, m.t), fx: latest.fx };
  }
  return capRecord(out, MAX_MISTAKES, m => m.t);
}

export function mergeTime(a?: Record<string, number>, b?: Record<string, number>): Record<string, number> | undefined {
  if (!a && !b) return undefined;
  const out: Record<string, number> = { ...(a ?? {}) };
  for (const [d, s] of Object.entries(b ?? {})) {
    if (!isDay(d) || !Number.isFinite(s)) continue;
    out[d] = Math.min(MAX_DAY_SECONDS, Math.max(out[d] ?? 0, Math.max(0, Math.round(s))));
  }
  const keys = Object.keys(out).sort();
  for (const k of keys.slice(0, Math.max(0, keys.length - TIME_DAYS))) delete out[k];
  return out;
}

export function mergeFreeze(a?: FreezeState, b?: FreezeState): FreezeState | undefined {
  if (!a && !b) return undefined;
  return {
    earned: [...new Set([...(a?.earned ?? []), ...(b?.earned ?? [])])].slice(-60),
    used: [...new Set([...(a?.used ?? []), ...(b?.used ?? [])])].filter(isDay).sort().slice(-60),
  };
}

export function mergeHabits(cur: HabitFields, inc: HabitFields): HabitFields {
  const out: HabitFields = {};
  const goalValid = isDailyGoal;
  const curAt = cur.dailyGoalAt ?? 0;
  const incAt = inc.dailyGoalAt ?? 0;
  if (goalValid(inc.dailyGoal) && (!goalValid(cur.dailyGoal) || incAt >= curAt)) {
    out.dailyGoal = Number(inc.dailyGoal);
    out.dailyGoalAt = Math.max(curAt, incAt);
  } else if (goalValid(cur.dailyGoal)) {
    out.dailyGoal = Number(cur.dailyGoal);
    out.dailyGoalAt = curAt;
  }
  const time = mergeTime(cur.time, inc.time);
  if (time && Object.keys(time).length) out.time = time;
  const freeze = mergeFreeze(cur.freeze, inc.freeze);
  if (freeze && (freeze.earned.length || freeze.used.length)) out.freeze = freeze;
  const ob = !inc.onboarding ? cur.onboarding : (!cur.onboarding || inc.onboarding.at >= cur.onboarding.at ? inc.onboarding : cur.onboarding);
  if (ob) out.onboarding = ob;
  const celebrated = [...new Set([...(cur.celebrated ?? []), ...(inc.celebrated ?? [])])].slice(-300);
  if (celebrated.length) out.celebrated = celebrated;
  const words = mergeWords(cur.words, inc.words);
  if (words && Object.keys(words).length) out.words = words;
  const mistakes = mergeMistakes(cur.mistakes, inc.mistakes);
  if (mistakes && Object.keys(mistakes).length) out.mistakes = mistakes;
  return out;
}

/** The most recently changed entries of a record (for the small keep-alive save). */
export function recentEntries<V>(rec: Record<string, V> | undefined, max: number, at: (v: V) => number): Record<string, V> | undefined {
  if (!rec) return undefined;
  const entries = Object.entries(rec).sort((x, y) => at(y[1]) - at(x[1])).slice(0, max);
  return entries.length ? Object.fromEntries(entries) : undefined;
}

/** True when `a` holds habit data that `b` (the server copy) does not have yet. */
export function habitsAhead(a: HabitFields, b: HabitFields): boolean {
  if (a.dailyGoal && (a.dailyGoal !== b.dailyGoal || (a.dailyGoalAt ?? 0) > (b.dailyGoalAt ?? 0))) return true;
  for (const [d, s] of Object.entries(a.time ?? {})) if (s > (b.time?.[d] ?? 0)) return true;
  if ((a.freeze?.used.length ?? 0) > (b.freeze?.used.length ?? 0) || (a.freeze?.earned.length ?? 0) > (b.freeze?.earned.length ?? 0)) return true;
  if (a.onboarding && (!b.onboarding || a.onboarding.at > b.onboarding.at)) return true;
  if ((a.celebrated?.length ?? 0) > (b.celebrated?.length ?? 0)) return true;
  for (const [k, c] of Object.entries(a.words ?? {})) {
    const s = b.words?.[k];
    if (!s || c.t > s.t || (!!c.x0 && !s.x0)) return true;
  }
  for (const [k, m] of Object.entries(a.mistakes ?? {})) {
    const s = b.mistakes?.[k];
    if (!s || m.t > s.t || m.fx !== s.fx) return true;
  }
  return false;
}
