// The large pictures that open the chapters, and where their people and things are: x, y, width, height.
import type { ComponentType } from 'react';
import { S01, SPOTS01 } from './s01';
import { S02, SPOTS02 } from './s02';
import { S03, SPOTS03 } from './s03';
import { S04, SPOTS04 } from './s04';
import { S05, SPOTS05 } from './s05';
import { S06, SPOTS06 } from './s06';
import { S07, SPOTS07 } from './s07';
import { S08, SPOTS08 } from './s08';
import { S09, SPOTS09 } from './s09';
import { S10, SPOTS10 } from './s10';
import { S11, SPOTS11 } from './s11';
import { S12, SPOTS12 } from './s12';
import { S13, SPOTS13 } from './s13';

export const SCENES: Record<string, ComponentType> = { ver: S01, accent: S02, apostrophe: S03, jumeaux: S04, table: S05, mer: S06, corps: S07, cour: S08, aimer: S09, genre: S10, voix: S11, presque: S12, complet: S13 };
export const SPOTS: Record<string, Record<string, [number, number, number, number]>> = { ver: SPOTS01, accent: SPOTS02, apostrophe: SPOTS03, jumeaux: SPOTS04, table: SPOTS05, mer: SPOTS06, corps: SPOTS07, cour: SPOTS08, aimer: SPOTS09, genre: SPOTS10, voix: SPOTS11, presque: SPOTS12, complet: SPOTS13 };
