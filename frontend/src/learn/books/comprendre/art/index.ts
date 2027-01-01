// Every picture that a page can ask for by its name.
import type { Drawing } from './kit';
import { Boite } from './plates/boite';
import { Cadran } from './plates/cadran';
import { Debat } from './plates/debat';
import { Examen } from './plates/examen';
import { Facade } from './plates/facade';
import { Gare } from './plates/gare';
import { Lac } from './plates/lac';
import { Laverie } from './plates/laverie';
import { Biblio } from './plates/biblio';
import { Foret } from './plates/foret';
import { coupure, Presse } from './plates/presse';
import { Studio } from './plates/studio';
import { Hour } from './heure';
import { pile } from './pile';
import { pupitre } from './objets';
import { lueur, retour } from './retour';
import { veille } from './veille';
import { cuisine, oubli, pavillon } from './scenes';
import { Lunettes } from './plates/lunettes';
import { traversier } from './sea';
import { bureau, bus, marche, velo } from './vues1';
import { vitrines } from './vitrines';
import { echelle, gateau, tente, tomates } from './vues3';
import { chien, medecin, patin, photo } from './vues2';

interface Scene { box: string; draw: Drawing; wavy?: true }
const ear = (draw: Drawing, box = '0 0 300 190'): Scene => ({ box, draw, wavy: true });
const eye = (draw: Drawing, box: string): Scene => ({ box, draw });
export const SCENES: Record<string, Scene> = {
  cuisine: ear(cuisine), oubli: ear(oubli), pavillon: ear(pavillon, '0 0 300 84'),
  velo: ear(velo), marche: ear(marche), bus: ear(bus), bureau: ear(bureau), medecin: ear(medecin), patin: ear(patin), chien: ear(chien), photo: ear(photo),
  gateau: ear(gateau), tomates: ear(tomates), echelle: ear(echelle), tente: ear(tente),
  facade: ear(Facade(0), '22 72 272 190'), trouvaille: ear(Facade(0), '130 297 167 76'), bal: ear(Facade(1), '324 72 150 95'),
  hall: ear(Gare(0), '12 232 164 104'), fugue: ear(Gare(0), '158 284 140 63'),
  hublot: ear(Laverie(0), '136 28 328 214'), lessive: ear(Laverie(0), '0 44 190 86'),
  ombres: ear(Debat(0), '36 44 266 96'), siege: ear(Debat(0), '104 238 198 99'),
  facteur: eye(Boite(0), '14 58 440 198'), colis: eye(Boite(1), '420 340 180 80'),
  bois: eye(Foret(2), '0 0 600 420'), renarde: eye(Foret(2), '40 214 270 118'), clairiere: eye(Foret(2), '96 24 460 207'),
  signet: eye(Biblio(1), '306 56 294 128'), salle: eye(Biblio(0), '0 44 300 135'),
  coupure: eye(coupure, '0 0 300 92'), rotative: eye(Presse(0), '0 20 440 198'),
  vitrines: eye(vitrines, '0 0 300 176'), reverbere: eye(Lunettes(0), '62 178 226 72'), lentille: eye(Lunettes(0), '0 40 300 146'),
  micro: ear(Studio(0), '176 82 148 72'), antenne: ear(Studio(0), '336 14 232 90'), traversier: ear(traversier, '0 0 300 104'),
  veille: ear(veille, '0 0 300 236'), retour: ear(retour, '0 0 300 150'), lueur: ear(lueur, '0 0 300 200'),
  pupitre: ear(pupitre), casque: ear(pupitre, '88 6 212 104'), patere: ear(Examen(0), '160 139 138 64'),
  pile: eye(pile, '0 0 300 322'),
  sablier: eye(Hour([3, 5, 13, 18, 11, 7, 3], 6, () => {}), '0 0 300 142'),
  cadran: eye(Cadran(2), '-8 8 316 320'), tapis: eye(Cadran(0), '0 268 150 69'), glace: eye(Lac(2), '20 170 270 118'), aurore: eye(Lac(2), '0 20 300 136'),
};
