// The chapters of « Poser un lapin ».
import type { Chapter } from '../inside/types';

export const ID = 'poser-un-lapin';
export const TITLE = 'Poser un lapin';
export const CHAPTERS: Chapter[] = [
  { id: 'animaux', mark: '1', name: 'Drôles de bêtes', ink: 'x1' },
  { id: 'table', mark: '2', name: 'À table !', ink: 'x3' },
  { id: 'corps', mark: '3', name: 'De la tête aux pieds', ink: 'x5' },
  { id: 'habits', mark: '4', name: 'Dans l’armoire', ink: 'x4' },
  { id: 'ciel', mark: '5', name: 'Entre ciel et terre', ink: 'x2' },
  { id: 'couleurs', mark: '6', name: 'En couleurs', ink: 'x6' },
  { id: 'maison', mark: '7', name: 'À la maison', ink: 'x1' },
  { id: 'travail', mark: '8', name: 'Au boulot', ink: 'x3' },
  { id: 'temps', mark: '9', name: 'Avec le temps', ink: 'x5' },
  { id: 'gens', mark: '10', name: 'Entre nous', ink: 'x4' },
  { id: 'cent', mark: '11', name: 'Les cent', ink: 'x2' },
];
/** What each chapter is about, in English, for the contents. */
export const ABOUT: Record<string, string> = {
  animaux: 'Animals', table: 'Food', corps: 'The body', habits: 'Clothes', ciel: 'Weather and nature', couleurs: 'Colours', maison: 'Home',
  travail: 'Work and money', temps: 'Time', gens: 'Other people', cent: 'The hundred together',
};
/** The place of a chapter, from 1: it has the ten expressions that end there. */
export const placeOf = (id: string) => CHAPTERS.findIndex(c => c.id === id) + 1;
/** The chapters behind each thing that changes on the cover once they are finished. */
export const WINS: string[][] = CHAPTERS.map(c => [c.id]);
