// The points badge at the top of every page (signed-in website accounts):
// balance at a glance, a "+N" once when new points arrived, one click to
// "My points". Kept tiny: it ships with the landing page header.
import { useEffect, useId, useState } from 'react';
import { Link } from 'react-router-dom';
import { habitPath } from '../memberPaths';
import type { Lang } from '../types';
import { lastSeenBalance, markSeenBalance, usePoints } from './store';
import './pill.css';

const LABEL = {
  en: { aria: (n: string, hold: string) => `${n} points${hold ? `, ${hold} on hold` : ''}. Open my points`, points: 'points' },
  fr: { aria: (n: string, hold: string) => `${n} points${hold ? `, ${hold} en attente` : ''}. Ouvrir mes points`, points: 'points' },
} as const;

const full = (lang: Lang, n: number) => Math.round(n).toLocaleString(lang === 'fr' ? 'fr-CA' : 'en-CA');
/** 12 400 → "12.4k" so the badge stays narrow on phones. */
const short = (lang: Lang, n: number) => {
  if (Math.abs(n) < 10000) return full(lang, n);
  const k = Math.round(n / 100) / 10;
  return `${k.toLocaleString(lang === 'fr' ? 'fr-CA' : 'en-CA')}k`;
};

/** The coin of the program (gold disc with a star), shared by the badge and the page. */
export function PointsCoin({ size = 18, className = '' }: { size?: number; className?: string }) {
  const id = `pts-coin-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  return (
    <svg className={`pts-coin ${className}`} width={size} height={size} viewBox="0 0 24 24" aria-hidden focusable="false">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f6d27a" />
          <stop offset="0.55" stopColor="#d49a2a" />
          <stop offset="1" stopColor="#a86e00" />
        </linearGradient>
      </defs>
      <circle cx="12" cy="12" r="11" fill={`url(#${id})`} />
      <circle cx="12" cy="12" r="8.2" fill="none" stroke="#fff4d6" strokeOpacity="0.7" strokeWidth="1.1" />
      <path d="M12 6.6l1.62 3.3 3.64.53-2.63 2.57.62 3.62L12 14.9l-3.25 1.72.62-3.62-2.63-2.57 3.64-.53z" fill="#fffaf0" />
    </svg>
  );
}

export function PointsPill({ lang, userId, variant = 'header' }: { lang: Lang; userId: number; variant?: 'header' | 'academy' }) {
  const s = usePoints(userId);
  const [gain, setGain] = useState(0);
  const enabled = !!s?.enabled;
  const balance = s?.balance ?? 0;

  // New points since the last visit of "My points": shown once as "+N".
  useEffect(() => {
    if (!enabled) return;
    const seen = lastSeenBalance(userId);
    if (seen === null || balance < seen) { markSeenBalance(userId, balance); setGain(0); return; }
    setGain(balance - seen);
  }, [enabled, balance, userId]);

  if (!s || !enabled) return null;
  const t = LABEL[lang];
  const hold = s.pending > 0 ? full(lang, s.pending) : '';
  return (
    <Link
      to={habitPath('points', lang)}
      className={`pts-pill is-${variant}${gain > 0 ? ' has-gain' : ''}`}
      aria-label={t.aria(full(lang, balance), hold)}
      title={t.aria(full(lang, balance), hold).replace(/\. .*$/, '')}
    >
      <PointsCoin size={20} />
      <span className="pts-pill-n">{short(lang, balance)}</span>
      <span className="pts-pill-unit">{t.points}</span>
      {gain > 0 && <span className="pts-pill-gain" aria-hidden>+{short(lang, gain)}</span>}
    </Link>
  );
}
