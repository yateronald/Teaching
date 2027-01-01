// The chapters of « La ville aux mille mots »: one day, from dawn to night.
import type { Chapter, Ink } from '../inside/types';

export const ID = 'la-ville-aux-mille-mots';
export const TITLE = 'La ville aux mille mots';
/** How many words the town has (tmp: count.mjs; the pages are read again each time they are packed). */
export const WORDS = 1076;
/** The day, chapter by chapter: its name, what it is about, its ink. */
export const DAY: { id: string; name: string; about: string; ink: Ink }[] = [
  { id: 'matin', name: 'Le matin se lève', about: 'the house, the bedroom, hello', ink: 'w2' },
  { id: 'cafe', name: 'Ça sent le café', about: 'the kitchen, breakfast', ink: 'w4' },
  { id: 'corps', name: 'De la tête aux pieds', about: 'the bathroom, the body', ink: 'w1' },
  { id: 'armoire', name: 'L’armoire est pleine', about: 'clothes, colours', ink: 'w6' },
  { id: 'immeuble', name: 'Tout l’immeuble est là', about: 'people, the family, feelings', ink: 'w5' },
  { id: 'rue', name: 'La rue s’anime', about: 'shops, traffic, directions', ink: 'w3' },
  { id: 'marche', name: 'Le marché déborde', about: 'food, money, numbers', ink: 'w2' },
  { id: 'classe', name: 'En classe, au bureau', about: 'school, work, the computer', ink: 'w1' },
  { id: 'docteur', name: 'Aïe, docteur !', about: 'the doctor, the chemist’s', ink: 'w6' },
  { id: 'terrasse', name: 'Une table en terrasse', about: 'the café, the restaurant', ink: 'w4' },
  { id: 'gare', name: 'Le train entre en gare', about: 'the station, the port, the road', ink: 'w5' },
  { id: 'vert', name: 'Un après-midi au vert', about: 'the park, the farm, animals', ink: 'w3' },
  { id: 'saisons', name: 'Les quatre saisons', about: 'weather, days, months, sport', ink: 'w1' },
  { id: 'nuit', name: 'La nuit tombe', about: 'evening, stars, the last word', ink: 'w5' },
  { id: 'dico', name: 'Le dictionnaire', about: 'the thousand words, from A to Z', ink: 'w1' },
];
const WRITTEN = new Set(['matin', 'cafe', 'corps', 'armoire', 'immeuble', 'rue', 'marche', 'classe', 'docteur', 'terrasse', 'gare', 'vert', 'saisons', 'nuit', 'dico']);
export const CHAPTERS: Chapter[] = DAY.flatMap((c, i) => (WRITTEN.has(c.id) ? [{ id: c.id, mark: c.id === 'dico' ? 'A–Z' : String(i + 1), name: c.name, ink: c.ink }] : []));
/** The chapters behind each thing that changes on the cover once they are finished: the fourteen pieces of its title. */
export const WINS: string[][] = DAY.slice(0, 14).map(c => [c.id]);
