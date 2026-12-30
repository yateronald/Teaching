// The chapters of « Où est le chat ? », the first book of French for children.
import type { Chapter } from '../inside/types';

export const ID = 'ou-est-le-chat';
export const TITLE = 'Où est le chat ?';
export const CHAPTERS: Chapter[] = [
  { id: 'bonjour', mark: '1', name: 'Bonjour !', ink: 'k1' },
  { id: 'nombres', mark: '2', name: 'Un, deux, trois', ink: 'k2' },
  { id: 'couleurs', mark: '3', name: 'Les couleurs', ink: 'k5' },
  { id: 'famille', mark: '4', name: 'Ma famille', ink: 'k3' },
  { id: 'maison', mark: '5', name: 'La maison', ink: 'k6' },
  { id: 'animaux', mark: '6', name: 'Les animaux', ink: 'k4' },
  { id: 'corps', mark: '7', name: 'Mon corps', ink: 'k2' },
  { id: 'habits', mark: '8', name: 'Il fait froid !', ink: 'k6' },
  { id: 'manger', mark: '9', name: 'J’ai faim !', ink: 'k1' },
  { id: 'ecole', mark: '10', name: 'À l’école', ink: 'k3' },
  { id: 'jouer', mark: '11', name: 'On joue !', ink: 'k4' },
  { id: 'fete', mark: '12', name: 'La fête', ink: 'k5' },
];
/** In English, for the contents. */
export const ENGLISH: Record<string, string> = {
  bonjour: 'Hello!', nombres: 'One, two, three', couleurs: 'Colours', famille: 'My family', maison: 'The house', animaux: 'Animals',
  corps: 'My body', habits: 'It’s cold!', manger: 'I’m hungry!', ecole: 'At school', jouer: 'Let’s play!', fete: 'The party',
};
