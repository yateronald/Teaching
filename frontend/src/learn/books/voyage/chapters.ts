// The chapters of « Bon voyage ! »: twelve places, and a phrase book to keep in a pocket.
import type { Chapter } from '../inside/types';

export const ID = 'bon-voyage';
export const TITLE = 'Bon voyage !';
export const CHAPTERS: Chapter[] = [
  { id: 'bruxelles', mark: '1', name: 'On part quand ?', ink: 'v1' },
  { id: 'abidjan', mark: '2', name: 'Embarquement immédiat', ink: 'v2' },
  { id: 'geneve', mark: '3', name: 'En voiture !', ink: 'v3' },
  { id: 'paris', mark: '4', name: 'C’est par où ?', ink: 'v4' },
  { id: 'nice', mark: '5', name: 'La chambre 12', ink: 'v5' },
  { id: 'lyon', mark: '6', name: 'L’addition, s’il vous plaît !', ink: 'v6' },
  { id: 'marrakech', mark: '7', name: 'C’est combien ?', ink: 'v2' },
  { id: 'fort-de-france', mark: '8', name: 'À voir absolument', ink: 'v3' },
  { id: 'luxembourg', mark: '9', name: 'J’ai tout perdu !', ink: 'v5' },
  { id: 'quebec', mark: '10', name: 'Où avez-vous mal ?', ink: 'v1' },
  { id: 'dakar', mark: '11', name: 'Faites comme chez vous', ink: 'v6' },
  { id: 'papeete', mark: '12', name: 'Alors, ce voyage ?', ink: 'v4' },
  { id: 'poche', mark: '13', name: 'Le guide de poche', ink: 'v1' },
];
/** The place on the poster, what one learns to do there, and the date of its stamp. */
export const PLACES: Record<string, { place: string; what: string; date: string }> = {
  bruxelles: { place: 'Bruxelles', what: 'Get ready', date: '12 AVR' }, abidjan: { place: 'Abidjan', what: 'Take a plane', date: '3 MAI' }, geneve: { place: 'Genève', what: 'Take a train', date: '14 JUIN' },
  paris: { place: 'Paris', what: 'Get around town', date: '6 JUIL' }, nice: { place: 'Nice', what: 'Find a room', date: '18 AOÛT' }, lyon: { place: 'Lyon', what: 'Eat out', date: '21 SEPT' },
  marrakech: { place: 'Marrakech', what: 'Go shopping', date: '9 OCT' }, 'fort-de-france': { place: 'Fort-de-France', what: 'See the sights', date: '5 DÉC' }, luxembourg: { place: 'Luxembourg', what: 'Get out of trouble', date: '16 JANV' },
  quebec: { place: 'Québec', what: 'See a doctor', date: '11 FÉVR' }, dakar: { place: 'Dakar', what: 'Meet people', date: '8 MARS' }, papeete: { place: 'Papeete', what: 'Tell the story', date: '2 AVR' },
  poche: { place: 'En poche', what: 'All the phrases', date: '' },
};
/** The chapters behind each thing that changes on the cover once they are finished: a label on the suitcase for each place. */
export const WINS: string[][] = CHAPTERS.slice(0, 12).map(c => [c.id]);
