// The chapters of « Bonjour, Montréal ! »: twelve months, for adults who start from zero.
import type { Chapter } from '../inside/types';

export const ID = 'bonjour-montreal';
export const TITLE = 'Bonjour, Montréal !';
export const CHAPTERS: Chapter[] = [
  { id: 'janvier', mark: '1', name: 'Enchantée !', ink: 'm1' },
  { id: 'fevrier', mark: '2', name: 'Quel froid !', ink: 'm1' },
  { id: 'mars', mark: '3', name: 'Un café, s’il vous plaît !', ink: 'm1' },
  { id: 'avril', mark: '4', name: 'C’est tout droit', ink: 'm2' },
  { id: 'mai', mark: '5', name: 'Quelle heure est-il ?', ink: 'm2' },
  { id: 'juin', mark: '6', name: 'Ma famille', ink: 'm2' },
  { id: 'juillet', mark: '7', name: 'On déménage !', ink: 'm3' },
  { id: 'aout', mark: '8', name: 'Un kilo de pommes', ink: 'm3' },
  { id: 'septembre', mark: '9', name: 'Oui, chef !', ink: 'm3' },
  { id: 'octobre', mark: '10', name: 'J’ai mal partout', ink: 'm4' },
  { id: 'novembre', mark: '11', name: 'Qu’est-ce que tu as fait ?', ink: 'm4' },
  { id: 'decembre', mark: '12', name: 'À table !', ink: 'm4' },
];
/** The month, and what one learns to do in it. */
export const MONTHS: Record<string, [string, string]> = {
  janvier: ['Janvier', 'Say who you are'], fevrier: ['Février', 'Weather and clothes'], mars: ['Mars', 'Order and pay'],
  avril: ['Avril', 'Find your way'], mai: ['Mai', 'Time and your day'], juin: ['Juin', 'Talk about your family'],
  juillet: ['Juillet', 'Rooms and furniture'], aout: ['Août', 'Shop for food'], septembre: ['Septembre', 'First job'],
  octobre: ['Octobre', 'At the doctor’s'], novembre: ['Novembre', 'Say what you did'], decembre: ['Décembre', 'Plans, and a dinner'],
};

/**
 * Rose’s letter, as Nadia found it: the lines in the order of the page, each by the chapter
 * that lets her read it. Here only the lengths of the words: what they say comes with the
 * chapters (pages/).
 */
export const LETTER: [string, number[]][] = [
  ['janvier', [7, 1, 2, 9, 5, 9, 4, 4, 1]],
  ['novembre', [4, 6, 3, 7, 6, 4, 2, 4, 3, 9]],
  ['juillet', [4, 2, 8, 2, 1, 1, 3, 6, 6, 4, 3, 4, 5]],
  ['fevrier', [2, 6, 2, 4, 4, 5, 4, 4, 4, 2, 4, 7, 6]],
  ['mars', [2, 4, 6, 3, 4, 2, 4, 2, 4, 2, 2, 10, 4, 4, 5, 1]],
  ['avril', [4, 5, 2, 7, 5, 4, 6, 4, 1, 7]],
  ['mai', [2, 7, 1, 4, 7, 8, 3, 6, 2, 2, 5, 4, 4, 2, 6]],
  ['aout', [2, 4, 2, 6, 8, 2, 4, 2, 7, 2, 6, 2, 2, 3, 2, 6]],
  ['juin', [3, 7, 4, 6, 1, 3, 4, 6, 1, 10, 2, 2, 5, 1, 7]],
  ['octobre', [5, 2, 2, 2, 4, 5, 3, 5, 6, 2, 7, 3, 5]],
  ['septembre', [4, 2, 6, 3, 6, 4, 8, 1, 2, 5, 3, 6, 4, 6, 10]],
  ['decembre', [2, 5, 4, 5, 4, 5, 4, 4, 13, 2, 8, 5, 2, 4, 1, 3, 3, 3, 9]],
];
