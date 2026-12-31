// Chapter 5: ten themes to talk about. Every theme has the same ten pages:
// the questions, the skeleton and the words, the arguments, four exercises,
// then the page where one prepares and the page where one speaks.
import type { Block, Cell, Pair, Sheet } from '../../inside/types';
import { gapsOf } from '../../tcf/pages/gaps';
import type { Idea, Theme } from '../types';
import { SPEECHES } from './content/speeches';
import { THEMES } from './content/themes';
import { VOCAB } from './content/vocab';
import { ANGLES, CHOICE, DRAW, SPEAK } from './words';

const chapter = 'themes';
const SIDES: [Idea['side'], string][] = [['+', 'Avantages'], ['-', 'Inconvénients'], ['~', 'Nuances']];
const ideas = (t: Theme, [side, label]: (typeof SIDES)[number]): Block => ({
  k: 'text', look: 'doc', label, paras: t.ideas.filter(i => i.side === side).map((i): Pair[] => [[`**${i.idea[0]}.**`, `${i.idea[1]}.`], ...i.why, i.eg]),
});

/** Six ideas for the exercise, in the order of the book: the shortest examples, so that they hold side by side. */
const six = (t: Theme) => { const kept = [...t.ideas].sort((a, b) => a.eg[0].length - b.eg[0].length).slice(0, 6); return t.ideas.filter(i => kept.includes(i)); };

const pages = (t: Theme): Sheet[] => {
  const { ask, plan, lines } = SPEECHES[t.id];
  const text = lines.map((l): Pair => [l.fr, l.en]);
  const [question, english] = t.asks[ask].ask;
  return [
    { id: t.id, chapter, opens: true, blocks: [{ k: 'view', id: 'top', arg: t.id }, { k: 'view', id: 'questions', arg: t.id, parts: t.asks.length }] },
    {
      id: `${t.id}-words`, chapter, blocks: [
        { k: 'sub', text: 'A skeleton to begin with', note: 'Squelette avec connecteurs' },
        { k: 'lines', long: true, rows: t.skeleton },
        { k: 'lines', side: 2, label: 'Key vocabulary: use at least three of these', rows: t.vocab },
      ],
    },
    { id: `${t.id}-ideas`, chapter, opens: true, blocks: [{ k: 'head', kicker: 'Une idée, une explication, un exemple', text: 'Eight arguments ready to say' }, ideas(t, SIDES[0])] },
    { id: `${t.id}-ideas-2`, chapter, blocks: SIDES.slice(1).map(s => ideas(t, s)) },
    {
      id: `${t.id}-match`, chapter, opens: true, blocks: [{ k: 'ex', ex: {
        id: `${t.id}-match`, kind: 'match', wide: true, title: 'Find the example', how: 'An argument needs a proof. Touch an idea, then the example that goes with it.', start: 'Start with an idea, on the left.',
        pairs: six(t).map(i => ({ left: i.idea[0], right: i.eg[0], why: i.eg[1] })),
      } }],
    },
    {
      id: `${t.id}-vocab`, chapter, blocks: [{ k: 'ex', ex: {
        id: `${t.id}-vocab`, kind: 'fill', title: 'The right word', how: 'Put the key vocabulary of the theme back in its sentences.',
        items: [{ text: VOCAB[t.id].map(v => v[0]), en: VOCAB[t.id].map(v => v[1]) }],
      } }],
    },
    {
      id: `${t.id}-speech`, chapter, opens: true, blocks: [{ k: 'ex', ex: {
        id: `${t.id}-speech`, kind: 'steps', title: 'Build the answer', how: `${plan}. Touch the sentences in the right order: ${english[0].toLowerCase()}${english.slice(1)}`,
        lines: lines.map(l => ({ text: l.fr.replace(/\*\*/g, ''), why: l.role })),
      } }],
    },
    {
      id: `${t.id}-gaps`, chapter, blocks: [{ k: 'ex', ex: {
        id: `${t.id}-gaps`, kind: 'fill', title: 'Now, say it', how: `*${question}* Put the linking words back, then read the whole answer aloud.`,
        items: [gapsOf([text.slice(0, 2), text.slice(2, 4)]), gapsOf([text.slice(4, 7), text.slice(7)])],
      } }],
    },
    { id: `${t.id}-prepare`, chapter, opens: true, full: true, blocks: [{ k: 'view', id: 'plan', arg: t.id, data: CHOICE }] },
    { id: `${t.id}-speak`, chapter, full: true, blocks: [{ k: 'view', id: 'speak', arg: t.id, data: SPEAK }] },
  ];
};

