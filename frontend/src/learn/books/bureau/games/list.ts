import type { ComponentType } from 'react';
import type { Given } from '../../inside/types';
import { Ascenseur } from './ascenseur';
import { Epingler } from './epingler';
import { Visage } from './visage';
import { Portes } from './portes';
import { Boite } from './boite';
import { Standard } from './standard';
import { Parole } from './parole';
import { Monter } from './monter';
import { Gobelet } from './gobelet';
import { Barometre } from './barometre';
import { Balance } from './balance';
import { Tour } from './tour';

/** The games, by the name their exercise gives (its `game`). */
export const GAMES: Record<string, ComponentType<Given>> = { ascenseur: Ascenseur, epingler: Epingler, visage: Visage, portes: Portes, boite: Boite, standard: Standard, parole: Parole, monter: Monter, gobelet: Gobelet, barometre: Barometre, balance: Balance, tour: Tour };
