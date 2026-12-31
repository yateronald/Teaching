import { Oreille } from './oreille';
import type { ComponentType } from 'react';
import type { Given } from '../../inside/types';
import { Carte } from './carte';
import { Chambre } from './chambre';
import { Marche } from './marche';
import { Objets } from './objets';
import { Pilulier } from './pilulier';
import { Programme } from './programme';
import { Quai } from './quai';
import { Souk } from './souk';
import { Tableau } from './tableau';
import { Table } from './table';
import { Thes } from './thes';
import { Valise } from './valise';

/** The games, by the name their exercise gives (its `game`). */
export const GAMES: Record<string, ComponentType<Given>> = { valise: Valise, tableau: Tableau, quai: Quai, marche: Marche, chambre: Chambre, table: Table, souk: Souk, programme: Programme, objets: Objets, pilulier: Pilulier, thes: Thes, carte: Carte, oreille: Oreille };
