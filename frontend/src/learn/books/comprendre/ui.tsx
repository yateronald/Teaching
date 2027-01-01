// What the pages share: a page and its size, the French that can be heard, the voice that
// becomes ink, and the way through a series of questions.
import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type ReactNode, type RefObject } from 'react';
import { isMuted, recordingUrl } from '../../audio';
import type { Voice } from '../../types';
import { useNav } from '../inside/nav';
import { Rich } from '../inside/Text';
import { typo } from '../inside/typo';
import { canSay, hush, say, useSaying, wait } from '../inside/voice';
import { startAgain, useAnswers, useDraft, useNote } from '../store';
import { loudness, n1, voiceLines } from './art/engrave';
import type { Said } from './types';

export const cx = (...list: (string | false | undefined | null)[]) => list.filter(Boolean).join(' ');

/** A page whose text is too long for this screen is printed a little smaller, step by step; if that is not enough, it scrolls. */
function fit(el: HTMLDivElement | null) {
  if (!el || !el.clientHeight) return;
  const box = `${el.clientWidth}.${el.clientHeight}.${el.dataset.state ?? ''}`;
  if (el.dataset.box !== box) { el.dataset.box = box; el.style.fontSize = ''; }
  // (Never under 11.5 pixels: a small screen scrolls instead.)
  const least = Math.min(1, Math.max(0.8, 11.5 / parseFloat(getComputedStyle(el.parentElement!).fontSize)));
  for (let size = parseFloat(el.style.fontSize) || 1; el.scrollHeight > el.clientHeight + 1 && size - 0.02 >= least - 0.001;) { size -= 0.02; el.style.fontSize = `${size.toFixed(2)}em`; }
  el.dataset.long = el.scrollHeight > el.clientHeight + 3 ? 'yes' : 'no';
}
/** `bleed`: the picture goes to the edges of the paper. `side`: whether one listens here, or reads. `state`: what changes the length of the page. */
export function Page({ className, children, at, bleed, side, state, ex }: { /** The exercise that is played here. */ ex?: string; className?: string; children: ReactNode; at?: RefObject<HTMLDivElement | null>; bleed?: boolean; side?: 'ear' | 'eye'; state?: string }) {
  const { reduced } = useNav(), own = useRef<HTMLDivElement>(null), ref = at ?? own;
  useLayoutEffect(() => { fit(ref.current); });
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const watch = new ResizeObserver(() => fit(el));
    watch.observe(el);
    // The letters of the book may arrive after the page: it is measured once more, from the start.
    let here = true;
    void document.fonts?.ready.then(() => { if (here) { delete el.dataset.box; fit(el); } });
    return () => { here = false; watch.disconnect(); };
  }, [ref]);
  // Another question: its page is read from the top.
  useLayoutEffect(() => { ref.current?.scrollTo(0, 0); }, [ref, state]);
  return <div ref={ref} data-ex={ex} data-state={state} className={cx('eq-page', bleed && 'is-bleed', side && `is-${side}`, className, reduced && 'is-still')}>{children}</div>;
}
export const Head = ({ no, fr, en }: { no?: string; fr: string; en?: string }) => (
  <header className="eq-head">{no && <p className="eq-no">{no}</p>}<h3 lang="fr">{typo(fr)}</h3>{en && <p className="eq-lead"><Rich text={en} /></p>}</header>
);

/** « Pourquoi appelle-t-elle ? »: a pronoun is never cut from its verb at the end of a line. */
export const held = (s: string) => typo(s).replace(/(\p{L})-(?=(?:t-)?(?:il|elle|on|ils|elles|ce|je|tu|vous|nous|le|la|les|moi|toi|lui|leur|y|en)(?!\p{L}))/gu, '$1-\u2060').replace(/-t-(?!\u2060)/g, '-\u2060t-\u2060');

/* ── Listening ────────────────────────────────────────────────────────────── */

