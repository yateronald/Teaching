// Chapter 13.
import type { Art } from '..';
import { Saisons as Open } from '../openings/saisons';
import { Match } from '../scenes/match';
import { Meteo } from '../scenes/meteo';
import { Roue } from '../scenes/roue';
import { Saisons } from '../scenes/saisons';
import { Semaine } from '../scenes/semaine';
import { Temps } from '../scenes/temps';
import { Timbres } from '../scenes/timbres';

export default { open: Open, scenes: { saisons: Saisons, roue: Roue, semaine: Semaine, temps: Temps, meteo: Meteo, timbres: Timbres, match: Match } } satisfies Art;
