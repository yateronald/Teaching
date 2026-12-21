import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { ExamFileFetch } from './examFiles';

export interface CoMediaQuestionRef {
  id: number;
  has_audio: boolean;
  has_image: boolean;
}

interface MediaTask {
  key: string;
  url: string;
  mime?: string;
  qIdx: number; // -1 for intro audio
}

const MAX_SESSION_BLOBS = 90;
const RETRY_DELAY_MS = 700;

interface CacheEntry {
  url: string;
}

const sessionBlobs = new Map<string, CacheEntry>();
let activeTokenSig = '';

function getTokenSig(token: string | null): string {
  if (!token) return 'anon';
  return token.length > 24 ? token.slice(-24) : token;
}

function syncSessionToken(sig: string) {
  if (sig === activeTokenSig) return;
  for (const entry of sessionBlobs.values()) {
    try { URL.revokeObjectURL(entry.url); } catch { /* ignore */ }
  }
  sessionBlobs.clear();
  activeTokenSig = sig;
}

function touchSessionBlob(cacheKey: string): string | null {
  const hit = sessionBlobs.get(cacheKey);
  if (!hit) return null;
  sessionBlobs.delete(cacheKey);
  sessionBlobs.set(cacheKey, hit);
  return hit.url;
}

function storeSessionBlob(cacheKey: string, url: string) {
  const prev = sessionBlobs.get(cacheKey);
  if (prev && prev.url !== url) {
    try { URL.revokeObjectURL(prev.url); } catch { /* ignore */ }
  }
  sessionBlobs.delete(cacheKey);
  sessionBlobs.set(cacheKey, { url });
  while (sessionBlobs.size > MAX_SESSION_BLOBS) {
    const oldestKey = sessionBlobs.keys().next().value;
    if (!oldestKey) break;
    const evicted = sessionBlobs.get(oldestKey);
    sessionBlobs.delete(oldestKey);
    if (evicted) {
      try { URL.revokeObjectURL(evicted.url); } catch { /* ignore */ }
    }
  }
}

function adaptiveConcurrency(): number {
  try {
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
    if (nav.connection?.saveData) return 2;
  } catch { /* ignore */ }
  return 5;
}

function buildPriorityOrder(tasks: MediaTask[], focusIndex: number): MediaTask[] {
  if (tasks.length <= 1) return tasks;
  const rank = (t: MediaTask): [number, number] => {
    if (focusIndex < 0) {
      if (t.key === 'intro') return [0, 0];
      if (t.qIdx >= 0 && t.qIdx < 3) return [1, t.qIdx];
      return [2, t.qIdx];
    }
    if (t.qIdx === focusIndex) return [0, 0];
    const totalQ = tasks.reduce((m, x) => Math.max(m, x.qIdx + 1), 1);
    if (t.qIdx >= 0) {
      const dist = (t.qIdx - focusIndex + totalQ) % totalQ;
      if (dist > 0 && dist <= 6) return [1, dist];
      return [2, dist];
    }
    return [3, 0]; // intro lowest priority once exam started
  };
  return [...tasks].sort((a, b) => {
    const ra = rank(a);
    const rb = rank(b);
    if (ra[0] !== rb[0]) return ra[0] - rb[0];
    return ra[1] - rb[1];
  });
}

export interface UseCoMediaOptions {
  seriesId: number;
  introFileId?: number | null;
  questions: CoMediaQuestionRef[];
  active: boolean;
  /** `-1` during briefing/results (prioritizes intro + first 3 questions); `0..N-1` during exam or expanded review. */
  focusIndex: number;
  token: string | null;
  apiBase: string;
  /** A host that signs its learners in another way fetches the files itself (see examFiles). */
  fetcher?: ExamFileFetch | null;
}

export interface CoMediaState {
  urls: Record<string, string>;
  failed: Record<string, boolean>;
  loading: Record<string, boolean>;
  loadNow: (key: string) => Promise<string>;
  readyToStart: boolean;
  initialDone: number;
  initialTotal: number;
  done: number;
  total: number;
}

