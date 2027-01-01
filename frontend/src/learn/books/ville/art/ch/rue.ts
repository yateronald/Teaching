// Chapter 6.
import type { Art } from '..';
import { Rue as Open } from '../openings/rue';
import { Chemin } from '../scenes/chemin';
import { Plan } from '../scenes/plan';
import { Rue } from '../scenes/rue';

export default { open: Open, scenes: { rue: Rue, chemin: Chemin, plan: Plan } } satisfies Art;
