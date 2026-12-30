// Progress in the Academy courses: persisted strictly per signed-in account
// and synchronized with /api/learn/progress. Signed-out visitors experience live
// feedback in-session without local or server tracking.
import { useSyncExternalStore } from 'react';
import { LEVELS, type Level } from './types';
import { trackLearning } from '../utils/siteAnalytics';
import { isSignedIn, signedInUserId } from './account/store';
import { notifyProgressChanged, notifyProgressReset, withoutProgressSync } from './account/progressSyncBus';
import { applyFreezes, mergeHabits, streakFrom, type HabitFields } from './habits/model';

export interface LessonRecord { best: number; at: number; attempts: number }
export interface FinalRecord { best: number; passed: boolean; at: number }
/** A course video: where the learner stopped, how far they watched, and when they reached the end. */
export interface VideoRecord { sec: number; max: number; at: number; done?: number }
export interface TextRecord { best: number; total: number; at: number; attempts: number }

export type RecentActivityKind =
  | 'lesson'
  | 'final'
  | 'course_test'
  | 'placement'
  | 'text'
  | 'mission'
  | 'dialogue'
  | 'ear'
  | 'doc'
  | 'dictation'
  | 'drill'
  | 'game'
  | 'story'
  | 'daily';

export interface RecentActivityItem {
  id: string;
  kind: RecentActivityKind;
  title: string;
  subtitle?: string;
  path: string;
  score?: number;
  maxScore?: number;
  pct?: number;
  xp?: number;
  at: number;
}

export interface Progress extends HabitFields {
  v: 1;
  lessons: Record<string, LessonRecord>;
  finals: Record<string, FinalRecord>;
  xp: number;
  /** Days with activity, YYYY-MM-DD, most recent last (kept to 365). */
  days: string[];
  placement?: { level: Level; score: number; at: number };
  /** Adaptive test of a levelled course: the level it placed the learner at. */
  courseTests?: Record<string, { level: Level; at: number }>;
  /** Mini-games: best score and number of games played. */
  games?: Record<string, { best: number; plays: number; at: number }>;
  /** Story episodes: stars earned (1 to 3). */
  story?: Record<string, number>;
  /** Voice of the learner's character in the story. */
  storyVoice?: 'f' | 'm';
  /** Word of the day: today's attempts, and the winning streak. */
  daily?: { day: string; guesses: string[]; won: boolean; streak: number; lastWin?: string; wins: number };
  /** Reading texts (practice space): best number of right answers out of `total`. */
  texts?: Record<string, TextRecord>;
  /** Course videos, by course. */
  videos?: Record<string, VideoRecord>;
  /** Name printed on certificates. */
  name?: string;
  /** Learner's weekly study target (days per week, 1..7). */
  weeklyGoal?: number;
  weeklyGoalAt?: number;
  last?: { path: string; title: string; course: string; at: number };
  badges: string[];
  /** Unified chronological activity feed across courses, labs & games (max 60). */
  recent?: RecentActivityItem[];
}

const KEY = 'lfwn-learn-v1';
const EMPTY: Progress = { v: 1, lessons: {}, finals: {}, xp: 0, days: [], badges: [] };
const MAX_RECENT = 60;
const MAX_DAYS = 365;

const scopedKey = () => {
  const uid = signedInUserId();
  return uid ? `${KEY}:u:${uid}` : null;
};

let state: Progress = EMPTY;
let loadedForKey: string | null = null;
const listeners = new Set<() => void>();

function load(): Progress {
  const k = scopedKey();
  if (!k || typeof window === 'undefined') {
    state = EMPTY;
    loadedForKey = null;
    return state;
  }
  if (loadedForKey === k) return state;
  loadedForKey = k;
  state = EMPTY;
  try {
    const raw = localStorage.getItem(k);
    if (raw) {
      const parsed = JSON.parse(raw) as Progress;
      if (parsed && parsed.v === 1) state = { ...EMPTY, ...parsed };
    }
  } catch { /* storage unavailable or corrupt: start empty */ }
  return state;
}

const xpListeners = new Set<(amount: number, bonus: boolean) => void>();
export function onXpEarned(listener: (amount: number, bonus: boolean) => void) {
  xpListeners.add(listener);
  return () => { xpListeners.delete(listener); };
}

