// Every page of the book, in order. Only the server reads this (scripts/books/pack.mjs).
import type { BookPages } from '../../inside/types';
import { cote } from './cote';
import { faire } from './faire';
import { gens } from './gens';
import { grand } from './grand';
import { lieu } from './lieu';
import { oui } from './oui';
import { ouvrir } from './ouvrir';
import { plusieurs } from './plusieurs';
import { possible } from './possible';
import { repertoire } from './repertoire';
import { tard } from './tard';
import { temps } from './temps';
import { vrai } from './vrai';

export { CHAPTERS, ID, TITLE } from '../chapters';
const HOUSE: BookPages['chapters'] = [grand, gens, lieu, temps, ouvrir, possible, faire, plusieurs, vrai, oui, cote, tard];
export const PAGES: BookPages['chapters'] = [...HOUSE, repertoire(HOUSE)];
