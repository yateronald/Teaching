// The chapters of « TCF Canada, Expression écrite », in order. Read by
// scripts/books/pack.mjs, which gives them to the server; never imported by the website.
import type { BookPages } from '../../inside/types';
import { DEBATES } from './content/debates';
import { MESSAGES } from './content/messages';
import { STORIES } from './content/stories';
import { KIT } from './kit';
import { LEXICON } from './lexicon';
import { TASK1 } from './task1';
import { TASK2 } from './task2';
import { TASK3 } from './task3';
import { TEST } from './test';
import { TOPICS1, TOPICS2, TOPICS3 } from './topics';
export { CHAPTERS, ID, TITLE } from '../chapters';

export const PAGES: BookPages['chapters'] = [
  { id: 'test', sheets: TEST },
  { id: 'task-1', sheets: TASK1 },
  { id: 'topics-1', sheets: TOPICS1, data: MESSAGES },
  { id: 'task-2', sheets: TASK2 },
  { id: 'topics-2', sheets: TOPICS2, data: STORIES },
  { id: 'task-3', sheets: TASK3 },
  { id: 'topics-3', sheets: TOPICS3, data: DEBATES },
  { id: 'lexicon', sheets: LEXICON },
  { id: 'kit', sheets: KIT },
];
