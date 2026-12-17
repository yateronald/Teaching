import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { StarFilled } from '@ant-design/icons';
import { locale } from '../../locale/core';
import { resolveUserBadge } from '../account/identity';
import { useAccount } from '../account/store';
import { onXpEarned } from '../progress';
import type { Lang } from '../types';
import { PointsCoin } from './PointsPill';
import { loadPoints, usePoints } from './store';
import './rewardFlash.css';

const copy = {
  en: { one: 'point', many: 'points', bonus: 'Lesson bonus', keep: 'Keep it up!', earned: 'Added to your balance' },
  fr: { one: 'point', many: 'points', bonus: 'Bonus de leçon', keep: 'Continuez comme ça !', earned: 'Ajouté à votre solde' },
  hi: { one: 'पॉइंट', many: 'पॉइंट', bonus: 'पाठ का बोनस', keep: 'ऐसे ही आगे बढ़ते रहें!', earned: 'आपके खाते में जुड़ गए' },
  pa: { one: 'ਪੁਆਇੰਟ', many: 'ਪੁਆਇੰਟ', bonus: 'ਪਾਠ ਦਾ ਬੋਨਸ', keep: 'ਇਸੇ ਤਰ੍ਹਾਂ ਅੱਗੇ ਵਧਦੇ ਰਹੋ!', earned: 'ਤੁਹਾਡੇ ਖਾਤੇ ਵਿੱਚ ਜੁੜ ਗਏ' },
};

type Gain = { xp: number; points: number; bonus: boolean; id: number };

export function RewardFlash({ lang }: { lang: Lang }) {
  const account = useAccount();
  if (!account.user) return null;
  const variant = resolveUserBadge(account, lang)?.variant;
  const wallet = variant !== 'staff' && variant !== 'portal';
  return <LearnerFlash key={account.user.id} lang={lang} walletId={wallet ? account.user.id : null} />;
}

function LearnerFlash({ lang, walletId }: { lang: Lang; walletId: number | null }) {
  const summary = usePoints(walletId);
  const previous = useRef<number | null>(null);
  const [gain, setGain] = useState<Gain | null>(null);
  const show = useCallback((xp: number, points: number, bonus = false) => {
    if (document.hidden) return;
    // Rapid reviews share one notice. Wallet points and lesson XP never mix.
    setGain(old => ({
      xp: (old?.xp ?? 0) + xp, points: (old?.points ?? 0) + points,
      bonus: bonus && !old?.xp, id: (old?.id ?? 0) + 1,
    }));
  }, []);

  useEffect(() => onXpEarned((xp, bonus) => show(xp, 0, bonus)), [show]);
  useEffect(() => {
    if (!gain) return;
    const timer = window.setTimeout(() => setGain(null), 3100);
    return () => window.clearTimeout(timer);
  }, [gain]);

  useEffect(() => {
    if (!walletId) return;
    const refresh = () => {
      if (!document.hidden) void loadPoints(walletId, { force: true });
    };
    window.addEventListener('lfwn:points-changed', refresh);
    document.addEventListener('visibilitychange', refresh);
    // A different API worker may have processed this account's rewards.
    const poll = window.setInterval(() => {
      if (!document.hidden) void loadPoints(walletId);
    }, 120000);
    return () => {
      window.removeEventListener('lfwn:points-changed', refresh);
      document.removeEventListener('visibilitychange', refresh);
      window.clearInterval(poll);
    };
  }, [walletId]);

  useEffect(() => {
    const total = summary?.earned;
    if (!walletId || !summary?.enabled || total == null || !Number.isSafeInteger(total) || document.hidden) return;
    // Lifetime credits exclude pending rewards and refunds. Spending points
    // cannot hide a new award or cause the next visit to repeat it.
    const key = 'lfwn-earned:' + walletId;
    let seen = previous.current;
    try {
      const raw = localStorage.getItem(key);
      if (raw !== null && /^\d+$/.test(raw)) seen = Math.max(seen ?? 0, Number(raw));
      // Another tab can already have observed a more recent total.
      if (seen === null || total > seen) localStorage.setItem(key, String(total));
    } catch { /* Keep the in-memory baseline when storage is blocked. */ }
    previous.current = Math.max(total, seen ?? 0);
    if (seen !== null && total > seen) show(0, total - seen);
  }, [walletId, summary, show]);

  const language = lang === 'fr' ? 'fr' : locale();
  const t = copy[language];
  const format = (n: number) => n.toLocaleString(language);
  return createPortal(
    <div className="reward-live" role="status" aria-live="polite" aria-atomic="true" lang={language}>
      {gain && (
        <div className="reward-flash" key={gain.id}>
          <span className="reward-medal" aria-hidden="true">
            {gain.points ? <PointsCoin size={38} /> : <StarFilled />}
            <i /><i /><i />
          </span>
          <div>
            <strong>
              {gain.points > 0 && `+${format(gain.points)} ${gain.points === 1 ? t.one : t.many}`}
              {gain.points > 0 && gain.xp > 0 && '  ·  '}
              {gain.xp > 0 && `+${format(gain.xp)} XP`}
            </strong>
            <span>{gain.points ? (gain.xp ? t.keep : t.earned) : gain.bonus ? t.bonus : t.keep}</span>
          </div>
        </div>
      )}
    </div>, document.body,
  );
}
