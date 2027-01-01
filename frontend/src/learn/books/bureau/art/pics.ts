// Every picture of the chapters, by its name: the scenes, the strips across the lessons, the great
// pictures (600 × 300 over two pages, or 300 × 300 on one), the frames of the comic strips.
import type { ReactNode } from 'react';
import { STRIPS1 } from './c01';
import { G2, PICS2, STRIPS2 } from './c02';
import { G3, PICS3, STRIPS3 } from './c03';
import { G4, PICS4, STRIPS4 } from './c04';
import { G5, PICS5, STRIPS5 } from './c05';
import { F6, G6, PICS6, STRIPS6 } from './c06';
import { G7, PICS7, STRIPS7 } from './c07';
import { G8, PICS8, STRIPS8 } from './c08';
import { G9, PICS9, STRIPS9 } from './c09';
import { G10, PICS10, STRIPS10 } from './c10';
import { G11, PICS11, STRIPS11 } from './c11';
import { G12, PICS12, STRIPS12 } from './c12';
import { STRIPS13 } from './c13';
import type { Art } from './frames';
import { PICS as PICS1 } from './pics1';

export const PICS: Record<string, Art> = { ...PICS1, ...PICS2, ...PICS3, ...PICS4, ...PICS5, ...PICS6, ...PICS7, ...PICS8, ...PICS9, ...PICS10, ...PICS11, ...PICS12 };
export const STRIPS: Record<string, Art> = { ...STRIPS1, ...STRIPS2, ...STRIPS3, ...STRIPS4, ...STRIPS5, ...STRIPS6, ...STRIPS7, ...STRIPS8, ...STRIPS9, ...STRIPS10, ...STRIPS11, ...STRIPS12, ...STRIPS13 };
/** `half`: only what one sees on this page is drawn. */
export const GREAT: Record<string, (p: { half?: 0 | 1 }) => ReactNode> = { ...G2, ...G3, ...G4, ...G5, ...G6, ...G7, ...G8, ...G9, ...G10, ...G11, ...G12 };
export const FRAMES: Record<string, Art> = { ...F6 };
