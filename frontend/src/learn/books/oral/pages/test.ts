// Chapter 1: the test at a glance.
import type { Cell, Pair, Sheet } from '../../inside/types';
import { PARTS, TIMES_NOTE } from './words';

const chapter = 'oral';
const ABILITIES: [Pair, string, Pair][] = [
  [['Poser des questions adaptées à la situation', 'asking questions that suit the situation'], '2', ['Des questions variées, pertinentes, dans le bon registre (tu ou vous)', 'varied and relevant questions, in the right register']],
  [['Donner son opinion, expliquer avantages et inconvénients, exprimer accord et désaccord', 'giving your opinion, explaining advantages and drawbacks, agreeing and disagreeing'], '3', ['Une position claire, justifiée, nuancée', 'a clear position, with reasons and a nuance']],
  [['Présenter une argumentation claire et structurée dans un style approprié', 'presenting a clear and structured argument, in a suitable style'], '3', ['Une introduction, des arguments reliés par des connecteurs, une conclusion', 'an introduction, arguments tied by linking words, a conclusion']],
  [['Présenter des sujets complexes de façon détaillée, les développer et conclure', 'presenting complex subjects in detail, developing them and concluding'], '3, for levels C1 and C2', ['Des exemples précis, des concessions, une ouverture', 'precise examples, concessions, an opening']],
];
const MISSING = ['Des questions adaptées', 'Une opinion', 'Une structure', 'Un développement'];

export const TEST: Sheet[] = [
  { id: 'oral', chapter, opens: true, full: true, plate: { line: 'Douze minutes, trois tâches, une voix : la vôtre.', en: 'Twelve minutes, three tasks, one voice: yours.' }, blocks: [] },
  {
    id: 'oral-three', chapter, blocks: [
      { k: 'head', kicker: 'L’expression orale', text: 'Twelve minutes, face to face' },
      { k: 'p', text: 'The speaking test of the TCF Canada lasts 12 minutes, face to face with an examiner, and 2 of them are for preparing Task 2. Tasks 2 and 3 make up about 80% of the test: this is where your score is decided, and it is what this book is about.' },
      { k: 'view', id: 'parts', data: PARTS },
      { k: 'view', id: 'small', data: TIMES_NOTE },
    ],
  },
  {
    id: 'oral-which', chapter, blocks: [
      { k: 'ex', ex: {
        id: 'oral-which', kind: 'pick', same: true, title: 'Which task is it?', how: 'Read what you hear or do. Where are you in the test?',
        cards: [
          { front: '« Parlez-moi de la ville où vous habitez. »', why: 'The examiner asks about you: Task 1, the guided interview.', ok: 0 },
          { front: '« Je suis votre voisin. Vous me posez des questions sur le quartier. »', why: 'A role, and you ask the questions: Task 2.', ok: 1 },
          { front: '« Pensez-vous que le télétravail soit une bonne chose ? »', why: 'You are asked for an opinion: Task 3.', ok: 2 },
          { front: '« Vous avez deux minutes pour préparer. »', why: 'Only Task 2 has a time to prepare.', ok: 1 },
          { front: '« Que faites-vous dans la vie ? »', why: 'A question about you: Task 1.', ok: 0 },
          { front: 'L’examinateur n’est pas d’accord avec vous. Vous défendez votre idée.', why: 'You defend a point of view: Task 3.', ok: 2 },
          { front: '« Je travaille à l’office de tourisme. Vous voulez visiter la région. »', why: 'The examiner plays an employee, and you need information: Task 2.', ok: 1 },
          { front: '« Faut-il interdire les voitures en ville ? »', why: '*Faut-il*… ? A debate, so Task 3.', ok: 2 },
        ].map(c => ({ ...c, options: ['Tâche 1', 'Tâche 2', 'Tâche 3'] })),
      } },
    ],
  },
  {
    id: 'oral-marks', chapter, blocks: [
      { k: 'head', kicker: 'Ce que l’examinateur évalue', text: 'What the examiner assesses' },
      { k: 'p', text: 'In Task 2, your ability to ask relevant questions in the right register. In Task 3, a clear, justified and nuanced opinion, within a well-built argument.' },
      { k: 'grid', cols: ['Ability', 'Task', 'What it means in practice'], widths: '1.25fr 3.6em 1.1fr', rows: ABILITIES.map(([a, task, b]): Cell[] => [a, task, b]) },
      { k: 'note', text: 'As in every test based on the European levels, the mark also depends on your vocabulary, your grammar, your fluency (few hesitations) and your pronunciation.' },
    ],
  },
  {
    id: 'oral-examiner', chapter, blocks: [
      { k: 'ex', ex: {
        id: 'oral-examiner', kind: 'pick', same: true, title: 'You are the examiner', how: 'Something is missing in each of these answers. What is it?',
        cards: [
          { front: '« Salut ! Tu peux me dire le prix de la chambre ? »', hint: 'Task 2. The examiner is a hotel receptionist.', why: 'The question is good, but one says *vous* to a receptionist: it does not suit the situation.', ok: 0 },
          { front: '« Il y a des gens qui sont pour, il y a des gens qui sont contre. »', hint: 'Task 3', why: 'And you? The examiner is waiting for your position.', ok: 1 },
          { front: '« Le bruit… euh… et les prix, aussi. La nature. Et puis le bruit. »', hint: 'Task 3', why: 'There are ideas, but no order and no linking words.', ok: 2 },
          { front: '« C’est bon pour la santé. Voilà. »', hint: 'Task 3', why: 'Why? For example? One idea needs an explanation and an example.', ok: 3 },
          { front: '« Moi, j’ai fait dix ans de judo, et mon frère aussi. »', hint: 'Task 2. The examiner is a sports teacher.', why: 'In Task 2, you are there to ask, not to talk about yourself.', ok: 0 },
          { front: '« Je pense que… Enfin, d’abord, non, à la fin, mon oncle… »', hint: 'Task 3', why: 'The listener is lost: introduction, arguments, conclusion, in that order.', ok: 2 },
        ].map(c => ({ ...c, options: MISSING })),
      } },
    ],
  },
  {
    id: 'oral-done', chapter, blocks: [
      { k: 'head', kicker: 'Before you turn the page', text: 'To remember' },
      { k: 'keep', items: [
        'Twelve minutes, three tasks. Tasks 2 and 3 decide your score.',
        'Task 2: you ask the questions. Two minutes to prepare.',
        'Task 3: you defend an opinion. No time to prepare.',
        'Practise with the longer times: the day of the test will feel easier.',
      ] },
      { k: 'done', chapter },
    ],
  },
];
