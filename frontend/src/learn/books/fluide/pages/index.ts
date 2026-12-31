// The chapters of « Parler sans hésiter ». Never imported by the website: scripts/books/pack.mjs
// writes them for the server, which sends the ones a reader may open.
import type { BookPages } from '../../inside/types';
import { CHAPTERS as ALL } from '../chapters';
import { AUTREMENT } from './autrement';
import { BLOCS } from './blocs';
import { AVIS } from './avis';
import { BALLE } from './balle';
import { FIL } from './fil';
import { PARLE } from './parle';
import { RATTRAPER } from './rattraper';
import { RYTHME } from './rythme';
import { TRENTE } from './trente';
import { VIE } from './vie';
import { TEMPS } from './temps';
import { LANCER } from './lancer';

export { CHAPTERS, ID, TITLE } from '../chapters';
const WRITTEN = [LANCER, BLOCS, TEMPS, AUTREMENT, RYTHME, PARLE, BALLE, AVIS, FIL, RATTRAPER, VIE, TRENTE];
export const PAGES: BookPages['chapters'] = ALL.map(c => WRITTEN.find(w => w.id === c.id) ?? { id: c.id, sheets: [
  { id: c.id, chapter: c.id, full: true, opens: true, plate: { line: '…', en: '…' }, blocks: [] },
  { id: `${c.id}-fin`, chapter: c.id, full: true, blocks: [{ k: 'done', chapter: c.id }] },
] });
