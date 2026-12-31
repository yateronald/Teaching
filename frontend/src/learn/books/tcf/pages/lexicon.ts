// Chapter 8: the 108 expressions, list by list, each list with its exercise.
import type { Sheet } from '../../inside/types';
import { DRAWERS } from './words';
import { WORDS } from './content/words';
import { bringBack } from './lists';

const chapter = 'lexicon';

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
  ...WORDS.flatMap((list): Sheet[] => [
    {
      id: list.id, chapter, opens: true, blocks: [
        { k: 'head', kicker: list.title[1], text: `*${list.title[0]}*` },
        { k: 'grid', cols: ['', 'Example'], widths: '1fr 1.06fr', cover: true, rows: list.rows.map(([fr, en, example]) => [[`**${fr}**`, en], `*${example.replace(/[[\]]/g, '')}*`]) },
      ],
    },
    { id: `${list.id}-ex`, chapter, blocks: [{ k: 'ex', ex: bringBack(list) }] },
  ]),
  {
    id: 'lexicon-done', chapter, opens: true, blocks: [
      { k: 'head', kicker: 'Before you turn the page', text: 'Ten drawers' },
      { k: 'p', text: 'Come back to the ones that you missed. An expression is yours the day you use it without thinking.' },
      { k: 'done', chapter },
    ],
  },
];
