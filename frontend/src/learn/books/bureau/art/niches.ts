// The small rooms that hang over the exercises, by the id of the exercise.
import type { Art } from './frames';
import { N1 } from './c01';
import { N2 } from './c02';
import { N3 } from './c03';
import { N4 } from './c04';
import { N5 } from './c05';
import { N6 } from './c06';
import { N7 } from './c07';
import { N8 } from './c08';
import { N9 } from './c09';
import { N10 } from './c10';
import { N11 } from './c11';
import { N12 } from './c12';
import { N13 } from './c13';

export const NICHES: Record<string, Art> = { ...N1, ...N2, ...N3, ...N4, ...N5, ...N6, ...N7, ...N8, ...N9, ...N10, ...N11, ...N12, ...N13 };
