// The chapters of « Bonjour, Montréal ! ». Never imported by the website: scripts/books/pack.mjs
// writes them for the server, which sends the ones a reader may open.
import type { BookPages } from '../../inside/types';
import { DECEMBRE, NOVEMBRE, OCTOBRE } from './automne';
import { AOUT, JUILLET, SEPTEMBRE } from './ete';
import { FEVRIER, JANVIER, MARS } from './hiver';
import { AVRIL, JUIN, MAI } from './printemps';

export { CHAPTERS, ID, TITLE } from '../chapters';
export const PAGES: BookPages['chapters'] = [JANVIER, FEVRIER, MARS, AVRIL, MAI, JUIN, JUILLET, AOUT, SEPTEMBRE, OCTOBRE, NOVEMBRE, DECEMBRE];
