// SSR-safe, account-scoped stores for the Guided Study Path and unified
// cross-activity completion tracking across courses, reading, listening,
// dialogues, ear labs, dictations, missions, and games.
import { useSyncExternalStore } from 'react';
import { LEVELS, type Lang, type Level } from '../types';
import { PASS_MARK, courseDone, useProgress, type Progress } from '../progress';
import { formatGrade, type DictationBest } from '../practice/dictation/diff';
import { DRILL_KEY, betterDrill, type DrillBest } from '../practice/drills/store';
import { isSignedIn, signedInUserId } from '../account/store';
import { notifyProgressChanged } from '../account/progressSyncBus';
import { isStudyGoal, type SavedStudyPath, type StepCompletion, type StudyGoalId, type StudyStep } from './types';

const PATH_KEY = 'lfwn-study-path-v1';
const DOCS_KEY = 'lfwn-listening-v1';
const MISSIONS_KEY = 'lfwn-mission-v1';
const DIALOGUE_KEY = 'lfwn-dialogue';
const DIALOGUE_AT_KEY = 'lfwn-dialogue-at';
const EAR_KEY = 'lfwn-ear';
const EAR_AT_KEY = 'lfwn-ear-at';
const DICTATION_KEY = 'lfwn-dictation-v1';
const DRILLS_KEY = DRILL_KEY;
const ACTIVITY_EVENT = 'lfwn-activity-update';

const ALL_PRACTICE_PREFIXES = [
  DIALOGUE_KEY,
  DIALOGUE_AT_KEY,
  EAR_KEY,
  EAR_AT_KEY,
  DICTATION_KEY,
  DOCS_KEY,
  MISSIONS_KEY,
  DRILLS_KEY,
];

function scopedKey(base: string): string | null {
  const uid = signedInUserId();
  return uid ? `${base}:u:${uid}` : null;
}

const DEFAULT_PATH: SavedStudyPath = {
  goal: 'complete',
  level: 'A1',
  picked: false,
  updatedAt: 0,
};

let guestPath: SavedStudyPath = DEFAULT_PATH;
let pathCache: SavedStudyPath = DEFAULT_PATH;
let pathLoadedForKey: string | null = null;
const pathListeners = new Set<() => void>();

function isLevel(x: unknown): x is Level {
  return typeof x === 'string' && (LEVELS as readonly string[]).includes(x);
}

function readStudyPath(): SavedStudyPath {
  const k = scopedKey(PATH_KEY);
  if (!k || typeof window === 'undefined') {
    pathLoadedForKey = null;
    pathCache = guestPath;
    return pathCache;
  }
  if (pathLoadedForKey === k) return pathCache;
  pathLoadedForKey = k;
  pathCache = DEFAULT_PATH;
  try {
    const raw = localStorage.getItem(k);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<SavedStudyPath>;
      pathCache = {
        goal: isStudyGoal(parsed.goal) ? parsed.goal : 'complete',
        level: isLevel(parsed.level) ? parsed.level : 'A1',
        picked: Boolean(parsed.picked),
        updatedAt: typeof parsed.updatedAt === 'number' ? parsed.updatedAt : 0,
      };
    }
  } catch {
    pathCache = DEFAULT_PATH;
  }
  return pathCache;
}

function writeStudyPath(next: SavedStudyPath) {
  const k = scopedKey(PATH_KEY);
  if (!k || typeof window === 'undefined') {
    // Allow signed-out visitors to browse paths in-session without persisting anything.
    guestPath = next;
    pathCache = next;
    pathLoadedForKey = null;
    pathListeners.forEach(fn => fn());
    return;
  }
  pathCache = next;
  pathLoadedForKey = k;
  try {
    localStorage.setItem(k, JSON.stringify(next));
  } catch {
    /* private window */
  }
  pathListeners.forEach(fn => fn());
  notifyProgressChanged();
}

function subscribePath(cb: () => void) {
  pathListeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    const k = scopedKey(PATH_KEY);
    if (k && e.key === k) {
      pathLoadedForKey = null;
      readStudyPath();
      pathListeners.forEach(fn => fn());
    }
  };
  window.addEventListener('storage', onStorage);
  return () => {
    pathListeners.delete(cb);
    window.removeEventListener('storage', onStorage);
  };
}

export function useStudyPath(): SavedStudyPath {
  return useSyncExternalStore(subscribePath, readStudyPath, () => DEFAULT_PATH);
}

export function getStudyPathSnapshot(): SavedStudyPath | null {
  if (!isSignedIn()) return null;
  return readStudyPath();
}

