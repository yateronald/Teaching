// "Invite friends" on the dashboard: the learner's personal link, ways to
// share it, how many friends joined, the points balance and the way to
// "My points" (backend/services/learnPoints.js grants the points).
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckOutlined, CopyOutlined, GiftOutlined, MailOutlined, RightOutlined, WhatsAppOutlined } from '@ant-design/icons';
import { useAccount } from '../account/store';
import { habitPath } from '../paths';
import { inviteLinkIn } from '../points/api';
import { PointsCoin } from '../points/PointsPill';
import { usePoints } from '../points/store';
import type { Lang } from '../types';
import { getReferral, type ReferralInfo } from './api';
import { habitsCopy } from './copy';
import './habits.css';

export function InviteCard({ lang }: { lang: Lang }) {
  const t = habitsCopy(lang).invite;
  const account = useAccount();
  const points = usePoints(account.user?.id ?? null);
  const [info, setInfo] = useState<ReferralInfo | null>(null);
  const [failed, setFailed] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let alive = true;
    getReferral().then(r => { if (alive) setInfo(r); }).catch(() => { if (alive) setFailed(true); });
    return () => { alive = false; };
  }, []);

  if (failed || points?.enabled === false) return null;
  const link = info?.link ? inviteLinkIn(info.link, lang) : '';
  const message = t.message(link);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch { /* clipboard refused: the field can still be selected */ }
  };

  return (
    <section className="hb-card" aria-labelledby="hb-invite-h">
      <span className="hb-kicker"><GiftOutlined aria-hidden /> {t.kicker}</span>
      <h2 id="hb-invite-h" className="hb-h2" style={{ fontSize: 18 }}>{t.title}</h2>
      {!info ? <p className="hb-sub">{t.loading}</p> : (
        <>
          <p className="hb-sub">{t.text}</p>
          <div className="hb-invite-link">
            <input className="hb-input" readOnly value={link} aria-label={t.copy} onFocus={e => e.currentTarget.select()} />
            <button type="button" className="hb-btn hb-btn-primary hb-btn-sm" onClick={() => { void copy(); }}>
              {copied ? <CheckOutlined aria-hidden /> : <CopyOutlined aria-hidden />} {copied ? t.copied : t.copy}
            </button>
          </div>
          <div className="hb-invite-row">
            <a className="hb-btn hb-btn-ghost hb-btn-sm" href={`https://wa.me/?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer"><WhatsAppOutlined aria-hidden /> {t.whatsapp}</a>
            <a className="hb-btn hb-btn-ghost hb-btn-sm" href={`mailto:?subject=${encodeURIComponent(t.emailSubject)}&body=${encodeURIComponent(message)}`}><MailOutlined aria-hidden /> {t.email}</a>
          </div>
          <p className="hb-invite-stats">{t.stats(info.invited, info.qualified)}</p>
          <Link to={habitPath('points', lang)} className="hb-invite-points">
            <PointsCoin size={22} />
            <span>{points ? t.balance(points.balance.toLocaleString(lang === 'fr' ? 'fr-CA' : 'en-CA')) : t.open}</span>
            <small>{t.open}</small>
            <RightOutlined aria-hidden />
          </Link>
        </>
      )}
    </section>
  );
}
