// What every exam room has: the bar with the title and the clock, the stage, the foot, and
// the way out. The answers are only in the page: leaving asks first.
import { useEffect, useRef, type ReactNode } from 'react';
import { ClockCircleOutlined, CloseOutlined } from '@ant-design/icons';
import { useStudyClock } from '../../habits/useStudyClock';
import type { Lang } from '../../types';
import { SERIES_COPY } from './copy';
import { clockText } from './names';

interface Props {
  title: string;
  lang: Lang;
  /** « 12 / 40 » and the bar under it. */
  at?: number;
  of?: number;
  /** Seconds left. */
  left?: number;
  low?: number;
  /** Changes when the screen changes: the stage goes back to its top. */
  step: string | number;
  wide?: boolean;
  onExit: () => void;
  foot: ReactNode;
  children: ReactNode;
}

export function Room({ title, lang, at, of, left, low = 60, step, wide, onExit, foot, children }: Props) {
  const c = SERIES_COPY[lang];
  useStudyClock();
  const stage = useRef<HTMLElement>(null);
  useEffect(() => { stage.current?.scrollTo({ top: 0 }); }, [step]);
  useEffect(() => {
    const ask = (e: BeforeUnloadEvent) => { e.preventDefault(); };
    window.addEventListener('beforeunload', ask);
    return () => window.removeEventListener('beforeunload', ask);
  }, []);
  return (
    <div className={`lx-player dr-player sx-room${wide ? ' is-wide' : ''}`} role="dialog" aria-modal="true" aria-label={title}>
      <header className="lx-ptop-bar">
        <div className="lx-ptop">
          <button type="button" className="lx-icon-btn" onClick={() => { if (window.confirm(c.leaveConfirm)) onExit(); }} aria-label={c.leave} title={c.leave}><CloseOutlined /></button>
          <div className="lx-ptop-track">
            <div className="lx-ptop-meta"><span className="lx-ptop-title">{title}</span>{of ? <span className="lx-ptop-count">{at} / {of}</span> : null}</div>
            {of ? <div className="lx-pbar"><i style={{ transform: `scaleX(${(at ?? 0) / of})` }} /></div> : null}
          </div>
          {left !== undefined && (
            <div className="lx-ptop-end">
              <p className={`dr-clock${left <= low ? ' is-low' : ''}`} aria-label={`${c.timeLeft} ${clockText(left)}`}><ClockCircleOutlined aria-hidden /> <b>{clockText(left)}</b></p>
            </div>
          )}
        </div>
      </header>
      <main ref={stage} className="lx-pstage"><div className="lx-step">{children}</div></main>
      <footer className="lx-pfoot"><div className="lx-pfoot-in">{foot}</div></footer>
    </div>
  );
}
