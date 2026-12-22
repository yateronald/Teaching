// Synchronizes learning progress and study-path selections with
// /api/learn/progress exclusively for signed-in users.
// Guarantees monotonic merges, serialized revision tracking, compact keepalive
// PATCH fallback, one-time legacy unscoped localStorage migration, and automatic
// exponential-backoff retries across redeploys or transient network drops.
import { useSyncExternalStore } from 'react';
import { apiUrl, siteApi } from './api';
import { getAccountSnapshot, isSignedIn, signedInUserId, subscribeAccount, useAccount } from './store';
import { onProgressChanged, onProgressReset, withoutProgressSync } from './progressSyncBus';
import {
  clearProgressCache,
  getProgressSnapshot,
  hydrateServerProgress,
  mergeProgressLocal,
  reloadProgressForUser,
  type Progress,
} from '../progress';
import {
  clearActivityCaches,
  getPracticeSnapshot,
  getStudyPathSnapshot,
  hydrateServerActivity,
  mergePracticeLocal,
  reloadActivityForUser,
  resetStudyActivityStorage,
  type PracticeActivitySnapshot,
} from '../studyPath/activityStore';
import { pctOf } from '../practice/drills/store';
import type { SavedStudyPath } from '../studyPath/types';
import { habitsAhead, recentEntries } from '../habits/model';

export type SyncStateKind = 'idle' | 'hydrating' | 'syncing' | 'saved' | 'offline' | 'error';

export interface SyncStatusSnapshot {
  status: SyncStateKind;
  lastSyncedAt: number | null;
  pendingChanges: boolean;
  /** The user whose first load from the server has finished (with or without success). */
  settledFor?: number | null;
}

interface ServerProgressResponse {
  ok?: boolean;
  progress?: Partial<Progress> | null;
  practice?: Partial<PracticeActivitySnapshot> | null;
  studyPath?: Partial<SavedStudyPath> | null;
  updatedAt?: string | null;
}

const dirtyKey = (uid: number) => `lfwn-sync-dirty:u:${uid}`;
const LEGACY_KEYS = [
  'lfwn-learn-v1',
  'lfwn-dialogue',
  'lfwn-ear',
  'lfwn-dictation-v1',
  'lfwn-listening-v1',
  'lfwn-mission-v1',
  'lfwn-study-path-v1',
] as const;

const RETRY_DELAYS = [2000, 5000, 15000, 30000];
const DEBOUNCE_MS = 350;
const KEEPALIVE_MAX_BYTES = 58000;

let started = false;
let hydratedUid: number | null = null;
let hydratingUid: number | null = null;
let hydratingPromise: Promise<void> | null = null;
let timer: number | null = null;
let retryTimer: number | null = null;
let retryAttempt = 0;
let dirty = false;
let flushing = false;
let needsFollowup = false;
let localRev = 0;
let syncedRev = 0;
let pendingLegacyKeys: string[] = [];

let syncStatus: SyncStatusSnapshot = {
  status: 'idle',
  lastSyncedAt: null,
  pendingChanges: false,
};
const statusListeners = new Set<() => void>();

function setSyncStatus(patch: Partial<SyncStatusSnapshot>) {
  syncStatus = { ...syncStatus, ...patch };
  statusListeners.forEach(fn => {
    try { fn(); } catch { /* ignore */ }
  });
}

export function getSyncStatusSnapshot(): SyncStatusSnapshot {
  return syncStatus;
}

/**
 * True once what is saved for this person is here: the account is known, and its
 * progress came from the server (or the server did not answer, or nobody is signed in).
 */
export function useProgressLoaded(): boolean {
  const account = useAccount();
  const { status, settledFor } = useSyncStatus();
  // Only the first load waits: a retry after a failed load (offline, server down) must
  // not swap the page for its skeleton every few seconds and lose what the learner does.
  return account.status !== 'unknown' && (!account.user || status !== 'hydrating' || settledFor === account.user.id);
}

