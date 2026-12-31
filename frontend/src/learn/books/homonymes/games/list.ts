import type { ComponentType } from 'react';
import type { Given } from '../../inside/types';
import { Demande } from './demande';
import { Oreille } from './oreille';
import { Triche } from './triche';
import { Marche } from './marche';
import { Carte } from './carte';
import { Corps } from './corps';
import { Oie } from './oie';
import { Machine } from './machine';
import { Bascule } from './bascule';
import { Dire } from './dire';
import { Rebus } from './rebus';
import { Dictee } from './dictee';
import { Bataille } from './bataille';
import { Paires } from './paires';

/** The games, by the name their exercise gives (its `game`). */
export const GAMES: Record<string, ComponentType<Given>> = { demande: Demande, paires: Paires, oreille: Oreille, triche: Triche, marche: Marche, carte: Carte, corps: Corps, oie: Oie, machine: Machine, bascule: Bascule, dire: Dire, rebus: Rebus, dictee: Dictee, bataille: Bataille };
