// Before the first chapter: the endpaper, the title, the contents, how to use the book.
import { useBook } from '../../inside/book';
import { Shut } from '../../inside/Closed';
import { useNav } from '../../inside/nav';
import { stateOf } from '../../inside/results';
import { Rich } from '../../inside/Text';
import type { Ink } from '../../inside/types';
import { typo } from '../../inside/typo';
import { PageLink } from '../../tcf/views/shared';
import { setName, useKept } from '../../store';
import { Microphone, Waves } from '../art/Microphone';

/** Waves of sound, one row over the other. */
const ROWS = [[0, 28], [14, 0], [28, 28], [42, 0], [56, 28]].map(([y, x]) => ({ y, at: [x - 28, x + 28, x + 84].filter(v => v > -29 && v < 85) }));

export function Bookplate() {
  const name = useKept(k => k.name);
  return (
    <div className="bk-endpaper is-tcf is-oral">
      <svg className="bk-endpaper-art" aria-hidden="true">
        <defs><pattern id="bk-endpaper-oral" width="56" height="28" patternUnits="userSpaceOnUse">
          {ROWS.map(({ y, at }) => at.map(x => (
            <g key={`${x}.${y}`} fill="none" strokeWidth="1.1"><circle cx={x} cy={y} r="28" fill="#4f1f47" stroke="#e9a320" /><circle cx={x} cy={y} r="20.5" stroke="#e9a320" opacity=".75" /><circle cx={x} cy={y} r="13" stroke="#e05848" /><circle cx={x} cy={y} r="5" fill="#e9a320" stroke="none" /></g>
          )))}
        </pattern></defs>
        <rect width="100%" height="100%" fill="url(#bk-endpaper-oral)" />
      </svg>
      <label className="bk-bookplate">
        <span lang="fr">Ce livre appartient à</span>
        <input value={name} onChange={e => setName(e.target.value)} placeholder="your name" maxLength={40} autoComplete="off" spellCheck={false} />
        <small>This book belongs to you. It keeps your name, your answers and your plans.</small>
      </label>
    </div>
  );
}

const FIGURES: [string, string][] = [['15', 'scenes'], ['210', 'questions'], ['7', 'structures'], ['80', 'arguments'], ['195', 'words']];

export function TitlePage() {
  return (
    <div className="bk-titlepage is-tcf is-oral">
      <p className="bk-caps">Learn French with Natives</p>
      <div>
        <h2>TCF Canada</h2>
        <p className="bk-titlepage-more" lang="fr">Expression orale</p>
      </div>
      <p className="bk-titlepage-sub"><span lang="fr">Réussir les tâches 2 et 3 de l’oral</span><br />Tasks 2 and 3 of the speaking test, step by step</p>
      <svg viewBox="0 0 160 84" aria-hidden="true"><Waves /><g transform="translate(80 26) scale(.5)"><Microphone /></g></svg>
      <dl className="bk-figures">{FIGURES.map(([n, what]) => <div key={what}><dt>{n}</dt><dd>{what}</dd></div>)}</dl>
      <div>
        <p className="bk-titlepage-by">Maxime Yao</p>
        <p className="bk-small">Levels B1 to C1. <span lang="fr">Édition septembre 2026</span></p>
      </div>
    </div>
  );
}

const PARTS: { fr: string; en: string; ink: Ink; list: [string, string][] }[] = [
  { fr: 'Repères', en: 'landmarks', ink: 'ref', list: [['oral', 'The test at a glance']] },
  { fr: 'Tâche 2', en: 'you ask the questions', ink: 't2', list: [['ask', 'The method'], ['scenes', 'Fifteen scenes']] },
  { fr: 'Tâche 3', en: 'you defend an opinion', ink: 't3', list: [['argue', 'The method'], ['themes', 'Ten themes']] },
  { fr: 'Français → anglais', en: 'words and expressions', ink: 'ref', list: [['words', 'The words to know']] },
  { fr: 'Le jour J', en: 'the big day', ink: 'ref', list: [['day', 'Exam-day toolkit']] },
];

export function Contents() {
  const { go, pageOf } = useNav();
  const book = useBook();
  const answers = useKept(k => k.answers);
  return (
    <nav className="bk-toc is-tcf is-oral" aria-label="Contents">
      <h2>Contents</h2>
      <button type="button" className="bk-toc-line is-front" onClick={() => go('guide')}><span className="bk-toc-num" /><span>How to use this book</span><i aria-hidden="true" /><b>{pageOf('guide')}</b></button>
      {PARTS.map(p => (
        <section key={p.fr} className={`is-${p.ink}`}>
          <h3><span lang="fr">{p.fr}</span> <small>{p.en}</small></h3>
          <ol>{p.list.map(([id, name]) => {
            const { total, done } = stateOf(book, [id], answers);
            return (
              <li key={id}><button type="button" className="bk-toc-line" onClick={() => go(id)}>
                <span className="bk-toc-num">{book.chapters.find(c => c.id === id)!.mark}</span><span>{name}</span><i aria-hidden="true" />
                {done > 0 && <small>{done === total ? 'finished' : `${done} of ${total} exercises`}</small>}<Shut to={id} /><b>{pageOf(id)}</b>
              </button></li>
            );
          })}</ol>
        </section>
      ))}
    </nav>
  );
}

export function Guide() {
  return (
    <div className="bk-guide">
      <section className="is-t2"><h4><span lang="fr">Tâche 2</span></h4><p>Learn the method <PageLink to="ask">chapter 2</PageLink>, then practise scene by scene <PageLink to="scenes">chapter 3</PageLink>. Time two minutes of preparation, choose 8 questions out of the 12, and play the scene aloud.</p></section>
      <section className="is-t3"><h4><span lang="fr">Tâche 3</span></h4><p>Choose one of the seven simple structures and learn it by heart <PageLink to="argue">chapter 4</PageLink>. For each theme <PageLink to="themes">chapter 5</PageLink>, speak for 4 minutes 30, with 2 arguments, 1 nuance, 1 example of your own and 3 words from the lists <PageLink to="words">chapter 6</PageLink>.</p></section>
      <section className="is-ref"><h4>Every week</h4><p>Record yourself, and listen again with the self-assessment grid <PageLink to="day-self">chapter 7</PageLink>. A plan of four weeks waits for you there <PageLink to="day-plan">the plan</PageLink>.</p></section>
      <section className="is-t1"><h4><span lang="fr">Tâche 1</span></h4><p>Two minutes of simple questions about you. It asks for no method: this book only plays it in the mock test <PageLink to="day-mock">chapter 7</PageLink>.</p></section>
    </div>
  );
}

export function Inks() {
  const rows: [Ink, string, string][] = [
    ['t2', '**Pourriez-vous** me dire si c’est ouvert ?', 'Task 2: you ask the questions.'],
    ['t3', '**Certes,** c’est cher, mais c’est utile.', 'Task 3: you defend an opinion.'], ['ref', '**Laissez-moi** réfléchir un instant…', 'For the whole test.'],
  ];
  return (
    <div className="bk-inks">
      <dl>{rows.map(([ink, fr, en]) => <div key={ink} className={`is-${ink}`}><dt lang="fr"><Rich text={fr} /></dt><dd>{typo(en)}</dd></div>)}</dl>
    </div>
  );
}
