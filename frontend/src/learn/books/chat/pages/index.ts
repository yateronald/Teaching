// The chapters of « Où est le chat ? », in order. Read by scripts/books/pack.mjs,
// which gives them to the server; never imported by the website.
import type { BookPages } from '../../inside/types';
import { ANIMAUX, CORPS, HABITS, MAISON_ } from './deux';
import { ECOLE_, FETE, JOUER_, MANGER } from './trois';
import { BONJOUR, COULEURS, FAMILLE, NOMBRES } from './un';
export { CHAPTERS, ID, TITLE } from '../chapters';

export const PAGES: BookPages['chapters'] = [BONJOUR, NOMBRES, COULEURS, FAMILLE, MAISON_, ANIMAUX, CORPS, HABITS, MANGER, ECOLE_, JOUER_, FETE];
