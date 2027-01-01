// Chapter 5.
import type { Art } from '..';
import { Immeuble as Open } from '../openings/immeuble';
import { Escalier } from '../scenes/escalier';
import { Famille } from '../scenes/famille';
import { Immeuble } from '../scenes/immeuble';
import { Photomaton } from '../scenes/photomaton';
import { Voisins } from '../scenes/voisins';

export default { open: Open, scenes: { immeuble: Immeuble, famille: Famille, photomaton: Photomaton, escalier: Escalier, voisins: Voisins } } satisfies Art;
