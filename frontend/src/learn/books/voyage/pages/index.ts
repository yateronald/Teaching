// Every page of the book, in order. Only the server reads this.
import { CHAPTERS as ALL, ID, TITLE } from '../chapters';
import { ABIDJAN } from './abidjan';
import { BRUXELLES } from './bruxelles';
import { GENEVE } from './geneve';
import { FORT } from './fort';
import { LUXEMBOURG } from './luxembourg';
import { DAKAR } from './dakar';
import { PAPEETE } from './papeete';
import { POCHE } from './poche';
import { QUEBEC } from './quebec';
import { LYON } from './lyon';
import { MARRAKECH } from './marrakech';
import { NICE } from './nice';
import { PARIS } from './paris';

export { ID, TITLE };
export const PAGES = [BRUXELLES, ABIDJAN, GENEVE, PARIS, NICE, LYON, MARRAKECH, FORT, LUXEMBOURG, QUEBEC, DAKAR, PAPEETE, POCHE];
/** Until the book is finished: the chapters that are written. */
export const CHAPTERS = ALL.filter(c => PAGES.some(p => p.id === c.id));
