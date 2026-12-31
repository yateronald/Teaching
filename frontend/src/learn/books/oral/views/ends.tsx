// The opening page of a chapter, its end, and the last page of the book.
import { useBook } from '../../inside/book';
import { useNav } from '../../inside/nav';
import { stateOf } from '../../inside/results';
import type { Chapter } from '../../inside/types';
import { typo } from '../../inside/typo';
import { Seal } from '../../tcf/views/shared';
import { useKept } from '../../store';
import { Icon } from '../art/Icons';
import { Plate } from '../art/Plates';
import { scenes, themes, useProgress } from './look';

export function PlatePage({ chapter, line, en }: { chapter: Chapter; line: string; en: string }) {
  return (
    <div className="bk-plate is-tcf is-oral">
      <p className="bk-caps">Chapter {chapter.mark}</p>
      <h2>{typo(chapter.name)}</h2>
      <div className="bk-plate-frame"><Plate id={chapter.id} /></div>
      <p className="bk-plate-line" lang="fr">{typo(line)}</p>
      <p className="bk-plate-en">{typo(en)}</p>
    </div>
  );
}

/** The two tasks, and the chapters of each. */
const TASKS = [
  { n: 2, chapters: ['ask', 'scenes'], marks: '2 and 3', ink: '#0b6b66' },
  { n: 3, chapters: ['argue', 'themes'], marks: '4 and 5', ink: '#c8412f' },
];

export function Done({ chapter }: { chapter: string }) {
  const book = useBook();
  const answers = useKept(k => k.answers);
  const { go } = useNav();
  const progress = useProgress();
  const mine = TASKS.find(t => t.chapters.includes(chapter));
  const { list, done, total, lit } = stateOf(book, [chapter], answers);
  const task = mine && stateOf(book, mine.chapters, answers);
  const topics = chapter === 'scenes' ? scenes() : chapter === 'themes' ? themes() : null;
  const verb = chapter === 'scenes' ? 'played' : 'spoken';
  return (
    <div className="bk-done">
      <header>
        {mine && <Seal n={mine.n} gold={!!task?.lit} ink={mine.ink} />}
        <div>
          <h4>{lit ? 'This chapter is finished' : `${done} of ${total} exercises finished`}</h4>
          {mine && <p className="bk-small">{task!.lit ? `Both chapters of Task ${mine.n} are finished: its seal is gold.` : `The seal of Task ${mine.n} turns to gold when chapters ${mine.marks} are finished: ${task!.done} of ${task!.total} exercises so far.`}</p>}
        </div>
      </header>
      {topics ? (
        <ul className="bk-done-topics is-ten">{topics.map(t => {
          const s = progress(t.id);
          return <li key={t.id}><button type="button" className={s.done ? 'is-done' : ''} onClick={() => go(t.id)}><Icon id={t.id} /><span lang="fr">{typo(t.title[0])}</span><small>{s.done && s.played ? `finished, ${verb}` : s.done ? 'exercises finished' : s.played ? verb : s.started ? 'started' : 'to do'}</small></button></li>;
        })}</ul>
      ) : (
        <ul className="bk-done-list">{list.map(({ ex, sheet, result }) => (
          <li key={ex.id}><button type="button" className="bk-link" onClick={() => go(sheet)}>{typo(ex.title)}</button><span>{result.done === 0 ? 'not started' : result.done < result.total ? `${result.done} of ${result.total}` : `${result.right} right out of ${result.total}`}</span></li>
        ))}</ul>
      )}
    </div>
  );
}

export function Colophon() {
  const book = useBook();
  const answers = useKept(k => k.answers);
  const { close, go } = useNav();
  const won = TASKS.map(t => stateOf(book, t.chapters, answers).lit);
  const both = won.every(Boolean);
  return (
    <div className="bk-colophon is-tcf is-oral">
      <div className="bk-colophon-seals">{TASKS.map((t, i) => <Seal key={t.n} n={t.n} gold={won[i]} ink={t.ink} />)}</div>
      <h2>{both ? 'Two seals of gold' : 'Good luck'}</h2>
      <p>{both ? 'You have done every exercise of the two tasks. Close the book and look at its cover.' : won.includes(true) ? 'One of the two seals is gold. Finish the exercises of the other task and its seal follows, here and on the cover.' : 'Finish the exercises of a task and its seal turns to gold, here and on the cover.'}</p>
      <p lang="fr"><i>Vous savez ce qu’on attend de vous. Maintenant, parlez.</i></p>
      <p className="bk-small">You know what they expect of you. Now, speak.</p>
      <div className="bk-colophon-go">
        <button type="button" className="bk-link" onClick={() => go('contents')}>Back to the contents</button>
        <button type="button" className="bk-link" onClick={close}>Close the book</button>
      </div>
      <p className="bk-small">© 2026 Maxime Yao<br />Learn French with Natives</p>
    </div>
  );
}
