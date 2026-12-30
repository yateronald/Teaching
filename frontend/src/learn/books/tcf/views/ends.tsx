// The opening page of a chapter, its end, and the last page of the book.
import { gear, rosette } from '../../art/geometry';
import { useBook } from '../../inside/book';
import { useNav } from '../../inside/nav';
import { stateOf } from '../../inside/results';
import type { Chapter } from '../../inside/types';
import { typo } from '../../inside/typo';
import { useKept } from '../../store';
import { Icon } from '../art/Icons';
import { Plate } from '../art/Plates';
import { topicsOf } from './look';
import { useTopics } from './useTopics';

export function PlatePage({ chapter, line, en }: { chapter: Chapter; line: string; en: string }) {
  return (
    <div className="bk-plate is-tcf">
      <p className="bk-caps">Chapter {chapter.mark}</p>
      <h2>{typo(chapter.name)}</h2>
      <div className="bk-plate-frame"><Plate id={chapter.id} /></div>
      <p className="bk-plate-line" lang="fr">{typo(line)}</p>
      <p className="bk-plate-en">{typo(en)}</p>
    </div>
  );
}

const TASK_OF: Record<string, 1 | 2 | 3> = { 'task-1': 1, 'topics-1': 1, 'task-2': 2, 'topics-2': 2, 'task-3': 3, 'topics-3': 3 };
const COLOURS = ['', '#0c6850', '#b57708', '#c8412f'];

/** The seal of a task: the one on the cover. */
function Seal({ n, gold }: { n: 1 | 2 | 3; gold: boolean }) {
  return (
    <svg className="bk-seal" viewBox="0 0 80 80" aria-hidden="true">
      <path d={gear(40, 40, 37, 28, 2.6)} fill={gold ? '#d9a02c' : COLOURS[n]} /><path d={rosette(40, 40, 27, { waves: 12, lines: 4, depth: 0.24, points: 96 })} fill="none" stroke={gold ? '#fff3c9' : '#fbf4e2'} strokeWidth=".5" opacity=".7" />
      <circle cx="40" cy="40" r="17" fill={gold ? '#fff3c9' : '#fbf4e2'} /><text x="40" y="49" textAnchor="middle" fontSize="25" className="bk-cover-serif" fill={gold ? '#8a5f1d' : COLOURS[n]}>{n}</text>
    </svg>
  );
}

export function Done({ chapter }: { chapter: string }) {
  const book = useBook();
  const answers = useKept(k => k.answers);
  const { go } = useNav();
  const topic = useTopics();
  const n = TASK_OF[chapter];
  const { list, done, total, lit } = stateOf(book, [chapter], answers);
  const task = n ? stateOf(book, [`task-${n}`, `topics-${n}`], answers) : null;
  const topics = chapter.startsWith('topics') ? topicsOf(n) : null;
  return (
    <div className="bk-done">
      <header>
        {n && <Seal n={n} gold={!!task?.lit} />}
        <div>
          <h4>{lit ? 'This chapter is finished' : `${done} of ${total} exercises finished`}</h4>
          {n && <p className="bk-small">{task!.lit ? `Both chapters of Task ${n} are finished: its seal is gold.` : `The seal of Task ${n} turns to gold when chapters ${n * 2} and ${n * 2 + 1} are finished: ${task!.done} of ${task!.total} exercises so far.`}</p>}
        </div>
      </header>
      {topics ? (
        <ul className={`bk-done-topics${topics.length === 10 ? ' is-ten' : ''}`}>{topics.map(t => {
          const s = topic(t.id);
          return <li key={t.id}><button type="button" className={s.done ? 'is-done' : ''} onClick={() => go(t.id)}><Icon id={t.id} /><span lang="fr">{typo(t.title[0])}</span><small>{s.done ? 'finished' : s.written ? 'text written' : s.started ? 'started' : 'to do'}</small></button></li>;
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
  const won = ([1, 2, 3] as const).map(n => stateOf(book, [`task-${n}`, `topics-${n}`], answers).lit);
  const count = won.filter(Boolean).length;
  return (
    <div className="bk-colophon is-tcf">
      <div className="bk-colophon-seals">{([1, 2, 3] as const).map(n => <Seal key={n} n={n} gold={won[n - 1]} />)}</div>
      <h2>{count === 3 ? 'Three seals of gold' : 'Good luck'}</h2>
      <p>{count === 3 ? 'You have done every exercise of the three tasks. Close the book and look at its cover.' : count ? `${count} of the three seals ${count === 1 ? 'is' : 'are'} gold. Finish the exercises of a task and its seal follows, here and on the cover.` : 'Finish the exercises of a task and its seal turns to gold, here and on the cover.'}</p>
      <p lang="fr"><i>Vous savez ce qu’on attend de vous. Maintenant, écrivez.</i></p>
      <p className="bk-small">You know what they expect of you. Now, write.</p>
      <div className="bk-colophon-go">
        <button type="button" className="bk-link" onClick={() => go('contents')}>Back to the contents</button>
        <button type="button" className="bk-link" onClick={close}>Close the book</button>
      </div>
      <p className="bk-small">© 2026 Maxime Yao<br />Learn French with Natives</p>
    </div>
  );
}