export const THEME_SHEETS: Sheet[] = [
  { id: 'themes', chapter, opens: true, full: true, plate: { line: 'Dix thèmes, quatre-vingts arguments.', en: 'Ten themes, eighty arguments.' }, blocks: [] },
  {
    id: 'themes-how', chapter, blocks: [
      { k: 'head', kicker: 'Tâche 3', text: 'Ten themes' },
      { k: 'p', text: 'The questions of Task 3 fall into ten big themes. For each one: five frequent questions, eight arguments (three for, three against, two nuances), a skeleton with its linking words, the key vocabulary, then the page where you speak.' },
      { k: 'view', id: 'index', arg: 'themes', parts: Math.ceil(THEMES.length / 2) },
    ],
  },
  {
    id: 'themes-angles', chapter, blocks: [
      { k: 'head', kicker: 'Les 8 angles passe-partout', text: 'A subject you have never seen?' },
      { k: 'p', text: 'Run through these eight angles. You will always find two arguments and one nuance.' },
      { k: 'grid', cols: ['Angle', 'Ask yourself', 'Then start with'], widths: '1fr 1.35fr 1.35fr', rows: ANGLES.map((r): Cell[] => [[`**${r.name[0]}**`, r.name[1]], r.ask, r.say]) },
    ],
  },
  {
    id: 'themes-angles-ex', chapter, blocks: [{ k: 'ex', ex: {
      id: 'themes-angles', kind: 'pick', same: true, title: 'From which angle?', how: 'A strange subject: should every home have a cat? Find the angle of each argument.',
      cards: [
        { front: 'Un chat, c’est la litière, le vétérinaire, les croquettes : cent dollars par mois.', why: 'What does it cost? *Sur le plan financier, …*', ok: 0 },
        { front: 'Le ronronnement fait baisser la tension.', why: 'The effect on the body. *Du point de vue de la santé, …*', ok: 1 },
        { front: 'Les chats chassent des millions d’oiseaux.', why: 'The planet. *D’un point de vue écologique, …*', ok: 2 },
        { front: 'On parle à ses voisins quand son chat se perd.', why: 'It brings people together. *Sur le plan social, …*', ok: 3 },
        { front: 'Quand on rentre triste, il est là.', why: 'Well-being and stress. *Sur le plan personnel, …*', ok: 4 },
        { front: 'L’enfant apprend à prendre soin d’un être vivant.', why: 'What does one learn? *Sur le plan éducatif, …*', ok: 5 },
        { front: 'Et ceux qui n’aiment pas les chats ? Chacun doit pouvoir choisir.', why: 'Our choices. *Au nom de la liberté individuelle, …*', ok: 6 },
        { front: 'Tout le monde n’a pas un logement assez grand.', why: 'Does everybody benefit? *En termes d’égalité, …*', ok: 7 },
      ].map(c => ({ ...c, options: ['Économique', 'Santé', 'Environnement', 'Social', 'Psychologique', 'Éducatif', 'Liberté', 'Égalité'] })),
    } }],
  },
  ...THEMES.flatMap(pages),
  {
    id: 'themes-done', chapter, opens: true, blocks: [
      { k: 'head', kicker: 'The end of the chapter', text: 'Where you are' },
      { k: 'p', text: 'A picture takes its colours once its four exercises are done. When the two chapters of Task 3 are finished, the seal 3 on the cover turns to gold.' },
      { k: 'done', chapter },
    ],
  },
  { id: 'themes-draw', chapter, full: true, blocks: [{ k: 'view', id: 'draw', arg: 'themes', data: DRAW }] },
];
