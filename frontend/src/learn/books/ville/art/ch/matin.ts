// Chapter 1.
import type { Art } from '..';
import { FIGS } from '../acts/hello';
import { DEBOUT } from '../acts/matin';
import { Matin } from '../openings/matin';
import { rooms } from '../rooms';
import { Leo } from '../scenes/cache';
import { Chambre } from '../scenes/chambre';
import { Maison } from '../scenes/maison';
import { Rue } from '../talks';

export default { open: Matin, scenes: { maison: Maison, chambre: Chambre, leo: Leo, debout: rooms(DEBOUT) }, figs: FIGS, pics: { rue: Rue } } satisfies Art;
