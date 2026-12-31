// What the drawn pages share: the page and its size, the drawing, the button that speaks,
// the rabbit that says « known », and the frame of a game.
import { useLayoutEffect, useRef, type ReactNode, type RefObject } from 'react';
import { useNav } from '../inside/nav';
import type { Rounds } from '../inside/rounds';
import { Rich } from '../inside/Text';
import { typo } from '../inside/typo';
import { canSay, say, useSaying, type Voice } from '../inside/voice';
import { useNote } from '../store';
import { DRAW } from './art/draw';
import { Print } from './art/ink';

/** A page whose text is too long for this screen is printed a little smaller, step by step. */
function fit(el: HTMLDivElement | null) {
  if (!el || !el.clientHeight) return;
  const box = `${el.clientWidth}.${el.clientHeight}`;
  if (el.dataset.box !== box) { el.dataset.box = box; el.style.fontSize = ''; }
  for (let size = parseFloat(el.style.fontSize) || 1; el.scrollHeight > el.clientHeight + 1 && size > 0.72;) { size -= 0.02; el.style.fontSize = `${size.toFixed(2)}em`; }
}
/** `c`: the chapter whose inks it takes. `on`: the colour of its paper. */
export function Page({ c, on = 'p', className = '', children, at }: { c?: number; on?: string; className?: string; children: ReactNode; at?: RefObject<HTMLDivElement | null> }) {
  const { reduced } = useNav();
  const own = useRef<HTMLDivElement>(null), ref = at ?? own;
  useLayoutEffect(() => { fit(ref.current); });
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const watch = new ResizeObserver(() => fit(el));
    watch.observe(el);
    return () => watch.disconnect();
  }, [ref]);
  return <div ref={ref} className={`xp-page on-${on} ${className}${c ? ` xp-c${c}` : ''}${reduced ? ' is-still' : ''}`}>{children}</div>;
}

export const chapterOfN = (n: number) => Math.min(10, Math.ceil(n / 10));
/** One of the hundred drawings. `line`: without its inks. */
export function Draw({ n, line, at, view, className = '' }: { n: number; line?: boolean; at?: string; view?: string; className?: string }) {
  const D = DRAW[n];
  return <Print className={`xp-c${chapterOfN(n)} xp-n${n}${line ? ' is-line' : ''} ${className}`} at={at} view={view}>{D ? <D /> : null}</Print>;
}

export const Ear = () => (
  <svg viewBox="0 0 32 32" className="xp-ear" aria-hidden="true"><path d="M3 12H9L17 5V27L9 20H3Z" fill="currentColor" /><g fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round"><path d="M21 11.5Q24 16 21 20.5" /><path d="M25 7.5Q31 16 25 24.5" className="xp-ear-far" /></g></svg>
);
const VOICES: Voice[] = ['f', 'f2', 'm', 'm2'];
/** The voice that has recorded it, if there is one. */
export const voiceFor = (text: string) => VOICES.find(v => canSay(text, v));
/** Says it. Nothing is shown when there is no recording of it. */
export function Say({ text, label }: { text: string; label?: string }) {
  const on = useSaying() === text, voice = voiceFor(text);
  if (!voice) return null;
  return <button type="button" className={`xp-say${on ? ' is-on' : ''}`} onClick={() => { void say(text, voice); }} aria-label={label ?? 'Listen'}><Ear /></button>;
}

/** The head of the rabbit, as a sign. */
export const Lapin = ({ on }: { on?: boolean }) => (
  <svg viewBox="0 0 30 36" className={`xp-lapin${on ? ' is-on' : ''}`} aria-hidden="true"><path d="M8 17Q2 5 6 2Q11 0 13.5 15H15Q17 6 21.5 4.5Q28 4 27 10.5Q26 13.5 23.5 11Q21.5 10 20.5 16Q26 19 25.5 26Q24 34.5 15 34.5Q5 34.5 4.5 26Q4 20 8 17Z" fill="var(--fill)" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /><path d="M10 24.5h3.4M17.6 24.5h3.4M12.6 29.5q2.6 2 5.4 -.4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
);
export const useKnown = (n: number) => useNote(`known:${n}`);
export function KnowIt({ n }: { n: number }) {
  const [known, set] = useKnown(n);
  return <button type="button" className={`xp-know${known ? ' is-on' : ''}`} aria-pressed={!!known} onClick={() => set(known ? '' : '1')}><Lapin on={!!known} />{known ? 'You know it' : 'I know it'}</button>;
}

export const Head = ({ fr, en }: { fr: string; en?: string }) => <header className="xp-head"><h3 lang="fr">{typo(fr)}</h3>{en && <p><Rich text={en} /></p>}</header>;

/** The way to the end of a game: one rabbit for each thing found. */
export const Warren = ({ n, total }: { n: number; total: number }) => <p className="xp-warren" role="img" aria-label={`${n} of ${total}`}>{Array.from({ length: total }, (_, i) => <Lapin key={i} on={i < n} />)}</p>;

/** `after`: what is shown once the game is over. `bare`: the game draws its own title. */
export function Game({ g, c, title, how, children, className = '', after, on }: { g: Rounds; c?: number; title: string; how: string; children: ReactNode; className?: string; after?: ReactNode; on?: string }) {
  const { over, won, at, total, page, right, playAgain } = g;
  return (
    <Page at={page} c={c} on={on} className={`xp-game ${className}${over ? ' is-over' : ''}`}>
      <Head fr={title} en={over ? undefined : how} />
      {over ? (
        <div className="xp-over">
          {after}
          <p className="xp-bravo"><b lang="fr">{typo('Bravo !')}</b> {right === total ? 'All of them at the first try.' : right ? `${right} of ${total} at the first try.` : 'You found them all.'}</p>
          <button type="button" className="xp-btn is-plain" onClick={playAgain}>Play again</button>
        </div>
      ) : children}
      {!over && <footer className="xp-foot"><Warren n={at + (won ? 1 : 0)} total={total} /></footer>}
    </Page>
  );
}
export const classes = (...list: (string | false | undefined)[]) => list.filter(Boolean).join(' ');