export function setStudyPath(goal: StudyGoalId, level: Level, picked = true) {
  writeStudyPath({ goal, level, picked, updatedAt: Date.now() });
}

export function setStudyGoal(goal: StudyGoalId, picked = true) {
  const cur = readStudyPath();
  writeStudyPath({ ...cur, goal, picked, updatedAt: Date.now() });
}

export function setStudyLevel(level: Level, picked = true) {
  const cur = readStudyPath();
  writeStudyPath({ ...cur, level, picked, updatedAt: Date.now() });
}

// ── Activity Completion Store (aggregates all practice localStorage keys) ──

export interface ListeningDocRecord {
  correct: number;
  total: number;
  at: number;
}

export interface PracticeActivitySnapshot {
  dialogues: Record<string, [number, number]>;
  ear: Record<string, number>;
  dictations: Record<string, DictationBest>;
  docs: Record<string, ListeningDocRecord>;
  missions: Record<string, number>;
  dialogueAt?: Record<string, number>;
  earAt?: Record<string, number>;
  /** Grammar and vocabulary practice: the best result of each one. */
  drills?: Record<string, DrillBest>;
}

const EMPTY_PRACTICE: PracticeActivitySnapshot = {
  dialogues: {},
  ear: {},
  dictations: {},
  docs: {},
  missions: {},
};

let practiceCache: PracticeActivitySnapshot = EMPTY_PRACTICE;
let practiceLoadedForKey: string | null = null;
const practiceListeners = new Set<() => void>();

