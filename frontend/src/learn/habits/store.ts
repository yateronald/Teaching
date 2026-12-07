// What the learner does with their habits: daily goal, time studied, words to
// review, mistakes to fix, welcome answers. Everything goes through
// updateProgress (progress.ts), so it is saved on the account and synced like
// the rest of the progress. Visitors keep nothing.
import { useMemo } from 'react';
import { loc } from '../../locale/core';
import { tx, type CourseMeta, type Lang, type Lesson, type Step } from '../types';
import { getProgressSnapshot, streak, updateProgress, useProgress, type Progress } from '../progress';
import { isSignedIn } from '../account/store';
import { playableSteps, stepTitle } from '../player/Player';
import {
  addSeconds, DAILY_GOALS, DEFAULT_DAILY_GOAL, dueCount, freezesAvailable, hashKey, isLearned, isMastered,
  liveWords, minutesInLast, minutesOn, newCard, review, todayKey, wordKey,
  type Grade, type MistakeEntry, type Onboarding, type WordCard,
} from './model';

const ACTIVE_AFTER_SECONDS = 3 * 60;

// ── Daily goal and time ──

export function setDailyGoal(minutes: number) {
  const m = (DAILY_GOALS as readonly number[]).includes(minutes) ? minutes : DEFAULT_DAILY_GOAL;
  updateProgress(p => ({ ...p, dailyGoal: m, dailyGoalAt: Date.now() }));
}

/** Adds study time to today. Three minutes make the day count for the streak; the goal earns a badge. */
export function addStudySeconds(seconds: number) {
  if (!isSignedIn() || seconds <= 0) return;
  const day = todayKey();
  const before = getProgressSnapshot().time?.[day] ?? 0;
  const goal = (getProgressSnapshot().dailyGoal ?? DEFAULT_DAILY_GOAL) * 60;
  const after = before + seconds;
  updateProgress(
    p => ({ ...p, time: addSeconds(p.time, seconds, day) }),
    { active: after >= ACTIVE_AFTER_SECONDS, badges: before < goal && after >= goal ? ['daily-goal'] : [] },
  );
}

// ── Words ──

/** The words a lesson teaches: its vocabulary list and its flashcards. */
export function lessonWords(lesson: Lesson): { w: string; e?: string; f?: string; x?: string }[] {
  const out = new Map<string, { w: string; e?: string; f?: string; x?: string }>();
  const meaning = (g: unknown) => {
    if (!g) return {};
    if (typeof g === 'string') return { e: g };
    const o = g as { en?: string; fr?: string };
    return { ...(o.en ? { e: o.en } : {}), ...(o.fr ? { f: o.fr } : {}) };
  };
  for (const [fr, g] of lesson.notes?.vocab ?? []) {
    if (fr && fr.length <= 80) out.set(wordKey(fr), { w: fr, ...meaning(g) });
  }
  for (const s of lesson.steps ?? []) {
    if (s.kind !== 'flashcards' || !Array.isArray(s.cards)) continue;
    for (const c of s.cards) {
      if (!c?.fr || c.fr.length > 80) continue;
      const k = wordKey(c.fr);
      const prev = out.get(k);
      out.set(k, { ...(prev ?? {}), w: c.fr, ...meaning(c.tr), ...(c.ex ? { x: c.ex } : prev?.x ? { x: prev.x } : {}) });
    }
  }
  return [...out.values()];
}

/** After a lesson: its words join the learner's deck (words already there are kept as they are). */
export function collectLessonWords(lesson: Lesson, path: string): number {
  if (!isSignedIn() || lesson.locked) return 0;
  const words = lessonWords(lesson);
  if (!words.length) return 0;
  let added = 0;
  updateProgress(p => {
    const deck = { ...(p.words ?? {}) };
    const now = Date.now();
    for (const item of words) {
      const k = wordKey(item.w);
      // Already in the deck, or removed on purpose (not brought back).
      if (deck[k]) continue;
      deck[k] = newCard({ ...item, s: lesson.id, p: path }, now + added);
      added++;
    }
    return added ? { ...p, words: deck } : p;
  });
  return added;
}

export function saveWord(input: { w: string; e?: string; f?: string; x?: string; s?: string; p?: string }) {
  const w = input.w.trim();
  if (!w) return;
  updateProgress(p => {
    const k = wordKey(w);
    const prev = p.words?.[k];
    if (prev && !prev.x0) return p;
    return { ...p, words: { ...(p.words ?? {}), [k]: newCard({ ...input, w, manual: true }) } };
  });
}

export function removeWord(key: string) {
  updateProgress(p => {
    const c = p.words?.[key];
    if (!c) return p;
    return { ...p, words: { ...(p.words ?? {}), [key]: { ...c, x0: 1, d: Date.now() } } };
  });
}

export const hasWord = (p: Progress, w: string) => {
  const c = p.words?.[wordKey(w)];
  return !!c && !c.x0;
};

/** One review. A remembered word earns 2 XP; any review makes today a study day. */
export function gradeWord(key: string, grade: Grade): WordCard | null {
  const c = getProgressSnapshot().words?.[key];
  if (!c) return null;
  const next = review(c, grade);
  updateProgress(p => ({ ...p, words: { ...(p.words ?? {}), [key]: next }, xp: p.xp + (grade === 'again' ? 0 : 2) }), { active: true });
  return next;
}

// ── Mistakes ──

export interface PlayedMistake { step: Step; index: number; answer?: string }

