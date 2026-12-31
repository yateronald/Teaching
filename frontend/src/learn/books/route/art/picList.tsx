import type { ComponentType } from 'react';
import { Boutique, Cafe1, Cafe2, Fin1, Fin2, Mur, Tasses, Trottoir } from './pics1';
import { Cafe3, Cafe4, Cafe5, Cepes, Fin3, Fin4, Fin5, Giratoire, Ou, Paniers, Peage, Pont, Sandwich } from './pics2';
import { Cafe10, Cafe11, Cafe9, Chantier, Deux, Fin10, Fin11, Fin9, Grandhomme, Loup, Phares, Place, Places, Que } from './pics4';
import { Cafe12, Chateaux, Fin12, Mer, Phare, Retour } from './pics5';
import { Bagage, Cafe6, Cafe7, Cafe8, Chez, Col, Fin6, Fin7, Fin8, Moyens, Repas, Retro, TAgo, TDepuis, TEn, TPendant, Timbres } from './pics3';

/** The drawings of the pages, by name. `box`: their size, when it is not 300 by 130. */
export const PICTURES: Record<string, { art: ComponentType; box?: string }> = {
  mur: { art: Mur, box: '0 4 300 104' }, trottoir: { art: Trottoir, box: '0 0 300 190' }, 'cafe-cest-il-est': { art: Cafe1, box: '0 0 300 105' }, 'fin-cest-il-est': { art: Fin1, box: '0 0 300 150' },
  boutique: { art: Boutique, box: '0 0 300 170' }, tasses: { art: Tasses, box: '0 0 300 104' }, 'cafe-articles': { art: Cafe2, box: '0 0 300 105' }, 'fin-articles': { art: Fin2, box: '0 0 300 150' },
  giratoire: { art: Giratoire, box: '0 0 300 170' }, sandwich: { art: Sandwich, box: '0 0 300 104' }, 'cafe-pronoms': { art: Cafe3, box: '0 0 300 105' }, 'fin-pronoms': { art: Fin3, box: '0 0 300 150' },
  cepes: { art: Cepes, box: '0 0 300 170' }, paniers: { art: Paniers, box: '0 0 300 104' }, 'cafe-y-en': { art: Cafe4, box: '0 0 300 105' }, 'fin-y-en': { art: Fin4, box: '0 0 300 150' },
  peage: { art: Peage, box: '0 0 300 170' }, ou: { art: Ou, box: '0 0 300 104' }, pont: { art: Pont, box: '0 0 300 104' }, 'cafe-relatifs': { art: Cafe5, box: '0 0 300 105' }, 'fin-relatifs': { art: Fin5, box: '0 0 300 150' },
  repas: { art: Repas, box: '0 0 300 170' }, 't-depuis': { art: TDepuis, box: '0 0 300 96' }, 't-pendant': { art: TPendant, box: '0 0 300 96' }, 't-ago': { art: TAgo, box: '0 0 300 96' }, 't-en': { art: TEn, box: '0 0 300 96' }, 'cafe-temps': { art: Cafe6, box: '0 0 300 105' }, 'fin-temps': { art: Fin6, box: '0 0 300 150' },
  col: { art: Col, box: '0 0 300 170' }, timbres: { art: Timbres, box: '0 0 300 104' }, chez: { art: Chez, box: '0 0 300 104' }, moyens: { art: Moyens, box: '0 0 300 104' }, 'cafe-lieux': { art: Cafe7, box: '0 0 300 105' }, 'fin-lieux': { art: Fin7, box: '0 0 300 150' },
  valise: { art: Bagage, box: '0 0 300 170' }, retro: { art: Retro, box: '0 0 300 104' }, 'cafe-accord': { art: Cafe8, box: '0 0 300 105' }, 'fin-accord': { art: Fin8, box: '0 0 300 150' },
  chantier: { art: Chantier, box: '0 0 300 170' }, deux: { art: Deux, box: '0 0 300 84' }, que: { art: Que, box: '0 0 300 84' }, 'cafe-negation': { art: Cafe9, box: '0 0 300 105' }, 'fin-negation': { art: Fin9, box: '0 0 300 150' },
  loup: { art: Loup, box: '0 0 300 170' }, phares: { art: Phares, box: '0 0 300 92' }, 'cafe-subjonctif': { art: Cafe10, box: '0 0 300 105' }, 'fin-subjonctif': { art: Fin10, box: '0 0 300 150' },
  statue: { art: Place, box: '0 0 300 170' }, places: { art: Places, box: '0 0 300 66' }, grandhomme: { art: Grandhomme, box: '0 0 300 96' }, 'cafe-adjectif': { art: Cafe11, box: '0 0 300 105' }, 'fin-adjectif': { art: Fin11, box: '0 0 300 150' },
  phare: { art: Phare, box: '0 0 300 170' }, retour: { art: Retour, box: '0 0 300 170' }, mer: { art: Mer, box: '0 0 300 170' }, chateaux: { art: Chateaux, box: '0 0 300 84' }, 'cafe-rapporter': { art: Cafe12, box: '0 0 300 105' }, 'fin-rapporter': { art: Fin12, box: '0 0 300 150' },
};
/** One of them alone. */
export const Pic = ({ id }: { id: string }) => { const { art: A, box } = PICTURES[id]; return <svg viewBox={box ?? '0 0 300 130'}><A /></svg>; };
