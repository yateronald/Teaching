// What the pages share: a page and its size, the lift on its edge, the French that can be heard, and the
// frame of a game.
import { useLayoutEffect, useRef, type ReactNode, type RefObject } from 'react';
import { useNav } from '../inside/nav';
import type { Rounds } from '../inside/rounds';
import { Rich } from '../inside/Text';
import { typo } from '../inside/typo';
import { canSay, say, useSaying } from '../inside/voice';
import { NICHES } from './art/niches';
import { CHAPTERS, FLOORS } from './chapters';
import type { Said } from './types';

export const cx = (...list: (string | false | undefined | null)[]) => list.filter(Boolean).join(' ');

/** A page whose text is too long for this screen is printed a little smaller, step by step; if that is not enough, it scrolls. */
function fit(el: HTMLDivElement | null) {
  if (!el || !el.clientHeight) return;
  const box = `${el.clientWidth}.${el.clientHeight}`;
  if (el.dataset.box !== box) { el.dataset.box = box; el.style.fontSize = ''; }
  for (let size = parseFloat(el.style.fontSize) || 1; el.scrollHeight > el.clientHeight + 1 && size > 0.78;) { size -= 0.02; el.style.fontSize = `${size.toFixed(2)}em`; }
  el.dataset.long = el.scrollHeight > el.clientHeight + 3 ? 'yes' : 'no';
}
/** The shaft of the lift, and its cabin at the floor of the chapter. Over an exercise, a small room hangs from the slab: its light falls on the page; a lesson may have one too (`-l-`), without the light. */
export function Rail({ arg, data }: { arg: string; data?: unknown }) {
  const room = (data as { room?: string } | undefined)?.room, A = room ? NICHES[room] : undefined;
  return (
    <>
      <span className="bu-rail" aria-hidden="true"><i style={{ bottom: `${(((FLOORS[arg]?.floor ?? 0) + 1) / 7) * 100}%` }} /></span>
      {A && <>{!/-l-/.test(room!) && <svg className="bu-light" viewBox="0 0 300 420" preserveAspectRatio="none" aria-hidden="true"><path d="M176 40H272L330 150V420H0V208Z" className="is-half" /><path d="M178 40H268L306 178V420H0V262Z" className="is-full" /></svg>}<svg className="bu-niche" viewBox="0 0 120 80" aria-hidden="true"><A /></svg></>}
    </>
  );
}
/** `bleed`: the picture goes to the edges of the paper. `of`: the chapter, for the lift. */
export function Page({ className = '', children, at, round, bleed, of, room }: { /** The small room over it (art/niches). */ room?: string; className?: string; children: ReactNode; at?: RefObject<HTMLDivElement | null>; round?: string; bleed?: boolean; of?: string }) {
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
  return (
    <>
      {of && <><Rail arg={of} data={{ room }} /><p className="bk-running" aria-hidden="true"><span lang="fr">{typo(CHAPTERS.find(c => c.id === of)?.name ?? '')}</span></p></>}
      <div ref={ref} data-round={round} className={cx('bu-page', bleed && 'is-bleed', className, reduced && 'is-still')}>{children}</div>
    </>
  );
}

const Ear = () => (
  <svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="15" className="bu-say-disc" /><path d="M7 13H11L17 8.500V23.500L11 19H7Z" /><path d="M20.500 12.500Q23 16 20.500 19.500" className="bu-say-wave" /><path d="M23.500 9.500Q28 16 23.500 22.500" className="bu-say-wave is-far" /></svg>
);
export const bare = (s: string) => s.replace(/\*\*|\*|~/g, '');
/** Says it. It holds to the word before it, and is never alone on a line. */
export function Say({ s, label }: { s: Said; label?: string }) {
  const text = bare(s.fr), on = useSaying() === text;
  if (!s.v || !canSay(text, s.v)) return null;
  return <span className="bu-say-at">{'\u2060'}<button type="button" className={cx('bu-say', on && 'is-on')} onClick={() => { void say(text, s.v); }} aria-label={label ?? `Listen: ${text}`}><Ear /></button></span>;
}
/** French that can be heard, and its English under it. */
export const Fr = ({ s, en = true }: { s: Said; en?: boolean }) => <><span lang="fr" className="bu-fr"><Rich text={s.fr} /><Say s={s} /></span>{en && <span className="bu-en"><Rich text={s.en} /></span>}</>;

/* ── A game ───────────────────────────────────────────────────────────────── */

/** The way to the end of a game: a window for each round, which lights up. */
export const Windows = ({ n, total }: { n: number; total: number }) => <ol className="bu-windows" role="img" aria-label={`${n} of ${total}`}>{Array.from({ length: total }, (_, i) => <li key={i} className={i < n ? 'is-lit' : ''} />)}</ol>;
interface GameProps { g: Rounds; title: string; how: string; children: ReactNode; className?: string; /** What there is to look at once it is over. */ after?: ReactNode; bravo?: string; of?: string }
export function Game({ g, title, how, children, className, after, bravo = 'Bien joué !', of }: GameProps) {
  const { over, right, total, at, won, playAgain, page } = g;
  return (
    <Page at={page} of={of} round={won ? undefined : String(at)} className={cx('bu-game', className, over && 'is-over')}>
      <header className="bu-game-head"><h3>{typo(title)}</h3>{!over && <p><Rich text={how} /></p>}</header>
      {over ? (
        <div className="bu-over">
          {after}
          <p className="bu-bravo"><b lang="fr">{typo(bravo)}</b> {right === total ? 'All of them on the first try.' : right ? `${right} of ${total} on the first try.` : 'You found them all.'}</p>
          <button type="button" className="bu-btn" onClick={playAgain}>Play again</button>
        </div>
      ) : children}
      <Windows n={Math.min(total, at + (won ? 1 : 0))} total={total} />
    </Page>
  );
}