export function useCoMedia({
  seriesId,
  introFileId,
  questions,
  active,
  focusIndex,
  token,
  apiBase,
  fetcher,
}: UseCoMediaOptions): CoMediaState {
  const tokenSig = getTokenSig(token);
  syncSessionToken(tokenSig);

  const tasks = useMemo<MediaTask[]>(() => {
    if (!questions.length && !introFileId) return [];
    const list: MediaTask[] = [];
    if (introFileId) {
      list.push({ key: 'intro', url: `/tcf/student/co/series/${seriesId}/intro-audio`, mime: 'audio/mpeg', qIdx: -1 });
    }
    questions.forEach((q, idx) => {
      if (q.has_audio) {
        list.push({ key: `a${q.id}`, url: `/tcf/student/co/questions/${q.id}/audio`, mime: 'audio/mpeg', qIdx: idx });
      }
      if (q.has_image) {
        list.push({ key: `i${q.id}`, url: `/tcf/student/co/questions/${q.id}/image`, qIdx: idx });
      }
    });
    return list;
  }, [seriesId, introFileId, questions]);

  const taskByKey = useMemo(() => new Map(tasks.map(t => [t.key, t])), [tasks]);

  // Seed initial state immediately from any warm session LRU blobs.
  const [urls, setUrls] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    tasks.forEach(t => {
      const hit = touchSessionBlob(`${tokenSig}:${t.url}`);
      if (hit) initial[t.key] = hit;
    });
    return initial;
  });
  const [failed, setFailed] = useState<Record<string, boolean>>({});
  const [loading, setLoading] = useState<Record<string, boolean>>({});

  const urlsRef = useRef(urls);
  urlsRef.current = urls;
  const focusRef = useRef(focusIndex);
  focusRef.current = focusIndex;
  const inflightRef = useRef(new Map<string, Promise<string>>());
  const abortRef = useRef<AbortController | null>(null);

  // Re-sync cached blobs whenever task list or token changes.
  useEffect(() => {
    const hitMap: Record<string, string> = {};
    tasks.forEach(t => {
      const hit = touchSessionBlob(`${tokenSig}:${t.url}`);
      if (hit) hitMap[t.key] = hit;
    });
    setUrls(hitMap);
    setFailed({});
    setLoading({});
    inflightRef.current.clear();
  }, [tasks, tokenSig]);

  const fetchTask = useCallback((task: MediaTask, force = false): Promise<string> => {
    const cacheKey = `${tokenSig}:${task.url}`;
    if (!force) {
      const cached = touchSessionBlob(cacheKey);
      if (cached) {
        setUrls(prev => (prev[task.key] === cached ? prev : { ...prev, [task.key]: cached }));
        return Promise.resolve(cached);
      }
    }
    const running = inflightRef.current.get(task.key);
    if (running) return running;

    const controller = abortRef.current;
    const signal = controller?.signal;

    setLoading(prev => (prev[task.key] ? prev : { ...prev, [task.key]: true }));
    setFailed(prev => (prev[task.key] ? { ...prev, [task.key]: false } : prev));

    const job = (async () => {
      for (let attempt = 0; attempt < 2; attempt++) {
        if (signal?.aborted) return '';
        try {
          const headers: Record<string, string> = {};
          if (token) headers.Authorization = `Bearer ${token}`;
          const res = fetcher ? await fetcher(task.url, { signal }) : await fetch(`${apiBase}${task.url}`, { headers, signal });
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          const arr = await res.arrayBuffer();
          if (signal?.aborted) return '';
          const mime = task.mime || res.headers.get('content-type')?.split(';')[0]?.trim() || undefined;
          const blob = new Blob([arr], mime ? { type: mime } : undefined);
          const objectUrl = URL.createObjectURL(blob);
          storeSessionBlob(cacheKey, objectUrl);
          setUrls(prev => ({ ...prev, [task.key]: objectUrl }));
          setFailed(prev => (prev[task.key] ? { ...prev, [task.key]: false } : prev));
          return objectUrl;
        } catch (err) {
          if ((err as Error)?.name === 'AbortError' || signal?.aborted) return '';
          if (attempt === 0) {
            await new Promise(r => setTimeout(r, RETRY_DELAY_MS));
            continue;
          }
          setFailed(prev => ({ ...prev, [task.key]: true }));
          return '';
        }
      }
      return '';
    })().finally(() => {
      inflightRef.current.delete(task.key);
      setLoading(prev => {
        if (!prev[task.key]) return prev;
        const next = { ...prev };
        delete next[task.key];
        return next;
      });
    });

    inflightRef.current.set(task.key, job);
    return job;
  }, [apiBase, token, tokenSig, fetcher]);

  const loadNow = useCallback((key: string): Promise<string> => {
    const task = taskByKey.get(key);
    if (!task) return Promise.resolve('');
    return fetchTask(task, true);
  }, [taskByKey, fetchTask]);

  // Preload coordinator: adaptive worker pool that dynamically picks the highest-priority remaining item.
  useEffect(() => {
    const controller = new AbortController();
    abortRef.current = controller;
    if (!active || tasks.length === 0) {
      return () => { controller.abort(); };
    }

    const attempted = new Set<string>();
    const pickNext = (): MediaTask | null => {
      const ordered = buildPriorityOrder(tasks, focusRef.current);
      for (const t of ordered) {
        if (urlsRef.current[t.key]) continue;
        if (inflightRef.current.has(t.key)) continue;
        if (attempted.has(t.key)) continue;
        return t;
      }
      return null;
    };

    const workerCount = Math.min(adaptiveConcurrency(), tasks.length);
    const worker = async () => {
      while (!controller.signal.aborted) {
        const nextTask = pickNext();
        if (!nextTask) break;
        attempted.add(nextTask.key);
        await fetchTask(nextTask, false);
      }
    };

    void Promise.all(Array.from({ length: workerCount }, worker));
    return () => {
      controller.abort();
    };
  }, [active, tasks, fetchTask]);

  // Immediately prioritize focused question items whenever focusIndex shifts.
  useEffect(() => {
    if (!active || focusIndex < 0) return;
    const focused = tasks.filter(t => t.qIdx === focusIndex && !urlsRef.current[t.key] && !inflightRef.current.has(t.key));
    focused.forEach(t => { void fetchTask(t, false); });
  }, [active, focusIndex, tasks, fetchTask]);

  const initialKeys = useMemo(
    () => tasks.filter(t => t.key === 'intro' || (t.qIdx >= 0 && t.qIdx < 3)).map(t => t.key),
    [tasks],
  );
  const initialTotal = initialKeys.length;
  const initialDone = initialKeys.filter(k => !!urls[k]).length;
  const readyToStart = initialTotal === 0 || initialDone >= initialTotal;
  const total = tasks.length;
  const done = tasks.filter(t => !!urls[t.key]).length;

  return { urls, failed, loading, loadNow, readyToStart, initialDone, initialTotal, done, total };
}
