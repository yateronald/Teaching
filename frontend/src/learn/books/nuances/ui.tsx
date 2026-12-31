// What the drawn pages share: the page and its size, the titles, the button that speaks, the hole
// that keeps a shade, and the frame of a game.
import { useLayoutEffect, useRef, type ReactNode, type RefObject } from 'react';
import { useNav } from '../inside/nav';
import type { Rounds } from '../inside/rounds';
import { Rich } from '../inside/Text';
import { typo } from '../inside/typo';
import { canSay, say, useSaying, type Voice } from '../inside/voice';
import { useNote } from '../store';
import type { Finish, Said } from './types';

export const cx = (...list: (string | false | 0 | undefined | null)[]) => list.filter(Boolean).join(' ');

/** A page whose text is too long for this screen is printed a little smaller, step by step. */
function fit(el: HTMLDivElement | null) {
  if (!el || !el.clientHeight) return;
  const box = `${el.clientWidth}.${el.clientHeight}`;
  if (el.dataset.box !== box) { el.dataset.box = box; el.style.fontSize = ''; }
  for (let size = parseFloat(el.style.fontSize) || 1; el.scrollHeight > el.clientHeight + 1 && size > 0.74;) { size -= 0.02; el.style.fontSize = `${size.toFixed(2)}em`; }
}
/** `c`: the chapter whose colour it takes. */
export function Page({ c, className = '', children, at, round }: { c?: number; className?: string; children: ReactNode; at?: RefObject<HTMLDivElement | null>; round?: string }) {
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
  return <div ref={ref} data-round={round} className={cx('nu-page', c && `nu-c${c}`, className, reduced && 'is-still')}>{children}</div>;
}
export const Head = ({ fr, en, children }: { fr: string; en?: string; children?: ReactNode }) => <header className="nu-head"><h3 lang="fr">{typo(fr)}</h3>{en && <p><Rich text={en} /></p>}{children}</header>;

export const Ear = () => (
  <svg viewBox="0 0 32 32" className="nu-ear" aria-hidden="true"><path d="M3 12H9L17 5V27L9 20H3Z" fill="currentColor" /><g fill="none" stroke="currentColor" strokeWidth="2.800" strokeLinecap="round"><path d="M21 11.500Q24 16 21 20.500" /><path d="M25 7.500Q31 16 25 24.500" className="nu-ear-far" /></g></svg>
);
export const spokenOf = (s: Said) => (s.say ?? s.fr).replace(/\*\*/g, '').replace(/^— /, '');
/** Says it. Nothing is shown when there is no recording of it. */
export function Say({ s, label }: { s: Said; label?: string }) {
  const text = spokenOf(s), on = useSaying() === text;
  if (!canSay(text, s.v)) return null;
  return <button type="button" className={cx('nu-say', on && 'is-on')} onClick={() => { void say(text, s.v); }} aria-label={label ?? `Listen: ${text}`}><Ear /></button>;
}
export const voiceOf = (s: Said): { fr: string; v: Voice } => ({ fr: spokenOf(s), v: s.v });
/** French, with its button beside the last word, and the English under it. */
export const Fr = ({ s, className }: { s: Said; className?: string }) => {
  const words = s.fr.split(' '), last = words.pop()!;
  // The last word and the button stay together.
  return <p className={cx('nu-fr', className)}><span lang="fr"><Rich text={joinable(words, last)[0]} /> <span className="nu-last"><Rich text={joinable(words, last)[1]} /><Say s={s} /></span></span><small>{typo(s.en)}</small></p>;
};
/** The end of a sentence that must not be cut: the last word, its sign, and all of a phrase in bold. */
function joinable(words: string[], last: string): [string, string] {
  const head = [...words]; let tail = last;
  while (head.length && (/^[?!:;»]/.test(tail) || head[head.length - 1].endsWith('«') || (tail.match(/\*\*/g) ?? []).length % 2)) tail = `${head.pop()} ${tail}`;
  return [head.join(' '), tail];
}

export const FINISH: Record<Finish, [string, string, string]> = { f: ['familier', 'mat', 'casual'], c: ['courant', 'satin', 'everyday'], s: ['soutenu', 'laque', 'formal'] };
export const useKeptShade = (n: number) => useNote(`keep:${n}`);
/** The hole through which a shade goes on the reader’s own ring. */
export function KeepHole({ n, w }: { n: number; w: string }) {
  const [kept, set] = useKeptShade(n);
  return <button type="button" className={cx('nu-hole', !!kept && 'is-kept')} aria-pressed={!!kept} aria-label={kept ? `${w}: on your own colour card` : `Keep ${w} on your own colour card`} title={kept ? 'On your card' : 'Keep it on your card'} onClick={() => set(kept ? '' : '1')}><i aria-hidden="true" /></button>;
}

/* ── A game ───────────────────────────────────────────────────────────────── */

/** The way to the end of a game: one drop of paint for each thing done. */
export const Drops = ({ n, total }: { n: number; total: number }) => (
  <ol className="nu-drops" role="img" aria-label={`${n} of ${total}`}>{Array.from({ length: total }, (_, i) => <li key={i} className={i < n ? 'is-done' : ''} />)}</ol>
);
interface GameProps {
  c: number; title: string; how: string; over: boolean; right: number; done: number; total: number; again: () => void; at?: RefObject<HTMLDivElement | null>; round?: string;
  children: ReactNode; className?: string; /** What has been made in the game, to look at once it is over. */ after?: ReactNode; bravo?: string;
}
export function GameFrame({ c, title, how, over, right, done, total, again, at, round, children, className, after, bravo = 'Bravo !' }: GameProps) {
  return (
    <Page c={c} at={at} round={round} className={cx('nu-game', className, over && 'is-over')}>
      <header className="nu-head"><p className="nu-kicker">Game</p><h3 lang="fr">{typo(title)}</h3>{!over && <p><Rich text={how} /></p>}</header>
      {over ? (
        <div className="nu-over">
          {after}
          <p className="nu-bravo"><b lang="fr">{typo(bravo)}</b> {right === total ? 'All of them at the first try.' : right ? `${right} of ${total} at the first try.` : 'You found them all.'}</p>
          <button type="button" className="nu-btn" onClick={again}>Play again</button>
        </div>
      ) : children}
      {!over && <footer className="nu-foot"><Drops n={done} total={total} /></footer>}
    </Page>
  );
}
/** The frame, for a game in rounds (inside/rounds.ts). */
export const Rounded = ({ g, ...rest }: { g: Rounds; c: number; title: string; how: string; children: ReactNode; className?: string; after?: ReactNode; bravo?: string }) => (
  <GameFrame {...rest} over={g.over} right={g.right} done={Math.min(g.total, g.at + (g.won ? 1 : 0))} total={g.total} again={g.playAgain} at={g.page} round={g.won ? undefined : String(g.at)} />
);
