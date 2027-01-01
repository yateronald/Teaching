// Every page of the book, in order. Only the server reads this (scripts/books/pack.mjs).
import type { BookPages } from '../../inside/types';
import { invitation } from './invitation';
import { vestiaire } from './vestiaire';
import { buffet } from './buffet';
import { salon } from './salon';
import { bureau } from './bureau';
import { bal } from './bal';
import { temps } from './temps';
import { galerie } from './galerie';
import { miroir } from './miroir';
import { rive } from './rive';
import { minuit } from './minuit';
import { dernier } from './dernier';
import { registre } from './registre';

export { CHAPTERS, ID, TITLE } from '../chapters';
const NIGHT: BookPages['chapters'] = [invitation, vestiaire, buffet, salon, bureau, bal, temps, galerie, miroir, rive, minuit, dernier];
export const PAGES: BookPages['chapters'] = [...NIGHT, registre(NIGHT)];
