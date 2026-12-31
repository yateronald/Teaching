// Every page of the book, in order. Only the server reads this (scripts/books/pack.mjs).
import type { BookPages } from '../../inside/types';
import bon from './bon';
import mauvais from './mauvais';
import beau from './beau';
import content from './content';
import grand from './grand';
import dire from './dire';
import faire from './faire';
import aller from './aller';
import voir from './voir';
import aimer from './aimer';
import chose from './chose';
import mots from './mots';
import nuancier from './nuancier';

export { CHAPTERS, ID, TITLE } from '../chapters';
export const PAGES: BookPages['chapters'] = [bon, mauvais, beau, content, grand, dire, faire, aller, voir, aimer, chose, mots, nuancier];
