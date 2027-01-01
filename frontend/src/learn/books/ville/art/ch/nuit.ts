// Chapter 14.
import type { Art } from '..';
import { Nuit as Open } from '../openings/nuit';
import { Ciel } from '../scenes/ciel';
import { Concert } from '../scenes/concert';
import { Nuit } from '../scenes/nuit';
import { Dernier } from '../scenes/pigeon';
import { Questions } from '../scenes/questions';
import { Soir } from '../scenes/soir';

export default { open: Open, scenes: { nuit: Nuit, questions: Questions, concert: Concert, ciel: Ciel, soir: Soir, pigeon: Dernier } } satisfies Art;
