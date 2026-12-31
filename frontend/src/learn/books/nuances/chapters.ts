// The chapters of « Toutes les nuances »: each is one colour, and its grey words.
import type { Chapter } from '../inside/types';

export const ID = 'toutes-les-nuances';
export const TITLE = 'Toutes les nuances';
/** Thirteen colours: beside n1 to n6, seven names of inks that only this book gives a value to, inside its own look (art/cover.css). */
export const CHAPTERS: Chapter[] = [
  { id: 'bon', mark: '1', name: 'Bon, bien', ink: 'n1' },
  { id: 'mauvais', mark: '2', name: 'Mauvais, mal', ink: 'n2' },
  { id: 'beau', mark: '3', name: 'Beau, laid', ink: 'n3' },
  { id: 'content', mark: '4', name: 'Content, triste', ink: 'n4' },
  { id: 'grand', mark: '5', name: 'Grand, petit', ink: 'n5' },
  { id: 'dire', mark: '6', name: 'Dire', ink: 'n6' },
  { id: 'faire', mark: '7', name: 'Faire, mettre, avoir', ink: 'g1' },
  { id: 'aller', mark: '8', name: 'Aller, venir', ink: 'g2' },
  { id: 'voir', mark: '9', name: 'Voir, penser, savoir', ink: 'g3' },
  { id: 'aimer', mark: '10', name: 'Aimer, vouloir, aider', ink: 'g4' },
  { id: 'chose', mark: '11', name: 'Chose, gens, travail', ink: 'g5' },
  { id: 'mots', mark: '12', name: 'Très, mais, donc', ink: 'g6' },
  { id: 'nuancier', mark: '13', name: 'Le nuancier', ink: 'c1' },
];
/** The colour of each chapter, and what it is about, in English. */
export const COLOURS: Record<string, [string, string]> = {
  bon: ['Rouge grenadine', 'Good, well'], mauvais: ['Vert absinthe', 'Bad, badly'], beau: ['Rose pivoine', 'Beautiful, ugly'], content: ['Jaune mimosa', 'Happy, sad, angry, tired'],
  grand: ['Bleu lagon', 'Big, small, many, few'], dire: ['Prune', 'To say, in thirty ways'], faire: ['Orange mandarine', 'To do, to put, to have'], aller: ['Bleu nuit', 'To go, to leave, to come'],
  voir: ['Vert mousse', 'To see, to think, to know'], aimer: ['Lilas', 'To like, to want, to help'], chose: ['Caramel', 'Things, people, work, money'], mots: ['Gris perle', 'Very, but, because, so'], nuancier: ['Toutes', 'The whole colour chart'],
};
/** The place of a chapter, from 1: also the number of its colour (inks.css). */
export const placeOf = (id: string) => CHAPTERS.findIndex(c => c.id === id) + 1;
/** The chapters behind each thing that changes on the cover once they are finished. */
export const WINS: string[][] = CHAPTERS.map(c => [c.id]);
