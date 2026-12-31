// The games, by the name their exercise gives (its `game`).
import type { ComponentType } from 'react';
import type { Given } from '../../inside/types';
import { Machine } from './machine';
import { Verre } from './verre';
import { Rue } from './rue';
import { Quatre } from './quatre';
import { Degrade } from './degrade';
import { Volume } from './volume';
import { Numeros } from './numeros';
import { Trajet } from './trajet';
import { Intrus } from './intrus';
import { Registre } from './registre';
import { Lieux } from './lieux';
import { Planches } from './planches';
import { Repeindre } from './repeindre';

export const GAMES: Record<string, ComponentType<Given>> = { machine: Machine, verre: Verre, rue: Rue, quatre: Quatre, degrade: Degrade, volume: Volume, numeros: Numeros, trajet: Trajet, intrus: Intrus, registre: Registre, lieux: Lieux, planches: Planches, repeindre: Repeindre };
