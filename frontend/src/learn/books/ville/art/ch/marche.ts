// Chapter 7.
import type { Art } from '..';
import { Marche as Open } from '../openings/marche';
import { Argent } from '../scenes/argent';
import { Etals } from '../scenes/etals';
import { Marche } from '../scenes/marche';
import { Nombres } from '../scenes/nombres';
import { Poids } from '../scenes/poids';

export default { open: Open, scenes: { marche: Marche, etals: Etals, poids: Poids, argent: Argent, nombres: Nombres } } satisfies Art;
