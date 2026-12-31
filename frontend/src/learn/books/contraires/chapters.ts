// The chapters of « Le jour et la nuit ». Each name is a pair, and is cut in two: one half on
// the page of the day, the other on the page of the night.
import type { Chapter, Ink } from '../inside/types';

export const ID = 'le-jour-et-la-nuit';
export const TITLE = 'Le jour et la nuit';
/** Chapter → the half of the day, the half of the night, what it is about. */
export const HALVES: Record<string, [string, string, string]> = {
  grand: ['Grand', 'et petit', 'Things: size, weight, shape, state'],
  gens: ['Elle', 'et lui', 'People: their character'],
  lieu: ['Ici', 'et là', 'Places and directions'],
  temps: ['Avant', 'et après', 'Time, and the negative words'],
  ouvrir: ['Ouvrir', 'et fermer', 'Verbs that undo each other'],
  possible: ['Possible,', 'impossible', 'in-, im-, il-, ir-'],
  faire: ['Faire', 'et défaire', 'dé-, mal-, mé-, sans, anti-'],
  plusieurs: ['Un mot,', 'plusieurs contraires', 'The opposite depends on the noun'],
  vrai: ['Vrai', 'et faux', 'False opposites, and words that are their own opposite'],
  oui: ['Oui', 'et non', 'Saying no gently: *pas mal*, *pas bête*'],
  cote: ['D’un côté,', 'de l’autre', 'Sentences that contrast'],
  tard: ['Tôt', 'ou tard', 'Sayings and inseparable pairs'],
  repertoire: ['De A', 'à Z', 'The big index of opposites'],
};
const INKS: Ink[] = ['c1', 'c2', 'c3', 'c4', 'c5', 'c6'];
export const CHAPTERS: Chapter[] = Object.entries(HALVES).map(([id, [a, b]], i) => ({ id, mark: String(i + 1), name: `${a} ${b}`, ink: INKS[i % 6] }));
/** The twelve chapters of the house: each lights a window. The index has none. */
export const ROOMS = CHAPTERS.slice(0, 12);
export const WINS: string[][] = ROOMS.map(c => [c.id]);
