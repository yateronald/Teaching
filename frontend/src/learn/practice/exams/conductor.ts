// What the recorded exams have in common: play a recording to its end, wait with a clock,
// stop everything when the room closes.
import { useEffect, useRef, useState } from 'react';
import { examPlayer, soundUrl } from './api';

export class Stopped extends Error {}

export interface Conductor {
  /** Plays a recording to its end. When it does not arrive, waits for `retry`. */
  play(key: string): Promise<void>;
  /** Waits, with the seconds left on screen; `skippable`: until `skip` at most. */
  wait(seconds: number, skippable?: boolean): Promise<void>;
}

/**
 * Runs a listening script once. `left`: the seconds of the present pause; `played`: how far the
 * present recording is (0 to 1); `stuck`: a recording did not arrive.
 */
export function useConductor(script: (c: Conductor) => Promise<void>, on: boolean) {
  const [left, setLeft] = useState<number | null>(null);
  const [played, setPlayed] = useState(0);
  const [stuck, setStuck] = useState(false);
  const again = useRef<(() => void) | null>(null);
  const skipped = useRef<(() => void) | null>(null);
  const run = useRef(script);
  useEffect(() => { run.current = script; });

  useEffect(() => {
    if (!on) return;
    let off = false;
    const el = examPlayer();
    const guard = () => { if (off) throw new Stopped(); };
    const once = (key: string) => new Promise<void>((done, fail) => {
      soundUrl(key).then(url => {
        if (off) { fail(new Stopped()); return; }
        el.onended = () => { setPlayed(1); done(); };
        el.onerror = () => fail(new Error('audio'));
        el.ontimeupdate = () => { if (el.duration > 0) setPlayed(el.currentTime / el.duration); };
        el.src = url;
        el.playbackRate = 1;
        el.play().catch(fail);
      }, fail);
    });
    const conductor: Conductor = {
      async play(key) {
        setLeft(null);
        setPlayed(0);
        for (;;) {
          guard();
          try { await once(key); break; } catch {
            guard();
            setStuck(true);
            await new Promise<void>(r => { again.current = r; });
            setStuck(false);
          }
        }
        guard();
      },
      async wait(seconds, skippable = false) {
        guard();
        const end = Date.now() + seconds * 1000;
        setLeft(Math.ceil(seconds));
        await new Promise<void>(r => {
          const t = window.setInterval(() => {
            const s = Math.ceil((end - Date.now()) / 1000);
            setLeft(Math.max(0, s));
            if (s <= 0 || off) finish();
          }, 200);
          const finish = () => { window.clearInterval(t); skipped.current = null; r(); };
          if (skippable) skipped.current = finish;
        });
        setLeft(null);
        guard();
      },
    };
    run.current(conductor).catch(e => { if (!(e instanceof Stopped)) throw e; });
    return () => {
      off = true;
      el.onended = el.onerror = el.ontimeupdate = null;
      el.pause();
      again.current?.();
      skipped.current?.();
    };
  }, [on]);

  return { left, played, stuck, retry: () => again.current?.(), skip: () => skipped.current?.() };
}
