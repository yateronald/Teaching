// Chapter 11.
import type { Art } from '..';
import { Gare as Open } from '../openings/gare';
import { France } from '../scenes/france';
import { Gare } from '../scenes/gare';
import { Panneau } from '../scenes/panneau';
import { Port } from '../scenes/port';
import { Quai } from '../scenes/quai';
import { Valise } from '../scenes/valise';

export default { open: Open, scenes: { gare: Gare, panneau: Panneau, quai: Quai, port: Port, valise: Valise, france: France } } satisfies Art;
