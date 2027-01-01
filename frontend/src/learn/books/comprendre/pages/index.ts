// Every page of the book, in order. Only the server reads this (scripts/books/pack.mjs).
import { CHAPTERS, ID, TITLE } from '../chapters';
import { ARTICLES } from './articles';
import { BLANC_ECOUTER } from './blanc-ecouter';
import { BLANC_LIRE } from './blanc-lire';
import { COURRIER } from './courrier';
import { DEBATS } from './debats';
import { DIALOGUES } from './dialogues';
import { EPREUVES } from './epreuves';
import { IMAGES } from './images';
import type { chapter } from './make';
import { MESSAGES } from './messages';
import { PIEGES } from './pieges';
import { RADIO } from './radio';
import { TEXTES } from './textes';
import { TRENTE } from './trente';
import { VITE } from './vite';

export { CHAPTERS, ID, TITLE };
const WRITTEN: Record<string, ReturnType<typeof chapter>> = { epreuves: EPREUVES, images: IMAGES, messages: MESSAGES, dialogues: DIALOGUES, radio: RADIO, debats: DEBATS, vite: VITE, courrier: COURRIER, articles: ARTICLES, textes: TEXTES, pieges: PIEGES, 'blanc-ecouter': BLANC_ECOUTER, 'blanc-lire': BLANC_LIRE, trente: TRENTE };
export const PAGES = CHAPTERS.map(c => WRITTEN[c.id]);
