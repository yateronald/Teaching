// The recording of the training and of the corrections: play, pause, go back, move in it.
import { useCallback, useEffect, useRef, useState } from 'react';
import { CaretRightFilled, LoadingOutlined, PauseOutlined, UndoOutlined } from '@ant-design/icons';
import { stop } from '../../audio';
import type { Lang } from '../../types';
import { examPlayer, soundUrl } from './api';
import { SERIES_COPY } from './copy';
import { clockText } from './names';

let owner: symbol | null = null;

export function Sound({ sound, lang, small, auto }: { sound: string; lang: Lang; small?: boolean; /** Starts by itself (the page already had a tap). */ auto?: boolean }) {
  const c = SERIES_COPY[lang];
  const me = useRef(Symbol('sound'));
  const [state, setState] = useState<'idle' | 'loading' | 'playing' | 'paused' | 'failed'>('idle');
  const [time, setTime] = useState(0);
  const [total, setTotal] = useState(0);

  const release = useCallback(() => {
    if (owner !== me.current) return;
    const el = examPlayer();
    el.pause();
    el.onended = el.ontimeupdate = el.onplay = el.onpause = el.onloadedmetadata = null;
    owner = null;
  }, []);
  // Another recording, or the page closing: this one stops.
  useEffect(() => { setState('idle'); setTime(0); setTotal(0); return release; }, [sound, release]);

  const toggle = async () => {
    const el = examPlayer();
    if (owner === me.current && state !== 'failed') {
      if (el.paused) void el.play(); else el.pause();
      return;
    }
    stop();
    el.pause();
    el.onpause?.(new Event('pause'));
    owner = me.current;
    setState('loading');
    try {
      const url = await soundUrl(sound);
      if (owner !== me.current) return;
      el.onloadedmetadata = () => setTotal(el.duration);
      el.ontimeupdate = () => setTime(el.currentTime);
      el.onplay = () => setState('playing');
      el.onpause = () => setState('paused');
      el.onended = () => { setState('paused'); el.currentTime = 0; };
      el.src = url;
      await el.play();
    } catch { if (owner === me.current) { owner = null; setState('failed'); } }
  };
  const begin = useRef(toggle);
  useEffect(() => { if (auto) void begin.current(); }, [auto]);
  const move = (s: number) => { if (owner === me.current) { examPlayer().currentTime = s; setTime(s); } };
  const playing = state === 'playing';
  return (
    <div className={`sx-sound${small ? ' is-small' : ''}`}>
      <button type="button" className="sx-sound-play" onClick={() => void toggle()} aria-label={playing ? c.pause : c.play} disabled={state === 'loading'}>
        {state === 'loading' ? <LoadingOutlined aria-hidden /> : playing ? <PauseOutlined aria-hidden /> : <CaretRightFilled aria-hidden />}
      </button>
      <input type="range" min={0} max={total || 1} step={0.1} value={Math.min(time, total || 1)} disabled={!total} aria-label={c.position} aria-valuetext={clockText(Math.floor(time))}
        style={{ '--at': `${total ? (time / total) * 100 : 0}%` } as React.CSSProperties} onChange={e => move(Number(e.target.value))} />
      <span className="sx-sound-time">{clockText(Math.floor(time))}{total ? ` / ${clockText(Math.round(total))}` : ''}</span>
      <button type="button" className="lx-icon-btn" onClick={() => move(Math.max(0, time - 5))} disabled={!total} aria-label={c.back5} title={c.back5}><UndoOutlined /></button>
      {state === 'failed' && <p role="alert">{c.soundStuck}</p>}
    </div>
  );
}
