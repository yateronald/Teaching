import type { ComponentType } from 'react';
import { Cuisine } from './scenes1';
import { Comptoir } from './scenes2';
import { Wagon } from './scenes3';
import { Rue } from './scenes4';
import { Chambre } from './scenes5';
import { Bouchon } from './scenes6';
import { Souk } from './scenes7';
import { Sentier } from './scenes8';
import { Commissariat } from './scenes9';
import { Clinique } from './scenes10';
import { Cour, Rivage } from './scenes11';

export const SCENES: Record<string, ComponentType> = { cuisine: Cuisine, comptoir: Comptoir, wagon: Wagon, rue: Rue, chambre: Chambre, bouchon: Bouchon, souk: Souk, sentier: Sentier, commissariat: Commissariat, clinique: Clinique, cour: Cour, rivage: Rivage };
