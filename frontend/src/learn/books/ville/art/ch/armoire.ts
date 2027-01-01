// Chapter 4.
import type { Art } from '..';
import { Armoire as Open } from '../openings/armoire';
import { Armoire } from '../scenes/armoire';
import { Couture } from '../scenes/couture';
import { Essayage } from '../scenes/essayage';
import { Lessive } from '../scenes/lessive';
import { Vitrine } from '../scenes/vitrine';

export default { open: Open, scenes: { armoire: Armoire, lessive: Lessive, couture: Couture, essayage: Essayage, vitrine: Vitrine } } satisfies Art;
