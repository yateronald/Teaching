// What the pages share: the paper and its size, the titles, the voice, the groups said in one
// breath, and the line whose knots come undone.
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode, type RefObject } from 'react';
import { chapterOf, useBook } from '../../inside/book';
import { useNav } from '../../inside/nav';
import { Rich } from '../../inside/Text';
import { typo } from '../../inside/typo';
import { canSay, say, useSaying, type Voice } from '../../inside/voice';
import type { Said } from '../types';

/** A page whose text is too long for this screen is printed a little smaller, step by step. */
function fit(el: HTMLDivElement | null) {
  if (!el || !el.clientHeight) return;
  const box = `${el.clientWidth}.${el.clientHeight}`;
  if (el.dataset.box !== box) { el.dataset.box = box; el.style.fontSize = ''; }
  for (let size = parseFloat(el.style.fontSize) || 1; el.scrollHeight > el.clientHeight + 1 && size > 0.8;) { size -= 0.02; el.style.fontSize = `${size.toFixed(2)}em`; }
}
/** `of`: the chapter whose name is printed at the top. */
export function Page({ className = '', children, at, of }: { className?: string; children: ReactNode; at?: RefObject<HTMLDivElement | null>; of?: string }) {
  const book = useBook();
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
  const name = chapterOf(book, of)?.name;
  return <div ref={ref} className={`fl-page ${className}${reduced ? ' is-still' : ''}`}>{name && <p className="bk-running" aria-hidden="true"><span lang="fr">{typo(name)}</span></p>}{children}</div>;
}

export const Head = ({ kicker, title, how, fr }: { kicker?: string; title: string; how?: string; fr?: true }) => (
  <header className="fl-head">{kicker && <p className="bk-kicker">{kicker}</p>}<h3 lang={fr ? 'fr' : undefined}><Rich text={title} /></h3>{how && <p className="fl-how"><Rich text={how} /></p>}</header>
);

/** What is recorded for a sentence whose groups or key words are marked. */
export const voiced = (w: Said) => w.say ?? w.fr.replace(/\*\*/g, '').replace(/ \/ /g, ' ');
const Ear = () => <svg viewBox="0 0 32 24" className="fl-ear" aria-hidden="true"><path d="M2 9H7L14 3V21L7 15H2ZM18.500 8Q22 12 18.500 16M22.500 4.500Q29 12 22.500 19.500" /></svg>;
/** Says it. Nothing is shown when there is no recording of it. */
export function Say({ text, voice, label = 'Listen' }: { text: string; voice?: Voice; label?: string }) {
  const on = useSaying() === text;
  if (!canSay(text, voice)) return null;
  return <button type="button" className={`fl-say${on ? ' is-on' : ''}`} onClick={() => { void say(text, voice); }} aria-label={label}><Ear /></button>;
}

/** The groups said in one breath: under each of them, a line that rises on its last syllable. */
export function Breath({ text, at }: { text: string; at?: number }) {
  const groups = text.split(' / ');
  if (groups.length < 2 && at === undefined) return <Rich text={text} />;
  return <span className="fl-breath">{groups.map((g, i) => <span key={i} className={at === undefined ? '' : i < at ? 'is-past' : i === at ? 'is-now' : 'is-next'}><Rich text={g} /><svg viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true"><path d="M0 8C30 8 55 8.500 72 7C84 6 86 1.500 91 1.500C96 1.500 96 8 100 8" /></svg></span>).flatMap((g, i) => (i ? [' ', g] : [g]))}</span>;
}

/** The way through an exercise: a line with a knot for each thing to find. */
export const Track = ({ n, total, label }: { n: number; total: number; label?: string }) => {
  const cell = (i: number, knot: boolean) => (knot ? `C${i * 24 + 15} 14 ${i * 24 + 21} 3 ${i * 24 + 12} 3C${i * 24 + 3} 3 ${i * 24 + 9} 14 ${i * 24 + 24} 14` : `H${i * 24 + 24}`);
  const from = (a: number, b: number, knot: boolean) => `M${a * 24} 14${Array.from({ length: b - a }, (_, k) => cell(a + k, knot)).join('')}`;
  return (
    <svg className="fl-track" viewBox={`-2 0 ${total * 24 + 4} 18`} role="img" aria-label={label ?? `${n} of ${total}`}>
      {n < total && <path d={from(n, total, true)} className="is-left" />}
      {n > 0 && <path d={from(0, n, false)} className="is-done" />}
    </svg>
  );
};

export const two = (n: number) => String(n).padStart(2, '0');
export const clock = (s: number) => `${Math.floor(s / 60)}:${two(s % 60)}`;
/** The seconds since `start`; 0 as long as nothing has started. */
export function useElapsed(start: string) {
  const [now, tick] = useState(() => Date.now());
  useEffect(() => {
    if (!start) return;
    const id = window.setInterval(() => tick(Date.now()), 250);
    return () => window.clearInterval(id);
  }, [start]);
  return start ? Math.max(0, (now - Number(start)) / 1000) : 0;
}
export const any = (n: number) => Math.floor(Math.random() * n);
export const classes = (...list: (string | false | undefined)[]) => list.filter(Boolean).join(' ');
/** The chapter of an exercise: its name starts with it. */
export const chapterIn = (id: string) => id.split('-')[0];
