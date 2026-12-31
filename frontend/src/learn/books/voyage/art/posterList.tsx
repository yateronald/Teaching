// The poster of each chapter.
import type { ComponentType } from 'react';
import { Abidjan, Bruxelles, Geneve } from './posters1';
import { Paris } from './posters2';
import { Lyon, Nice } from './posters3';
import { FortDeFrance, Marrakech } from './posters4';
import { Luxembourg, Quebec } from './posters5';
import { Poche } from './pocket';
import { Dakar, Papeete } from './posters6';

export const POSTERS: Record<string, ComponentType> = { bruxelles: Bruxelles, abidjan: Abidjan, geneve: Geneve, paris: Paris, nice: Nice, lyon: Lyon, marrakech: Marrakech, 'fort-de-france': FortDeFrance, luxembourg: Luxembourg, quebec: Quebec, dakar: Dakar, papeete: Papeete, poche: Poche };
