// Runs once in the learning space: the installable app, an invitation code
// brought by a friend's link (?ref=…, with its banner until the account
// exists), the learner's time zone for reminders, and the welcome flow for a
// brand-new account.
import { useCallback, useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { accountPath } from '../account/paths';
import { useSyncStatus } from '../account/progressSync';
import { useAccount } from '../account/store';
import { habitPath, hubPath, progressPath } from '../paths';
import { countInviteVisit } from '../points/api';
import { InviteBanner } from '../points/InviteBanner';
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

type SavedRef = { code: string; at: number; welcome?: number; closed?: boolean };
function readRef(): SavedRef | null {
  try {
    const v = JSON.parse(store.get(REF_KEY) || 'null') as SavedRef | null;
    return v && typeof v.code === 'string' && REF_RE.test(v.code) && Date.now() - (v.at ?? 0) < 30 * DAY ? v : null;
  } catch { return null; }
}

export function HabitsBoot({ lang }: { lang: Lang }) {
  const { search, pathname } = useLocation();
  const navigate = useNavigate();
  const account = useAccount();
  const p = useProgress();
  const sync = useSyncStatus();
  const user = account.user;

  useEffect(() => { startPwa(); }, []);

  // A friend's link: keep the code (30 days) until an account claims it, and
  // count the opening once per browser session (the server counts once a day).
  const [invite, setInvite] = useState<SavedRef | null>(null);
  useEffect(() => {
    let code = '';
    try { code = (new URLSearchParams(search).get('ref') || '').toUpperCase(); } catch { /* ignore */ }
    if (REF_RE.test(code)) {
      const prev = readRef();
      const entry: SavedRef = prev?.code === code ? { ...prev, at: Date.now() } : { code, at: Date.now() };
      store.set(REF_KEY, JSON.stringify(entry));
      const seenKey = `lfwn-ref-visit:${code}`;
      let seen = false;
      try { seen = sessionStorage.getItem(seenKey) === '1'; sessionStorage.setItem(seenKey, '1'); } catch { /* private window */ }
      if (!seen) {
        countInviteVisit(code).then(r => {
          const cur = readRef();
          if (cur?.code !== code) return;
          const next = { ...cur, welcome: Number(r.welcome) || 0 };
          store.set(REF_KEY, JSON.stringify(next));
          setInvite(next);
        }).catch(() => { /* offline: the banner simply shows no amount */ });
      }
    }
    setInvite(readRef());
  }, [search]);
  const closeInvite = useCallback(() => {
    const cur = readRef();
    if (cur) store.set(REF_KEY, JSON.stringify({ ...cur, closed: true }));
    setInvite(null);
  }, []);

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
    claimReferral(saved.code).catch(() => { /* not eligible: nothing to do */ }).finally(() => { store.del(REF_KEY); setInvite(null); });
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

  if (!invite || invite.closed || account.status === 'unknown' || account.user || account.portalUser) return null;
  return <InviteBanner lang={lang} welcome={invite.welcome ?? 0} onSignUpPage={pathname === accountPath('signUp', lang)} onClose={closeInvite} />;
}
