import { useCallback, useEffect, useState } from 'react';
import { siteApi } from '../account/api';
import { useAccount } from '../account/store';
import { useMounted } from '../shell';
import type { StudyGoalId } from '../studyPath/types';
import type { Level } from '../types';
import { CERTIFICATES_API, type PathModulesStatus } from './model';

const MASTERY_EVENT = 'lfwn-mastery-update';
const masteryCache = new Map<string, PathModulesStatus>();

/** Broadcasts that a learner completed a module assessment so StudyRoadmap & checklists refresh. */
export function notifyMasteryUpdated() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(MASTERY_EVENT));
  }
}

export function usePathMastery(goal: StudyGoalId, level: Level) {
  const mounted = useMounted();
  const account = useAccount();
  const uid = account.user?.id ?? null;
  const cacheKey = uid ? `${uid}:${goal}:${level}` : '';

  const [status, setStatus] = useState<PathModulesStatus | null>(() => (cacheKey ? (masteryCache.get(cacheKey) ?? null) : null));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [rev, setRev] = useState(0);

  const refresh = useCallback(() => {
    setRev(n => n + 1);
  }, []);

  useEffect(() => {
    if (!mounted || account.status !== 'ready' || !uid) {
      setStatus(null);
      setLoading(false);
      setError(false);
      return;
    }

    const key = `${uid}:${goal}:${level}`;
    const cached = masteryCache.get(key) ?? null;
    if (cached) setStatus(cached);

    let active = true;
    setLoading(!cached);
    setError(false);

    siteApi<PathModulesStatus>(`${CERTIFICATES_API}/path/${goal}/${level}/modules`)
      .then(data => {
        if (!active) return;
        masteryCache.set(key, data);
        setStatus(data);
        setLoading(false);
        setError(false);
      })
      .catch(() => {
        if (!active) return;
        setLoading(false);
        if (!cached) setError(true);
      });

    return () => { active = false; };
  }, [
    mounted,
    account.status,
    uid,
    goal,
    level,
    rev,
    account.certificatesEnabled,
    account.modulePassPercent,
    account.finalPassPercent,
    account.mode,
    account.access.level,
  ]);

  useEffect(() => {
    if (typeof window === 'undefined' || !uid) return;
    const onUpdate = () => setRev(n => n + 1);
    const onFocus = () => setRev(n => n + 1);
    window.addEventListener(MASTERY_EVENT, onUpdate);
    window.addEventListener('focus', onFocus);
    return () => {
      window.removeEventListener(MASTERY_EVENT, onUpdate);
      window.removeEventListener('focus', onFocus);
    };
  }, [uid]);

  return { status, loading, error, refresh };
}
