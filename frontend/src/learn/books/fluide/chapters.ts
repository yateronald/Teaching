// The chapters of « Parler sans hésiter »: twelve keys, two by two.
import type { Chapter } from '../inside/types';

export const ID = 'parler-sans-hesiter';
export const TITLE = 'Parler sans hésiter';
export const CHAPTERS: Chapter[] = [
  { id: 'lancer', mark: '1', name: 'Se lancer', ink: 'f1' },
  { id: 'blocs', mark: '2', name: 'Penser en blocs', ink: 'f1' },
  { id: 'temps', mark: '3', name: 'Gagner du temps', ink: 'f2' },
  { id: 'autrement', mark: '4', name: 'Le dire autrement', ink: 'f2' },
  { id: 'rythme', mark: '5', name: 'Suivre le rythme', ink: 'f3' },
  { id: 'parle', mark: '6', name: 'Comme on parle', ink: 'f3' },
  { id: 'balle', mark: '7', name: 'Renvoyer la balle', ink: 'f4' },
  { id: 'avis', mark: '8', name: 'Donner son avis', ink: 'f4' },
  { id: 'fil', mark: '9', name: 'Tenir le fil', ink: 'f5' },
  { id: 'rattraper', mark: '10', name: 'Se rattraper', ink: 'f5' },
  { id: 'vie', mark: '11', name: 'Dans la vraie vie', ink: 'f6' },
  { id: 'trente', mark: '12', name: 'Trente jours', ink: 'f6' },
];
/** What each key is for, in English. */
export const WHAT: Record<string, string> = {
  lancer: 'Start before you are ready', blocs: 'Say groups of words, not words',
  temps: 'Think without going silent', autrement: 'When the word is missing',
  rythme: 'How French really sounds', parle: 'Spoken French, written French',
  balle: 'Ask, react, keep it going', avis: 'Opinions, agreement, nuance',
  fil: 'Tell a story to the end', rattraper: 'Repair, and go on',
  vie: 'Phone, group, noise, work', trente: 'Ten minutes a day',
};
/** The chapters behind each thing that changes on the cover once they are finished: six pairs, six stretches of the line. */
export const WINS: string[][] = [0, 2, 4, 6, 8, 10].map(i => CHAPTERS.slice(i, i + 2).map(c => c.id));
