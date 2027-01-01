// The plate of each chapter: one picture over two pages.
import type { Drawing } from '../kit';
import { Biblio } from './biblio';
import { Boite } from './boite';
import { Cadran } from './cadran';
import { Debat } from './debat';
import { Examen } from './examen';
import { Facade } from './facade';
import { Foret } from './foret';
import { Gare } from './gare';
import { Lac } from './lac';
import { Laverie } from './laverie';
import { Lunettes } from './lunettes';
import { Presse } from './presse';
import { Studio } from './studio';

export interface Plate { draw: (side: 0 | 1) => Drawing; wavy: boolean; /** What falls in front of it. */ snow?: true }
export const PLATES: Record<string, Plate> = {
  images: { draw: Facade, wavy: true, snow: true },
  messages: { draw: Gare, wavy: true },
  dialogues: { draw: Laverie, wavy: true },
  radio: { draw: Studio, wavy: true },
  courrier: { draw: Boite, wavy: false },
  pieges: { draw: Foret, wavy: false },
  textes: { draw: Biblio, wavy: false },
  articles: { draw: Presse, wavy: false },
  vite: { draw: Lunettes, wavy: false },
  'blanc-ecouter': { draw: Examen, wavy: true },
  'blanc-lire': { draw: Cadran, wavy: false },
  trente: { draw: Lac, wavy: false, snow: true },
  debats: { draw: Debat, wavy: true },
};
