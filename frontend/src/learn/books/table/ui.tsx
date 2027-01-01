// What the drawn pages share: the paper on the cloth, the painted titles, the button that speaks,
// and the frame of a game.
import { useLayoutEffect, useRef, type ReactNode, type RefObject } from 'react';
import { useNav } from '../inside/nav';
import type { Rounds } from '../inside/rounds';
import { Rich } from '../inside/Text';
import { typo } from '../inside/typo';
import { canSay, say, useSaying, type Voice } from '../inside/voice';
import { CLOTHS } from './art/cloth';
import { Painted } from './art/letters';
import { bareOf } from './said';
import type { Said } from './types';

export const cx = (...list: (string | false | undefined | null)[]) => list.filter(Boolean).join(' ');

/** A page whose text is too long for this screen is printed a little smaller, step by step. */
function fit(el: HTMLDivElement | null) {
  if (!el || !el.clientHeight) return;
  const box = `${el.clientWidth}.${el.clientHeight}`;
  if (el.dataset.box !== box) { el.dataset.box = box; el.style.fontSize = ''; }
  for (let size = parseFloat(el.style.fontSize) || 1; el.scrollHeight > el.clientHeight + 1 && size > 0.76;) { size -= 0.02; el.style.fontSize = `${size.toFixed(2)}em`; }
}
/** `cloth`: the number of the cloth. With `bare`, the page is the table itself; else it is a sheet of paper laid on it. `art`: what lies on the table. */
export function Page({ className = '', children, at, round, cloth, bare, art }: { className?: string; children?: ReactNode; at?: RefObject<HTMLDivElement | null>; round?: string; cloth?: number; bare?: boolean; art?: ReactNode }) {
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
    <div className={cx('rc-sheet', bare && 'is-table-top', reduced && 'is-still')}>
      {cloth !== undefined && (bare ? <Cloth n={cloth} className="rc-top" /> : <Edge n={cloth} />)}
      {art}
      <div ref={ref} data-round={round} className={cx('rc-page', className)}>{children}</div>
    </div>
  );
}
/** A cloth that covers all the box it is in. */
export function Cloth({ n, className, w = 300, h = 430, s = 1 }: { n: number; className?: string; w?: number; h?: number; s?: number }) {
  const One = CLOTHS[n % CLOTHS.length];
  return <svg className={className} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true"><One w={w} h={h} s={s} /></svg>;
}
/** The page is laid on the table: a strip of the cloth is seen along its outer edge. */
export const Edge = ({ n }: { n: number }) => <div className="rc-edge" aria-hidden="true"><Cloth n={n} w={14} h={420} s={0.62} /></div>;

/** A title in painted letters, and what it means. `text`: ordinary letters, for a long one. */
export const Head = ({ fr, en, children, text }: { fr: string; en?: string; children?: ReactNode; text?: boolean }) => (
  <header className="rc-head"><h3 lang="fr">{text || fr.length > 26 ? typo(fr) : <Painted text={fr} className="rc-painted" />}</h3>{en && <p><Rich text={en} /></p>}{children}</header>
);

export const Ear = () => (
  <svg viewBox="0 0 32 32" className="rc-ear" aria-hidden="true"><path d="M3 12.500Q3 11.500 4 11.500H9L15.500 5.500Q17 4.500 17 6.500V25.500Q17 27.500 15.500 26.500L9 20.500H4Q3 20.500 3 19.500Z" fill="currentColor" /><g fill="none" stroke="currentColor" strokeWidth="2.800" strokeLinecap="round"><path d="M21 11.500Q24 16 21 20.500" /><path d="M25 7.500Q31 16 25 24.500" className="rc-ear-far" /></g></svg>
);
/** Says it. Nothing is shown when there is no recording of it. */
export function Say({ s, className, label }: { s: Said; className?: string; label?: string }) {
  const text = bareOf(s), voice: Voice = s.v ?? 'f', on = useSaying() === text;
  if (!s.v || !canSay(text, voice)) return null;
  return <button type="button" className={cx('rc-say', className, on && 'is-on')} onClick={() => { void say(text, voice); }} aria-label={label ?? `Listen: ${text}`}><Ear /></button>;
}
/** Text that holds its button: the last word and the loudspeaker are never cut apart. */
export function Spoken({ s }: { s: Said }) {
  const at = s.fr.replace(/ (?=[!?»:;.]+$)/, '_').lastIndexOf(' ');
  const cut = at > 0 && !/[*{~]/.test(s.fr.slice(at)) ? at + 1 : 0;
  if (!cut) return <><Rich text={s.fr} /><Say s={s} /></>;
  return <><Rich text={s.fr.slice(0, cut)} /><span className="rc-hold"><Rich text={s.fr.slice(cut)} /><Say s={s} /></span></>;
}
/** French, its button, its English under it. */
export const Line = ({ s, className }: { s: Said; className?: string }) => <p className={cx('rc-line', className)}><span lang="fr"><Spoken s={s} /></span><small><Rich text={s.en} /></small></p>;

/* ── A game ───────────────────────────────────────────────────────────────── */

/** The way to the end of a game: pearls on the rim of a plate. */
export const Pearls = ({ n, total }: { n: number; total: number }) => (
  <ol className="rc-pearls" role="img" aria-label={`${n} of ${total}`}>{Array.from({ length: total }, (_, i) => <li key={i} className={i < n ? 'is-on' : ''} />)}</ol>
);
interface GameProps { g: Rounds; title: string; how: string; children: ReactNode; className?: string; cloth: number; /** What has been cooked, to look at once it is over. */ after?: ReactNode; bravo?: ReactNode }
/** The frame of a game in rounds (inside/rounds.ts): the page is the table. */
export function GameFrame({ g, title, how, children, className, cloth, after, bravo = 'C’est prêt !' }: GameProps) {
  return (
    <Page at={g.page} cloth={cloth} bare round={g.over || g.won ? undefined : String(g.at)} className={cx('rc-game', className, g.over && 'is-over')}>
      <header className="rc-ticket"><h3 lang="fr">{typo(title)}</h3>{!g.over && <p>{how}</p>}<Pearls n={Math.min(g.total, g.at + (g.won ? 1 : 0))} total={g.total} /></header>
      {g.over ? (
        <div className="rc-over">
          {after}
          <div className="rc-card rc-bravo"><b lang="fr">{typeof bravo === 'string' ? typo(bravo) : bravo}</b><p>{g.right === g.total ? 'All of it right at the first try.' : g.right ? `${g.right} of ${g.total} at the first try.` : 'You found them all.'}</p>
            <button type="button" className="rc-btn" onClick={g.playAgain}>Play again</button></div>
        </div>
      ) : children}
    </Page>
  );
}
