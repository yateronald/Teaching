// The chapters of « Un ver dans un verre ».
import type { Chapter } from '../inside/types';

export const ID = 'un-ver-dans-un-verre';
export const TITLE = 'Un ver dans un verre';
/** Id, name, ink, the sign in the corners of its card, and what is in it. */
const LIST: [string, string, Chapter['ink'], string, string][] = [
  ['ver', 'La famille Ver', 'h1', 'worm', 'ver, vert, verre, vers, and the rules'],
  ['accent', 'À un accent près', 'h3', 'grave', 'a, à; et, est; on, ont; son, sont'],
  ['apostrophe', 'Une apostrophe change tout', 'h2', 'apos', 'c’est, s’est; ces, ses; ou, où; la, l’a'],
  ['jumeaux', 'Les faux jumeaux', 'h5', 'two', 'peu, peut; leur, leurs; sans, cent'],
  ['table', 'À table !', 'h4', 'loaf', 'pain, pin, peint; vin, vingt; mur, mûre'],
  ['mer', 'Le maire, sa mère et la mer', 'h6', 'wave', 'mer, mère, maire; eau, haut; voix, voie'],
  ['corps', 'Le cou, le coup, le coût', 'h2', 'heart', 'cou, coup, coût; foi, foie, fois; nez, né'],
  ['cour', 'La cour, le cours, le court', 'h3', 'racket', 'cour, cours, court; compte, conte'],
  ['aimer', 'Aimer, aimé, aimez', 'h5', 'mask', '-er, -é, -ez, -ait; temps, tant, t’en'],
  ['genre', 'Le ou la ?', 'h1', 'tilt', 'le livre, la livre; le tour, la tour'],
  ['voix', 'Deux voix pour un mot', 'h4', 'lips', 'un fils, des fils; plus, plus; tous, tous'],
  ['presque', 'Poisson ou poison ?', 'h6', 'drop', 'poisson, poison; dessert, désert'],
  ['complet', 'Le jeu complet', 'h1', 'group', 'the album, a dictation, the last game'],
];
export const CHAPTERS: Chapter[] = LIST.map(([id, name, ink], i) => ({ id, mark: String(i + 1), name, ink }));
export const signFor = (id: string) => LIST.find(c => c[0] === id)?.[3] ?? 'star';
export const ABOUT: Record<string, string> = Object.fromEntries(LIST.map(c => [c[0], c[4]]));
/** The chapters behind each thing that changes on the cover once they are finished. */
export const WINS: string[][] = CHAPTERS.map(c => [c.id]);
