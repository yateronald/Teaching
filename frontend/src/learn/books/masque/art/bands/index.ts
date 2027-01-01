// The little scenes, by their names.
import { BANDS1 } from './b01';
import { BANDS2 } from './b02';
import { BANDS3 } from './b03';
import { BANDS4 } from './b04';
import { BANDS5 } from './b05';
import { BANDS6 } from './b06';
import { BANDS7 } from './b07';
import { BANDS8 } from './b08';
import { BANDS9 } from './b09';
import { BANDS10 } from './b10';
import { BANDS11 } from './b11';
import { BANDS12 } from './b12';
import type { BandArt } from './kit';

export const BANDS: Record<string, BandArt> = { ...BANDS1, ...BANDS2, ...BANDS3, ...BANDS4, ...BANDS5, ...BANDS6, ...BANDS7, ...BANDS8, ...BANDS9, ...BANDS10, ...BANDS11, ...BANDS12 };
