// Chapter 1: the test at a glance.
import type { Sheet } from '../../inside/types';
import { SENTENCES, SOURCES_NOTE, TASKS } from './words';

const chapter = 'test';
const MARKS: [string, string][] = [
  ['Respect de la consigne', 'Answering every point, with the right type of text and the right number of words.'],
  ['Adaptation au destinataire', 'The right register (*tu* or *vous*), with a greeting and a closing that go with it.'],
  ['Cohérence et organisation', 'Paragraphs, linking words, ideas in a logical order.'],
  ['Richesse du vocabulaire', 'Precise and varied words, few repetitions.'],
  ['Correction grammaticale', 'Verb forms, agreements, varied sentences (relative clauses, conditional, subjunctive).'],
  ['Orthographe et ponctuation', 'Accents, capital letters, punctuation the French way.'],
];
const NAMES = MARKS.map(m => m[0]);

export const TEST: Sheet[] = [
  { id: 'test', chapter, opens: true, full: true, plate: { line: 'Soixante minutes, trois textes.', en: 'Sixty minutes, three texts.' }, blocks: [] },
  {
    id: 'test-three', chapter, blocks: [
      { k: 'head', kicker: 'L’expression écrite', text: 'Three tasks, one hour' },
      { k: 'p', text: 'The writing test of the TCF Canada lasts 60 minutes. You write three texts, in order. Each task asks for one type of text and a number of words: respecting them is part of the instructions, as much as what you write.' },
      { k: 'view', id: 'tasks', data: TASKS },
      { k: 'note', text: 'Keep 5 minutes at the end to read the three texts again.' },
      { k: 'view', id: 'sources-note', data: SOURCES_NOTE },
    ],
  },
  {
    id: 'test-which', chapter, blocks: [
      { k: 'ex', ex: {
        id: 'test-which', kind: 'pick', same: true, title: 'Which task is it?', how: 'Read the instruction. Where does it come from?',
        cards: [
          { front: 'Vous écrivez à votre voisin pour le remercier.', why: 'One reader, one message: Task 1.', ok: 0 },
          { front: 'Vous racontez sur votre blog votre premier jour de travail.', why: 'Readers, and a story to tell: Task 2.', ok: 1 },
          { front: 'Présentez les deux points de vue, puis donnez votre opinion.', why: 'Two points of view, then yours: Task 3.', ok: 2 },
          { front: '(120 mots minimum, 150 mots maximum)', why: '120 to 150 words: Task 2.', ok: 1 },
          { front: 'Vous demandez des renseignements à une école.', why: 'A request to a school: a message, so Task 1.', ok: 0 },
          { front: 'Le journal du quartier vous demande un article sur la fête de la musique.', why: 'An article for a newspaper: Task 2.', ok: 1 },
          { front: 'Deux lecteurs ne sont pas d’accord sur les devoirs à la maison.', why: 'Two opposite opinions on one topic: Task 3.', ok: 2 },
          { front: '(60 mots minimum, 120 mots maximum)', why: '60 to 120 words: Task 1.', ok: 0 },
        ].map(c => ({ ...c, options: ['Tâche 1', 'Tâche 2', 'Tâche 3'] })),
      } },
    ],
  },
  {
    id: 'test-marks', chapter, blocks: [
      { k: 'head', text: 'What the marker looks at' },
      { k: 'p', text: 'Six things are assessed in each of your texts. Learn their names: they are also the best list to read yourself again with.' },
      { k: 'grid', cols: ['Criterion', 'What it means'], widths: '10.6em 1fr', rows: MARKS.map(([fr, en]) => [`*${fr}*`, en]) },
    ],
  },
  {
    id: 'test-marker', chapter, blocks: [
      { k: 'ex', ex: {
        id: 'test-marker', kind: 'pick', same: true, title: 'You are the marker', how: 'Something is wrong in each text. Which criterion loses points?',
        cards: [
          { front: '« Bonjour Madame Roy, […] Bises, Awa »', hint: 'Mme Roy is a teacher.', why: '*Madame Roy* and *bises* do not go together: the closing does not suit the reader.', ok: 1 },
          { front: '« Il fait froid. Il fait du vent. Il fait gris. »', why: 'The same verb three times. *Un vent froid souffle, le ciel est gris* would be richer.', ok: 3 },
          { front: '« Elle est parti avec ses ami. »', why: 'Two agreements are missing: *elle est partie*, *ses amis*.', ok: 4 },
          { front: '« Je vous ecris a propos du cours »', why: 'The accents and the full stop are missing: *Je vous écris à propos du cours.*', ok: 5 },
          { front: 'Consigne : la date, le lieu, le prix. Message : « Rendez-vous samedi, au parc. »', why: 'The price is missing: one point of the instructions has no answer.', ok: 0 },
          { front: '« J’aime la ville. Les loyers sont chers. Je pars. J’aime les musées. »', why: 'The ideas follow one another with no link and no order.', ok: 2 },
        ].map(c => ({ ...c, options: NAMES })),
      } },
    ],
  },
  {
    id: 'test-words', chapter, blocks: [
      { k: 'head', text: 'How words are counted' },
      { k: 'p', text: 'The rule usually applied: **a word is anything that stands between two spaces**. Words joined by an apostrophe or a hyphen count as one.' },
      { k: 'view', id: 'counter', data: SENTENCES },
      { k: 'p', text: 'A text that is too short or too long loses points. A task that is missing, off topic, or clearly learned by heart may not be marked at all.' },
      { k: 'note', text: 'On paper: count the words of one line of your handwriting, then multiply by the number of lines.' },
    ],
  },
  {
    id: 'test-count', chapter, blocks: [
      { k: 'ex', ex: {
        id: 'test-count', kind: 'pick', title: 'How many words?', how: 'Count the way the test does.',
        cards: [
          { front: 'Je ne suis pas venu.', options: ['4', '5', '6'], ok: 1, why: '*Je, ne, suis, pas, venu*: five words.' },
          { front: 'Aujourd’hui, l’école est fermée.', options: ['4', '5', '6'], ok: 0, why: '*Aujourd’hui, l’école, est, fermée*: an apostrophe does not cut a word.' },
          { front: 'Il y a peut-être une solution.', options: ['5', '6', '7'], ok: 1, why: '*Il, y, a, peut-être, une, solution*: a hyphen does not cut a word either.' },
          { front: 'Qu’est-ce que c’est ?', options: ['3', '5', '6'], ok: 0, why: '*Qu’est-ce, que, c’est*. The question mark is not a word.' },
          { front: 'Rendez-vous samedi à 19 h.', options: ['4', '5', '6'], ok: 1, why: '*Rendez-vous, samedi, à, 19, h*: a number counts, and *h* too.' },
          { front: 'Grâce à vous, je suis partie l’esprit tranquille.', options: ['7', '8', '9'], ok: 1, why: '*Grâce, à, vous, je, suis, partie, l’esprit, tranquille*: eight.' },
        ],
      } },
    ],
  },
  {
    id: 'test-done', chapter, blocks: [
      { k: 'head', kicker: 'Before you turn the page', text: 'To remember' },
      { k: 'keep', items: [
        'Three texts, in order: a message, a story, a debate.',
        'The number of words is part of the instructions.',
        'A word is what stands between two spaces.',
        'Five minutes at the end belong to reading again.',
      ] },
      { k: 'done', chapter },
    ],
  },
];
