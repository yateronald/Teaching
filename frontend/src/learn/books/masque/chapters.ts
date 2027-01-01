// The chapters of « Sous le masque »: one night, from eight in the evening until breakfast.
import type { Chapter, Ink } from '../inside/types';

export const ID = 'sous-le-masque';
export const TITLE = 'Sous le masque';
/** Chapter → its name, its hour, what it is about. */
export const ROOMS: Record<string, [string, string, string]> = {
  invitation: ['L’invitation', '20 h', 'The twelve that everybody falls for'],
  vestiaire: ['Le vestiaire', '20 h 30', 'Clothes: *une veste, un slip, des baskets*'],
  buffet: ['Le buffet', '21 h', 'Food: *des raisins, des prunes, des chips*'],
  salon: ['Le grand salon', '21 h 30', 'People and manners: *sympathique, éduqué*'],
  bureau: ['Le bureau secret', '22 h', 'Work, study, money: *un collège, un stage*'],
  bal: ['La salle des verbes', '22 h 30', 'Verbs that dance with the wrong partner'],
  temps: ['Le cabinet des temps', '23 h', 'Time and place: *éventuellement, un car*'],
  galerie: ['La galerie des demi-masques', '23 h 15', 'Words that lie half the time'],
  miroir: ['Le miroir', '23 h 30', 'English words that were made in France'],
  rive: ['L’autre rive', '23 h 45', 'France and Québec: two sides of a word'],
  minuit: ['Minuit, bas les masques', '0 h 00', 'A doctor, a love letter, an email'],
  dernier: ['Le dernier invité', '5 h', 'The thief, and the words that never lie'],
  registre: ['Le registre des invités', '7 h', 'Every false friend, from A to Z'],
};
const INKS: Ink[] = ['q1', 'q2', 'q3', 'q4', 'q5', 'q6'];
export const CHAPTERS: Chapter[] = Object.entries(ROOMS).map(([id, [name]], i) => ({ id, mark: String(i + 1), name, ink: INKS[i % 6] }));
/** The twelve chapters of the night: each one lights a feather on the cover. The guest book has none. */
export const NIGHT = CHAPTERS.slice(0, 12);
export const WINS: string[][] = NIGHT.map(c => [c.id]);
