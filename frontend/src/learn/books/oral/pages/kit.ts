// Chapter 7: the exam-day toolkit.
import type { Block, Cell, Pair, Sheet } from '../../inside/types';
import { ABOUT, CHECKS, GRID, SOURCES, WEEKS } from './words';

const chapter = 'day';
const RESCUE: [Pair, Pair][] = [
  [['Vous n’avez pas compris', 'you have not understood'], ['Excusez-moi, pourriez-vous répéter la question ? · Pourriez-vous reformuler, s’il vous plaît ?', 'Excuse me, could you repeat the question? · Could you say it another way, please?']],
  [['Vous cherchez un mot', 'you are looking for a word'], ['Comment dire… · C’est une sorte de… · Je ne trouve pas le mot exact, mais c’est ce qui sert à…', 'How can I put it… · It is a kind of… · I cannot find the exact word, but it is what is used to…']],
  [['Vous vous êtes trompé(e)', 'you have made a mistake'], ['Pardon, je voulais dire… · Plus exactement…', 'Sorry, I meant… · More precisely…']],
  [['Tâche 2 : plus de questions', 'Task 2: no more questions'], ['Qu’est-ce que vous me conseilleriez ? · Y a-t-il autre chose que je devrais savoir ? · Et si jamais… ?', 'What would you advise me to do? · Is there anything else I should know? · And what if…?']],
  [['Tâche 3 : plus d’idées', 'Task 3: no more ideas'], ['Un autre aspect important, c’est… · Sur le plan économique / social / écologique…', 'Another important aspect is… · From an economic / social / ecological point of view… (the 8 angles)']],
  [['Tâche 3 : l’examinateur vous coupe', 'Task 3: the examiner interrupts you'], ['Si vous me permettez de terminer mon idée… · Pour répondre à votre question, …', 'If you will allow me to finish my idea… · To answer your question, …']],
];
const self = (i: number): Block => ({ k: 'view', id: 'self', arg: String(i), data: GRID[i] });

export const KIT: Sheet[] = [
  { id: 'day', chapter, opens: true, full: true, plate: { line: 'Respirez, souriez, parlez.', en: 'Breathe, smile, speak.' }, blocks: [] },
  {
    id: 'day-rescue', chapter, blocks: [
      { k: 'head', kicker: 'Formules de secours', text: 'When your mind goes blank' },
      { k: 'p', text: 'A ready-made phrase buys you time without losing points. Learn these by heart.' },
      { k: 'grid', cols: ['Situation', 'Say…'], widths: '1fr 1.7fr', rows: RESCUE.map((r): Cell[] => [r[0], r[1]]) },
    ],
  },
  {
    id: 'day-rescue-ex', chapter, blocks: [{ k: 'ex', ex: {
      id: 'day-rescue', kind: 'pick', title: 'Quick, a phrase!', how: 'It happens during the test. What do you say?',
      enFront: true, cards: [
        { front: 'You did not catch the end of the question.', options: ['Quoi ?', 'Excusez-moi, pourriez-vous répéter la question ?', 'Je ne parle pas bien français.'], ok: 1, why: 'Polite, in the conditional. It costs nothing.' },
        { front: 'You have forgotten the word for a stapler.', options: ['C’est ce qui sert à attacher des feuilles.', 'Comment on dit “stapler” ?', 'Le truc, là.'], ok: 0, why: '*Ce qui sert à* + infinitive: describe it. *Une agrafeuse*, by the way.' },
        { front: 'You said *mardi*, and you meant *jeudi*.', options: ['Oups.', 'Oublions cela.', 'Pardon, je voulais dire jeudi.'], ok: 2, why: 'A mistake that you correct yourself is no longer a mistake.' },
        { front: 'Task 2. One minute left, and no more questions.', options: ['Je n’ai plus de questions.', 'Y a-t-il autre chose que je devrais savoir ?', 'C’est fini ?'], ok: 1, why: 'The examiner does the work, and you may hear something to build on.' },
        { front: 'Task 3. You have given your two arguments, and time is left.', options: ['Un autre aspect important, c’est le prix.', 'Voilà, c’est tout.', 'Je répète : c’est important.'], ok: 0, why: 'One more angle: here, the economic one.' },
        { front: 'Task 3. The examiner interrupts you in the middle of a sentence.', options: ['Attendez !', 'Laissez-moi parler.', 'Si vous me permettez de terminer mon idée…'], ok: 2, why: 'Polite and firm. Finish in one sentence, then answer.' },
      ],
    } }],
  },
  {
    id: 'day-check', chapter, blocks: [
      { k: 'head', kicker: 'Check-list du jour J', text: 'Eight things to do' },
      { k: 'p', text: 'Tick each point during your mock tests, until it becomes automatic.' },
      { k: 'view', id: 'checklist', data: CHECKS },
    ],
  },
  {
    id: 'day-self', chapter, blocks: [
      { k: 'head', kicker: 'Grille d’auto-évaluation', text: 'Where do you stand?' },
      { k: 'p', text: 'Record yourself on one subject for each task, listen, then judge yourself: *acquis*, mastered; *en cours*, on the way; *à travailler*, to work on.' },
      self(0), self(2),
    ],
  },
  { id: 'day-self-2', chapter, blocks: [self(1), { k: 'note', text: 'Listen to yourself once a week. The first time is unpleasant for everybody. The fourth time, you hear your progress.' }] },
  {
    id: 'day-plan', chapter, opens: true, blocks: [
      { k: 'head', kicker: 'Plan d’entraînement', text: 'Four weeks' },
      { k: 'p', text: 'The method first, then the scenes and the themes, and in the last week, whole tests in real conditions.' },
      { k: 'view', id: 'weeks', data: WEEKS },
    ],
  },
  { id: 'day-mock', chapter, full: true, blocks: [{ k: 'view', id: 'mock', data: ABOUT }] },
  {
    id: 'day-done', chapter, opens: true, blocks: [
      { k: 'head', kicker: 'The last pages', text: 'Sources, and what is left' },
      { k: 'view', id: 'sources', data: SOURCES },
      { k: 'done', chapter },
    ],
  },
  { id: 'day-notes', chapter, full: true, blocks: [{ k: 'view', id: 'notes', arg: 'day' }] },
];
