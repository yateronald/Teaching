// A chapter opens on two pages and one line: the picture on the left, the key on the right. And its end.
import { useBook } from '../../inside/book';
import { useNav } from '../../inside/nav';
import { stateOf } from '../../inside/results';
import { Rich } from '../../inside/Text';
import type { Chapter, Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { useKept } from '../../store';
import { Draw } from '../art/Draw';
import { ART, type Art, type ArtName } from '../art/lines';
import { CHAPTERS, WINS } from '../chapters';
import type { KeyData } from '../types';
import { Page, Track } from './ui';

export function PlatePage({ chapter, line, en }: { chapter: Chapter; line: string; en: string }) {
  return (
    <Page className="fl-plate is-bare">
      <Draw art={chapter.id as ArtName} self box={[0, 0, 300, 420]} fit="xMidYMax slice" />
      <header><p className="fl-no">Clé {chapter.mark}</p><h2 lang="fr">{typo(chapter.name)}</h2></header>
      <footer><p lang="fr">{typo(line)}</p><p>{typo(en)}</p></footer>
    </Page>
  );
}

/** `arg`: the chapter. The line comes in from the left at the same height as it left the picture; the sentence stands on it. */
export function Key({ arg, data }: Given) {
  const d = data as KeyData;
  // What the right page shows of the drawing: most often, only the band around its line.
  const [top, bottom] = (ART[arg as ArtName] as Art).right ?? [270, 312];
  return (
    <Page className="fl-key is-bare">
      <div className="fl-key-text">{d.text.map(t => <p key={t}><Rich text={t} /></p>)}</div>
      <p className="fl-key-say" lang="fr">{typo(d.fr)}</p>
      <Draw art={arg as ArtName} self box={[300, top, 300, bottom - top]} className="fl-key-line" />
      <div className="fl-key-todo"><p>{typo(d.en)}</p><p><Rich text={d.todo} /></p></div>
    </Page>
  );
}

export function Done({ chapter }: { chapter: string }) {
  const book = useBook();
  const answers = useKept(k => k.answers);
  const { go } = useNav();
  const { list, done, total, lit } = stateOf(book, [chapter], answers);
  const i = CHAPTERS.findIndex(c => c.id === chapter), next = CHAPTERS[i + 1];
  const pair = stateOf(book, WINS[Math.floor(i / 2)], answers);
  const [a, b] = WINS[Math.floor(i / 2)].map(id => CHAPTERS.find(c => c.id === id)!);
  return (
    <Page className="fl-done" of={chapter}>
      <h3 lang="fr">{lit ? 'La ligne est libre.' : 'Encore quelques nœuds.'}</h3>
      <p className="fl-how">{lit ? 'The line runs free: every exercise of this chapter is done.' : `A few knots left: ${done} of ${total} exercises are done. Touch a knot to go there.`}</p>
      <ul>{list.map(({ ex, sheet, result }) => {
        const over = result.done === result.total;
        return <li key={ex.id}><button type="button" onClick={() => go(sheet)}><Track n={over ? 1 : 0} total={1} label={over ? 'done' : 'to do'} /><span><b>{typo(ex.title)}</b><small>{result.done === 0 ? 'not started' : over ? `${result.right} right out of ${result.total}` : `${result.done} of ${result.total}`}</small></span></button></li>;
      })}</ul>
      <footer>
        <p>{pair.lit ? 'Keys ' : `When keys ${a.mark} and ${b.mark} are both free, `}{pair.lit ? `${a.mark} and ${b.mark} are free: look at the line on the cover of the book.` : 'the line on the cover of the book goes further.'}</p>
        {next && <p><button type="button" className="bk-link" onClick={() => go(next.id)}>Next key: <span lang="fr">{typo(next.name)}</span></button></p>}
      </footer>
    </Page>
  );
}
