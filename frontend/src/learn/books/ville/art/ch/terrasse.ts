// Chapter 10.
import type { Art } from '..';
import { Terrasse as Open } from '../openings/terrasse';
import { Avis } from '../scenes/avis';
import { Carte } from '../scenes/carte';
import { Petitsmots } from '../scenes/petitsmots';
import { Service } from '../scenes/service';
import { Terrasse } from '../scenes/terrasse';

export default { open: Open, scenes: { terrasse: Terrasse, carte: Carte, service: Service, petitsmots: Petitsmots, avis: Avis } } satisfies Art;
