// "Invite friends": the learner's personal link, ways to share it, and how
// many friends joined. Rewards are granted by the server once a friend
// qualifies (backend/services/learnReferrals.js).
import { useEffect, useState } from 'react';
import { CheckOutlined, CopyOutlined, GiftOutlined, MailOutlined, WhatsAppOutlined } from '@ant-design/icons';
import type { Lang } from '../types';
import { getReferral, type ReferralInfo } from './api';
import { habitsCopy } from './copy';
import './habits.css';

export function InviteCard({ lang }: { lang: Lang }) {
  const t = habitsCopy(lang).invite;
  const [info, setInfo] = useState<ReferralInfo | null>(null);
  const [failed, setFailed] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let alive = true;
    getReferral().then(r => { if (alive) setInfo(r); }).catch(() => { if (alive) setFailed(true); });
    return () => { alive = false; };
  }, []);

  if (failed) return null;
  const link = info?.link ?? '';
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
          <p className="hb-sub">{info.mode === 'premium' ? t.text(info.rewardDays) : t.textFree(info.rewardDays)}</p>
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
          {info.bankedDays > 0 && <p className="hb-invite-stats" style={{ color: '#0f7a52', fontWeight: 700 }}>{t.banked(info.bankedDays)}</p>}
        </>
      )}
    </section>
  );
}
