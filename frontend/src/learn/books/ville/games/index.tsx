// The games of the town.
import type { ComponentType } from 'react';
import type { Exercise, Given } from '../../inside/types';
import { Cherche } from './cherche';
import { Choix } from './choix';
import { Cle } from './cle';
import { Place } from './place';
import { Plaque } from './plaque';
import { Dessin } from './dessin';
import { Payer } from './payer';
import { Qui } from './qui';
import { Agenda } from './agenda';
import { Hasard } from './hasard';
import { Rallume } from './rallume';
import { Ruche } from './ruche';
import { Voie } from './voie';
import { Servir } from './servir';
import { Soigner } from './soigner';
import { Taxi } from './taxi';
import { Colis, Couleur, Enseigne, Image, Intrus, Manque, Paires } from './trie';

export type Play = Extract<Exercise, { kind: 'play' }>;
export const GAMES: Record<string, ComponentType<Given>> = { cherche: Cherche, plaque: Plaque, place: Place, cle: Cle, choix: Choix, intrus: Intrus, colis: Colis, paires: Paires, manque: Manque, image: Image, enseigne: Enseigne, couleur: Couleur, qui: Qui, taxi: Taxi, payer: Payer, dessin: Dessin, soigner: Soigner, servir: Servir, voie: Voie, ruche: Ruche, agenda: Agenda, rallume: Rallume, hasard: Hasard };
