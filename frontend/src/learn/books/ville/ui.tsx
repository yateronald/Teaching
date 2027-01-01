// What the pages of the town share: the paper, the plates of the names, the button that speaks,
// the brush that measures a game.
import { useLayoutEffect, useRef, type ReactNode, type RefObject } from 'react';
import { useNav } from '../inside/nav';
import type { Rounds } from '../inside/rounds';
import { Rich } from '../inside/Text';
import { typo } from '../inside/typo';
import { canSay, say, useSaying } from '../inside/voice';
import { useDraft } from '../store';
import type { Said, Word } from './types';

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
  return <div className={cx('mv-sheet', reduced && 'is-still')}><div ref={ref} data-round={round} className={cx('mv-page', className)}>{children}</div></div>;
}
export const Head = ({ fr, en, children }: { fr: string; en?: string; children?: ReactNode }) => (
  <header className="mv-head"><h3 lang="fr">{typo(fr)}</h3>{en && <p><Rich text={en} /></p>}{children}</header>
);

export const Ear = () => (
  <svg viewBox="0 0 32 32" className="mv-ear" aria-hidden="true"><path d="M3 12H9L17 5V27L9 20H3Z" fill="currentColor" /><g fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round"><path d="M21 11.5Q24 16 21 20.5" /><path d="M25 7.5Q31 16 25 24.5" className="mv-ear-far" /></g></svg>
);
export const bareOf = (s: { fr: string }) => s.fr.replace(/\*\*/g, '');
/** Says it. Nothing is shown when there is no recording of it. */
export function Say({ s, className }: { s: Said; className?: string }) {
  const text = bareOf(s), on = useSaying() === text;
  if (!s.v || !canSay(text, s.v)) return null;
  return <button type="button" className={cx('mv-say', className, on && 'is-on')} onClick={() => { void say(text, s.v); }} aria-label={`Listen: ${text}`}><Ear /></button>;
}
/** What is asked by voice: the loudspeaker first, the words when the reader wants them. */
export function Hear({ s, id, open }: { s: Said; id: string; open?: boolean }) {
  const text = bareOf(s), on = useSaying() === text, can = !!s.v && canSay(text, s.v), [read, set] = useDraft(`${id}/read`, '');
  return (
    <p className="mv-hear">
      {can && <button type="button" className={cx('mv-hear-go', on && 'is-on')} onClick={() => speak(s)}><Ear /><span>Listen</span></button>}
      {read || open || !can ? <span lang="fr" className={cx('mv-hear-text', text.length > 34 && 'is-long')}>{typo(text)}</span> : <button type="button" className="mv-link" onClick={() => set('1')}>Read it</button>}
    </p>
  );
}
/** Says a line; of a verb, its phrase. */
export const speak = (s: Said | Word) => { const x = 'k' in s ? voiced(s) : s; if (x.v) void say(bareOf(x), x.v); };
/** Text that holds its button: the last word and the loudspeaker are never cut apart. */
export function Spoken({ s }: { s: Said }) {
  const at = s.fr.replace(/ (?=[!?»:;.]+$)/, '_').lastIndexOf(' ');
  const cut = at > 0 && !/[*{~]/.test(s.fr.slice(at)) ? at + 1 : 0;
  if (!cut) return <><Rich text={s.fr} /><Say s={s} /></>;
  return <><Rich text={s.fr.slice(0, cut)} /><span className="mv-hold"><Rich text={s.fr.slice(cut)} /><Say s={s} /></span></>;
}

/** The enamel plate of a name: straight and blue for *le*, oval and white for *la*. */
export const Plate = ({ w, className, children }: { w: Pick<Word, 'fr' | 'k'>; className?: string; children?: ReactNode }) => <span lang="fr" className={cx('mv-plaque', w.k === 'm' ? 'is-le' : w.k === 'f' ? 'is-la' : 'is-bare', w.fr.length > 15 && 'is-long', className)}><span>{typo(w.fr)}</span>{children}</span>;
export const phraseOf = (w: Word): Said | null => (!w.ph ? null : Array.isArray(w.ph) ? { fr: w.ph[0], en: w.ph[1], v: 'f' } : w.ph);
/** What one hears of a word: the word, or the phrase of a verb. */
export const voiced = (w: Word): Said => (w.ph && !Array.isArray(w.ph) ? w.ph : w);
/** What one says of a word, in the ground under the picture. */
export function Gloss({ w, children }: { w?: Word; children: ReactNode }) {
  const ph = w && phraseOf(w);
  return (
    <div className="mv-gloss" role="status">
      {w ? <>
        <p className="mv-gloss-word"><Plate w={w} /><Say s={w} /><span className="mv-gloss-en">{typo(w.en)}</span></p>
        {ph && <p className="mv-gloss-ph"><span lang="fr">{Array.isArray(w.ph) ? <Rich text={ph.fr} /> : <Spoken s={ph} />}</span> <small>{typo(ph.en)}</small></p>}
        {w.tip && <p className="mv-gloss-tip"><Rich text={w.tip} /></p>}
      </> : <p className="mv-gloss-how">{children}</p>}
    </div>
  );
}

/* ── A game ───────────────────────────────────────────────────────────────── */

/** The way to the end of a game: a line that Lucien paints, one stroke for each answer. */
export function Brush({ n, total }: { n: number; total: number }) {
  const w = 200, x = 6 + ((w - 12) * n) / total;
  return (
    <svg className="mv-brush" viewBox={`0 0 ${w + 22} 26`} role="img" aria-label={`${n} of ${total}`}>
      <path d={`M6 17H${w - 6}`} className="mv-brush-to" />
      {n > 0 && <path d={`M6 17Q${6 + (x - 6) / 3} 15.4 ${6 + (x - 6) / 2} 17T${x} 17`} className="mv-brush-done" />}
      <g transform={`translate(${x} 17) rotate(32)`}><path d="M-1.2 -13L1.2 -13L1.7 -26L-1.7 -26Z" fill="#dfa566" /><path d="M-3 -13H3V-8H-3Z" fill="#d8e0e8" /><path d="M-3 -8H3L2 1L-2 1Z" fill="#f0644b" /></g>
    </svg>
  );
}
interface GameProps { g: Rounds; title: string; how: string; children: ReactNode; className?: string; /** What stays on the page once the game is over. */ after?: ReactNode; bravo?: string; /** The picture takes the whole page. */ over?: boolean }
/** The frame of a game in rounds (inside/rounds.ts). */
export function GameFrame({ g, title, how, children, className, after, bravo = 'Bravo !' }: GameProps) {
  return (
    <Page at={g.page} round={g.over || g.won ? undefined : String(g.at)} className={cx('mv-game', className, g.over && 'is-over')}>
      <Head fr={title} en={g.over ? undefined : how} />
      {g.over ? <>{after}<Bravo g={g} bravo={bravo} /></> : children}
      <Brush n={Math.min(g.total, g.at + (g.won ? 1 : 0))} total={g.total} />
    </Page>
  );
}
export const Bravo = ({ g, bravo = 'Bravo !' }: { g: Rounds; bravo?: string }) => (
  <div className="mv-bravo"><p><b lang="fr">{typo(bravo)}</b> {g.right === g.total ? `All ${g.total} at the first try.` : g.right ? `${g.right} of ${g.total} at the first try.` : 'You found them all.'}</p><button type="button" className="mv-btn" onClick={g.playAgain}>Play again</button></div>
);
