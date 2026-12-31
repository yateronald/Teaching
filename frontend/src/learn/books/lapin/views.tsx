// The pages of « Poser un lapin » that are neither an expression nor a game: the opening
// pictures, the end of a chapter, and the first and last pages.
import type { ReactNode } from 'react';
import { useBook } from '../inside/book';
import { Shut } from '../inside/Closed';
import { useNav } from '../inside/nav';
import { stateOf } from '../inside/results';
import { Rich } from '../inside/Text';
import type { Book, Chapter, Given } from '../inside/types';
import { typo } from '../inside/typo';
import { setName, useKept } from '../store';
import { Rabbit } from './art/animals';
import { At, Floor, Print } from './art/ink';
import { PLATES } from './art/plates';
import { Bistro, Candle, Chair, Glass } from './art/things';
import { CentDone, Left, Letters, Themes, Today } from './cent';
import { ABOUT, placeOf } from './chapters';
import { ExprPage } from './expr';
import { Find, Guess, Machine, Memory, Name, Paint, Strip, Swap } from './games';
import { shortOf } from './hundred';
import { Draw, Head, Lapin, Page } from './ui';
// The common styles first, then those of this book: the order decides between two rules of the same weight.
import '../inside/pages.css';
import './lapin.css';
import './cent.css';

const known = (notes: Record<string, string>, from: number, to: number) => { let n = 0; for (let i = from; i <= to; i++) if (notes[`known:${i}`]) n++; return n; };

export function PlatePage({ chapter, line, en }: { chapter: Chapter; line: string; en: string }) {
  const Art = PLATES[chapter.id];
  return (
    <Page c={placeOf(chapter.id)} className="xp-plate">
      <div className="xp-plate-art"><Print view="0 0 300 300">{Art && <Art />}</Print></div>
      <div className="xp-plate-text">
        <span className="xp-no">{chapter.mark}</span>
        <div><h2 lang="fr">{typo(chapter.name)}</h2><p lang="fr">{typo(line)}</p><p className="xp-soft">{typo(en)}</p></div>
      </div>
    </Page>
  );
}

/** The end of a chapter: its ten drawings, printed in colour once the reader knows them. */
export const Done = ({ chapter }: { chapter: string }) => (chapter === 'cent' ? <CentDone /> : <TenDone chapter={chapter} />);
function TenDone({ chapter }: { chapter: string }) {
  const book = useBook();
  const { go } = useNav();
  const answers = useKept(k => k.answers), notes = useKept(k => k.notes);
  const { list, done, total, lit } = stateOf(book, [chapter], answers);
  const c = placeOf(chapter), first = (c - 1) * 10 + 1, n = known(notes, first, first + 9), next = book.chapters[c];
  return (
    <Page c={c} className="xp-done">
      <Head fr={n === 10 ? 'Dix sur dix !' : n ? `${n} sur dix` : 'Que savez-vous ?'} en={n === 10 ? 'You know all ten, and they are printed in full.' : 'Can you say each one aloud? Touch a drawing to check. The ones you know are printed in colour.'} />
      <ul className="xp-sheet">{Array.from({ length: 10 }, (_, i) => first + i).map(k => (
        <li key={k} className={notes[`known:${k}`] ? 'is-known' : ''}><button type="button" aria-label={shortOf(k)?.fr ?? `Expression ${k}`} onClick={() => go(`e-${k}`)}><Draw n={k} line={!notes[`known:${k}`]} at="xMidYMid slice" /><b>{k}</b></button></li>
      ))}</ul>
      {lit ? <p className="xp-lit-line"><strong>{total} exercises out of {total}.</strong> Look at the cover: something has taken its colour.</p> : (
        <div className="xp-todo"><p>{total - done === 1 ? 'One exercise left' : `${total - done} exercises left`} in this chapter{total - done > 4 && ', for example'}:</p>
          <ul>{list.filter(e => e.result.done < e.result.total).slice(0, 4).map(({ ex, sheet }) => <li key={ex.id}><button type="button" className="xp-link" lang="fr" onClick={() => go(sheet)}>{typo(ex.title)}</button></li>)}</ul></div>
      )}
      {next && <button type="button" className={`xp-btn${lit ? '' : ' is-plain'}`} onClick={() => go(next.id)}>{next.mark}. <span lang="fr">{typo(next.name)}</span></button>}
    </Page>
  );
}

/** Three drawings at the head of an exercise. */
export const Band = ({ data }: Given) => <div className="xp-band">{(data as number[]).map(n => <div key={n}><Draw n={n} at="xMidYMid slice" /></div>)}</div>;

/* ── The first pages, and the last one ────────────────────────────────────── */

export function Bookplate() {
  const name = useKept(k => k.name);
  return (
    <Page c={1} on="b" className="xp-bookplate">
      <Print view="0 0 300 300" at="xMidYMax meet"><At x={150} y={296} s={2.5} thin={0.6}><Rabbit mood="sly" bow="a" /></At></Print>
      <label><span lang="fr">Ce livre est à</span><input value={name} onChange={e => setName(e.target.value)} placeholder="your name" maxLength={40} autoComplete="off" spellCheck={false} /><small>It keeps your answers, your page, and the expressions you know.</small></label>
    </Page>
  );
}

