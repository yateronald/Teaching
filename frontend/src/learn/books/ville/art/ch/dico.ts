// The dictionary.
import type { Art } from '..';
import { Dico } from '../openings/dico';
import { Atelier } from '../scenes/atelier';
import { ChezVous } from '../scenes/chezvous';

export default { open: Dico, scenes: { atelier: Atelier, chezvous: ChezVous } } satisfies Art;