export const mistakeKey = (lessonId: string, index: number) => `m${hashKey(`${lessonId}#${index}`)}`;

/**
 * After a lesson: what was missed goes to the notebook; what was in the
 * notebook for this lesson and was right this time is marked fixed.
 */
export function recordLessonMistakes(course: CourseMeta, lesson: Lesson, path: string, missed: PlayedMistake[], lang: Lang) {
  if (!isSignedIn() || lesson.locked) return;
  const now = Date.now();
  updateProgress(p => {
    const book: Record<string, MistakeEntry> = { ...(p.mistakes ?? {}) };
    const missedKeys = new Set<string>();
    for (const m of missed) {
      const k = mistakeKey(lesson.id, m.index);
      missedKeys.add(k);
      const prev = book[k];
      book[k] = {
        l: lesson.id,
        c: course.id,
        i: m.index,
        k: m.step.kind,
        q: stepTitle(m.step, lang).replace(/\*\*|__/g, '').slice(0, 200),
        ...(m.answer ? { ans: m.answer.replace(/\*\*|__/g, '').slice(0, 200) } : {}),
        p: path.slice(0, 240),
        lt: tx(lesson.title, lang).slice(0, 120),
        n: (prev?.n ?? 0) + 1,
        a: prev?.a ?? now,
        t: now,
        fx: 0,
      };
    }
    for (const [k, e] of Object.entries(book)) {
      if (e.l === lesson.id && !e.fx && !missedKeys.has(k)) book[k] = { ...e, fx: now, t: now };
    }
    return { ...p, mistakes: book };
  });
}

/** After practising mistakes again: right ones are fixed, wrong ones counted again. */
export function recordMistakePractice(results: { key: string; correct: boolean }[]) {
  const now = Date.now();
  updateProgress(p => {
    const book = { ...(p.mistakes ?? {}) };
    let xp = 0;
    for (const r of results) {
      const e = book[r.key];
      if (!e) continue;
      book[r.key] = r.correct ? { ...e, fx: now, t: now } : { ...e, n: e.n + 1, t: now };
      if (r.correct) xp += 5;
    }
    return { ...p, mistakes: book, xp: p.xp + xp };
  }, { active: true });
}

export function dismissMistake(key: string) {
  updateProgress(p => {
    const e = p.mistakes?.[key];
    if (!e) return p;
    return { ...p, mistakes: { ...(p.mistakes ?? {}), [key]: { ...e, fx: Date.now(), t: Date.now() } } };
  });
}

/** The steps of a lesson a set of mistakes points to (null when the lesson changed since). */
export function stepsForMistakes(lesson: Lesson, entries: MistakeEntry[]): { step: Step; entry: MistakeEntry }[] {
  const playable = playableSteps(lesson.steps);
  return entries
    .map(entry => ({ step: playable[entry.i], entry }))
    .filter((x): x is { step: Step; entry: MistakeEntry } => !!x.step && x.step.kind === x.entry.k);
}

// ── Welcome flow, celebrations ──

export function saveOnboarding(o: Omit<Onboarding, 'at'>) {
  updateProgress(p => ({ ...p, onboarding: { ...o, at: Date.now() }, dailyGoal: o.minutes, dailyGoalAt: Date.now() }));
}

export function markCelebrated(key: string) {
  const safe = key.replace(/[^a-zA-Z0-9.:_-]/g, '').slice(0, 120);
  if (!safe) return;
  updateProgress(p => (p.celebrated?.includes(safe) ? p : { ...p, celebrated: [...(p.celebrated ?? []), safe] }), { badges: ['first-module'] });
}

// ── What the pages show ──

export interface HabitSummary {
  goal: number;
  todayMinutes: number;
  goalPct: number;
  goalDone: boolean;
  weekMinutes: number;
  streak: number;
  freezes: number;
  activeToday: boolean;
  dueWords: number;
  words: number;
  learned: number;
  mastered: number;
  openMistakes: number;
  fixedMistakes: number;
  onboarded: boolean;
}

export function summarize(p: Progress, now = Date.now()): HabitSummary {
  const goal = p.dailyGoal ?? DEFAULT_DAILY_GOAL;
  const todayMinutes = minutesOn(p.time);
  const live = liveWords(p.words);
  const mistakes = Object.values(p.mistakes ?? {});
  return {
    goal,
    todayMinutes,
    goalPct: Math.min(100, Math.round((todayMinutes * 100) / Math.max(1, goal))),
    goalDone: todayMinutes >= goal,
    weekMinutes: minutesInLast(p.time, 7),
    streak: streak(p),
    freezes: freezesAvailable(p.freeze),
    activeToday: p.days.includes(todayKey()),
    dueWords: dueCount(p.words, now),
    words: live.length,
    learned: live.filter(([, c]) => isLearned(c)).length,
    mastered: live.filter(([, c]) => isMastered(c)).length,
    openMistakes: mistakes.filter(m => !m.fx).length,
    fixedMistakes: mistakes.filter(m => !!m.fx).length,
    onboarded: !!p.onboarding,
  };
}

export function useHabits(): HabitSummary {
  const p = useProgress();
  return useMemo(() => summarize(p), [p]);
}

/** Meaning of a word in the page's language (French pages: the French explanation when there is one). */
export const wordMeaning = (c: Pick<WordCard, 'w' | 'e' | 'f'>, lang: Lang) => (lang === 'fr' ? c.f || c.e || '' : loc(c.e || '', c.f || c.w) || c.f || '');

