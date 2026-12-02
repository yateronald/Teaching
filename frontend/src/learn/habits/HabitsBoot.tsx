// Runs once in the learning space: the installable app, an invitation code
// brought by a friend's link (?ref=…), the learner's time zone for reminders,
// and the welcome flow for a brand-new account.
import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useSyncStatus } from '../account/progressSync';
import { useAccount } from '../account/store';
import { habitPath, hubPath, progressPath } from '../paths';
import { useProgress } from '../progress';
import type { Lang } from '../types';
import { browserTimeZone, claimReferral, saveReminderPrefs } from './api';
import { startPwa } from './pwa';

const REF_KEY = 'lfwn-ref';
const REF_RE = /^[A-Z2-9]{8}$/;
const DAY = 24 * 60 * 60 * 1000;

const store = {
  get(k: string) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k: string, v: string) { try { localStorage.setItem(k, v); } catch { /* private window */ } },
  del(k: string) { try { localStorage.removeItem(k); } catch { /* ignore */ } },
};

export function HabitsBoot({ lang }: { lang: Lang }) {
  const { search, pathname } = useLocation();
  const navigate = useNavigate();
  const account = useAccount();
  const p = useProgress();
  const sync = useSyncStatus();
  const user = account.user;

  useEffect(() => { startPwa(); }, []);

  // A friend's link: keep the code (30 days) until an account claims it.
  useEffect(() => {
    let code = '';
    try { code = (new URLSearchParams(search).get('ref') || '').toUpperCase(); } catch { /* ignore */ }
    if (REF_RE.test(code)) store.set(REF_KEY, JSON.stringify({ code, at: Date.now() }));
  }, [search]);

  // A new account claims the code once (the server checks everything again).
  useEffect(() => {
    if (!user) return;
    const raw = store.get(REF_KEY);
    if (!raw) return;
    let saved: { code?: string; at?: number } = {};
    try { saved = JSON.parse(raw); } catch { store.del(REF_KEY); return; }
    const fresh = Date.now() - (saved.at ?? 0) < 30 * DAY;
    const newAccount = Date.now() - Date.parse(user.created_at) < 14 * DAY;
    if (!saved.code || !REF_RE.test(saved.code) || !fresh || !newAccount) { store.del(REF_KEY); return; }
    claimReferral(saved.code).catch(() => { /* not eligible: nothing to do */ }).finally(() => store.del(REF_KEY));
  }, [user]);

  // Reminders arrive at the learner's local evening: the server keeps the time zone.
  useEffect(() => {
    if (!user) return;
    const tz = browserTimeZone();
    const key = `lfwn-tz:${user.id}`;
    if (!tz || store.get(key) === tz) return;
    saveReminderPrefs({ tz }).then(() => store.set(key, tz)).catch(() => { /* retried next visit */ });
  }, [user]);

  // A brand-new account lands on its welcome flow once (from the courses' home or the dashboard).
  useEffect(() => {
    if (!user || sync.lastSyncedAt === null || p.onboarding) return;
    if (Date.now() - Date.parse(user.created_at) > 3 * DAY) return;
    const key = `lfwn-welcome:${user.id}`;
    if (store.get(key)) return;
    if (pathname !== hubPath(lang) && pathname !== progressPath(lang)) return;
    store.set(key, '1');
    navigate(habitPath('welcome', lang));
  }, [user, sync.lastSyncedAt, p.onboarding, pathname, lang, navigate]);

  return null;
}
