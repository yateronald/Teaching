// The chapters of « Poser un lapin ». Never imported by the website: scripts/books/pack.mjs
// writes them for the server, which sends the ones a reader may open.
import type { BookPages } from '../../inside/types';
import { ANIMAUX } from './c01';
import { TABLE } from './c02';
import { CORPS } from './c03';
import { HABITS } from './c04';
import { CIEL } from './c05';
import { COULEURS } from './c06';
import { MAISON } from './c07';
import { TRAVAIL } from './c08';
import { TEMPS } from './c09';
import { GENS } from './c10';
import { CENT } from './c11';

export { CHAPTERS, ID, TITLE } from '../chapters';
export const PAGES: BookPages['chapters'] = [ANIMAUX, TABLE, CORPS, HABITS, CIEL, COULEURS, MAISON, TRAVAIL, TEMPS, GENS, CENT];
