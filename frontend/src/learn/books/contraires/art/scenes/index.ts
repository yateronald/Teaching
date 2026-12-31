// The large pictures, by the name of their chapter: one drawing each, for the day and for the night.
import type { ComponentType } from 'react';
import { Abc } from './abc';
import { Boutique } from './boutique';
import { Coupe } from './coupe';
import { Carrefour } from './carrefour';
import { Fenetre } from './fenetre';
import { Gare } from './gare';
import { Lac } from './lac';
import { Place } from './place';
import { Plage } from './plage';
import { Port } from './port';
import { Rives } from './rives';
import { Toit } from './toit';
import { Rue } from './rue';

export const SCENES: Record<string, ComponentType> = { grand: Rue, gens: Fenetre, lieu: Coupe, temps: Gare, ouvrir: Boutique, possible: Port, faire: Plage, plusieurs: Carrefour, vrai: Lac, oui: Place, cote: Rives, tard: Toit, repertoire: Abc };
