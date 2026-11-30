// Synchronizes learning progress and study-path selections with
// /api/learn/progress exclusively for signed-in users.
// Visitors never read or write persisted progress locally or on the server.
import { apiUrl, siteApi } from './api';
import { getAccountSnapshot, isSignedIn, signedInUserId, subscribeAccount } from './store';
import { onProgressChanged, onProgressReset, withoutProgressSync } from './progressSyncBus';
import {
  clearProgressCache,
  getProgressSnapshot,
  hydrateServerProgress,
  reloadProgressForUser,
  type Progress,
} from '../progress';
import {
  clearActivityCaches,
  getPracticeSnapshot,
  getStudyPathSnapshot,
  hydrateServerActivity,
  reloadActivityForUser,
  resetStudyActivityStorage,
  type PracticeActivitySnapshot,
} from '../studyPath/activityStore';
import type { SavedStudyPath } from '../studyPath/types';

interface ServerProgressResponse {
  progress?: Partial<Progress> | null;
  practice?: Partial<PracticeActivitySnapshot> | null;
  studyPath?: Partial<SavedStudyPath> | null;
  updatedAt?: string | null;
}

const dirtyKey = (uid: number) => `lfwn-sync-dirty:u:${uid}`;

let started = false;
let syncedUid: number | null = null;
let timer: number | null = null;
let dirty = false;
let flushing = false;

function isDirtyFlag(uid: number): boolean {
  if (dirty) return true;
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
  p: Progress,
  pr: PracticeActivitySnapshot,
  sp: SavedStudyPath | null,
): boolean {
  return Boolean(
    p.xp > 0
    || Object.keys(p.lessons).length > 0
    || Object.keys(p.finals).length > 0
    || Object.keys(p.texts ?? {}).length > 0
    || Object.keys(p.courseTests ?? {}).length > 0
    || Object.keys(p.games ?? {}).length > 0
    || Object.keys(p.story ?? {}).length > 0
    || Boolean(p.placement)
    || Boolean(p.daily)
    || Object.keys(pr.dialogues).length > 0
    || Object.keys(pr.ear).length > 0
    || Object.keys(pr.dictations).length > 0
    || Object.keys(pr.docs).length > 0
    || Object.keys(pr.missions).length > 0
    || Boolean(sp?.picked),
  );
}

function buildPayload() {
  return {
    progress: getProgressSnapshot(),
    practice: getPracticeSnapshot(),
    studyPath: getStudyPathSnapshot(),
  };
}

export async function flushProgressSync(useKeepAlive = false): Promise<void> {
  if (typeof window === 'undefined' || !isSignedIn()) return;
  const uid = signedInUserId();
  if (!uid || !isDirtyFlag(uid)) return;
  if (timer !== null) {
    window.clearTimeout(timer);
    timer = null;
  }
  if (flushing && !useKeepAlive) return;
  const payload = buildPayload();
  const body = JSON.stringify(payload);
  // Browsers reject fetch keepalive payloads over 64 KiB cleanly if we fall back when large.
  const canKeepAlive = useKeepAlive && body.length < 60000;

  if (canKeepAlive) {
    try {
      void fetch(apiUrl('/learn/progress'), {
        method: 'PUT',
        credentials: 'include',
        keepalive: true,
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body,
      }).then(res => {
        if (res.ok && signedInUserId() === uid) setDirtyFlag(uid, false);
      }).catch(() => { /* retry next load */ });
    } catch { /* ignore */ }
    return;
  }

  flushing = true;
  try {
    await siteApi('/learn/progress', { method: 'PUT', body: payload });
    if (signedInUserId() === uid) setDirtyFlag(uid, false);
  } catch {
    // Keep dirty flag so next focus/change/sign-in retries.
  } finally {
    flushing = false;
  }
}

function scheduleSync() {
  const uid = signedInUserId();
  if (!uid || typeof window === 'undefined') return;
  setDirtyFlag(uid, true);
  if (timer !== null) window.clearTimeout(timer);
  timer = window.setTimeout(() => {
    timer = null;
    void flushProgressSync(false);
  }, 700);
}

async function syncUserFromServer(uid: number) {
  withoutProgressSync(() => {
    reloadProgressForUser();
    reloadActivityForUser();
  });
  try {
    const server = await siteApi<ServerProgressResponse>('/learn/progress');
    if (signedInUserId() !== uid) return;
    const localProgress = getProgressSnapshot();
    const localPractice = getPracticeSnapshot();
    const localPath = getStudyPathSnapshot();
    const shouldMergeLocal = isDirtyFlag(uid)
      || (server.updatedAt == null && hasAnyLocalData(localProgress, localPractice, localPath));

    withoutProgressSync(() => {
      hydrateServerProgress(server.progress, shouldMergeLocal);
      hydrateServerActivity(server.practice, server.studyPath, shouldMergeLocal);
    });

    if (shouldMergeLocal) {
      setDirtyFlag(uid, true);
      await flushProgressSync(false);
    }
  } catch {
    // Network glitch: cached user-scoped localStorage (if any for this uid) remains intact.
  }
}

function handleAccountChange() {
  const acc = getAccountSnapshot();
  if (acc.status === 'unknown') return;

  const uid = acc.user?.id ?? null;
  if (!uid) {
    syncedUid = null;
    dirty = false;
    if (timer !== null && typeof window !== 'undefined') {
      window.clearTimeout(timer);
      timer = null;
    }
    withoutProgressSync(() => {
      clearProgressCache();
      clearActivityCaches();
    });
    return;
  }

  if (uid !== syncedUid) {
    syncedUid = uid;
    void syncUserFromServer(uid);
  }
}

export function startProgressSync() {
  if (started || typeof window === 'undefined') return;
  started = true;

  subscribeAccount(handleAccountChange);
  onProgressChanged(scheduleSync);
  onProgressReset(() => {
    if (timer !== null) {
      window.clearTimeout(timer);
      timer = null;
    }
    const uid = signedInUserId();
    withoutProgressSync(() => {
      resetStudyActivityStorage();
    });
    if (uid) {
      setDirtyFlag(uid, false);
      void siteApi('/learn/progress', { method: 'DELETE' }).catch(() => { /* ignore */ });
    }
  });

  window.addEventListener('pagehide', () => {
    void flushProgressSync(true);
  });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') void flushProgressSync(true);
  });

  handleAccountChange();
}
