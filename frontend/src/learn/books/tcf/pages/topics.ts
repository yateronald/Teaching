// Chapters 3, 5 and 7: the thirty-two topics. Every topic has the same six
// pages: the prompt, what helps, the page to write on, the model answer, the
// model with its phrases taken out, and an exercise of its own.
import type { Block, Pair, Sheet } from '../../inside/types';
import { DEBATES } from './content/debates';
import { MESSAGES } from './content/messages';
import { PRACTICE } from './content/practice';
import { STORIES } from './content/stories';
import type { Message, Story, Theme } from '../types';
import { gapsOf, halves } from './gaps';

const NONE: Pair = ['', ''];
const side = ([fr, en]: Pair) => `${fr} (${en[0].toLowerCase()}${en.slice(1)})`;
const top = (id: string): Block => ({ k: 'view', id: 'topic', arg: id });
const numbered = (rows: Pair[]): Block => ({ k: 'points', mark: 'number', items: rows.map(([fr, en]) => ({ t: `*${fr}*`, d: en })) });
const gaps = (id: string, items: { text: string[]; en: string[] }[]): Block => ({
  k: 'ex', ex: { id: `${id}-gaps`, kind: 'fill', title: 'Rebuild the model', how: 'Choose a gap, then the words that go in it.', items },
});

function pages(chapter: string, t: Message | Story): Sheet[] {
  const story = 'heading' in t;
  const model: Pair[][] = story ? t.model : [...(t.object ? [[t.object]] : []), ...t.model];
  const range = story ? '120 to 150' : '60 to 120';
  return [
    {
      id: t.id, chapter, opens: true, blocks: [
        top(t.id),
        { k: 'text', look: 'prompt', label: 'The prompt', paras: [t.prompt] },
        { k: 'lines', long: true, label: 'Other prompts of the same type', rows: t.similar },
      ],
    },
    {
      id: `${t.id}-help`, chapter, blocks: [
        { k: 'sub', text: 'The plan' }, numbered(t.plan),
        { k: 'lines', long: true, label: 'Key phrases', rows: t.phrases },
      ],
    },
    { id: `${t.id}-write`, chapter, opens: true, full: true, blocks: [{ k: 'view', id: 'write', arg: t.id }] },
    {
      id: `${t.id}-model`, chapter, blocks: [
        {
          k: 'text', look: 'model', label: 'The model answer', veil: t.id, paras: story ? [[[`**${t.heading[0]}**`, t.heading[1]]], ...model] : model,
          foot: story ? `${t.words} words and a title of ${t.headingWords}, for ${range}` : `${t.words} words, for ${range}`,
        },
      ],
    },
    { id: `${t.id}-gaps`, chapter, opens: true, blocks: [gaps(t.id, halves(t.model))] },
    { id: `${t.id}-ex`, chapter, blocks: [{ k: 'ex', ex: PRACTICE[t.id] }] },
  ];
}

function themePages(t: Theme): Sheet[] {
  const chapter = 'topics-3';
  return [
    {
      id: t.id, chapter, opens: true, blocks: [
        top(t.id),
        ...t.docs.map((d, i): Block => ({ k: 'text', look: 'doc', label: `Document ${i + 1}`, paras: [d.text], who: d.who })),
      ],
    },
    { id: `${t.id}-ex`, chapter, blocks: [{ k: 'ex', ex: PRACTICE[t.id] }] },
    {
      id: `${t.id}-help`, chapter, opens: true, blocks: [
        { k: 'sub', text: 'More arguments' },
        { k: 'versus', heads: [side(t.ideas[0].head), side(t.ideas[1].head)], inks: ['t1', 't3'], rows: t.ideas[0].rows.map((a, i) => ({ a, b: t.ideas[1].rows[i] ?? NONE })) },
        { k: 'lines', side: 3, label: 'Key vocabulary: use at least three of these', rows: t.vocab },
        { k: 'lines', long: true, label: 'On the same theme', rows: t.similar },
      ],
    },
    { id: `${t.id}-write`, chapter, full: true, blocks: [{ k: 'view', id: 'write', arg: t.id }] },
    {
      id: `${t.id}-model`, chapter, opens: true, blocks: [
        { k: 'text', look: 'model', label: 'The model answer', veil: t.id, paras: [[[`**${t.heading[0]}**`, t.heading[1]]], t.part1, t.part2], foot: `Part 1: ${t.words[0]} words, for 40 to 60. Part 2: ${t.words[1]} words, for 80 to 120` },
      ],
    },
    { id: `${t.id}-gaps`, chapter, blocks: [gaps(t.id, [gapsOf([t.part1]), gapsOf([t.part2])])] },
  ];
}

const opening = (chapter: string, n: 1 | 2 | 3, line: string, en: string, title: string, text: string[]): Sheet[] => [
  { id: chapter, chapter, opens: true, full: true, plate: { line, en }, blocks: [] },
  { id: `${chapter}-how`, chapter, blocks: [{ k: 'head', kicker: `Tâche ${n}`, text: title }, ...text.map((t): Block => ({ k: 'p', text: t })), { k: 'view', id: 'index', arg: String(n), parts: Math.ceil([MESSAGES, STORIES, DEBATES][n - 1].length / 2) }] },
];
const closing = (chapter: string, text: string): Sheet => ({
  id: `${chapter}-done`, chapter, opens: true, blocks: [{ k: 'head', kicker: 'The end of the chapter', text: 'Where you are' }, { k: 'p', text }, { k: 'done', chapter }],
});

export const TOPICS1: Sheet[] = [
  ...opening('topics-1', 1, 'À vos boîtes aux lettres !', 'To your letter boxes!', 'Twelve messages', [
    'Read the prompt, write your message in 10 minutes, then compare it with the model. The words in bold in a model can be used again in any message.',
  ]),
  ...MESSAGES.flatMap(t => pages('topics-1', t)),
  closing('topics-1', 'A picture takes its colours once both of its exercises are done. The seal of Task 1 on the cover turns to gold with the last one.'),
];
export const TOPICS2: Sheet[] = [
  ...opening('topics-2', 2, 'Dix souvenirs à raconter.', 'Ten memories to tell.', 'Ten stories', [
    'Practise in 20 minutes: 3 to plan, 14 to write, 3 to read again. In the models, the linking words and the verbs in the imparfait are in bold. The title is counted apart.',
  ]),
  ...STORIES.flatMap(t => pages('topics-2', t)),
  closing('topics-2', 'A picture takes its colours once both of its exercises are done. The seal of Task 2 on the cover turns to gold with the last one.'),
];
export const TOPICS3: Sheet[] = [
  ...opening('topics-3', 3, 'Pour ou contre ?', 'For or against?', 'Ten debates', [
    'Each theme is a complete test: two documents that disagree, a model in two parts, more arguments, the key vocabulary. Practise in 25 minutes. The instruction is always the same:',
    '*Présentez les deux points de vue (40 à 60 mots), puis donnez votre opinion en la justifiant (80 à 120 mots).*',
  ]),
  ...DEBATES.flatMap(themePages),
  closing('topics-3', 'A picture takes its colours once both of its exercises are done. The seal of Task 3 turns to gold with the last one.'),
];
