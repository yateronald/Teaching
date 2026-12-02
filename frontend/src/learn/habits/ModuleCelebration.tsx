// Shown once when a module of the study path is complete (every activity done
// and its quiz passed): what the learner can now do, the next step, a live
// class with a native teacher, and sharing.
import { useEffect, useMemo, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { ArrowRightOutlined, CloseOutlined, CustomerServiceOutlined, ShareAltOutlined, TrophyFilled } from '@ant-design/icons';
import { AUTOSTART } from '../paths';
import type { Lang } from '../types';
import { habitsCopy } from './copy';
import './habits.css';

const COLORS = ['#1b4d9b', '#a83342', '#d49a2a', '#0f7a52', '#183961'];

interface Props {
  lang: Lang;
  moduleIndex: number;
  moduleTitle: string;
  theme: string;
  steps: number;
  next?: { to: string; autostart?: boolean; title: string } | null;
  finalHref?: string | null;
  onClose: () => void;
  onDemo: () => void;
}

export function ModuleCelebration({ lang, moduleIndex, moduleTitle, theme, steps, next, finalHref, onClose, onDemo }: Props) {
  const t = habitsCopy(lang).celebrate;
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const confetti = useMemo(() => Array.from({ length: 26 }, (_, i) => ({
    left: `${(i * 37) % 100}%`,
    delay: `${(i % 9) * 0.08}s`,
    color: COLORS[i % COLORS.length],
  })), []);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const share = async () => {
    const url = typeof window !== 'undefined' ? `${window.location.origin}${lang === 'fr' ? '/fr/apprendre/' : '/learn/'}` : '';
    const text = `${t.kicker(moduleIndex)}: ${moduleTitle}`;
    try {
      if (navigator.share) { await navigator.share({ title: text, text, url }); return; }
      await navigator.clipboard?.writeText(`${text} ${url}`);
    } catch { /* the learner closed the share sheet */ }
  };

  return createPortal(
    <div className="lp lx hb-modal-scrim" role="presentation" onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="hb-celebrate" role="dialog" aria-modal="true" aria-labelledby="hb-cel-h">
        <div className="hb-confetti" aria-hidden>
          {confetti.map((c, i) => <i key={i} style={{ left: c.left, animationDelay: c.delay, background: c.color }} />)}
        </div>
        <button ref={closeRef} type="button" className="hb-icon-btn hb-close" onClick={onClose} aria-label={t.close}><CloseOutlined /></button>
        <div className="hb-medal" aria-hidden><TrophyFilled /></div>
        <span className="hb-kicker">{t.kicker(moduleIndex)}</span>
        <h2 id="hb-cel-h">{t.title}</h2>
        <p className="hb-sub" style={{ marginTop: 0 }}>{moduleTitle} · {t.stats(steps)}</p>
        <div className="hb-cando-box"><strong>{t.canDo}</strong>{theme}</div>
        {finalHref && <p className="hb-sub">{t.pathDone}</p>}
        <div className="hb-celebrate-actions">
          {finalHref ? (
            <Link to={finalHref} className="hb-btn hb-btn-red" onClick={onClose}>{t.finalExam} <ArrowRightOutlined aria-hidden /></Link>
          ) : next ? (
            <Link to={next.to} state={next.autostart ? AUTOSTART : undefined} className="hb-btn hb-btn-red" onClick={onClose}>
              {t.next}: {next.title} <ArrowRightOutlined aria-hidden />
            </Link>
          ) : null}
          <button type="button" className="hb-btn hb-btn-ghost" onClick={() => { onClose(); onDemo(); }}>
            <CustomerServiceOutlined aria-hidden /> {t.teacher}
          </button>
          <button type="button" className="hb-link" onClick={() => { void share(); }}><ShareAltOutlined aria-hidden /> {t.share}</button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
