// The chapters of « TCF Canada, Expression orale », in order. Read by
// scripts/books/pack.mjs, which gives them to the server; never imported by the website.
import type { BookPages, Sheet } from '../../inside/types';
import { SCENES } from './content/scenes';
import { THEMES } from './content/themes';
import { WORDS } from './content/words';
import { KIT } from './kit';
import { LEXICON } from './lexicon';
import { SCENE_SHEETS } from './scenes';
import { TASK2 } from './task2';
import { TASK3 } from './task3';
import { TEST } from './test';
import { THEME_SHEETS } from './themes';
export { CHAPTERS, ID, TITLE } from '../chapters';

/** Every sheet of this book holds on one page: a little too long, it is printed a little smaller, and what faces it stays where it is. */
const whole = (sheets: Sheet[]): Sheet[] => sheets.map(s => (s.full ? s : { ...s, one: true }));

const LIST: BookPages['chapters'] = [
  { id: 'oral', sheets: TEST },
  { id: 'ask', sheets: TASK2 },
  { id: 'scenes', sheets: SCENE_SHEETS, data: SCENES },
  { id: 'argue', sheets: TASK3 },
  { id: 'themes', sheets: THEME_SHEETS, data: THEMES },
  { id: 'words', sheets: LEXICON, data: WORDS },
  { id: 'day', sheets: KIT },
];
export const PAGES = LIST.map(c => ({ ...c, sheets: whole(c.sheets) }));
