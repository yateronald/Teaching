// Chapter 8: the 108 expressions, list by list, each list with its exercise.
import type { Sheet } from '../../inside/types';
import { DRAWERS } from './words';
import { WORDS } from './content/words';

const chapter = 'lexicon';
const small = (s: string) => s[0].toLowerCase() + s.slice(1);
const taken = (example: string) => /\[([^\]]+)\]/.exec(example)![1];

export const LEXICON: Sheet[] = [
  { id: 'lexicon', chapter, opens: true, full: true, plate: { line: 'Cinq à huit expressions par copie, sans forcer.', en: 'Five to eight expressions in each paper, without forcing them.' }, blocks: [] },
  {
    id: 'words', chapter, blocks: [
      { k: 'head', kicker: 'Les trois tâches', text: '108 expressions, ten drawers' },
      { k: 'p', text: 'The words and expressions that the three tasks need, sorted by what they do, each with its meaning and an example ready to use. Aim to place 5 to 8 of them in your paper, naturally.' },
      { k: 'view', id: 'drawers', data: DRAWERS },
      { k: 'note', text: 'Ten a day. Read the list, hide the English, say it aloud, then do the exercise next to it.' },
    ],
  },
  ...WORDS.flatMap((list): Sheet[] => {
    const n = list.rows.length;
    return [
      {
        id: list.id, chapter, opens: true, blocks: [
          { k: 'head', kicker: list.title[1], text: `*${list.title[0]}*` },
          { k: 'grid', cols: ['', 'Example'], widths: '1fr 1.06fr', cover: true, rows: list.rows.map(([fr, en, example]) => [[`**${fr}**`, en], `*${example.replace(/[[\]]/g, '')}*`]) },
        ],
      },
      {
        id: `${list.id}-ex`, chapter, blocks: [{
          k: 'ex', ex: {
            id: list.id, kind: 'pick', title: 'Bring it back', how: 'Read the English, and choose the French that is missing.',
            cards: list.rows.map(([fr, en, example], i) => {
              const others = [list.rows[(i + 3) % n], list.rows[(i + 7) % n]].map(r => small(taken(r[2])));
              const ok = (i * 2 + 1) % 3;
              const options = [...others];
              options.splice(ok, 0, small(taken(example)));
              return { front: example.replace(/\[[^\]]+\]/, '___'), hint: en, options, ok, why: `**${fr}** ${en}.`.replace(/([.!?…])\.$/, '$1') };
            }),
          },
        }],
      },
    ];
  }),
  {
    id: 'lexicon-done', chapter, opens: true, blocks: [
      { k: 'head', kicker: 'Before you turn the page', text: 'Ten drawers' },
      { k: 'p', text: 'Come back to the ones that you missed. An expression is yours the day you use it without thinking.' },
      { k: 'done', chapter },
    ],
  },
];
