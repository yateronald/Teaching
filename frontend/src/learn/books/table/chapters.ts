// The chapters of « À table ! »: twelve recipes, one year, from one Chandeleur to the next, and the pantry.
import type { Chapter, Ink } from '../inside/types';

export const ID = 'a-table';
export const TITLE = 'À table !';
/** id → name, where and when, in English, ink. */
const LIST: [string, string, string, string, string][] = [
  ['crepes', 'Les crêpes', 'Bretagne, en février', 'du, de la, des; pas de', 'o1'],
  ['soupe', 'La soupe à l’oignon', 'Paris, quatre heures du matin', 'the kitchen verbs; the time it takes', 'o6'],
  ['alloco', 'L’alloco', 'Abidjan, en mars', 'trop, assez, pas assez', 'o4'],
  ['yassa', 'Le poulet yassa', 'Dakar, en avril', 'the day before, then the next day', 'o2'],
  ['couscous', 'Le couscous', 'Casablanca, un vendredi de mai', 'il faut, il manque, il reste', 'o3'],
  ['ratatouille', 'La ratatouille', 'Nice, au mois d’août', 'at the market; the word en', 'o5'],
  ['colombo', 'Le colombo', 'Pointe-à-Pitre, en septembre', 'tastes and spices', 'o4'],
  ['gratin', 'Le gratin dauphinois', 'Grenoble, en octobre', 'first, then, meanwhile, until', 'o6'],
  ['gaufres', 'Les gaufres de Liège', 'Liège, un soir de foire, en novembre', 'to order, to pay, to go away or stay', 'o2'],
  ['tourtiere', 'La tourtière', 'Québec, le 24 décembre', 'the names of the meals', 'o1'],
  ['fondue', 'La fondue', 'Fribourg, en janvier', 'the rules of the table', 'o2'],
  ['tatin', 'La tarte Tatin', 'Le Havre, un an après', 'inviting, toasting, thanking', 'o5'],
  ['office', 'L’office', 'Toute l’année', 'measures, words in pictures, the recipes on cards', 'o3'],
];
/** Chapter → where and when, what it teaches. */
export const ABOUT: Record<string, { where: string; what: string }> = Object.fromEntries(LIST.map(([id, , where, what]) => [id, { where, what }]));
export const CHAPTERS: Chapter[] = LIST.map(([id, name, , , ink], i) => ({ id, mark: String(i + 1), name, ink: ink as Ink }));
/** The twelve recipes: once each is finished, the hand of its guest is on the table, on the cover. */
export const RECIPES = CHAPTERS.slice(0, 12);
export const WINS: string[][] = RECIPES.map(c => [c.id]);
/** Chapter → its cloth and its dish. The pantry has the shelf of the kitchen. */
export const placeOf = (id: string) => Math.max(0, CHAPTERS.findIndex(c => c.id === id));
