// The double pages, by chapter.
import type { Layer } from '../stage';
import { S01 } from './s01';
import { S02 } from './s02';
import { S03 } from './s03';
import { S04 } from './s04';
import { S05 } from './s05';
import { S06 } from './s06';
import { S07 } from './s07';
import { S08 } from './s08';
import { S09 } from './s09';
import { S10 } from './s10';
import { S11 } from './s11';
import { S12 } from './s12';
import { S13 } from './s13';

export const SCENES: Record<string, Layer[]> = { invitation: S01, vestiaire: S02, buffet: S03, salon: S04, bureau: S05, bal: S06, temps: S07, galerie: S08, miroir: S09, rive: S10, minuit: S11, dernier: S12, registre: S13 };