export function useSyncStatus(): SyncStatusSnapshot & { retrySyncNow: () => void } {
  const snap = useSyncExternalStore(
    (cb) => {
      statusListeners.add(cb);
      return () => { statusListeners.delete(cb); };
    },
    getSyncStatusSnapshot,
    () => ({ status: 'idle' as const, lastSyncedAt: null, pendingChanges: false }),
  );
  return { ...snap, retrySyncNow };
}

export function awaitSyncHydration(): Promise<void> {
  return hydratingPromise ?? Promise.resolve();
}

function isDirtyFlag(uid: number): boolean {
  if (dirty || localRev > syncedRev) return true;
  try { return localStorage.getItem(dirtyKey(uid)) === '1'; } catch { return false; }
}

function setDirtyFlag(uid: number, value: boolean) {
  dirty = value;
  try {
    if (value) localStorage.setItem(dirtyKey(uid), '1');
    else localStorage.removeItem(dirtyKey(uid));
  } catch { /* ignore private window */ }
}

function hasAnyLocalData(
  p: Partial<Progress>,
  pr: Partial<PracticeActivitySnapshot>,
  sp: Partial<SavedStudyPath> | null | undefined,
): boolean {
  return Boolean(
    (p.xp ?? 0) > 0
    || Object.keys(p.lessons ?? {}).length > 0
    || Object.keys(p.finals ?? {}).length > 0
    || Object.keys(p.texts ?? {}).length > 0
    || Object.keys(p.courseTests ?? {}).length > 0
    || Object.keys(p.games ?? {}).length > 0
    || Object.keys(p.story ?? {}).length > 0
    || Object.keys(p.videos ?? {}).length > 0
    || Boolean(p.placement)
    || Boolean(p.daily)
    || Boolean(p.onboarding)
    || Object.keys(p.words ?? {}).length > 0
    || Object.keys(p.mistakes ?? {}).length > 0
    || Object.keys(p.time ?? {}).length > 0
    || (p.recent?.length ?? 0) > 0
    || Object.keys(pr.dialogues ?? {}).length > 0
    || Object.keys(pr.ear ?? {}).length > 0
    || Object.keys(pr.dictations ?? {}).length > 0
    || Object.keys(pr.docs ?? {}).length > 0
    || Object.keys(pr.missions ?? {}).length > 0
    || Object.keys(pr.drills ?? {}).length > 0
    || Boolean(sp?.picked),
  );
}

function parseJsonSafe<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

function collectLegacyLocalData(): {
  progress: Partial<Progress> | null;
  practice: Partial<PracticeActivitySnapshot> | null;
  studyPath: Partial<SavedStudyPath> | null;
  keys: string[];
} {
  if (typeof window === 'undefined') {
    return { progress: null, practice: null, studyPath: null, keys: [] };
  }
  const keys: string[] = [];
  for (const k of LEGACY_KEYS) {
    try {
      if (localStorage.getItem(k)) keys.push(k);
    } catch { /* ignore */ }
  }
  if (!keys.length) return { progress: null, practice: null, studyPath: null, keys: [] };

  const rawProg = parseJsonSafe<Partial<Progress>>('lfwn-learn-v1');
  const progress = rawProg && rawProg.v === 1 ? rawProg : null;
  const dialogues = parseJsonSafe<PracticeActivitySnapshot['dialogues']>('lfwn-dialogue');
  const ear = parseJsonSafe<PracticeActivitySnapshot['ear']>('lfwn-ear');
  const dictations = parseJsonSafe<PracticeActivitySnapshot['dictations']>('lfwn-dictation-v1');
  const docs = parseJsonSafe<PracticeActivitySnapshot['docs']>('lfwn-listening-v1');
  const missions = parseJsonSafe<PracticeActivitySnapshot['missions']>('lfwn-mission-v1');
  const practice: Partial<PracticeActivitySnapshot> | null = (dialogues || ear || dictations || docs || missions)
    ? {
        ...(dialogues ? { dialogues } : {}),
        ...(ear ? { ear } : {}),
        ...(dictations ? { dictations } : {}),
        ...(docs ? { docs } : {}),
        ...(missions ? { missions } : {}),
      }
    : null;
  const studyPath = parseJsonSafe<Partial<SavedStudyPath>>('lfwn-study-path-v1');
  return { progress, practice, studyPath, keys };
}

