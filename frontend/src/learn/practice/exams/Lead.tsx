// The band that says where a recorded exam is: what to do now, the seconds left, how far the
// recording is; and the screen before it starts.
import { useState } from 'react';
import { ReloadOutlined, SoundOutlined } from '@ant-design/icons';
import { speak } from '../../audio';
import type { Lang } from '../../types';
import { SERIES_COPY } from './copy';

export function Lead({ label, left, played, stuck, onRetry, lang }: { label: string; left: number | null; played: number; stuck: boolean; onRetry: () => void; lang: Lang }) {
  const c = SERIES_COPY[lang];
  if (stuck) {
    return (
      <div className="sx-lead is-stuck" role="alert">
        <p>{c.soundStuck}</p>
        <button type="button" className="lp-btn lp-btn-ghost lp-btn-sm" onClick={onRetry}><ReloadOutlined aria-hidden /> {c.retry}</button>
      </div>
    );
  }
  return (
    <div className={`sx-lead${left === null ? ' is-playing' : ''}`}>
      <p role="status">{left === null && <SoundOutlined aria-hidden />}<span>{label}</span></p>
      {left !== null
        ? <b aria-hidden>{left}</b>
        : <span className="sx-lead-bar" aria-hidden><i style={{ transform: `scaleX(${played})` }} /></span>}
    </div>
  );
}

/** Before the first recording: headphones, a sound to test, then the learner says when. */
export function GetReady({ lang, lines, children }: { lang: Lang; lines: string[]; children?: React.ReactNode }) {
  const c = SERIES_COPY[lang];
  const [tried, setTried] = useState(false);
  return (
    <div className="lx-stage-card dr-bridge sx-ready">
      <h2 className="lx-prompt">{c.getReady}</h2>
      {lines.map(l => <p key={l}>{l}</p>)}
      {children}
      <button type="button" className="lp-btn lp-btn-ghost" onClick={() => { setTried(true); void speak('Bonjour'); }}><SoundOutlined aria-hidden /> {tried ? c.replay : c.testSound}</button>
    </div>
  );
}
