// What the pages share: a page and its size, the French that can be heard, the panels, and
// the frame of a game.
import { useLayoutEffect, useRef, type ReactNode, type RefObject } from 'react';
import { useNav } from '../inside/nav';
import type { Rounds } from '../inside/rounds';
import { Rich } from '../inside/Text';
import { typo } from '../inside/typo';
import { canSay, say, useSaying } from '../inside/voice';
import type { Said } from './types';

export const cx = (...list: (string | false | undefined | null)[]) => list.filter(Boolean).join(' ');

/** A page whose text is too long for this screen is printed a little smaller, step by step; if that is not enough, it scrolls. */
function fit(el: HTMLDivElement | null) {
  if (!el || !el.clientHeight) return;
  const box = `${el.clientWidth}.${el.clientHeight}`;
  if (el.dataset.box !== box) { el.dataset.box = box; el.style.fontSize = ''; el.style.removeProperty('--fit'); }
  for (let size = parseFloat(el.style.fontSize) || 1; el.scrollHeight > el.clientHeight + 1 && size > 0.76;) { size -= 0.02; el.style.fontSize = `${size.toFixed(2)}em`; el.style.setProperty('--fit', size.toFixed(2)); }
  el.dataset.long = el.scrollHeight > el.clientHeight + 3 ? 'yes' : 'no';
}
/** `bleed`: the picture goes to the edges of the paper, and there is no road at its foot. */
export function Page({ className = '', children, at, round, bleed }: { className?: string; children: ReactNode; at?: RefObject<HTMLDivElement | null>; round?: string; bleed?: boolean }) {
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
  return <div ref={ref} data-round={round} className={cx('cg-page', bleed && 'is-bleed', className, reduced && 'is-still')}>{children}</div>;
}

/** The title of a page, on its board. `no`: the article of the code. */
export const Head = ({ fr, en, no, ex }: { fr: string; en?: string; no?: string; ex?: boolean }) => (
  <><header className={cx('bk-head', ex && 'is-ex')}>{no && <p className="bk-kicker">{no}</p>}<h3 lang="fr"><Rich text={fr} /></h3></header>{en && <p className="cg-lead"><Rich text={en} /></p>}</>
);

const Ear = () => (
  <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M3 12H9L17 5V27L9 20H3Z" fill="currentColor" /><g fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"><path d="M21.500 11.500Q24.500 16 21.500 20.500" /><path d="M25.500 7.500Q31.500 16 25.500 24.500" className="cg-ear-far" /></g></svg>
);
export const bare = (s: string) => s.replace(/\*\*|\*|~/g, '');
/** Says it. It holds to the word before it, and is never alone on a line. */
export function Say({ s, label }: { s: Said; label?: string }) {
  const text = bare(s.fr), on = useSaying() === text;
  if (!s.v || !canSay(text, s.v)) return null;
  return <span className="cg-say-at">{'\u2060'}<button type="button" className={cx('cg-say', on && 'is-on')} onClick={() => { void say(text, s.v); }} aria-label={label ?? `Listen: ${text}`}><Ear /></button></span>;
}
/** French that can be heard, and its English under it. */
export const Fr = ({ s, en = true }: { s: Said; en?: boolean }) => <><span lang="fr" className="cg-fr"><Rich text={s.fr} /><Say s={s} /></span>{en && <span className="cg-en"><Rich text={s.en} /></span>}</>;

/* ── A game ───────────────────────────────────────────────────────────────── */

/** The way to the end of a game: as many dashes of paint as there are rounds. */
export const Dashes = ({ n, total }: { n: number; total: number }) => <ol className="cg-dashes" role="img" aria-label={`${n} of ${total}`}>{Array.from({ length: total }, (_, i) => <li key={i} className={i < n ? 'is-done' : ''} />)}</ol>;
interface GameProps { g: Rounds; title: string; how: string; children: ReactNode; className?: string; /** What there is to look at once it is over. */ after?: ReactNode; bravo?: string }
export function Game({ g, title, how, children, className, after, bravo = 'Bien roulé !' }: GameProps) {
  const { over, right, total, at, won, playAgain, page } = g;
  return (
    <Page at={page} round={won ? undefined : String(at)} className={cx('cg-game', className, over && 'is-over')}>
      <Head fr={title} en={over ? undefined : how} no="Game" ex />
      {over ? (
        <div className="cg-over">
          {after}
          <p className="cg-bravo"><b lang="fr">{typo(bravo)}</b> {right === total ? 'All of them at the first try.' : right ? `${right} of ${total} at the first try.` : 'You found them all.'}</p>
          <button type="button" className="cg-btn" onClick={playAgain}>Play again</button>
        </div>
      ) : children}
      <Dashes n={Math.min(total, at + (won ? 1 : 0))} total={total} />
    </Page>
  );
}