function cleanupConfirmedLegacyKeys() {
  if (!pendingLegacyKeys.length || typeof window === 'undefined') return;
  for (const k of pendingLegacyKeys) {
    try { localStorage.removeItem(k); } catch { /* ignore */ }
  }
  pendingLegacyKeys = [];
}

function topRecentMap<T extends { at?: number }>(rec: Record<string, T> | undefined, max: number): Record<string, T> | undefined {
  if (!rec) return undefined;
  const entries = Object.entries(rec);
  if (!entries.length) return undefined;
  entries.sort((a, b) => (b[1]?.at ?? 0) - (a[1]?.at ?? 0));
  return Object.fromEntries(entries.slice(0, max));
}

function buildPayload() {
  return {
    progress: getProgressSnapshot(),
    practice: getPracticeSnapshot(),
    studyPath: getStudyPathSnapshot(),
  };
}

function buildCompactPatchPayload() {
  const p = getProgressSnapshot();
  const pr = getPracticeSnapshot();
  const sp = getStudyPathSnapshot();
  return {
    progress: {
      v: 1 as const,
      lessons: topRecentMap(p.lessons, 16) ?? {},
      finals: topRecentMap(p.finals, 8) ?? {},
      xp: p.xp,
      days: p.days.slice(-30),
      badges: p.badges,
      ...(p.recent?.length ? { recent: p.recent.slice(0, 12) } : {}),
      ...(p.texts ? { texts: topRecentMap(p.texts, 12) } : {}),
      ...(p.courseTests ? { courseTests: topRecentMap(p.courseTests, 8) } : {}),
      ...(p.games ? { games: p.games } : {}),
      ...(p.story ? { story: p.story } : {}),
      ...(p.videos ? { videos: topRecentMap(p.videos, 12) } : {}),
      ...(p.placement ? { placement: p.placement } : {}),
      ...(p.daily ? { daily: p.daily } : {}),
      ...(p.last ? { last: p.last } : {}),
      ...(p.name ? { name: p.name } : {}),
      ...(p.weeklyGoal ? { weeklyGoal: p.weeklyGoal, weeklyGoalAt: p.weeklyGoalAt } : {}),
      ...(p.storyVoice ? { storyVoice: p.storyVoice } : {}),
      // Habits: the latest changes only (the full copy goes with the next normal save).
      ...(p.dailyGoal ? { dailyGoal: p.dailyGoal, dailyGoalAt: p.dailyGoalAt } : {}),
      ...(p.time ? { time: Object.fromEntries(Object.entries(p.time).sort().slice(-7)) } : {}),
      ...(p.freeze ? { freeze: p.freeze } : {}),
      ...(p.onboarding ? { onboarding: p.onboarding } : {}),
      ...(p.celebrated?.length ? { celebrated: p.celebrated.slice(-40) } : {}),
      ...(p.words ? { words: recentEntries(p.words, 40, c => Math.max(c.t, c.a)) } : {}),
      ...(p.mistakes ? { mistakes: recentEntries(p.mistakes, 20, m => m.t) } : {}),
    },
    practice: {
      dictations: topRecentMap(pr.dictations, 12) ?? {},
      docs: topRecentMap(pr.docs, 12) ?? {},
      dialogues: pr.dialogues,
      ear: pr.ear,
      missions: pr.missions,
      ...(pr.dialogueAt ? { dialogueAt: pr.dialogueAt } : {}),
      ...(pr.earAt ? { earAt: pr.earAt } : {}),
      ...(pr.drills ? { drills: topRecentMap(pr.drills, 12) } : {}),
    },
    studyPath: sp,
  };
}

