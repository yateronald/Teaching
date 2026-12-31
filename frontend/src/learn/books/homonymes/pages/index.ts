// Every page of the book, in order. Only the server reads this (scripts/books/pack.mjs).
import type { BookPages } from '../../inside/types';
import { VER } from './c01';
import { ACCENT } from './c02';
import { APOSTROPHE } from './c03';
import { JUMEAUX } from './c04';
import { TABLE } from './c05';
import { MER } from './c06';
import { CORPS } from './c07';
import { COUR } from './c08';
import { AIMER } from './c09';
import { GENRE } from './c10';
import { VOIX } from './c11';
import { PRESQUE } from './c12';
import { complet } from './c13';

export { CHAPTERS, ID, TITLE } from '../chapters';
const FAMILIES: BookPages['chapters'] = [VER, ACCENT, APOSTROPHE, JUMEAUX, TABLE, MER, CORPS, COUR, AIMER, GENRE, VOIX, PRESQUE];
export const PAGES: BookPages['chapters'] = [...FAMILIES, complet(FAMILIES)];