function save(next: Progress, lessonBonus?: number) {
  const k = scopedKey();
  if (!k || typeof window === 'undefined') return;
  // Only local actions earn XP. Restoring progress and switching tabs bypass save.
  // The player has already celebrated each exercise when a lesson finishes.
  const gain = lessonBonus ?? (next.xp - state.xp);
  state = next;
  loadedForKey = k;
  try { localStorage.setItem(k, JSON.stringify(next)); } catch { /* private mode */ }
  listeners.forEach(l => l());
  notifyProgressChanged();
  if (gain > 0) xpListeners.forEach(fn => fn(gain, lessonBonus !== undefined));
}

function subscribe(l: () => void) {
  listeners.add(l);
  const onStorage = (e: StorageEvent) => {
    const k = scopedKey();
    if (k && e.key === k) {
      loadedForKey = null;
      load();
      listeners.forEach(x => x());
    }
  };
  window.addEventListener('storage', onStorage);
  return () => { listeners.delete(l); window.removeEventListener('storage', onStorage); };
}

export function useProgress(): Progress {
  return useSyncExternalStore(subscribe, load, () => EMPTY);
}

/**
 * What a visitor without an account finished since the page was opened. Kept in
 * memory only, never stored or sent: it lets a course video go on after a quiz.
 */
let visit: Pick<Progress, 'lessons' | 'videos'> = { lessons: {} };

/** The lessons finished: those of the account, or of this visit when nobody is signed in. */
export function useFinishedLessons(): Record<string, LessonRecord> {
  return useSyncExternalStore(subscribe, () => (isSignedIn() ? load() : visit).lessons, () => EMPTY.lessons);
}

export function useVideoRecord(courseId: string): VideoRecord | undefined {
  return useSyncExternalStore(subscribe, () => getVideoRecord(courseId), () => undefined);
}

export const getVideoRecord = (courseId: string): VideoRecord | undefined => (isSignedIn() ? load() : visit).videos?.[courseId];

/**
 * Keeps the position in a course video. `sync`: also send it to the account
 * (at a pause, a quiz or the end; not every few seconds while it plays).
 */
export function recordVideo(courseId: string, sec: number, { done = false, sync = false } = {}) {
  if (typeof window === 'undefined' || !Number.isFinite(sec)) return;
  const prev = getVideoRecord(courseId);
  const now = Date.now();
  const s = Math.round(Math.max(0, sec) * 10) / 10;
  const end = prev?.done ?? (done ? now : undefined);
  const videos = { [courseId]: { sec: s, max: Math.max(prev?.max ?? 0, s), at: now, ...(end ? { done: end } : {}) } };
  if (!isSignedIn()) {
    visit = { ...visit, videos: { ...visit.videos, ...videos } };
    listeners.forEach(l => l());
    return;
  }
  const keep = () => { const p = load(); save({ ...p, videos: { ...p.videos, ...videos } }); };
  if (sync) keep(); else withoutProgressSync(keep);
}

export function getProgressSnapshot(): Progress {
  return load();
}

export function clearProgressCache() {
  state = EMPTY;
  visit = { lessons: {} };
  loadedForKey = null;
  listeners.forEach(l => l());
}

export function reloadProgressForUser() {
  loadedForKey = null;
  load();
  listeners.forEach(l => l());
}

