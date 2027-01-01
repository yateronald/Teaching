// Every page of the book, in order. Only the server reads this (scripts/books/pack.mjs).
import type { BookPages } from '../../inside/types';
import { armoire } from './armoire';
import { cafe } from './cafe';
import { classe } from './classe';
import { corps } from './corps';
import { dico } from './dico';
import { docteur } from './docteur';
import { gare } from './gare';
import { immeuble } from './immeuble';
import { marche } from './marche';
import { matin } from './matin';
import { nuit } from './nuit';
import { rue } from './rue';
import { saisons } from './saisons';
import { terrasse } from './terrasse';
import { vert } from './vert';

export { CHAPTERS, ID, TITLE } from '../chapters';
export const PAGES: BookPages['chapters'] = [matin, cafe, corps, armoire, immeuble, rue, marche, classe, docteur, terrasse, gare, vert, saisons, nuit, dico];
