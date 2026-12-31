// Chapter 6: the 195 words and expressions, list by list, each list with its exercise.
import type { Sheet } from '../../inside/types';
import { bringBack } from '../../tcf/pages/lists';
import { WORDS } from './content/words';
import { DRAWERS } from './words';

const chapter = 'words';

export const LEXICON: Sheet[] = [
  { id: 'words', chapter, opens: true, full: true, plate: { line: 'Trois à cinq mots nouveaux par réponse.', en: 'Three to five new words in every answer.' }, blocks: [] },
  {
    id: 'words-how', chapter, blocks: [
      { k: 'head', kicker: 'Français → anglais', text: '195 words, thirteen lists' },
      { k: 'p', text: 'For Task 3, theme by theme. Use 3 to 5 of them in every answer.' },
      { k: 'view', id: 'drawers', arg: 'words', data: DRAWERS },
    ],
  },
  ...WORDS.flatMap((list): Sheet[] => [
    {
      id: list.id, chapter, opens: true, blocks: [
        { k: 'head', kicker: list.part ? `${list.title[1]}, ${list.part}` : list.title[1], text: `*${list.title[0]}*` },
        { k: 'grid', cols: ['', 'Example'], widths: '1fr 1.16fr', cover: true, rows: list.rows.map(([fr, en, example]) => [[`**${fr}**`, en], `*${example.replace(/[[\]]/g, '')}*`]) },
      ],
    },
    { id: `${list.id}-ex`, chapter, blocks: [{ k: 'ex', ex: bringBack(list) }] },
  ]),
  {
    id: 'words-done', chapter, opens: true, blocks: [
      { k: 'head', kicker: 'Before you turn the page', text: 'Thirteen lists' },
      { k: 'p', text: 'Come back to the ones that you missed. A word is yours the day you say it without thinking.' },
      { k: 'done', chapter },
    ],
  },
  { id: 'words-ten', chapter, full: true, blocks: [{ k: 'view', id: 'ten' }] },
];
