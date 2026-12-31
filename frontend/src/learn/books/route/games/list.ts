import type { ComponentType } from 'react';
import type { Given } from '../../inside/types';
import { Attelage } from './attelage';
import { Creneau } from './creneau';
import { Depanneuse } from './depanneuse';
import { Barrieres } from './barrieres';
import { Brouillard } from './brouillard';
import { Epingle } from './epingle';
import { Gps } from './gps';
import { Passage } from './passage';
import { Pompe } from './pompe';
import { Retroviseur } from './retroviseur';
import { Rondpoint } from './rondpoint';
import { Serie } from './serie';
import { Voies } from './voies';

/** The games, by the name their exercise gives (its `game`). */
export const GAMES: Record<string, ComponentType<Given>> = { voies: Voies, pompe: Pompe, rondpoint: Rondpoint, depanneuse: Depanneuse, attelage: Attelage, passage: Passage, gps: Gps, epingle: Epingle, barrieres: Barrieres, brouillard: Brouillard, creneau: Creneau, retroviseur: Retroviseur, serie: Serie };