function mergedDiffersFromServer(
  mergedP: Progress,
  mergedPr: PracticeActivitySnapshot,
  mergedSp: SavedStudyPath | null,
  srv: ServerProgressResponse,
): boolean {
  const sp = srv.progress;
  const spr = srv.practice;
  const ssp = srv.studyPath;
  if (!sp) return hasAnyLocalData(mergedP, mergedPr, mergedSp);
  if (mergedP.xp > (sp.xp ?? 0)) return true;
  if ((mergedP.days?.length ?? 0) > (sp.days?.length ?? 0)) return true;
  if ((mergedP.badges?.length ?? 0) > (sp.badges?.length ?? 0)) return true;
  if ((mergedP.recent?.length ?? 0) > (sp.recent?.length ?? 0)) return true;
  if (mergedP.weeklyGoal && (mergedP.weeklyGoal !== sp.weeklyGoal || (mergedP.weeklyGoalAt ?? 0) > (sp.weeklyGoalAt ?? 0))) return true;
  if (mergedP.placement && (!sp.placement || mergedP.placement.at > (sp.placement.at ?? 0))) return true;
  if (mergedP.last && (!sp.last || mergedP.last.at > (sp.last.at ?? 0))) return true;
  if (mergedP.daily && (!sp.daily || mergedP.daily.day > sp.daily.day || mergedP.daily.wins > (sp.daily.wins ?? 0) || mergedP.daily.guesses.length > (sp.daily.guesses?.length ?? 0))) return true;
  if (habitsAhead(mergedP, sp)) return true;

  for (const [id, rec] of Object.entries(mergedP.lessons)) {
    const sRec = sp.lessons?.[id];
    if (!sRec || rec.best > (sRec.best ?? 0) || rec.attempts > (sRec.attempts ?? 0) || rec.at > (sRec.at ?? 0)) return true;
  }
  for (const [id, rec] of Object.entries(mergedP.finals)) {
    const sRec = sp.finals?.[id];
    if (!sRec || rec.best > (sRec.best ?? 0) || (rec.passed && !sRec.passed) || rec.at > (sRec.at ?? 0)) return true;
  }
  for (const [id, rec] of Object.entries(mergedP.texts ?? {})) {
    const sRec = sp.texts?.[id];
    if (!sRec || rec.best > (sRec.best ?? 0) || rec.attempts > (sRec.attempts ?? 0) || rec.at > (sRec.at ?? 0)) return true;
  }
  for (const [id, rec] of Object.entries(mergedP.courseTests ?? {})) {
    const sRec = sp.courseTests?.[id];
    if (!sRec || rec.at > (sRec.at ?? 0)) return true;
  }
  for (const [id, rec] of Object.entries(mergedP.games ?? {})) {
    const sRec = sp.games?.[id];
    if (!sRec || rec.best > (sRec.best ?? 0) || rec.plays > (sRec.plays ?? 0) || rec.at > (sRec.at ?? 0)) return true;
  }
  for (const [id, stars] of Object.entries(mergedP.story ?? {})) {
    if (stars > (sp.story?.[id] ?? 0)) return true;
  }
  for (const [id, rec] of Object.entries(mergedP.videos ?? {})) {
    const sRec = sp.videos?.[id];
    if (!sRec || rec.at > sRec.at || rec.max > sRec.max || (rec.done && !sRec.done)) return true;
  }

  for (const [id, rec] of Object.entries(mergedPr.dialogues)) {
    const sRec = spr?.dialogues?.[id];
    if (!sRec || rec[0] > (sRec[0] ?? 0) || (mergedPr.dialogueAt?.[id] ?? 0) > (spr?.dialogueAt?.[id] ?? 0)) return true;
  }
  for (const [id, score] of Object.entries(mergedPr.ear)) {
    const sVal = spr?.ear?.[id];
    if (sVal === undefined || score > sVal || (mergedPr.earAt?.[id] ?? 0) > (spr?.earAt?.[id] ?? 0)) return true;
  }
  for (const [id, rec] of Object.entries(mergedPr.dictations)) {
    const sRec = spr?.dictations?.[id];
    if (!sRec || rec.grade > (sRec.grade ?? 0) || rec.pct > (sRec.pct ?? 0) || rec.attempts > (sRec.attempts ?? 0) || rec.at > (sRec.at ?? 0)) return true;
  }
  for (const [id, rec] of Object.entries(mergedPr.docs)) {
    const sRec = spr?.docs?.[id];
    if (!sRec || rec.correct > (sRec.correct ?? 0) || rec.at > (sRec.at ?? 0)) return true;
  }
  for (const [id, at] of Object.entries(mergedPr.missions)) {
    if (at > (spr?.missions?.[id] ?? 0)) return true;
  }
  for (const [id, rec] of Object.entries(mergedPr.drills ?? {})) {
    const sRec = spr?.drills?.[id];
    if (!sRec || pctOf(rec) > pctOf(sRec) || rec.at > (sRec.at ?? 0)) return true;
  }

  if (mergedSp?.picked && (!ssp?.picked || (mergedSp.updatedAt ?? 0) > (ssp.updatedAt ?? 0))) return true;
  return false;
}