function recentDayKey(ms: number): string {
  const d = new Date(ms);
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}-${String(d.getUTCDate()).padStart(2, '0')}`;
}

function mergeRecentLists(a: RecentActivityItem[] | undefined, b: RecentActivityItem[] | undefined): RecentActivityItem[] {
  const map = new Map<string, RecentActivityItem>();
  for (const list of [a, b]) {
    if (!Array.isArray(list)) continue;
    for (const item of list) {
      if (!item || !item.id || !item.kind || !item.title || !Number.isFinite(item.at) || item.at <= 0) continue;
      const key = `${item.kind}:${item.id}:${recentDayKey(item.at)}`;
      const prev = map.get(key);
      if (!prev || item.at > prev.at || (item.pct ?? -1) > (prev.pct ?? -1) || (item.score !== undefined && prev.score === undefined)) {
        map.set(key, item);
      }
    }
  }
  return [...map.values()].sort((x, y) => y.at - x.at).slice(0, MAX_RECENT);
}

function appendRecent(cur: RecentActivityItem[] | undefined, item: RecentActivityItem): RecentActivityItem[] {
  return mergeRecentLists(cur, [item]);
}

/** The latest position wins; how far it was watched and the end are kept. */
export function mergeVideos(cur: Progress['videos'], inc: Progress['videos']): Record<string, VideoRecord> {
  const videos = { ...(cur ?? {}) };
  for (const [id, r] of Object.entries(inc ?? {})) {
    const prev = videos[id];
    if (!prev) { videos[id] = r; continue; }
    const done = Math.max(prev.done ?? 0, r.done ?? 0);
    videos[id] = { sec: r.at >= prev.at ? r.sec : prev.sec, max: Math.max(prev.max, r.max), at: Math.max(prev.at, r.at), ...(done ? { done } : {}) };
  }
  return videos;
}

export function mergeProgressLocal(cur: Progress, inc: Partial<Progress>): Progress {
  const lessons: Record<string, LessonRecord> = { ...cur.lessons };
  for (const [id, r] of Object.entries(inc.lessons ?? {})) {
    const prev = lessons[id];
    lessons[id] = {
      best: Math.max(prev?.best ?? 0, r?.best ?? 0),
      at: Math.max(prev?.at ?? 0, r?.at ?? 0),
      attempts: Math.max(prev?.attempts ?? 0, r?.attempts ?? 1),
    };
  }
  const finals: Record<string, FinalRecord> = { ...cur.finals };
  for (const [id, r] of Object.entries(inc.finals ?? {})) {
    const prev = finals[id];
    finals[id] = {
      best: Math.max(prev?.best ?? 0, r?.best ?? 0),
      passed: Boolean(prev?.passed) || Boolean(r?.passed),
      at: Math.max(prev?.at ?? 0, r?.at ?? 0),
    };
  }
  const texts: Record<string, TextRecord> = { ...(cur.texts ?? {}) };
  for (const [id, r] of Object.entries(inc.texts ?? {})) {
    const prev = texts[id];
    const total = Math.max(prev?.total ?? 1, r?.total ?? 1);
    texts[id] = {
      best: Math.max(prev?.best ?? 0, r?.best ?? 0),
      total,
      at: Math.max(prev?.at ?? 0, r?.at ?? 0),
      attempts: Math.max(prev?.attempts ?? 0, r?.attempts ?? 1),
    };
  }
  const courseTests: NonNullable<Progress['courseTests']> = { ...(cur.courseTests ?? {}) };
  for (const [id, r] of Object.entries(inc.courseTests ?? {})) {
    const prev = courseTests[id];
    if (!prev || (r?.at ?? 0) >= prev.at) courseTests[id] = r;
  }
  const games = { ...(cur.games ?? {}) };
  for (const [id, r] of Object.entries(inc.games ?? {})) {
    const prev = games[id];
    games[id] = {
      best: Math.max(prev?.best ?? 0, r?.best ?? 0),
      plays: Math.max(prev?.plays ?? 0, r?.plays ?? 0),
      at: Math.max(prev?.at ?? 0, r?.at ?? 0),
    };
  }
  const story = { ...(cur.story ?? {}) };
  for (const [id, stars] of Object.entries(inc.story ?? {})) {
    story[id] = Math.max(story[id] ?? 0, Number(stars) || 0);
  }
  const videos = mergeVideos(cur.videos, inc.videos);
  const days = [...new Set([...(cur.days ?? []), ...(inc.days ?? [])])].sort().slice(-MAX_DAYS);
  const badges = [...new Set([...(cur.badges ?? []), ...(inc.badges ?? [])])];
  const recent = mergeRecentLists(cur.recent, inc.recent);
  const placement = !inc.placement ? cur.placement : (!cur.placement || inc.placement.at >= cur.placement.at ? inc.placement : cur.placement);
  const last = !inc.last ? cur.last : (!cur.last || inc.last.at >= cur.last.at ? inc.last : cur.last);

  let daily = cur.daily;
  if (inc.daily) {
    if (!daily || inc.daily.day > daily.day) {
      daily = {
        ...inc.daily,
        wins: Math.max(daily?.wins ?? 0, inc.daily.wins ?? 0),
      };
    } else if (inc.daily.day === daily.day) {
      const pickInc = Boolean(inc.daily.won && !daily.won)
        || (Boolean(inc.daily.won) === Boolean(daily.won) && (inc.daily.guesses?.length ?? 0) >= (daily.guesses?.length ?? 0));
      daily = {
        day: daily.day,
        guesses: pickInc ? inc.daily.guesses : daily.guesses,
        won: Boolean(daily.won) || Boolean(inc.daily.won),
        streak: Math.max(daily.streak ?? 0, inc.daily.streak ?? 0),
        wins: Math.max(daily.wins ?? 0, inc.daily.wins ?? 0),
        ...(inc.daily.lastWin || daily.lastWin
          ? {
              lastWin: !inc.daily.lastWin
                ? daily.lastWin
                : !daily.lastWin || inc.daily.lastWin >= daily.lastWin
                  ? inc.daily.lastWin
                  : daily.lastWin,
            }
          : {}),
      };
    }
  }

  const habits = mergeHabits(cur, inc);

  const curGoalAt = cur.weeklyGoalAt ?? 0;
  const incGoalAt = inc.weeklyGoalAt ?? 0;
  const validGoal = (g: unknown): g is number => Number.isInteger(Number(g)) && Number(g) >= 1 && Number(g) <= 7;
  let weeklyGoal = validGoal(cur.weeklyGoal) ? Number(cur.weeklyGoal) : undefined;
  let weeklyGoalAt = curGoalAt > 0 ? curGoalAt : undefined;
  if (validGoal(inc.weeklyGoal) && (!weeklyGoal || incGoalAt >= curGoalAt)) {
    weeklyGoal = Number(inc.weeklyGoal);
    weeklyGoalAt = Math.max(curGoalAt, incGoalAt || Date.now());
  }

  return {
    ...EMPTY,
    v: 1,
    lessons,
    finals,
    xp: Math.max(cur.xp ?? 0, inc.xp ?? 0),
    days,
    badges,
    ...(recent.length ? { recent } : {}),
    ...(Object.keys(texts).length ? { texts } : {}),
    ...(Object.keys(courseTests).length ? { courseTests } : {}),
    ...(Object.keys(games).length ? { games } : {}),
    ...(Object.keys(story).length ? { story } : {}),
    ...(Object.keys(videos).length ? { videos } : {}),
    ...(placement ? { placement } : {}),
    ...(daily ? { daily } : {}),
    ...(last ? { last } : {}),
    ...(inc.name || cur.name ? { name: inc.name || cur.name } : {}),
    ...(weeklyGoal ? { weeklyGoal, weeklyGoalAt } : {}),
    ...habits,
    storyVoice: inc.storyVoice ?? cur.storyVoice ?? 'f',
  };
}

export function hydrateServerProgress(server: Partial<Progress> | null | undefined, mergeLocal = true) {
  const k = scopedKey();
  if (!k || typeof window === 'undefined') return;
  const cur = load();
  const next: Progress = server
    ? (mergeLocal ? mergeProgressLocal(cur, server) : { ...EMPTY, ...server, v: 1 })
    : (mergeLocal ? cur : EMPTY);
  state = next;
  loadedForKey = k;
  try { localStorage.setItem(k, JSON.stringify(next)); } catch { /* ignore */ }
  listeners.forEach(l => l());
}

export const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

/** Marks today as active; a streak freeze covers one or two missed days (habits/model.ts). */
export function withDay(p: Progress): Progress {
  const t = today();
  if (p.days[p.days.length - 1] === t || p.days.includes(t)) return p;
  const freeze = applyFreezes(p.days, p.freeze, t);
  return { ...p, days: [...p.days, t].sort().slice(-MAX_DAYS), ...(freeze.earned.length || freeze.used.length ? { freeze } : {}) };
}

/** Consecutive days up to today (or yesterday: the streak is not lost before midnight). Freezes count. */
export function streak(p: Progress): number {
  if (!p.days.length) return 0;
  return streakFrom(p.days, p.freeze, today());
}

export const BADGES = [
  'first-lesson', 'perfect', 'first-course', 'streak-3', 'streak-7', 'xp-500', 'xp-2000', 'placement', 'certificate',
  'daily-goal', 'streak-30', 'first-module', 'words-100',
] as const;
export type BadgeId = typeof BADGES[number];

function awardBadges(p: Progress, extra: BadgeId[] = []): { next: Progress; fresh: BadgeId[] } {
  const has = new Set(p.badges);
  const want: BadgeId[] = [...extra];
  if (Object.keys(p.lessons).length >= 1) want.push('first-lesson');
  if (Object.values(p.lessons).some(l => l.best >= 1)) want.push('perfect');
  if (Object.values(p.finals).some(f => f.passed)) want.push('certificate');
  const s = streak(p);
  if (s >= 3) want.push('streak-3');
  if (s >= 7) want.push('streak-7');
  if (s >= 30) want.push('streak-30');
  if (Object.values(p.words ?? {}).filter(c => !c.x0 && c.r >= 1).length >= 100) want.push('words-100');
  if (p.xp >= 500) want.push('xp-500');
  if (p.xp >= 2000) want.push('xp-2000');
  if (p.placement) want.push('placement');
  const fresh = [...new Set(want)].filter(b => !has.has(b));
  return { next: fresh.length ? { ...p, badges: [...p.badges, ...fresh] } : p, fresh };
}

export function recordLesson(
  id: string,
  score: number,
  xp: number,
  last: Progress['last'],
  meta?: { title?: string; course?: string; path?: string; bonusXp?: number },
): { fresh: BadgeId[]; improved: boolean } {
  if (!isSignedIn()) {
    const seen = visit.lessons[id];
    visit = { ...visit, lessons: { ...visit.lessons, [id]: { best: Math.max(seen?.best ?? 0, score), at: Date.now(), attempts: (seen?.attempts ?? 0) + 1 } } };
    listeners.forEach(l => l());
    return { fresh: [], improved: false };
  }
  const p = load();
  const prev = p.lessons[id];
  const now = Date.now();
  const rec: LessonRecord = { best: Math.max(prev?.best ?? 0, score), at: now, attempts: (prev?.attempts ?? 0) + 1 };
  const entry: RecentActivityItem = {
    id,
    kind: 'lesson',
    title: meta?.title || last?.title || id,
    subtitle: meta?.course || last?.course,
    path: meta?.path || last?.path || '/learn/',
    pct: Math.round(score * 100),
    xp,
    at: now,
  };
  const { next, fresh } = awardBadges(withDay({
    ...p,
    lessons: { ...p.lessons, [id]: rec },
    xp: p.xp + xp,
    last,
    recent: appendRecent(p.recent, entry),
  }));
  save(next, meta?.bonusXp);
  return { fresh, improved: !prev || score > prev.best };
}

export function recordFinal(
  courseId: string,
  score: number,
  passed: boolean,
  xp: number,
  courseDone: boolean,
  meta?: { title?: string; path?: string },
): BadgeId[] {
  if (!isSignedIn()) return [];
  const p = load();
  const prev = p.finals[courseId];
  const now = Date.now();
  const rec: FinalRecord = { best: Math.max(prev?.best ?? 0, score), passed: passed || !!prev?.passed, at: now };
  const entry: RecentActivityItem = {
    id: courseId,
    kind: 'final',
    title: meta?.title || courseId,
    path: meta?.path || '/learn/',
    pct: Math.round(score * 100),
    xp,
    at: now,
  };
  const { next, fresh } = awardBadges(withDay({
    ...p,
    finals: { ...p.finals, [courseId]: rec },
    xp: p.xp + xp,
    recent: appendRecent(p.recent, entry),
  }), courseDone ? ['first-course'] : []);
  save(next);
  return fresh;
}

export function recordPlacement(level: Level, score: number, meta?: { title?: string; path?: string }): BadgeId[] {
  if (!isSignedIn()) return [];
  trackLearning({ kind: 'placement', action: 'finish', item: level, score });
  const p = load();
  const now = Date.now();
  const entry: RecentActivityItem = {
    id: `placement-${level}`,
    kind: 'placement',
    title: meta?.title || `Level Test: ${level}`,
    subtitle: level,
    path: meta?.path || '/learn/french-level-test/',
    pct: Math.round(score * 100),
    xp: 50,
    at: now,
  };
  const { next, fresh } = awardBadges(withDay({
    ...p,
    placement: { level, score, at: now },
    xp: p.xp + 50,
    recent: appendRecent(p.recent, entry),
  }));
  save(next);
  return fresh;
}

export function recordCourseTest(courseId: string, level: Level, meta?: { title?: string; path?: string }) {
  if (!isSignedIn()) return;
  trackLearning({ kind: 'course_test', action: 'finish', course: courseId, item: level });
  const p = load();
  const now = Date.now();
  const entry: RecentActivityItem = {
    id: courseId,
    kind: 'course_test',
    title: meta?.title || courseId,
    subtitle: level,
    path: meta?.path || '/learn/',
    xp: 30,
    at: now,
  };
  save(withDay({
    ...p,
    courseTests: { ...(p.courseTests ?? {}), [courseId]: { level, at: now } },
    xp: p.xp + 30,
    recent: appendRecent(p.recent, entry),
  }));
}

/** Records a completed practice-studio activity (dialogues, ear, docs, missions, dictations) in streak, XP, resume link, and recent timeline. */
export function recordPracticeActivity(
  item: Omit<RecentActivityItem, 'at'>,
  xpAward = 0,
  last?: Progress['last'],
) {
  if (!isSignedIn()) return;
  const p = load();
  const now = Date.now();
  const safeXp = Math.max(0, Math.round(xpAward));
  const entry: RecentActivityItem = { ...item, xp: item.xp ?? safeXp, at: now };
  const { next } = awardBadges(withDay({
    ...p,
    xp: p.xp + safeXp,
    recent: appendRecent(p.recent, entry),
    ...(last ? { last: { ...last, at: now } } : {}),
  }));
  save(next);
}

// ── Levelled courses (A1 → C2) ──
/** Score that validates a level and unlocks the next one. */
export const PASS_MARK = 0.7;
/** Below this, the level below is suggested for review. */
export const REVIEW_MARK = 0.5;

export interface LadderState {
  /** Highest level index open to the learner. */
  unlocked: number;
  /** Level indexes validated (best score ≥ PASS_MARK). */
  passed: Set<number>;
  /** The level to work on now. */
  current: number;
  /** Level given by the adaptive test, if taken. */
  tested?: Level;
}

/** Lesson ids are `${courseId}-${n}` and lesson n teaches LEVELS[n - 1]. */
export function ladderState(p: Progress, courseId: string): LadderState {
  const passed = new Set<number>();
  LEVELS.forEach((_, i) => { if ((p.lessons[`${courseId}-${i + 1}`]?.best ?? 0) >= PASS_MARK) passed.add(i); });
  const tested = p.courseTests?.[courseId]?.level;
  const fromTest = tested ? LEVELS.indexOf(tested) : 0;
  const fromPassed = passed.size ? Math.max(...passed) + 1 : 0;
  const unlocked = Math.min(LEVELS.length - 1, Math.max(fromTest, fromPassed));
  let current = unlocked;
  for (let i = fromTest; i <= unlocked; i++) if (!passed.has(i)) { current = i; break; }
  return { unlocked, passed, current, tested };
}

// ── Games ──
/** Records a game result; returns whether it is a new best score. */
export function recordGame(
  id: string,
  score: number,
  xp: number,
  meta?: { title?: string; path?: string },
): boolean {
  if (!isSignedIn()) return false;
  trackLearning({ kind: 'game', action: 'finish', item: id });
  const p = load();
  const prev = p.games?.[id];
  const now = Date.now();
  const best = Math.max(prev?.best ?? 0, score);
  const entry: RecentActivityItem = {
    id,
    kind: 'game',
    title: meta?.title || id,
    path: meta?.path || '/learn/games/',
    score,
    xp,
    at: now,
  };
  const { next } = awardBadges(withDay({
    ...p,
    games: { ...(p.games ?? {}), [id]: { best, plays: (prev?.plays ?? 0) + 1, at: now } },
    xp: p.xp + xp,
    recent: appendRecent(p.recent, entry),
  }));
  save(next);
  return !prev || score > prev.best;
}

export function recordEpisode(
  id: string,
  stars: number,
  xp: number,
  meta?: { title?: string; path?: string },
) {
  if (!isSignedIn()) return;
  trackLearning({ kind: 'story', action: 'finish', item: id, score: Math.max(0, Math.min(3, stars)) / 3 });
  const p = load();
  const now = Date.now();
  const entry: RecentActivityItem = {
    id,
    kind: 'story',
    title: meta?.title || id,
    path: meta?.path || '/learn/games/',
    score: stars,
    maxScore: 3,
    pct: Math.round((Math.max(0, Math.min(3, stars)) / 3) * 100),
    xp,
    at: now,
  };
  const { next } = awardBadges(withDay({
    ...p,
    story: { ...(p.story ?? {}), [id]: Math.max(p.story?.[id] ?? 0, stars) },
    xp: p.xp + xp,
    recent: appendRecent(p.recent, entry),
  }));
  save(next);
}

export function setStoryVoice(v: 'f' | 'm') {
  if (!isSignedIn()) return;
  save({ ...load(), storyVoice: v });
}

// ── Reading texts ──
/** A text counts as mastered from this share of right answers. */
export const TEXT_MASTERED = 0.8;

/**
 * Records the answers to a text. Points (2 per right answer) count once: only
 * answers better than the best earlier attempt add to the learner's points.
 */
export function recordText(
  id: string,
  correct: number,
  total: number,
  last: Progress['last'],
): { improved: boolean; xp: number } {
  if (!isSignedIn()) return { improved: false, xp: 0 };
  const p = load();
  const prev = p.texts?.[id];
  const now = Date.now();
  const xp = Math.max(0, correct - (prev?.best ?? 0)) * 2;
  const rec: TextRecord = {
    best: Math.max(prev?.best ?? 0, correct),
    total,
    at: now,
    attempts: (prev?.attempts ?? 0) + 1,
  };
  const entry: RecentActivityItem = {
    id,
    kind: 'text',
    title: last?.title || id,
    subtitle: last?.course,
    path: last?.path || '/learn/',
    score: correct,
    maxScore: total,
    pct: total > 0 ? Math.round((correct * 100) / total) : 0,
    xp,
    at: now,
  };
  const { next } = awardBadges(withDay({
    ...p,
    texts: { ...(p.texts ?? {}), [id]: rec },
    xp: p.xp + xp,
    last,
    recent: appendRecent(p.recent, entry),
  }));
  save(next);
  return { improved: !prev || correct > prev.best, xp };
}

export function saveDaily(d: NonNullable<Progress['daily']>, xp = 0) {
  if (!isSignedIn()) return;
  const p = load();
  const now = Date.now();
  const finished = d.won || d.guesses.length >= 6;
  const entry: RecentActivityItem | null = finished
    ? {
        id: `daily-${d.day}`,
        kind: 'daily',
        title: d.day,
        path: '/learn/games/',
        score: d.won ? d.guesses.length : 0,
        maxScore: 6,
        pct: d.won ? 100 : 0,
        xp,
        at: now,
      }
    : null;
  const { next } = awardBadges(withDay({
    ...p,
    daily: d,
    xp: p.xp + xp,
    ...(entry ? { recent: appendRecent(p.recent, entry) } : {}),
  }));
  save(next);
}

/**
 * Changes the signed-in learner's progress with `fn` and saves it (synced to
 * the account). `active` also marks today as a study day. Returns the new
 * badges. Does nothing for visitors.
 */
export function updateProgress(fn: (p: Progress) => Progress, { active = false, badges = [] as BadgeId[] } = {}): BadgeId[] {
  if (!isSignedIn()) return [];
  const cur = load();
  const changed = fn(cur);
  if (changed === cur && !active && !badges.length) return [];
  const { next, fresh } = awardBadges(active ? withDay(changed) : changed, badges);
  save(next);
  return fresh;
}

export function addXp(n: number) {
  if (!isSignedIn()) return;
  const p = load();
  const { next } = awardBadges(withDay({ ...p, xp: p.xp + n }));
  save(next);
}

export function setName(name: string) {
  if (!isSignedIn()) return;
  save({ ...load(), name: name.slice(0, 60) });
}

export function setWeeklyGoal(daysPerWeek: number) {
  if (!isSignedIn()) return;
  const clamped = Math.max(1, Math.min(7, Math.round(daysPerWeek)));
  save({ ...load(), weeklyGoal: clamped, weeklyGoalAt: Date.now() });
}

export function resetProgress() {
  const k = scopedKey();
  state = EMPTY;
  loadedForKey = k;
  if (k && typeof window !== 'undefined') {
    try {
      localStorage.removeItem(k);
      // What this learner left in the books (books/store.ts): the server erases its copy with the progress.
      const books = `lfwn:book:u${signedInUserId()}:`;
      Object.keys(localStorage).filter(key => key.startsWith(books)).forEach(key => localStorage.removeItem(key));
    } catch { /* ignore */ }
  }
  listeners.forEach(l => l());
  notifyProgressReset();
}

/** Lessons done in a course, given its lesson ids. */
export const doneCount = (p: Progress, lessonIds: string[]) => lessonIds.filter(id => p.lessons[id]).length;
/** Courses list progress without loading lessons: lesson ids are `${courseId}-${n}`. */
export const courseDone = (p: Progress, courseId: string, lessonCount: number) =>
  Array.from({ length: lessonCount }, (_, i) => `${courseId}-${i + 1}`).filter(id => p.lessons[id]).length;
