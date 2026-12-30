// What the drawn pages share: the paper and its size, the titles, the button that speaks,
// and the frame of a game.
import { useLayoutEffect, useRef, type ReactNode, type RefObject } from 'react';
import { useNav } from '../inside/nav';
import { type Rounds, voiceOf } from '../inside/rounds';
import { Rich } from '../inside/Text';
import { typo } from '../inside/typo';
import { canSay, say, useSaying, type Voice } from '../inside/voice';
import { useDraft } from '../store';
import { P } from './art/kit';
import type { Said } from './types';

/** A page whose text is too long for this screen is printed a little smaller, step by step. */
function fit(el: HTMLDivElement | null) {
  if (!el || !el.clientHeight) return;
  const box = `${el.clientWidth}.${el.clientHeight}`;
  if (el.dataset.box !== box) { el.dataset.box = box; el.style.fontSize = ''; }
  for (let size = parseFloat(el.style.fontSize) || 1; el.scrollHeight > el.clientHeight + 1 && size > 0.7;) { size -= 0.02; el.style.fontSize = `${size.toFixed(2)}em`; }
}
export function Page({ className = '', children, at }: { className?: string; children: ReactNode; at?: RefObject<HTMLDivElement | null> }) {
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
  return <div ref={ref} className={`mt-page ${className}${reduced ? ' is-still' : ''}`}>{children}</div>;
}

export const Head = ({ fr, en, children }: { fr: string; en?: string; children?: ReactNode }) => (
  <header className="mt-head"><h3 lang="fr">{typo(fr)}</h3>{en && <p><Rich text={en} /></p>}{children}</header>
);

export const Ear = () => (
  <svg viewBox="0 0 32 32" className="mt-ear" aria-hidden="true"><path d="M3 12H9L17 5V27L9 20H3Z" fill="currentColor" /><g fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round"><path d="M21 11.5Q24 16 21 20.5" /><path d="M25 7.5Q31 16 25 24.5" className="mt-ear-far" /></g></svg>
);
/** Says it again. Nothing is shown when there is no recording of it. */
export function Say({ text, voice, label }: { text: string; voice?: Voice; label?: string }) {
  const on = useSaying() === text;
  if (!canSay(text, voice)) return null;
  return <button type="button" className={`mt-say${on ? ' is-on' : ''}`} onClick={() => { void say(text, voice); }} aria-label={label ?? 'Listen'}><Ear /></button>;
}

/** The way to the end of a game: the windows of a house, one lit for each thing found. */
export const Windows = ({ n, total }: { n: number; total: number }) => (
  <svg className="mt-windows" viewBox={`0 0 ${total * 20 + 4} 32`} role="img" aria-label={`${n} of ${total}`}>
    <path d={`M0 0H${total * 20 + 4}V32H0Z`} fill={P.brick} />
    {Array.from({ length: total }, (_, i) => <g key={i} transform={`translate(${i * 20 + 5} 6)`}><path d="M-1 -1H15V21H-1Z" fill={P.cream} /><path d="M1 1H13V19H1Z" fill={i < n ? P.lamp : P.night} className={i < n ? 'mt-lit' : undefined} /><path d="M7 1V19M1 8H13" stroke={P.cream} strokeWidth="1.2" /></g>)}
  </svg>
);

/** `after`: what has been made in the game, to look at once it is over. `count`: what is done, when it is not one thing by round. */
export function Game({ g, title, how, children, className = '', after, count }: { g: Rounds; title: string; how: string; children: ReactNode; className?: string; after?: ReactNode; count?: number }) {
  const { over, won, at, total, page, right, playAgain } = g;
  return (
    <Page at={page} className={`mt-game ${className}${over ? ' is-over' : ''}`}>
      <Head fr={title} en={over ? undefined : how} />
      {over ? (
        <div className={`mt-over${after ? ' has-after' : ''}`}>
          {after ?? <Windows n={total} total={total} />}
          <p className="mt-bravo"><b lang="fr">Bravo !</b> {right === total ? 'All of them at the first try.' : right ? `${right} of ${total} at the first try.` : 'You found them all.'}</p>
          <button type="button" className="mt-btn is-plain" onClick={playAgain}>Play again</button>
        </div>
      ) : children}
      {!over && <footer className="mt-foot"><Windows n={count ?? at + (won ? 1 : 0)} total={total} /></footer>}
    </Page>
  );
}

/** What is asked. One hears it first; it can be read too, and is always written once it has been found. */
export function Asked({ word, id, open, label }: { word: Said; id: string; open?: boolean; label?: string }) {
  const text = voiceOf(word), heard = canSay(text, word.v), on = useSaying() === text;
  const [read, setRead] = useDraft(`${id}/read`, '');
  const shown = open || !heard || !!read;
  return (
    <div className={`mt-asked${heard ? '' : ' is-silent'}`}>
      {heard && <button type="button" className={`mt-asked-ear${on ? ' is-on' : ''}`} onClick={() => { void say(text, word.v); }} aria-label="Listen"><Ear /></button>}
      <div>
        {label && <small>{label}</small>}
        {shown ? <p lang="fr">{typo(word.fr)}</p> : <button type="button" className="mt-link" onClick={() => setRead('1')}>Read it instead</button>}
        {open && <small>{typo(word.en)}</small>}
      </div>
    </div>
  );
}
