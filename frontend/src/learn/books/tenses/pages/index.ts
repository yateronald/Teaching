// The chapters of « Un temps pour tout », in order. Read by scripts/books/pack.mjs,
// which gives them to the server; never imported by the website.
import type { BookPages } from '../../inside/types';
export { CHAPTERS, ID, TITLE } from '../chapters';
import { PRESENT } from './present';
import { PASSE_RECENT } from './passeRecent';
import { PASSE_COMPOSE } from './passeCompose';
import { IMPARFAIT } from './imparfait';
import { PLUS_QUE_PARFAIT } from './plusQueParfait';
import { PASSE_SIMPLE } from './passeSimple';
import { PASSE_ANTERIEUR } from './passeAnterieur';
import { FUTUR_PROCHE } from './futurProche';
import { FUTUR } from './futur';
import { FUTUR_ANTERIEUR } from './futurAnterieur';
import { CONDITIONNEL } from './conditionnel';
import { SUBJONCTIF } from './subjonctif';
import { MIDI } from './midi';

export const PAGES: BookPages['chapters'] = [
  { id: 'present', sheets: PRESENT },
  { id: 'passe-recent', sheets: PASSE_RECENT },
  { id: 'passe-compose', sheets: PASSE_COMPOSE },
  { id: 'imparfait', sheets: IMPARFAIT },
  { id: 'plus-que-parfait', sheets: PLUS_QUE_PARFAIT },
  { id: 'passe-simple', sheets: PASSE_SIMPLE },
  { id: 'passe-anterieur', sheets: PASSE_ANTERIEUR },
  { id: 'futur-proche', sheets: FUTUR_PROCHE },
  { id: 'futur-simple', sheets: FUTUR },
  { id: 'futur-anterieur', sheets: FUTUR_ANTERIEUR },
  { id: 'conditionnel', sheets: CONDITIONNEL },
  { id: 'subjonctif', sheets: SUBJONCTIF },
  { id: 'midi', sheets: MIDI },
];
