// What the drawn pages share: the paper and its size, the titles, the button that speaks, a line
// of French with its English, and the frame of a game.
import { useLayoutEffect, useRef, type ReactNode, type RefObject } from 'react';
import { useNav } from '../inside/nav';
import type { Rounds } from '../inside/rounds';
import { Rich } from '../inside/Text';
import { typo } from '../inside/typo';
import { canSay, say, useSaying, type Voice } from '../inside/voice';
import { Card } from './art/card';
import { Defs } from './art/ink';
import type { Said } from './types';

export const cx = (...list: (string | false | undefined | null)[]) => list.filter(Boolean).join(' ');
export const bareOf = (fr: string) => fr.replace(/\*\*/g, '').replace(/^— /, '');

/** A page whose text is too long for this screen is printed a little smaller, step by step. */
function fit(el: HTMLDivElement | null) {
  if (!el || !el.clientHeight) return;
  const box = `${el.clientWidth}.${el.clientHeight}`;
  if (el.dataset.box !== box) { el.dataset.box = box; el.style.fontSize = ''; }
  for (let size = parseFloat(el.style.fontSize) || 1; el.scrollHeight > el.clientHeight + 1 && size > 0.76;) { size -= 0.02; el.style.fontSize = `${size.toFixed(2)}em`; }
}
/** `on`: paper, the green cloth of the table, or the colour of the chapter. */
export function Page({ className = '', on = 'paper', children, at, round }: { className?: string; on?: 'paper' | 'felt' | 'tone'; children: ReactNode; at?: RefObject<HTMLDivElement | null>; round?: string }) {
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
  return <div ref={ref} data-round={round} className={cx('hm-page', `on-${on}`, className, reduced && 'is-still')}><Defs />{children}</div>;
}

export const Head = ({ fr, en, kicker, children }: { fr: string; en?: string; kicker?: string; children?: ReactNode }) => (
  <header className="hm-head">{kicker && <p className="hm-kicker">{kicker}</p>}<h3 lang="fr">{typo(fr)}</h3>{en && <p><Rich text={en} /></p>}{children}</header>
);

export const Ear = () => (
  <svg viewBox="0 0 32 32" className="hm-ear" aria-hidden="true"><path d="M3 12H9L17 5V27L9 20H3Z" fill="currentColor" /><g fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round"><path d="M21 11.5Q24 16 21 20.5" /><path d="M25 7.5Q31 16 25 24.5" className="hm-ear-far" /></g></svg>
);
/** Says it. Nothing is shown when there is no recording of it. */
export function Say({ text, voice, label }: { text: string; voice?: Voice; label?: string }) {
  const bare = bareOf(text), on = useSaying() === bare;
  if (!canSay(bare, voice)) return null;
  return <button type="button" className={cx('hm-say', on && 'is-on')} onClick={() => { void say(bare, voice); }} aria-label={label ?? `Listen: ${bare}`}><Ear /></button>;
}
/** The last word of a text, held with the button that comes after it. */
export function Held({ text, children }: { text: string; children?: ReactNode }) {
  const at = text.replace(/ (?=[?!:;»])/g, '\u202f').search(/\S*$/), t = text.replace(/ (?=[?!:;»])/g, '\u202f');
  // The bold must not be cut in two: then the whole of it is held.
  const from = (t.slice(at).match(/\*\*/g) ?? []).length % 2 ? t.lastIndexOf('**', at - 1) : at;
  return <><Rich text={t.slice(0, from)} /><span className="hm-held"><Rich text={t.slice(from)} />{children}</span></>;
}
/** French to hear, and its English under it. */
export const Line = ({ s, className, quote }: { s: Said; className?: string; quote?: boolean }) => (
  <p className={cx('hm-line', className)}><b lang="fr"><Held text={quote ? `« ${s.fr} »` : s.fr}><Say text={s.fr} voice={s.v} /></Held></b><small>{typo(s.en)}</small></p>
);

/* ── A game ───────────────────────────────────────────────────────────────── */

/** The way to the end of a game: small cards that turn over. */
export const Deck = ({ n, total }: { n: number; total: number }) => (
  <ol className="hm-deck" role="img" aria-label={`${n} of ${total}`}>{Array.from({ length: total }, (_, i) => <li key={i} className={i < n ? 'is-done' : ''} />)}</ol>
);
interface GameProps {
  title: string; how: string; over: boolean; right: number; done: number; total: number; again: () => void; at?: RefObject<HTMLDivElement | null>; /** The round one can play now. */ round?: string;
  children: ReactNode; className?: string; /** What is shown once it is over. */ after?: ReactNode; bravo?: string; on?: 'paper' | 'felt' | 'tone';
}
export function GameFrame({ title, how, over, right, done, total, again, at, round, children, className, after, bravo = 'Bien joué !', on = 'felt' }: GameProps) {
  return (
    <Page at={at} round={round} on={on} className={cx('hm-game', className, over && 'is-over')}>
      <Head fr={title} en={over ? undefined : how} />
      {over ? (
        <div className="hm-over">
          {after}
          <p className="hm-bravo"><b lang="fr">{typo(bravo)}</b> {right === total ? 'All of them at the first try.' : right ? `${right} of ${total} at the first try.` : 'You found them all.'}</p>
          <button type="button" className="hm-btn" onClick={again}>Play again</button>
        </div>
      ) : children}
      <footer className="hm-foot"><Deck n={done} total={total} /></footer>
    </Page>
  );
}
/** The frame, for a game in rounds (inside/rounds.ts). */
export const Rounded = ({ g, ...rest }: { g: Rounds; title: string; how: string; children: ReactNode; className?: string; after?: ReactNode; bravo?: string; on?: 'paper' | 'felt' | 'tone' }) => (
  <GameFrame {...rest} over={g.over} right={g.right} done={Math.min(g.total, g.at + (g.won ? 1 : 0))} total={g.total} again={g.playAgain} at={g.page} round={g.won ? undefined : String(g.at)} />
);
/** A card that turns over. */
export const Turn = ({ up, front, className }: { up: boolean; front: ReactNode; className?: string }) => (
  <span className={cx('hm-turn', up && 'is-up', className)}><span><i>{up ? null : <Card back />}</i><i>{front}</i></span></span>
);