function safeParse<T>(key: string | null, fallback: T): T {
  if (!key) return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function readPracticeSnapshot(): PracticeActivitySnapshot {
  const uid = signedInUserId();
  if (!uid || typeof window === 'undefined') {
    practiceLoadedForKey = null;
    practiceCache = EMPTY_PRACTICE;
    return EMPTY_PRACTICE;
  }
  const tag = String(uid);
  if (practiceLoadedForKey === tag) return practiceCache;
  practiceLoadedForKey = tag;
  const dialogueAt = safeParse<Record<string, number>>(scopedKey(DIALOGUE_AT_KEY), {});
  const earAt = safeParse<Record<string, number>>(scopedKey(EAR_AT_KEY), {});
  const drills = safeParse<Record<string, DrillBest>>(scopedKey(DRILLS_KEY), {});
  practiceCache = {
    dialogues: safeParse<Record<string, [number, number]>>(scopedKey(DIALOGUE_KEY), {}),
    ear: safeParse<Record<string, number>>(scopedKey(EAR_KEY), {}),
    dictations: safeParse<Record<string, DictationBest>>(scopedKey(DICTATION_KEY), {}),
    docs: safeParse<Record<string, ListeningDocRecord>>(scopedKey(DOCS_KEY), {}),
    missions: safeParse<Record<string, number>>(scopedKey(MISSIONS_KEY), {}),
    ...(Object.keys(dialogueAt).length ? { dialogueAt } : {}),
    ...(Object.keys(earAt).length ? { earAt } : {}),
    ...(Object.keys(drills).length ? { drills } : {}),
  };
  return practiceCache;
}

export function getPracticeSnapshot(): PracticeActivitySnapshot {
  return readPracticeSnapshot();
}

export function clearActivityCaches() {
  practiceLoadedForKey = null;
  practiceCache = EMPTY_PRACTICE;
  pathLoadedForKey = null;
  pathCache = guestPath;
  practiceListeners.forEach(fn => fn());
  pathListeners.forEach(fn => fn());
}

export function reloadActivityForUser() {
  practiceLoadedForKey = null;
  pathLoadedForKey = null;
  readPracticeSnapshot();
  readStudyPath();
  practiceListeners.forEach(fn => fn());
  pathListeners.forEach(fn => fn());
}

export function resetStudyActivityStorage() {
  const uid = signedInUserId();
  if (uid && typeof window !== 'undefined') {
    for (const base of [...ALL_PRACTICE_PREFIXES, PATH_KEY]) {
      try { localStorage.removeItem(`${base}:u:${uid}`); } catch { /* ignore */ }
    }
  }
  guestPath = DEFAULT_PATH;
  clearActivityCaches();
}

export function mergePracticeLocal(cur: PracticeActivitySnapshot, inc: Partial<PracticeActivitySnapshot>): PracticeActivitySnapshot {
  const dialogues: Record<string, [number, number]> = { ...cur.dialogues };
  for (const [k, v] of Object.entries(inc.dialogues ?? {})) {
    if (!Array.isArray(v) || v.length < 2) continue;
    const prev = dialogues[k];
    if (!prev) { dialogues[k] = [v[0], v[1]]; continue; }
    dialogues[k] = [Math.max(prev[0], v[0]), Math.max(prev[1], v[1])];
  }
  const dialogueAt: Record<string, number> = { ...(cur.dialogueAt ?? {}) };
  for (const [k, v] of Object.entries(inc.dialogueAt ?? {})) {
    const n = Number(v) || 0;
    if (n > 0) dialogueAt[k] = Math.max(dialogueAt[k] ?? 0, n);
  }
  const ear: Record<string, number> = { ...cur.ear };
  for (const [k, v] of Object.entries(inc.ear ?? {})) {
    ear[k] = Math.max(ear[k] ?? 0, Number(v) || 0);
  }
  const earAt: Record<string, number> = { ...(cur.earAt ?? {}) };
  for (const [k, v] of Object.entries(inc.earAt ?? {})) {
    const n = Number(v) || 0;
    if (n > 0) earAt[k] = Math.max(earAt[k] ?? 0, n);
  }
  const dictations: Record<string, DictationBest> = { ...cur.dictations };
  for (const [k, v] of Object.entries(inc.dictations ?? {})) {
    const prev = dictations[k];
    if (!prev) { dictations[k] = v; continue; }
    dictations[k] = {
      grade: Math.max(prev.grade, v.grade),
      pct: Math.max(prev.pct, v.pct),
      mode: v.grade >= prev.grade ? v.mode : prev.mode,
      attempts: Math.max(prev.attempts, v.attempts),
      at: Math.max(prev.at, v.at),
    };
  }
  const docs: Record<string, ListeningDocRecord> = { ...cur.docs };
  for (const [k, v] of Object.entries(inc.docs ?? {})) {
    const prev = docs[k];
    if (!prev) { docs[k] = v; continue; }
    docs[k] = {
      correct: Math.max(prev.correct, v.correct),
      total: Math.max(prev.total, v.total),
      at: Math.max(prev.at, v.at),
    };
  }
  const missions: Record<string, number> = { ...cur.missions };
  for (const [k, v] of Object.entries(inc.missions ?? {})) {
    const n = Number(v) || 0;
    if (n > 0 && (!missions[k] || n < missions[k])) missions[k] = n;
  }
  const drills: Record<string, DrillBest> = { ...(cur.drills ?? {}) };
  for (const [k, v] of Object.entries(inc.drills ?? {})) drills[k] = betterDrill(drills[k], v);
  return {
    dialogues,
    ear,
    dictations,
    docs,
    missions,
    ...(Object.keys(dialogueAt).length ? { dialogueAt } : {}),
    ...(Object.keys(earAt).length ? { earAt } : {}),
    ...(Object.keys(drills).length ? { drills } : {}),
  };
}

export function hydrateServerActivity(
  serverPractice: Partial<PracticeActivitySnapshot> | null | undefined,
  serverStudyPath: Partial<SavedStudyPath> | null | undefined,
  mergeLocal = true,
) {
  const uid = signedInUserId();
  if (!uid || typeof window === 'undefined') return;
  const curPractice = readPracticeSnapshot();
  const nextPractice: PracticeActivitySnapshot = serverPractice
    ? (mergeLocal ? mergePracticeLocal(curPractice, serverPractice) : {
        dialogues: { ...(serverPractice.dialogues ?? {}) },
        ear: { ...(serverPractice.ear ?? {}) },
        dictations: { ...(serverPractice.dictations ?? {}) },
        docs: { ...(serverPractice.docs ?? {}) },
        missions: { ...(serverPractice.missions ?? {}) },
        ...(serverPractice.dialogueAt ? { dialogueAt: { ...serverPractice.dialogueAt } } : {}),
        ...(serverPractice.earAt ? { earAt: { ...serverPractice.earAt } } : {}),
        ...(serverPractice.drills ? { drills: { ...serverPractice.drills } } : {}),
      })
    : (mergeLocal ? curPractice : EMPTY_PRACTICE);

  try {
    localStorage.setItem(`${DIALOGUE_KEY}:u:${uid}`, JSON.stringify(nextPractice.dialogues));
    localStorage.setItem(`${EAR_KEY}:u:${uid}`, JSON.stringify(nextPractice.ear));
    localStorage.setItem(`${DICTATION_KEY}:u:${uid}`, JSON.stringify(nextPractice.dictations));
    localStorage.setItem(`${DOCS_KEY}:u:${uid}`, JSON.stringify(nextPractice.docs));
    localStorage.setItem(`${MISSIONS_KEY}:u:${uid}`, JSON.stringify(nextPractice.missions));
    if (nextPractice.dialogueAt) localStorage.setItem(`${DIALOGUE_AT_KEY}:u:${uid}`, JSON.stringify(nextPractice.dialogueAt));
    if (nextPractice.earAt) localStorage.setItem(`${EAR_AT_KEY}:u:${uid}`, JSON.stringify(nextPractice.earAt));
    if (nextPractice.drills) localStorage.setItem(`${DRILLS_KEY}:u:${uid}`, JSON.stringify(nextPractice.drills));
  } catch { /* ignore */ }
  practiceCache = nextPractice;
  practiceLoadedForKey = String(uid);
  practiceListeners.forEach(fn => fn());

  const curPath = readStudyPath();
  let nextPath = curPath;
  if (serverStudyPath && isStudyGoal(serverStudyPath.goal) && isLevel(serverStudyPath.level)) {
    const srvPath: SavedStudyPath = {
      goal: serverStudyPath.goal,
      level: serverStudyPath.level,
      picked: Boolean(serverStudyPath.picked),
      updatedAt: typeof serverStudyPath.updatedAt === 'number' ? serverStudyPath.updatedAt : 0,
    };
    const keepLocalPicked = curPath.picked && !srvPath.picked && srvPath.updatedAt === 0;
    if (!keepLocalPicked && (!mergeLocal || srvPath.updatedAt >= curPath.updatedAt || (srvPath.picked && !curPath.picked))) {
      nextPath = { ...srvPath, picked: srvPath.picked || (mergeLocal && curPath.picked) };
    }
  } else if (!mergeLocal) {
    nextPath = DEFAULT_PATH;
  }
  try { localStorage.setItem(`${PATH_KEY}:u:${uid}`, JSON.stringify(nextPath)); } catch { /* ignore */ }
  pathCache = nextPath;
  pathLoadedForKey = String(uid);
  pathListeners.forEach(fn => fn());
}

/** Notify any mounted Study Path / Academy Bar / Progress views that a practice activity was saved. */
export function notifyActivityChanged() {
  practiceLoadedForKey = null;
  if (typeof window !== 'undefined') {
    readPracticeSnapshot();
    practiceListeners.forEach(fn => fn());
    window.dispatchEvent(new Event(ACTIVITY_EVENT));
  }
}

export function saveListeningDocBest(id: string, correct: number, total: number) {
  const k = scopedKey(DOCS_KEY);
  if (!k || typeof window === 'undefined') return;
  try {
    const all = safeParse<Record<string, ListeningDocRecord>>(k, {});
    const prev = all[id];
    if (!prev || correct >= prev.correct) {
      all[id] = { correct: Math.max(prev?.correct ?? 0, correct), total, at: Date.now() };
      localStorage.setItem(k, JSON.stringify(all));
      notifyProgressChanged();
    }
  } catch {
    /* private window */
  }
  notifyActivityChanged();
}

export function saveMissionDone(id: string) {
  const k = scopedKey(MISSIONS_KEY);
  if (!k || typeof window === 'undefined') return;
  try {
    const all = safeParse<Record<string, number>>(k, {});
    if (!all[id]) {
      all[id] = Date.now();
      localStorage.setItem(k, JSON.stringify(all));
      notifyProgressChanged();
    }
  } catch {
    /* private window */
  }
  notifyActivityChanged();
}

// A result just saved (here or in another tab) is read again at the next look, whatever
// the page shows. Without this, a page with no subscriber kept its old copy, and the
// account sync wrote that copy back over the new result.
if (typeof window !== 'undefined') {
  const forget = () => { practiceLoadedForKey = null; };
  window.addEventListener(ACTIVITY_EVENT, forget);
  window.addEventListener('storage', forget);
}

function subscribePractice(cb: () => void) {
  practiceListeners.add(cb);
  const refresh = () => {
    practiceLoadedForKey = null;
    readPracticeSnapshot();
    cb();
  };
  const onStorage = (e: StorageEvent) => {
    const uid = signedInUserId();
    if (!e.key || (uid && ALL_PRACTICE_PREFIXES.some(p => e.key === `${p}:u:${uid}`))) {
      refresh();
    }
  };
  window.addEventListener('storage', onStorage);
  window.addEventListener(ACTIVITY_EVENT, refresh);
  window.addEventListener('focus', refresh);
  return () => {
    practiceListeners.delete(cb);
    window.removeEventListener('storage', onStorage);
    window.removeEventListener(ACTIVITY_EVENT, refresh);
    window.removeEventListener('focus', refresh);
  };
}

export interface ActivitySnapshot {
  progress: Progress;
  practice: PracticeActivitySnapshot;
}

export function useActivitySnapshot(): ActivitySnapshot {
  const progress = useProgress();
  const practice = useSyncExternalStore(subscribePractice, readPracticeSnapshot, () => EMPTY_PRACTICE);
  return { progress, practice };
}

/** Evaluate live completion status for any StudyStep. */
export function getStepCompletion(step: StudyStep, snap: ActivitySnapshot, lang: Lang): StepCompletion {
  const { progress: p, practice } = snap;
  const s = step.source;

  switch (s.type) {
    case 'course': {
      const doneCount = courseDone(p, s.id, s.lessonCount);
      const passed = !!p.finals[s.id]?.passed;
      const done = passed || doneCount >= s.lessonCount;
      const started = doneCount > 0;
      return {
        done,
        started,
        detail: done ? undefined : started ? `${doneCount}/${s.lessonCount}` : undefined,
      };
    }
    case 'ladder': {
      const idx = LEVELS.indexOf(s.level);
      const rec = p.lessons[`${s.id}-${idx + 1}`];
      const done = !!rec && rec.best >= PASS_MARK;
      return {
        done,
        started: !!rec,
        detail: rec ? `${Math.round(rec.best * 100)}%` : undefined,
      };
    }
    case 'dialogue': {
      const rec = practice.dialogues[s.id];
      return { done: !!rec, started: !!rec, detail: rec ? `${rec[0]}/${rec[1]}` : undefined };
    }
    case 'ear': {
      const score = practice.ear[s.id];
      const has = typeof score === 'number';
      return { done: has, started: has, detail: has ? `${score}/10` : undefined };
    }
    case 'doc': {
      const rec = practice.docs[s.id];
      return { done: !!rec, started: !!rec, detail: rec ? `${rec.correct}/${rec.total}` : undefined };
    }
    case 'text': {
      const rec = p.texts?.[s.id];
      return { done: !!rec, started: !!rec, detail: rec ? `${rec.best}/${rec.total}` : undefined };
    }
    case 'mission': {
      const has = !!practice.missions[s.id];
      return { done: has, started: has };
    }
    case 'dictation': {
      const rec = practice.dictations[s.id];
      return {
        done: !!rec,
        started: !!rec,
        detail: rec ? `${formatGrade(rec.grade, lang)}/20` : undefined,
      };
    }
    case 'game': {
      if (s.id === 'story') {
        const eps = Object.keys(p.story ?? {}).length;
        return { done: eps > 0, started: eps > 0, detail: eps > 0 ? `${eps} ep.` : undefined };
      }
      if (s.id === 'daily-word') {
        const wins = p.daily?.wins ?? 0;
        const played = (p.daily?.guesses?.length ?? 0) > 0 || wins > 0;
        return { done: wins > 0, started: played };
      }
      const g = p.games?.[s.id];
      return { done: !!g && g.plays > 0, started: !!g && g.plays > 0 };
    }
    case 'placement': {
      return {
        done: !!p.placement,
        started: !!p.placement,
        detail: p.placement ? p.placement.level : undefined,
      };
    }
  }
}

/** Total unique completed activities across all stores (for Progress & Academy Bar). */
export function countTotalCompleted(snap: ActivitySnapshot): {
  lessons: number;
  texts: number;
  missions: number;
  dialogues: number;
  ear: number;
  docs: number;
  dictations: number;
  drills: number;
  total: number;
} {
  const lessons = Object.keys(snap.progress.lessons).length;
  const texts = Object.keys(snap.progress.texts ?? {}).length;
  const missions = Object.keys(snap.practice.missions).length;
  const dialogues = Object.keys(snap.practice.dialogues).length;
  const ear = Object.keys(snap.practice.ear).length;
  const docs = Object.keys(snap.practice.docs).length;
  const dictations = Object.keys(snap.practice.dictations).length;
  const drills = Object.keys(snap.practice.drills ?? {}).length;
  return {
    lessons,
    texts,
    missions,
    dialogues,
    ear,
    docs,
    dictations,
    drills,
    total: lessons + texts + missions + dialogues + ear + docs + dictations + drills,
  };
}