const bare = (s: string) => s.replace(/\*\*|\*|~/g, '');
const Ear = () => <svg viewBox="0 0 30 30" aria-hidden="true"><path d="M3 11H8L15 5V25L8 19H3Z" fill="currentColor" /><g fill="none" stroke="currentColor" strokeWidth="2.600" strokeLinecap="round"><path d="M19 11Q21.500 15 19 19" /><path d="M23 7.500Q28 15 23 22.500" /></g></svg>;
/** Says it. It holds to the word before it, and is never alone on a line. */
export function Say({ s }: { s: Said }) {
  const text = bare(s.fr), on = useSaying() === text;
  if (!s.v || !canSay(text, s.v)) return null;
  return <span className="eq-say-at">{'\u2060'}<button type="button" className={cx('eq-say', on && 'is-on')} onClick={() => { void say(text, s.v); }} aria-label={`Listen: ${text}`}><Ear /></button></span>;
}
/** French that can be heard, and its English under it. */
export const Fr = ({ s, en = true }: { s: Said; en?: boolean }) => <><span lang="fr" className="eq-fr"><Rich text={held(s.fr)} /><Say s={s} /></span>{en && <span className="eq-en"><Rich text={s.en} /></span>}</>;

export interface Track { text: string; voice: Voice }
/** How long a voice needs, when its recording has not said it yet. */
const guess = (text: string) => 500 + text.length * 72;
const lengths = new Map<string, number>();
async function lengthOf({ text, voice }: Track): Promise<number> {
  const key = `${voice}|${text}`;
  if (lengths.has(key)) return lengths.get(key)!;
  const url = await recordingUrl(text, voice);
  if (!url) return guess(text);
  const ms = await new Promise<number>(done => { const a = new Audio(); a.preload = 'metadata'; a.onloadedmetadata = () => done(Number.isFinite(a.duration) ? a.duration * 1000 : guess(text)); a.onerror = () => done(guess(text)); a.src = url; window.setTimeout(() => done(guess(text)), 1500); });
  lengths.set(key, ms);
  return ms;
}
export interface Player { /** There is something to hear, and the sound is on. */ can: boolean; /** Which track is being said; -1 when nothing is. */ at: number; play: () => void; stop: () => void; box: RefObject<HTMLDivElement | null> }
/** Plays the tracks one after the other. The gold goes over the wave with the voice: `--p`, from 0 to 1, on `box`. */
export function usePlayer(tracks: Track[], heard?: () => void): Player {
  const [at, setAt] = useState(-1), box = useRef<HTMLDivElement>(null), turn = useRef(0);
  const can = !isMuted() && tracks.length > 0 && tracks.every(t => canSay(t.text, t.voice));
  const paint = (p: number) => box.current?.style.setProperty('--p', p.toFixed(3));
  useEffect(() => () => { if (turn.current) { turn.current = -1; hush(); } }, []);
  const stop = () => { turn.current++; hush(); setAt(-1); paint(0); };
  const play = async () => {
    const mine = ++turn.current;
    for (const [i, t] of tracks.entries()) {
      setAt(i); paint(0);
      const ms = await lengthOf(t);
      if (turn.current !== mine) return;
      const from = performance.now();
      const step = () => { if (turn.current !== mine) return; paint(Math.min(1, (performance.now() - from) / ms)); if (performance.now() - from < ms) requestAnimationFrame(step); };
      requestAnimationFrame(step);
      await say(t.text, t.voice);
      if (turn.current !== mine) return;
      // Cut short by another button: it has not been heard.
      if (performance.now() - from < ms * 0.7) { setAt(-1); paint(0); return; }
      if (i + 1 < tracks.length) await wait(650);
      if (turn.current !== mine) return;
    }
    setAt(-1);
    heard?.();
  };
  return { can, at, play: () => { void play(); }, stop, box };
}
/** A voice, engraved. The second drawing, in gold, is uncovered by `--p`. */
export function Wave({ text, wide = 320, high = 64, lines = 4 }: { text: string; wide?: number; high?: number; lines?: number }) {
  const d = useMemo(() => voiceLines(loudness(text, Math.max(12, Math.min(Math.round(wide / 6.4), Math.round(text.length / 1.4)))), wide, high / 2, high / 2 - 2, lines), [text, wide, high, lines]);
  const draw = (gold: boolean) => <svg viewBox={`0 0 ${wide} ${high}`} preserveAspectRatio="none" className={gold ? 'is-gold' : ''} aria-hidden="true"><path d={d} fill="none" stroke="currentColor" strokeWidth={gold ? 1.1 : 0.8} vectorEffect="non-scaling-stroke" /></svg>;
  return <span className="eq-wave">{draw(false)}{draw(true)}</span>;
}
/** A recording that one hears as often as one likes. */
export const Listen = ({ player: x, text, open }: { player: Player; text: string; open?: boolean }) => <div className={cx('eq-player', open && 'is-open')} ref={x.box}><div className="eq-band"><Coin on={x.at >= 0} onClick={x.at >= 0 ? x.stop : x.play} disabled={!x.can} label={x.at >= 0 ? 'Stop' : 'Listen'} /><Wave text={text} wide={320} high={56} /></div>{!x.can && <p className="eq-player-note"><span>No sound here for the moment.</span></p>}</div>;
/** The gold button of the player, engraved like a coin. */
const COIN = Array.from({ length: 36 }, (_, i) => { const a = (i / 36) * 2 * Math.PI; return `M${n1(43 * Math.cos(a))} ${n1(43 * Math.sin(a))}L${n1(47.5 * Math.cos(a))} ${n1(47.5 * Math.sin(a))}`; }).join('');
export function Coin({ on, onClick, label, disabled }: { on: boolean; onClick: () => void; label: string; disabled?: boolean }) {
  return (
    <button type="button" className={cx('eq-coin', on && 'is-on')} onClick={onClick} aria-label={label} disabled={disabled}>
      <svg viewBox="-50 -50 100 100" aria-hidden="true"><circle r="49" className="eq-coin-rim" /><path d={COIN} /><circle r="40" className="eq-coin-face" />{on ? <path d="M-14 -16H-4V16H-14ZM4 -16H14V16H4Z" className="eq-coin-sign" /> : <path d="M-11 -19L20 0L-11 19Z" className="eq-coin-sign" />}</svg>
    </button>
  );
}

