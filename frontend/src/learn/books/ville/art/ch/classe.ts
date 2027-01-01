// Chapter 8.
import type { Art } from '..';
import { Classe as Open } from '../openings/classe';
import { Cartable } from '../scenes/cartable';
import { Classe } from '../scenes/classe';
import { Ecran } from '../scenes/ecran';
import { Etude } from '../scenes/etude';
import { Tableau } from '../scenes/tableau';

export default { open: Open, scenes: { classe: Classe, cartable: Cartable, ecran: Ecran, etude: Etude, tableau: Tableau } } satisfies Art;
