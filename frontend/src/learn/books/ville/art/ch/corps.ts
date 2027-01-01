// Chapter 3.
import type { Art } from '..';
import { FIGS } from '../acts/corps';
import { Corps } from '../openings/corps';
import { Bains } from '../scenes/bains';
import { Geant } from '../scenes/geant';
import { Miroirs } from '../scenes/miroirs';
import { Photo } from '../scenes/photo';
import { Tablette } from '../scenes/tablette';

export default { open: Corps, scenes: { geant: Geant, bains: Bains, miroirs: Miroirs, photo: Photo, tablette: Tablette }, figs: FIGS } satisfies Art;
