// What the drawn pages share: the paper by day and by night, the names cut in two, the button
// that speaks, two opposites side by side, and the frame of a game.
import { useLayoutEffect, useRef, type ReactNode, type RefObject } from 'react';
import { useNav } from '../inside/nav';
import type { Rounds } from '../inside/rounds';
import { Rich } from '../inside/Text';
import { typo } from '../inside/typo';
import { canSay, say, useSaying, type Voice } from '../inside/voice';
import { bareOf, twinOf } from './said';
import type { Said, Twin } from './types';

export const cx = (...list: (string | false | undefined | null)[]) => list.filter(Boolean).join(' ');

/** A page whose text is too long for this screen is printed a little smaller, step by step. */
function fit(el: HTMLDivElement | null) {
  if (!el || !el.clientHeight) return;
  const box = `${el.clientWidth}.${el.clientHeight}`;
  if (el.dataset.box !== box) { el.dataset.box = box; el.style.fontSize = ''; }
  for (let size = parseFloat(el.style.fontSize) || 1; el.scrollHeight > el.clientHeight + 1 && size > 0.76;) { size -= 0.02; el.style.fontSize = `${size.toFixed(2)}em`; }
}
/** `n`: 0 by day, 1 by night; none: the light paper of the page. */
export function Page({ className = '', children, at, round, n }: { className?: string; children: ReactNode; at?: RefObject<HTMLDivElement | null>; round?: string; n?: 0 | 1 }) {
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
  return <div className={cx('jn-sheet', n === undefined ? 'is-plain' : n ? 'jn-night' : 'jn-day', reduced && 'is-still')}><div ref={ref} data-round={round} className={cx('jn-page', className)}>{children}</div></div>;
}

export const Head = ({ fr, en, children }: { fr: string; en?: string; children?: ReactNode }) => (
  <header className="jn-head"><h3 lang="fr">{typo(fr)}</h3>{en && <p><Rich text={en} /></p>}{children}</header>
);

export const Ear = () => (
  <svg viewBox="0 0 32 32" className="jn-ear" aria-hidden="true"><path d="M3 12H9L17 5V27L9 20H3Z" fill="currentColor" /><g fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round"><path d="M21 11.5Q24 16 21 20.5" /><path d="M25 7.5Q31 16 25 24.5" className="jn-ear-far" /></g></svg>
);
function Listen({ text, voice, label, className }: { text: string; voice?: Voice; label?: string; className?: string }) {
  const on = useSaying() === text;
  if (!canSay(text, voice)) return null;
  return <button type="button" className={cx('jn-say', className, on && 'is-on')} onClick={() => { void say(text, voice); }} aria-label={label ?? `Listen: ${text}`}><Ear /></button>;
}
/** Says it. Nothing is shown when there is no recording of it. */
export const Say = ({ s, className }: { s: Said; className?: string }) => (s.v ? <Listen text={bareOf(s)} voice={s.v} className={className} /> : null);
/** Says the two, one after the other. */
export function SayTwin({ t, className }: { t: Twin; className?: string }) {
  if (t.mute) return null;
  const { text, voice } = twinOf(t);
  return <Listen text={text} voice={voice} className={className} />;
}
/** For a game: the two words, as `win` wants them. */
export const wordOf = (t: Twin) => { const { text, voice } = twinOf(t); return { fr: text, v: voice }; };
/** Text that holds its button: the last word and the loudspeaker are never cut apart. */
export function Spoken({ s }: { s: Said }) {
  // (« drôle ! »: the mark goes with its word.)
  const at = s.fr.replace(/ (?=[!?»:;.]+$)/, '_').lastIndexOf(' ');
  // A piece of markup is never cut in two.
  const cut = at > 0 && !/[*{~]/.test(s.fr.slice(at)) ? at + 1 : 0;
  if (!cut) return <><Rich text={s.fr} /><Say s={s} /></>;
  return <><Rich text={s.fr.slice(0, cut)} /><span className="jn-hold"><Rich text={s.fr.slice(cut)} /><Say s={s} /></span></>;
}

/** Two opposites, side by side: the white half and the dark one, and the loudspeaker on the fold. */
export function Duets({ rows, heads }: { rows: Twin[]; heads?: [string, string] }) {
  return (
    <div className="jn-duets">
      {heads && <div className="jn-duets-heads"><span>{typo(heads[0])}</span><span>{typo(heads[1])}</span></div>}
      {rows.map((t, i) => (
        <div className="jn-duet" key={i}>
          <p className="jn-day"><span lang="fr"><Rich text={t.a.fr} /></span><small>{typo(t.a.en)}</small></p>
          <p className="jn-night"><span lang="fr"><Rich text={t.b.fr} /></span><small>{typo(t.b.en)}</small></p>
          <SayTwin t={t} />
        </div>
      ))}
    </div>
  );
}

/** Sun and moon: turns the light of a page. */
export const Light = ({ n, set, label = 'The light' }: { n: 0 | 1; set: (n: 0 | 1) => void; label?: string }) => (
  <div className="jn-light" role="group" aria-label={label}>
    <button type="button" aria-pressed={!n} onClick={() => set(0)}><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="7" fill="currentColor" /></svg><span lang="fr">le jour</span></button>
    <button type="button" aria-pressed={!!n} onClick={() => set(1)}><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M12.5 3A7.4 7.4 0 1 0 17 12.5A6 6 0 0 1 12.5 3Z" fill="currentColor" /></svg><span lang="fr">la nuit</span></button>
  </div>
);

/* ── A game ───────────────────────────────────────────────────────────────── */

/** The way to the end of a game: windows that light one after the other. */
export const Panes = ({ n, total }: { n: number; total: number }) => (
  <ol className="jn-panes" role="img" aria-label={`${n} of ${total}`}>{Array.from({ length: total }, (_, i) => <li key={i} className={i < n ? 'is-lit' : ''} />)}</ol>
);
interface GameProps { g: Rounds; title: string; how: string; children: ReactNode; className?: string; /** What has been made in the game, to look at once it is over. */ after?: ReactNode; bravo?: string; n?: 0 | 1 }
/** The frame of a game in rounds (inside/rounds.ts). */
export function GameFrame({ g, title, how, children, className, after, bravo = 'Bravo !', n }: GameProps) {
  return (
    <Page at={g.page} n={n} round={g.over || g.won ? undefined : String(g.at)} className={cx('jn-game', className, g.over && 'is-over')}>
      <Head fr={title} en={g.over ? undefined : how} />
      {g.over ? (
        <div className="jn-over">
          {after}
          <p className="jn-bravo"><b lang="fr">{typo(bravo)}</b> {g.right === g.total ? 'All of them at the first try.' : g.right ? `${g.right} of ${g.total} at the first try.` : 'You found them all.'}</p>
          <button type="button" className="jn-btn" onClick={g.playAgain}>Play again</button>
        </div>
      ) : children}
      <Panes n={Math.min(g.total, g.at + (g.won ? 1 : 0))} total={g.total} />
    </Page>
  );
}