export function TitlePage() {
  const { go } = useNav();
  return (
    <Page c={1} className="xp-titlepage">
      <div>
        <p className="xp-soft">Learn French with Natives</p>
        <h2 lang="fr"><span>Poser</span> <span>un lapin</span></h2>
        <p className="xp-under" lang="fr">{typo('et 99 autres expressions françaises')}</p>
        <p>One hundred things French people say all day long, that make no sense word for word. Each one is drawn exactly as it is said.</p>
        <button type="button" className="xp-btn" onClick={() => go('animaux')}>Start with the animals</button>
      </div>
      <div className="xp-low"><Print view="0 0 300 200" at="xMidYMax meet"><Floor y={172} f="b" />
        <At x={64} y={172}><Chair f="a" h={42} /></At><At x={150} y={172}><Bistro w={52} h={70} cloth={30} f="p" /></At><At x={150} y={102}><Candle /></At><At x={122} y={101} s={0.9}><Glass full={false} /></At><At x={180} y={101} s={0.9}><Glass full={false} /></At>
      </Print></div>
    </Page>
  );
}

export function Contents() {
  const { go, pageOf } = useNav();
  const book = useBook();
  const answers = useKept(k => k.answers), notes = useKept(k => k.notes);
  const n = known(notes, 1, 100);
  return (
    <Page className="xp-contents">
      <nav aria-label="Contents">
        <Head fr="Dix fois dix" en={n ? `You know ${n} of the hundred so far.` : 'Ten chapters of ten expressions, and one to have them all.'} />
        <ol>{book.chapters.map((ch, i) => {
          const c = i + 1, k = known(notes, c * 10 - 9, c * 10);
          return (
            <li key={ch.id} className={`xp-c${c}${i % 2 ? ' is-b' : ''}`}><button type="button" onClick={() => go(ch.id)}>
              <strong>{ch.mark}</strong><span><b lang="fr">{typo(ch.name)}</b><small>{ABOUT[ch.id]}{c < 11 && k > 0 && `, ${k} known`}</small></span><Shut to={ch.id} />{stateOf(book, [ch.id], answers).lit && <Lapin on />}<em>{pageOf(ch.id)}</em>
            </button></li>
          );
        })}</ol>
      </nav>
    </Page>
  );
}

const TIPS: [ReactNode, string, string][] = [
  [<Draw key="a" n={2} at="xMidYMid slice" />, 'Look first', 'The drawing shows what the words say, one by one. Laugh, then read what the expression really means.'],
  [<Draw key="b" n={6} at="xMidYMid slice" />, 'Say it aloud', 'A small speaker means that a French voice has recorded the sentence. Listen, and say it after them.'],
  [<Draw key="c" n={8} at="xMidYMid slice" />, 'Hide the meanings', 'At the foot of every page. The English disappears in the whole book: do you still know?'],
  [<Draw key="d" n={1} at="xMidYMid slice" />, 'I know it', 'Press the rabbit when you are sure. The drawing is then printed in colour at the end of the chapter.'],
];
export const Guide = () => (
  <Page c={1} on="bl" className="xp-guide">
    <Head fr="Mode d’emploi" en="Two or three pages a day are enough. An expression is learnt when you have used it." />
    <ul>{TIPS.map(([art, t, d]) => <li key={t}><div>{art}</div><p><b>{t}</b> <Rich text={d} /></p></li>)}</ul>
    <dl>
      <div><dt>Everyday French</dt><dd>With anyone, at work too.</dd></div>
      <div><dt>Informal</dt><dd>With friends, family, close colleagues.</dd></div>
      <div><dt>Very informal</dt><dd>Understand it. Use it only with people you know well.</dd></div>
    </dl>
  </Page>
);

export function Colophon() {
  const { close, go } = useNav();
  const notes = useKept(k => k.notes), name = useKept(k => k.name), n = known(notes, 1, 100);
  return (
    <Page c={1} on="b" className="xp-colophon">
      <div>
        <h2 lang="fr">{typo('Fin.')}</h2>
        <p>{n === 100 ? `One hundred out of one hundred${name ? `, ${name}` : ''}. The rabbit takes off its hat.` : !n ? `The hundred are all here${name ? `, ${name}` : ''}. Press “I know it” on a page when you are sure of it. There is no hurry: unlike rabbits, books wait for you.` : `You know ${n} of the hundred${name ? `, ${name}` : ''}. The others are not going anywhere: unlike rabbits, books wait for you.`}</p>
        <div className="xp-buttons"><button type="button" className="xp-btn" onClick={() => go('contents')}>Back to the contents</button><button type="button" className="xp-btn is-plain" onClick={close}>Close the book</button></div>
        <p className="xp-small">Drawn and printed in flat inks. © 2026 Learn French with Natives</p>
      </div>
      <div className="xp-low"><Print view="0 0 300 200" at="xMidYMax meet"><Floor y={172} f="a" /><At x={150} y={172} s={1.3}><Chair f="p" /></At></Print></div>
    </Page>
  );
}

export const VIEWS: Book['views'] = { bookplate: Bookplate, title: TitlePage, contents: Contents, guide: Guide, colophon: Colophon, expr: ExprPage, band: Band, today: Today, left: Left, themes: Themes, letters: Letters, guess: Guess, name: Name, find: Find, memory: Memory, strip: Strip, swap: Swap, paint: Paint, machine: Machine };