function clearTimers() {
  if (timer !== null && typeof window !== 'undefined') {
    window.clearTimeout(timer);
    timer = null;
  }
  if (retryTimer !== null && typeof window !== 'undefined') {
    window.clearTimeout(retryTimer);
    retryTimer = null;
  }
}

function scheduleBackoffRetry(fn: () => void) {
  if (typeof window === 'undefined' || retryTimer !== null) return;
  const delay = RETRY_DELAYS[Math.min(retryAttempt, RETRY_DELAYS.length - 1)];
  retryAttempt += 1;
  retryTimer = window.setTimeout(() => {
    retryTimer = null;
    fn();
  }, delay);
}

export async function flushProgressSync(useKeepAlive = false): Promise<void> {
  if (typeof window === 'undefined' || !isSignedIn()) return;
  const uid = signedInUserId();
  if (!uid || !isDirtyFlag(uid)) return;
  if (timer !== null) {
    window.clearTimeout(timer);
    timer = null;
  }

  // Wait for initial server hydration before pushing full PUT so an unhydrated
  // client never pushes partial/stale state ahead of server merge.
  if (!useKeepAlive && hydratedUid !== uid) {
    await syncUserFromServer(uid);
    return;
  }

  if (flushing && !useKeepAlive) {
    needsFollowup = true;
    return;
  }

  const sentRev = localRev;
  const payload = buildPayload();
  const body = JSON.stringify(payload);

  if (useKeepAlive) {
    const usePut = body.length < KEEPALIVE_MAX_BYTES;
    const reqMethod = usePut ? 'PUT' : 'PATCH';
    let reqBody = usePut ? body : JSON.stringify(buildCompactPatchPayload());
    if (!usePut && reqBody.length >= KEEPALIVE_MAX_BYTES) {
      // Minimal critical slice guaranteed < 60KB on pagehide even for prolific learners
      const p = getProgressSnapshot();
      reqBody = JSON.stringify({
        progress: { v: 1, xp: p.xp, days: p.days.slice(-7), badges: p.badges, ...(p.last ? { last: p.last } : {}), ...(p.recent?.length ? { recent: p.recent.slice(0, 5) } : {}) },
        studyPath: getStudyPathSnapshot(),
      });
    }
    try {
      void fetch(apiUrl('/learn/progress'), {
        method: reqMethod,
        credentials: 'include',
        keepalive: true,
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: reqBody,
      }).then(res => {
        if (res.ok && signedInUserId() === uid && usePut && localRev === sentRev) {
          setDirtyFlag(uid, false);
          syncedRev = Math.max(syncedRev, sentRev);
          setSyncStatus({ status: 'saved', lastSyncedAt: Date.now(), pendingChanges: false });
        }
      }).catch(() => { /* dirty flag stays true for next load retry */ });
    } catch { /* ignore */ }
    return;
  }

  flushing = true;
  setSyncStatus({ status: 'syncing', pendingChanges: true });
  try {
    const saved = await siteApi<ServerProgressResponse>('/learn/progress', { method: 'PUT', body: payload });
    if (signedInUserId() !== uid) return;

    cleanupConfirmedLegacyKeys();
    withoutProgressSync(() => {
      hydrateServerProgress(saved.progress, true);
      hydrateServerActivity(saved.practice, saved.studyPath, true);
    });
    syncedRev = Math.max(syncedRev, sentRev);

    if (localRev === sentRev) {
      setDirtyFlag(uid, false);
      retryAttempt = 0;
      setSyncStatus({ status: 'saved', lastSyncedAt: Date.now(), pendingChanges: false });
    } else {
      needsFollowup = true;
    }
  } catch (err) {
    const code = (err as { status?: number } | null)?.status;
    setSyncStatus({ status: code === 0 ? 'offline' : 'error', pendingChanges: true });
    scheduleBackoffRetry(() => {
      void flushProgressSync(false);
    });
  } finally {
    flushing = false;
    if (needsFollowup && isSignedIn() && signedInUserId() === uid) {
      needsFollowup = false;
      scheduleSync();
    }
  }
}

