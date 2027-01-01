// Chapter 12.
import type { Art } from '..';
import { Vert as Open } from '../openings/vert';
import { Foret } from '../scenes/foret';
import { Herbe } from '../scenes/herbe';
import { Manege } from '../scenes/manege';
import { Plein } from '../scenes/plein';
import { Vert } from '../scenes/vert';

export default { open: Open, scenes: { vert: Vert, plein: Plein, manege: Manege, herbe: Herbe, foret: Foret } } satisfies Art;
