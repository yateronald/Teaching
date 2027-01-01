// What the drawn pages share: the paper and its border, the button that speaks, the masks that
// the reader can choose, and the frame of a game.
import { useEffect, useLayoutEffect, useRef, type ReactNode, type RefObject } from 'react';
import { useBook } from '../inside/book';
import { useNav } from '../inside/nav';
import type { Rounds } from '../inside/rounds';
import { Rich } from '../inside/Text';
import { typo } from '../inside/typo';
import { canSay, say, useSaying } from '../inside/voice';
import { bareOf } from './said';
import type { Said } from './types';

export const cx = (...list: (string | false | undefined | null)[]) => list.filter(Boolean).join(' ');

/** A page whose text is too long for this screen is printed a little smaller, step by step. */
function fit(el: HTMLDivElement | null) {
  if (!el || !el.clientHeight) return;
  const box = `${el.clientWidth}.${el.clientHeight}`;
  if (el.dataset.box !== box) { el.dataset.box = box; el.style.fontSize = ''; }
  // (The margin at the foot belongs to the number of the page: nothing is printed on it.)
  const over = () => {
    if (el.scrollHeight > el.clientHeight + 1) return true;
    const top = el.getBoundingClientRect(), k = top.height / el.clientHeight || 1, foot = top.bottom - parseFloat(getComputedStyle(el).paddingBottom) * k + 1;
    return [...el.children].some(c => getComputedStyle(c).position !== 'absolute' && c.getBoundingClientRect().bottom > foot);
  };
  for (let size = parseFloat(el.style.fontSize) || 1; over() && size > 0.76;) { size -= 0.02; el.style.fontSize = `${size.toFixed(2)}em`; }
}
/* Where the pointer is, from -1 to 1, for the eyes behind the masks and the sheets of a picture. One listener for the pages that are open. */
const seen = new Set<HTMLElement>();
let asked = 0;
function look(e: PointerEvent) {
  if (asked || e.pointerType !== 'mouse') return;
  const x = ((e.clientX / window.innerWidth) * 2 - 1).toFixed(3), y = ((e.clientY / window.innerHeight) * 2 - 1).toFixed(3);
  asked = requestAnimationFrame(() => { asked = 0; for (const el of seen) if (!el.closest('[inert]')) { el.style.setProperty('--mx', x); el.style.setProperty('--my', y); } });
}
function useLook(el: RefObject<HTMLElement | null>, off: boolean) {
  useEffect(() => {
    const me = el.current;
    if (!me || off || !me.querySelector('.mq-look, .mq-pano')) return;
    if (!seen.size) window.addEventListener('pointermove', look, { passive: true });
    seen.add(me);
    return () => { seen.delete(me); if (!seen.size) window.removeEventListener('pointermove', look); };
  }, [el, off]);
}
/** `of`: a page of a chapter, whose name is printed on the border. `night`: dark paper. */
export function Page({ className = '', children, at, round, of, night, room }: { className?: string; children: ReactNode; at?: RefObject<HTMLDivElement | null>; round?: string; of?: string; night?: boolean; /** The room whose colours it has, when it has no border. */ room?: string }) {
  const { reduced } = useNav(), { chapters } = useBook();
  const own = useRef<HTMLDivElement>(null), ref = at ?? own, sheet = useRef<HTMLDivElement>(null);
  useLook(sheet, reduced);
  const here = of ? chapters.find(c => of === c.id || of.startsWith(`${c.id}-`)) : undefined, name = here?.name;
  useLayoutEffect(() => { fit(ref.current); });
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const watch = new ResizeObserver(() => fit(el));
    watch.observe(el);
    return () => watch.disconnect();
  }, [ref]);
  return <div ref={sheet} data-room={room ?? here?.id} className={cx('mq-sheet', night && 'mq-night', name && 'has-border', reduced && 'is-still')}>{name && <p className="mq-border" aria-hidden="true"><span lang="fr">{typo(name)}</span></p>}<div ref={ref} data-round={round} className={cx('mq-page', className)}>{children}</div></div>;
}
export const Head = ({ fr, en, children }: { fr: string; en?: string; children?: ReactNode }) => (
  <header className="mq-head"><h3 lang="fr">{typo(fr)}</h3>{en && <p><Rich text={en} /></p>}{children}</header>
);

export const Ear = () => (
  <svg viewBox="0 0 32 32" className="mq-ear" aria-hidden="true"><path d="M3 12H9L17 5V27L9 20H3Z" fill="currentColor" /><g fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round"><path d="M21 11.5Q24 16 21 20.5" /><path d="M25 7.5Q31 16 25 24.5" className="mq-ear-far" /></g></svg>
);
/** Says it. Nothing is shown when there is no recording of it. */
export function Say({ s, className }: { s: Said; className?: string }) {
  const text = bareOf(s), on = useSaying() === text;
  if (!s.v || !canSay(text, s.v)) return null;
  return <button type="button" className={cx('mq-say', className, on && 'is-on')} onClick={() => { void say(text, s.v); }} aria-label={`Listen: ${text}`}><Ear /></button>;
}
/** Text that holds its button: the last word and the loudspeaker are never cut apart. */
export function Spoken({ s }: { s: Said }) {
  // (« drôle ! »: the mark goes with its word.)
  const at = s.fr.replace(/ (?=[!?»:;.]+$)/, '_').lastIndexOf(' ');
  // A piece of markup is never cut in two.
  const cut = at > 0 && !/[*{~]/.test(s.fr.slice(at)) ? at + 1 : 0;
  if (!cut) return <><Rich text={s.fr} /><Say s={s} /></>;
  return <><Rich text={s.fr.slice(0, cut)} /><span className="mq-hold"><Rich text={s.fr.slice(cut)} /><Say s={s} /></span></>;
}

/* ── A game ───────────────────────────────────────────────────────────────── */

/** The way to the end of a game: one small mask for each round. */
export const Masks = ({ n, total }: { n: number; total: number }) => (
  <ol className="mq-masks" role="img" aria-label={`${n} of ${total}`}>{Array.from({ length: total }, (_, i) => <li key={i} className={i < n ? 'is-won' : ''} />)}</ol>
);
interface GameProps { g: Rounds; of: string; title: string; how?: string; children: ReactNode; className?: string; /** What has been made in the game, to look at once it is over. */ after?: ReactNode; bravo?: string; night?: boolean }
/** The frame of a game in rounds (inside/rounds.ts). */
export function GameFrame({ g, of, title, how, children, className, after, bravo = 'Bravo !', night }: GameProps) {
  return (
    <Page at={g.page} of={of} night={night} round={g.over || g.won ? undefined : String(g.at)} className={cx('mq-game', className, g.over && 'is-over')}>
      <Head fr={title} en={g.over ? undefined : how} />
      {g.over ? (
        <div className="mq-over">
          {after}
          <p className="mq-bravo"><b lang="fr">{typo(bravo)}</b> {g.right === g.total ? 'All of them at the first try.' : g.right ? `${g.right} of ${g.total} at the first try.` : 'You found them all.'}</p>
          <button type="button" className="mq-btn" onClick={g.playAgain}>Play again</button>
        </div>
      ) : children}
      <Masks n={Math.min(g.total, g.at + (g.won ? 1 : 0))} total={g.total} />
    </Page>
  );
}