function scheduleSync() {
  const uid = signedInUserId();
  if (!uid || typeof window === 'undefined') return;
  localRev += 1;
  setDirtyFlag(uid, true);
  setSyncStatus({ status: hydratedUid === uid ? 'syncing' : syncStatus.status, pendingChanges: true });
  if (timer !== null) window.clearTimeout(timer);
  timer = window.setTimeout(() => {
    timer = null;
    void flushProgressSync(false);
  }, DEBOUNCE_MS);
}

async function syncUserFromServer(uid: number): Promise<void> {
  if (hydratingPromise && hydratingUid === uid) return hydratingPromise;
  hydratingUid = uid;
  setSyncStatus({ status: 'hydrating', pendingChanges: isDirtyFlag(uid) });

  hydratingPromise = (async () => {
    withoutProgressSync(() => {
      reloadProgressForUser();
      reloadActivityForUser();
    });

    // Migrate any pre-existing unscoped browser progress once this authenticated user loads.
    const legacy = collectLegacyLocalData();
    if (legacy.keys.length) {
      pendingLegacyKeys = legacy.keys;
      withoutProgressSync(() => {
        if (legacy.progress) hydrateServerProgress(mergeProgressLocal(getProgressSnapshot(), legacy.progress), true);
        if (legacy.practice || legacy.studyPath) {
          const curPr = getPracticeSnapshot();
          const mergedPr = legacy.practice ? mergePracticeLocal(curPr, legacy.practice) : curPr;
          hydrateServerActivity(mergedPr, legacy.studyPath ?? getStudyPathSnapshot(), true);
        }
      });
    }

    try {
      const server = await siteApi<ServerProgressResponse>('/learn/progress');
      if (signedInUserId() !== uid) return;

      // Always monotonically merge local + server for this uid so transient offline
      // progress or legacy unscoped progress is never overwritten.
      withoutProgressSync(() => {
        hydrateServerProgress(server.progress, true);
        hydrateServerActivity(server.practice, server.studyPath, true);
      });

      hydratedUid = uid;
      retryAttempt = 0;

      const mergedP = getProgressSnapshot();
      const mergedPr = getPracticeSnapshot();
      const mergedSp = getStudyPathSnapshot();
      const needsPush = isDirtyFlag(uid)
        || pendingLegacyKeys.length > 0
        || (server.updatedAt == null && hasAnyLocalData(mergedP, mergedPr, mergedSp))
        || mergedDiffersFromServer(mergedP, mergedPr, mergedSp, server);

      if (needsPush) {
        localRev += 1;
        setDirtyFlag(uid, true);
        await flushProgressSync(false);
      } else {
        cleanupConfirmedLegacyKeys();
        syncedRev = localRev;
        setDirtyFlag(uid, false);
        setSyncStatus({
          status: 'saved',
          lastSyncedAt: server.updatedAt ? Date.parse(server.updatedAt) || Date.now() : Date.now(),
          pendingChanges: false,
        });
      }
    } catch (err) {
      // Keep hydratedUid unset so focus/online/retry will retry GET -> merge!
      if (signedInUserId() !== uid) return;
      hydratedUid = null;
      const code = (err as { status?: number } | null)?.status;
      setSyncStatus({ status: code === 0 ? 'offline' : 'error', pendingChanges: isDirtyFlag(uid) });
      scheduleBackoffRetry(() => {
        if (signedInUserId() === uid) void syncUserFromServer(uid);
      });
    } finally {
      if (hydratingUid === uid) hydratingPromise = null;
      if (signedInUserId() === uid && syncStatus.settledFor !== uid) setSyncStatus({ settledFor: uid });
    }
  })();

  return hydratingPromise;
}

