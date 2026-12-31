// What the drawn pages share: the paper and its size, the titles, the button that speaks, a
// line that can be touched to read it in English, and the frame of a game.
import { useLayoutEffect, useRef, type ReactNode, type RefObject } from 'react';
import { useNav } from '../inside/nav';
import type { Rounds } from '../inside/rounds';
import { Rich } from '../inside/Text';
import type { Pair } from '../inside/types';
import { typo } from '../inside/typo';
import { canSay, say, useSaying, type Voice } from '../inside/voice';
import { useDraft } from '../store';
import type { Said } from './types';

export const cx = (...list: (string | false | undefined | null)[]) => list.filter(Boolean).join(' ');

/** A page whose text is too long for this screen is printed a little smaller, step by step. */
function fit(el: HTMLDivElement | null) {
  if (!el || !el.clientHeight) return;
  const box = `${el.clientWidth}.${el.clientHeight}`;
  if (el.dataset.box !== box) { el.dataset.box = box; el.style.fontSize = ''; }
  for (let size = parseFloat(el.style.fontSize) || 1; el.scrollHeight > el.clientHeight + 1 && size > 0.76;) { size -= 0.02; el.style.fontSize = `${size.toFixed(2)}em`; }
}
export function Page({ className = '', children, at, round }: { className?: string; children: ReactNode; at?: RefObject<HTMLDivElement | null>; round?: string }) {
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
  return <div ref={ref} data-round={round} className={cx('vy-page', className, reduced && 'is-still')}>{children}</div>;
}

export const Head = ({ fr, en, kicker, children }: { fr: string; en?: string; kicker?: string; children?: ReactNode }) => (
  <header className="vy-head">{kicker && <p className="vy-kicker">{kicker}</p>}<h3 lang="fr">{typo(fr)}</h3>{en && <p><Rich text={en} /></p>}{children}</header>
);

export const Ear = () => (
  <svg viewBox="0 0 32 32" className="vy-ear" aria-hidden="true"><path d="M3 12H9L17 5V27L9 20H3Z" fill="currentColor" /><g fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round"><path d="M21 11.5Q24 16 21 20.5" /><path d="M25 7.5Q31 16 25 24.5" className="vy-ear-far" /></g></svg>
);
/** Says it. Nothing is shown when there is no recording of it. */
export function Say({ text, voice, label }: { text: string; voice?: Voice; label?: string }) {
  const bare = text.replace(/\*\*/g, ''), on = useSaying() === bare;
  if (!canSay(bare, voice)) return null;
  return <button type="button" className={cx('vy-say', on && 'is-on')} onClick={() => { void say(bare, voice); }} aria-label={label ?? `Listen: ${bare}`}><Ear /></button>;
}
export const saidOf = (s: Said) => s.say ?? s.fr;

/* ── French to touch: its English is written at the foot of the page ──────── */

export function useTap(page: string) {
  const [open, setOpen] = useDraft(`${page}/tap`, '');
  return { open, touch: (key: string) => setOpen(open === key ? '' : key) };
}
export type Taps = ReturnType<typeof useTap>;
/** One line of a paper. It is a button, as plain as the paper it is on. */
export const T = ({ t, id, row, className }: { t: Taps; id: string; row?: Pair; className?: string }) => (
  row ? <button type="button" lang="fr" className={cx('vy-t', className)} aria-pressed={t.open === id} onClick={() => t.touch(id)}><Rich text={row[0]} /></button> : null
);
export const Gloss = ({ text, idle = 'Touch a line to read it in English.' }: { text?: string; idle?: string }) => <p className={cx('vy-gloss', !!text && 'is-on')} role="status">{typo(text ?? idle)}</p>;

/* ── A game ───────────────────────────────────────────────────────────────── */

/** The way to the end of a game: a strip of tickets, one punched for each thing done. */
export const Punches = ({ n, total }: { n: number; total: number }) => (
  <ol className="vy-punches" role="img" aria-label={`${n} of ${total}`}>{Array.from({ length: total }, (_, i) => <li key={i} className={i < n ? 'is-done' : ''}><i /></li>)}</ol>
);
interface GameProps {
  title: string; how: string; over: boolean; right: number; done: number; total: number; again: () => void; at?: RefObject<HTMLDivElement | null>; /** The round one can play now. */ round?: string;
  children: ReactNode; className?: string; /** What has been made in the game, to look at once it is over. */ after?: ReactNode; bravo?: string;
}
export function GameFrame({ title, how, over, right, done, total, again, at, round, children, className, after, bravo = 'Bravo !' }: GameProps) {
  return (
    <Page at={at} round={round} className={cx('vy-game', className, over && 'is-over')}>
      <Head fr={title} en={over ? undefined : how} kicker="Game" />
      {over ? (
        <div className="vy-over">
          {after}
          <p className="vy-bravo"><b lang="fr">{typo(bravo)}</b> {right === total ? 'All of them at the first try.' : right ? `${right} of ${total} at the first try.` : 'You found them all.'}</p>
          <button type="button" className="vy-btn" onClick={again}>Play again</button>
        </div>
      ) : children}
      <footer className="vy-foot"><Punches n={done} total={total} /></footer>
    </Page>
  );
}
/** The frame, for a game in rounds (inside/rounds.ts). */
export const Rounded = ({ g, ...rest }: { g: Rounds; title: string; how: string; children: ReactNode; className?: string; after?: ReactNode; bravo?: string }) => (
  <GameFrame {...rest} over={g.over} right={g.right} done={Math.min(g.total, g.at + (g.won ? 1 : 0))} total={g.total} again={g.playAgain} at={g.page} round={g.won ? undefined : String(g.at)} />
);