/** For who wants it: every recording as often as one likes, before the answer too. Kept with the book. */
export const useAgain = (): [boolean, () => void] => { const [v, set] = useNote('again'); return [!!v, () => set(v ? '' : '1')]; };
export function Again() {
  const [on, turn] = useAgain();
  return <label className="eq-again"><input type="checkbox" checked={on} onChange={turn} /><span>Let me listen again before I answer</span></label>;
}

/* ── A series of questions ────────────────────────────────────────────────── */

export interface Series {
  /** The question on the page; `total` for the result. */
  at: number; total: number; go: (i: number) => void;
  /** 'right', 'help', or nothing yet. */
  given: (i: number) => string | undefined;
  /** What was chosen. */
  picked: (i: number) => number;
  right: number; done: number;
  /** Before an answer is kept: the page stays on this question, with its correction. */
  stay: () => void;
  /** The next question without an answer; -1 when there is none. */
  next: number;
}
export function useSeries(id: string, total: number): Series {
  const a = useAnswers(id), first = Array.from({ length: total }, (_, i) => i).findIndex(i => a[i] === undefined);
  const [at, setAt] = useDraft(`${id}/at`, String(first < 0 ? total : first)), now = Number(at);
  const open = Array.from({ length: total }, (_, k) => (now + 1 + k) % total).find(i => a[i] === undefined && i !== now) ?? -1;
  return {
    at: now, total, go: i => { hush(); setAt(String(i)); }, stay: () => setAt(String(now)), given: i => a[i], picked: i => (a[`p${i}`] === undefined ? -1 : Number(a[`p${i}`])),
    right: Array.from({ length: total }, (_, i) => a[i]).filter(x => x === 'right').length, done: Array.from({ length: total }, (_, i) => a[i]).filter(Boolean).length, next: open,
  };
}

/** The end of a game: how many, the line of the answer sheet, and once more. */
export const Restart = ({ id, s, children }: { id: string; s: Series; children?: ReactNode }) => <section className="eq-sum"><p className="eq-sum-no"><b>{s.right}</b><span>of {s.total}</span></p>{children ?? <><p>{s.right === s.total ? 'Not one mistake. Touch a number to see it again.' : `Touch ${s.total - s.right === 1 ? 'the number with a cross' : 'a number with a cross'} to read its correction again.`}</p><ol className="eq-rounds">{Array.from({ length: s.total }, (_, i) => <li key={i}><button type="button" className={s.given(i) === 'right' ? 'is-right' : 'is-wrong'} aria-label={`${i + 1}, ${s.given(i) === 'right' ? 'right' : 'missed'}: see it again`} onClick={() => s.go(i)}>{i + 1}</button></li>)}</ol></>}<button type="button" className="eq-link" onClick={() => { startAgain(id); s.go(0); }}>Start again</button></section>;

/** An id for the pieces of a drawing. */
export const useKey = (p: string) => p + useId().replace(/\W/g, '');
