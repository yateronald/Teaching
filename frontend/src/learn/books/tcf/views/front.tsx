// Before the first chapter: the endpaper, the title, the contents, how to use the book.
import { rosette } from '../../art/geometry';
import { useBook } from '../../inside/book';
import { Shut } from '../../inside/Closed';
import { useNav } from '../../inside/nav';
import { stateOf } from '../../inside/results';
import { Rich } from '../../inside/Text';
import type { Ink } from '../../inside/types';
import { typo } from '../../inside/typo';
import { setName, useKept } from '../../store';

const LEAF = rosette(30, 30, 25, { waves: 8, lines: 4, depth: 0.42, points: 72 });

export function Bookplate() {
  const name = useKept(k => k.name);
  return (
    <div className="bk-endpaper is-tcf">
      <svg className="bk-endpaper-art" aria-hidden="true">
        <defs><pattern id="bk-endpaper-tcf" width="60" height="60" patternUnits="userSpaceOnUse">
          <path d={LEAF} fill="none" stroke="#e9a320" strokeWidth=".55" opacity=".5" />
          <circle cx="30" cy="30" r="2.4" fill="#e05848" />
          <path d="M0 -5L5 0L0 5L-5 0ZM60 -5L65 0L60 5L55 0ZM0 55L5 60L0 65L-5 60ZM60 55L65 60L60 65L55 60Z" fill="#e9a320" />
        </pattern></defs>
        <rect width="100%" height="100%" fill="url(#bk-endpaper-tcf)" />
      </svg>
      <label className="bk-bookplate">
        <span lang="fr">Ce livre appartient à</span>
        <input value={name} onChange={e => setName(e.target.value)} placeholder="your name" maxLength={40} autoComplete="off" spellCheck={false} />
        <small>This book belongs to you. It keeps your name, your answers and your texts.</small>
      </label>
    </div>
  );
}

const FIGURES: [string, string][] = [['12', 'messages'], ['10', 'stories'], ['10', 'debates'], ['33', 'model answers'], ['108', 'expressions']];

export function TitlePage() {
  return (
    <div className="bk-titlepage is-tcf">
      <p className="bk-caps">Learn French with Natives</p>
      <div>
        <h2>TCF Canada</h2>
        <p className="bk-titlepage-more" lang="fr">Expression écrite</p>
      </div>
      <p className="bk-titlepage-sub"><span lang="fr">Réussir les 3 tâches de l’écrit</span><br />The three tasks of the writing test, step by step</p>
      <svg viewBox="0 0 160 84" aria-hidden="true">
        <path d="M80 4C96 22 100 40 92 60L80 80L68 60C60 40 64 22 80 4Z" fill="#0c6850" /><path d="M80 80V40" stroke="#fbf4e2" strokeWidth="1.6" /><circle cx="80" cy="38" r="3.4" fill="#fbf4e2" />
        <path d="M4 70C26 58 34 80 54 68M106 68C126 80 134 58 156 70" fill="none" stroke="#e05848" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M14 78H50M110 78H146" stroke="#e9a320" strokeWidth="1.2" />
      </svg>
      <dl className="bk-figures">{FIGURES.map(([n, what]) => <div key={what}><dt>{n}</dt><dd>{what}</dd></div>)}</dl>
      <div>
        <p className="bk-titlepage-by">Maxime Yao</p>
        <p className="bk-small">Levels A2 to C2. <span lang="fr">Édition septembre 2026</span></p>
      </div>
    </div>
  );
}

const PARTS: { fr: string; en: string; ink: Ink; list: [string, string][] }[] = [
  { fr: 'Repères', en: 'landmarks', ink: 'ref', list: [['test', 'The test at a glance']] },
  { fr: 'Tâche 1', en: 'a message', ink: 't1', list: [['task-1', 'The method'], ['topics-1', 'Twelve messages']] },
  { fr: 'Tâche 2', en: 'a story', ink: 't2', list: [['task-2', 'The method'], ['topics-2', 'Ten stories']] },
  { fr: 'Tâche 3', en: 'a debate', ink: 't3', list: [['task-3', 'The method'], ['topics-3', 'Ten debates']] },
  { fr: 'Les trois tâches', en: 'the three tasks', ink: 'ref', list: [['lexicon', 'The words to know']] },
  { fr: 'Le jour J', en: 'the big day', ink: 'ref', list: [['kit', 'Exam-day toolkit']] },
];

export function Contents() {
  const { go, pageOf } = useNav();
  const book = useBook();
  const answers = useKept(k => k.answers);
  return (
    <nav className="bk-toc is-tcf" aria-label="Contents">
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

/** A page of the book, as a link inside a sentence. */
export function PageLink({ to, children }: { to: string; children: string }) {
  const { go, pageOf } = useNav();
  return <button type="button" className="bk-link is-inline" onClick={() => go(to)}>{children}, p. {pageOf(to) ?? '…'}</button>;
}

export function Guide() {
  return (
    <div className="bk-guide">
      <section className="is-t1"><h4><span lang="fr">Tâche 1</span></h4><p>Learn the message in five blocks (<PageLink to="task-1">chapter 2</PageLink>). Then write one topic a day, in 10 minutes by the clock (<PageLink to="topics-1">chapter 3</PageLink>), and compare with the model.</p></section>
      <section className="is-t2"><h4><span lang="fr">Tâche 2</span></h4><p>Master the plan and the past tenses (<PageLink to="task-2">chapter 4</PageLink>), then write the topics, 20 minutes each (<PageLink to="topics-2">chapter 5</PageLink>).</p></section>
      <section className="is-t3"><h4><span lang="fr">Tâche 3</span></h4><p>Learn the templates (<PageLink to="task-3">chapter 6</PageLink>), then take one theme a day, 25 minutes each (<PageLink to="topics-3">chapter 7</PageLink>).</p></section>
      <section className="is-ref"><h4>Every day</h4><p>Learn ten expressions (<PageLink to="lexicon">chapter 8</PageLink>), and read your texts again with the list of the last chapter (<PageLink to="kit-check">chapter 9</PageLink>).</p></section>
    </div>
  );
}

export function Inks() {
  const rows: [Ink, string, string][] = [
    ['t1', '**Je t’écris** pour t’inviter.', 'Task 1: a message.'], ['t2', '**Soudain,** il a neigé.', 'Task 2: a story.'],
    ['t3', '**En revanche,** Marc est contre.', 'Task 3: a debate.'], ['ref', '**Selon** l’auteur…', 'For the whole test.'],
  ];
  return (
    <div className="bk-inks">
      <dl>{rows.map(([ink, fr, en]) => <div key={ink} className={`is-${ink}`}><dt lang="fr"><Rich text={fr} /></dt><dd>{typo(en)}</dd></div>)}</dl>
    </div>
  );
}