export function retrySyncNow() {
  const uid = signedInUserId();
  if (!uid) return;
  retryAttempt = 0;
  if (hydratedUid !== uid) {
    void syncUserFromServer(uid);
  } else {
    localRev += 1;
    setDirtyFlag(uid, true);
    void flushProgressSync(false);
  }
}

function handleAccountChange() {
  const acc = getAccountSnapshot();
  if (acc.status === 'unknown') return;

  const uid = acc.user?.id ?? null;
  if (!uid) {
    clearTimers();
    hydratedUid = null;
    hydratingUid = null;
    hydratingPromise = null;
    dirty = false;
    needsFollowup = false;
    localRev = 0;
    syncedRev = 0;
    pendingLegacyKeys = [];
    // Clear in-memory caches only; preserve per-uid localStorage & dirty flags
    // so transient offline states or re-sign-ins never erase unsynced progress.
    withoutProgressSync(() => {
      clearProgressCache();
      clearActivityCaches();
    });
    setSyncStatus({
      status: acc.status === 'offline' ? 'offline' : 'idle',
      pendingChanges: false,
    });
    return;
  }

  if (uid !== hydratedUid && uid !== hydratingUid) {
    void syncUserFromServer(uid);
  }
}

export function startProgressSync() {
  if (started || typeof window === 'undefined') return;
  started = true;

  subscribeAccount(handleAccountChange);
  onProgressChanged(scheduleSync);
  onProgressReset(() => {
    clearTimers();
    const uid = signedInUserId();
    needsFollowup = false;
    withoutProgressSync(() => {
      resetStudyActivityStorage();
    });
    if (uid) {
      localRev = 0;
      syncedRev = 0;
      setDirtyFlag(uid, false);
      setSyncStatus({ status: 'syncing', pendingChanges: false });
      void siteApi('/learn/progress', { method: 'DELETE' })
        .then(() => setSyncStatus({ status: 'saved', lastSyncedAt: Date.now(), pendingChanges: false }))
        .catch(() => setSyncStatus({ status: 'error', pendingChanges: false }));
    }
  });

  window.addEventListener('pagehide', () => {
    void flushProgressSync(true);
  });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') {
      void flushProgressSync(true);
    } else if (document.visibilityState === 'visible') {
      const uid = signedInUserId();
      if (uid && (hydratedUid !== uid || isDirtyFlag(uid))) {
        if (hydratedUid !== uid) void syncUserFromServer(uid);
        else void flushProgressSync(false);
      }
    }
  });
  window.addEventListener('online', () => {
    const uid = signedInUserId();
    if (!uid) return;
    if (hydratedUid !== uid) void syncUserFromServer(uid);
    else if (isDirtyFlag(uid)) void flushProgressSync(false);
  });
  window.addEventListener('focus', () => {
    const uid = signedInUserId();
    if (!uid) return;
    if (hydratedUid !== uid) void syncUserFromServer(uid);
    else if (isDirtyFlag(uid)) void flushProgressSync(false);
  });

  handleAccountChange();
}
