// Every page of the book, in order. Only the server reads this (scripts/books/pack.mjs).
import type { BookPages } from '../../inside/types';
import { CHAPTERS as ALL, ID, TITLE } from '../chapters';
import { C01 } from './c01';
import { C02 } from './c02';
import { C03 } from './c03';
import { C04 } from './c04';
import { C05 } from './c05';
import { C06 } from './c06';
import { C07 } from './c07';
import { C08 } from './c08';
import { C09 } from './c09';
import { C10 } from './c10';
import { C11 } from './c11';
import { C12 } from './c12';
import { C13 } from './c13';

export { ID, TITLE };
export const PAGES: BookPages['chapters'] = [C01, C02, C03, C04, C05, C06, C07, C08, C09, C10, C11, C12, C13];
/** Until the book is finished: the chapters that are written. */
export const CHAPTERS = ALL.filter(c => PAGES.some(p => p.id === c.id));
