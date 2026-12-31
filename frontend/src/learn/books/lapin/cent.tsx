// The last chapter: the expression of the day, what is known and what is left, the two
// indexes, and the end of it all.
import { useState } from 'react';
import { useBook } from '../inside/book';
import { useNav } from '../inside/nav';
import { stateOf } from '../inside/results';
import type { Given } from '../inside/types';
import { typo } from '../inside/typo';
import { useKept } from '../store';
import { Cat, Rabbit } from './art/animals';
import { At, Floor, Print } from './art/ink';
import { Cake } from './art/food';
import { Bistro, Candle } from './art/things';
import { ABOUT } from './chapters';
import { shortOf } from './hundred';
import type { CentLine } from './types';
import { chapterOfN, classes, Draw, Head, Lapin, Page, Say } from './ui';

const today = () => { const d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 864e5); };

/** One of the hundred for every day; the same one until midnight. */
export function Today({ data }: Given) {
  const all = data as { n: number; fr: string; lit: string; en: string; say?: string }[];
  const { go } = useNav();
  const [day] = useState(today), [more, setMore] = useState(0), [seen, setSeen] = useState(-1);
  const e = all[((day + more) * 37) % all.length], date = new Intl.DateTimeFormat('fr', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date(day * 864e5 + 432e5));
  return (
    <Page c={11} className="xp-today">
      <Head fr={more ? 'Une autre, au hasard' : 'L’expression du jour'} en={more ? 'Still today, but another one.' : 'A new one every day. Say it once to somebody before tonight.'} />
      <div className="xp-frame"><Draw n={e.n} /></div>
      <div className="xp-today-text">
        {!more && <p className="xp-soft" lang="fr">{date}</p>}
        <h3 lang="fr">{typo(e.fr)} <Say text={e.say ?? e.fr} label={`Listen: ${e.fr}`} /></h3>
        <p className="xp-lit">{typo(`“${e.lit}”`)}</p>
        {seen === e.n ? <p className="xp-mean">{typo(e.en)}</p> : <button type="button" className="xp-btn is-plain" onClick={() => setSeen(e.n)}>What does it mean?</button>}
      </div>
      <div className="xp-tools"><button type="button" className="xp-link" onClick={() => go(`e-${e.n}`)}>Page of number {e.n}</button><button type="button" className="xp-link" onClick={() => setMore(more + 1)}>Another one</button></div>
    </Page>
  );
}

/** A hundred squares: the ones that are known have taken their ink. */
export function Left() {
  const { go } = useNav();
  const notes = useKept(k => k.notes);
  const known = (n: number) => !!notes[`known:${n}`], n = Array.from({ length: 100 }, (_, i) => i + 1).filter(known).length;
  const next = () => { const left = Array.from({ length: 100 }, (_, i) => i + 1).filter(k => !known(k)); go(`e-${left[Math.floor(Math.random() * left.length)]}`); };
  return (
    <Page c={11} on="bl" className="xp-left">
      <Head fr={n === 100 ? 'Cent sur cent !' : n ? `${n} de gagnée${n > 1 ? 's' : ''}` : 'Où en êtes-vous ?'} en={n === 100 ? 'All of them. There is nothing left to learn here: go and use them.' : `${n ? `You know ${n === 1 ? 'one' : n}, and ${100 - n} are waiting.` : 'Each square is an expression.'} A square is printed when you press “I know it” on its page.`} />
      <div className="xp-hundred">{Array.from({ length: 100 }, (_, i) => i + 1).map(k => <button key={k} type="button" className={classes(`xp-c${chapterOfN(k)}`, known(k) && 'is-known')} aria-label={`${k}${shortOf(k) ? `, ${shortOf(k)!.fr}` : ''}${known(k) ? ', known' : ''}`} onClick={() => go(`e-${k}`)}>{k}</button>)}</div>
      {n < 100 && <button type="button" className="xp-btn" onClick={next}>Show me one I do not know</button>}
    </Page>
  );
}

const Entry = ({ line, word }: { line: CentLine; word?: boolean }) => {
  const { go } = useNav();
  const known = useKept(k => k.notes)[`known:${line.n}`];
  return <li><button type="button" onClick={() => go(`e-${line.n}`)}><i>{line.n}</i><span lang="fr">{word ? <><b>{typo(line.word)}</b><small>{typo(line.fr)}</small></> : typo(line.fr)}</span>{known && <Lapin on />}</button></li>;
};
/** Two themes to a page, each on its own paper. */
export function Themes({ data }: Given) {
  const lines = data as CentLine[], book = useBook();
  return (
    <Page className="xp-themes">{[lines.slice(0, 10), lines.slice(10)].map(ten => {
      const c = chapterOfN(ten[0].n), ch = book.chapters[c - 1];
      return <section key={c} className={`xp-c${c}`}><h3><span lang="fr">{typo(ch.name)}</span> <small>{ABOUT[ch.id]}</small></h3><ul>{ten.map(l => <Entry key={l.n} line={l} />)}</ul></section>;
    })}</Page>
  );
}
export function Letters({ data }: Given) {
  const lines = data as CentLine[], cap = (s: string) => s[0].toLocaleUpperCase('fr') + s.slice(1);
  return (
    <Page c={11} className="xp-letters">
      <header className="xp-head"><h3><span lang="fr">{typo(`${cap(lines[0].word)} – ${lines[lines.length - 1].word}`)}</span> <small>by letter</small></h3></header>
      <ul>{lines.map(l => <Entry key={l.n} line={l} word />)}</ul>
    </Page>
  );
}

/** The end of the last chapter, and of the book. */
export function CentDone() {
  const book = useBook();
  const { go } = useNav();
  const answers = useKept(k => k.answers);
  const all = stateOf(book, book.chapters.map(c => c.id), answers), left = book.chapters.filter(c => !stateOf(book, [c.id], answers).lit);
  return (
    <Page c={11} on="al" className="xp-centdone">
      <Head fr={all.lit ? 'Tout est en couleurs !' : 'Il reste une chaise'} en={all.lit ? `${all.total} exercises out of ${all.total}. Close the book, and look at the cover.` : `${all.done} exercises out of ${all.total}. Each chapter you finish prints something on the cover.`} />
      {left.length > 0 && <ul className="xp-chairs">{left.map(c => <li key={c.id}><button type="button" className="xp-link" onClick={() => go(c.id)}>{c.mark}. <span lang="fr">{typo(c.name)}</span></button></li>)}</ul>}
      <button type="button" className="xp-btn" onClick={() => go('contents')}>Back to the contents</button>
      <div className="xp-low"><Print view="0 0 300 190" at="xMidYMax meet"><Floor y={164} f="b" />
        <At x={64} y={166} s={1.02}><Rabbit mood="smile" bow="a" /></At>{all.lit && <At x={238} y={166} s={1.05} flip><Cat f="b" mood="calm" /></At>}
        <At x={150} y={166}><Bistro w={58} h={64} cloth={28} f="p" /></At><At x={138} y={101} s={0.5}><Cake /></At><At x={180} y={102} s={0.8}><Candle /></At>
      </Print></div>
    </Page>
  );
}
