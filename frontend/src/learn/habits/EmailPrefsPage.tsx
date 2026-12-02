// /learn/email-preferences/: the learning emails a learner receives (streak
// reminders, weekly report). Opened from an email (?t=… signed link, no
// sign-in needed) or from the account while signed in.
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LoadingOutlined, MailOutlined } from '@ant-design/icons';
import { ACCOUNT_COPY } from '../account/copy';
import { accountPath } from '../account/paths';
import { useAccount } from '../account/store';
import { habitPath, hubPath } from '../paths';
import { Crumbs, LearnShell, useMounted } from '../shell';
import { UI } from '../ui';
import type { Lang } from '../types';
import { browserTimeZone, getPrefsByToken, getReminderPrefs, saveReminderPrefs, savePrefsByToken } from './api';
import { habitsCopy } from './copy';
import './habits.css';

const TOKEN_RE = /^\d{1,10}\.[A-Za-z0-9_-]{16,64}$/;

export default function EmailPrefsPage({ lang }: { lang: Lang }) {
  const t = habitsCopy(lang).emails;
  const account = useAccount();
  const mounted = useMounted();
  const { search, pathname } = useLocation();
  const token = (() => {
    try { const v = new URLSearchParams(search).get('t') || ''; return TOKEN_RE.test(v) ? v : ''; } catch { return ''; }
  })();
  const signedIn = mounted && account.status !== 'unknown' && !!account.user;
  const [state, setState] = useState<'loading' | 'ready' | 'invalid' | 'signin'>('loading');
  const [reminders, setReminders] = useState(true);
  const [weekly, setWeekly] = useState(true);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  useEffect(() => {
    if (!mounted || account.status === 'unknown') return;
    let alive = true;
    const load = token ? getPrefsByToken(token) : signedIn ? getReminderPrefs() : null;
    if (!load) { setState(token ? 'invalid' : 'signin'); return; }
    load.then(p => { if (!alive) return; setReminders(p.reminders); setWeekly(p.weekly); setState('ready'); })
      .catch(() => { if (alive) setState(token ? 'invalid' : 'signin'); });
    return () => { alive = false; };
  }, [mounted, account.status, signedIn, token]);

  const save = async (next: { reminders: boolean; weekly: boolean }) => {
    setBusy(true);
    setMsg(null);
    try {
      if (token) await savePrefsByToken(token, next);
      else await saveReminderPrefs({ ...next, tz: browserTimeZone() });
      setReminders(next.reminders);
      setWeekly(next.weekly);
      setMsg({ ok: true, text: t.saved });
    } catch {
      setMsg({ ok: false, text: t.error });
    } finally {
      setBusy(false);
    }
  };

  return (
    <LearnShell
      lang={lang}
      alternates={{ en: habitPath('emails', 'en'), fr: habitPath('emails', 'fr') }}
      seo={{ title: t.metaTitle, description: t.sub, path: habitPath('emails', lang), noindex: true }}
    >
      <section className="hb-page">
        <div className="lp-wrap hb-prefs">
          <div className="hb-page-head">
            <Crumbs lang={lang} items={[[UI[lang].learnHome, hubPath(lang)], [t.crumb]]} />
            <h1><MailOutlined aria-hidden /> {t.title}</h1>
            <p>{t.sub}</p>
          </div>
          <div className="hb-card">
            {state === 'loading' && <p className="hb-sub" role="status"><LoadingOutlined /> {t.loading}</p>}
            {state === 'invalid' && (
              <>
                <p className="hb-msg is-err" style={{ marginTop: 0 }}>{t.invalid}</p>
                <Link to={accountPath('signIn', lang, habitPath('emails', lang))} className="hb-btn hb-btn-primary" style={{ marginTop: 10 }}>{ACCOUNT_COPY[lang].signIn}</Link>
              </>
            )}
            {state === 'signin' && (
              <Link to={accountPath('signIn', lang, pathname)} className="hb-btn hb-btn-primary">{ACCOUNT_COPY[lang].signIn}</Link>
            )}
            {state === 'ready' && (
              <form onSubmit={e => { e.preventDefault(); void save({ reminders, weekly }); }}>
                <div className="hb-pref">
                  <div><strong>{t.reminders}</strong><span>{t.remindersSub}</span></div>
                  <label className="hb-switch"><input type="checkbox" checked={reminders} onChange={e => setReminders(e.target.checked)} aria-label={t.reminders} /><i /></label>
                </div>
                <div className="hb-pref">
                  <div><strong>{t.weekly}</strong><span>{t.weeklySub}</span></div>
                  <label className="hb-switch"><input type="checkbox" checked={weekly} onChange={e => setWeekly(e.target.checked)} aria-label={t.weekly} /><i /></label>
                </div>
                <div className="hb-share" style={{ marginTop: 14 }}>
                  <button type="submit" className="hb-btn hb-btn-primary" disabled={busy}>{busy ? <LoadingOutlined /> : null} {t.save}</button>
                  <button type="button" className="hb-link" disabled={busy} onClick={() => { void save({ reminders: false, weekly: false }); }}>{t.offAll}</button>
                </div>
                {msg && <p className={`hb-msg ${msg.ok ? 'is-ok' : 'is-err'}`} role="status">{msg.text}</p>}
              </form>
            )}
          </div>
        </div>
      </section>
    </LearnShell>
  );
}
