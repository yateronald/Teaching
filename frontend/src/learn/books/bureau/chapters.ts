// The chapters of « Premier jour »: twelve rooms, two on each floor, and the archives under them.
import type { Chapter, Ink } from '../inside/types';

export const ID = 'premier-jour';
export const TITLE = 'Premier jour';
/** The ink of a chapter, and its hour: every one of its pages carries both classes, `is-j2 is-h-cv` (the colours are in bureau.css). */
const hour = (id: string, ink: string) => `${ink} is-h-${id}` as Ink;
export const CHAPTERS: Chapter[] = [
  { id: 'annonce', mark: '1', name: 'L’annonce', ink: hour('annonce', 'j1') },
  { id: 'cv', mark: '2', name: 'Le CV', ink: hour('cv', 'j2') },
  { id: 'entretien', mark: '3', name: 'L’entretien', ink: hour('entretien', 'j3') },
  { id: 'arrivee', mark: '4', name: 'Le premier jour', ink: hour('arrivee', 'j1') },
  { id: 'courriels', mark: '5', name: 'Cordialement', ink: hour('courriels', 'j2') },
  { id: 'telephone', mark: '6', name: 'Ne quittez pas', ink: hour('telephone', 'j3') },
  { id: 'reunion', mark: '7', name: 'La réunion', ink: hour('reunion', 'j1') },
  { id: 'expliquer', mark: '8', name: 'Comment ça marche', ink: hour('expliquer', 'j4') },
  { id: 'cafe', mark: '9', name: 'La machine à café', ink: hour('cafe', 'j5') },
  { id: 'tempete', mark: '10', name: 'Quand ça va mal', ink: hour('tempete', 'j2') },
  { id: 'bilan', mark: '11', name: 'L’entretien annuel', ink: hour('bilan', 'j3') },
  { id: 'toit', mark: '12', name: 'Le toit', ink: hour('toit', 'j1') },
  { id: 'classeur', mark: '−1', name: 'Le classeur', ink: hour('classeur', 'j6') },
];
/** The chapters behind each thing that changes on the cover once they are finished: a room that lights up. */
export const WINS: string[][] = CHAPTERS.slice(0, 12).map(c => [c.id]);

/** Where the lift stops, from −1 to 5; the month; what one learns there. */
export const FLOORS: Record<string, { floor: number; when: string; what: string }> = {
  annonce: { floor: 0, when: 'février', what: 'Read a job advert, and what it does not say' },
  cv: { floor: 0, when: 'février', what: 'One page about you, and the letter that goes with it' },
  entretien: { floor: 1, when: 'mars', what: 'The ten questions, and yours at the end' },
  arrivee: { floor: 1, when: 'avril', what: 'Names, *tu* or *vous*, and who does what' },
  courriels: { floor: 2, when: 'mai', what: 'Ask, remind, refuse, in writing' },
  telephone: { floor: 2, when: 'juin', what: 'Calls, messages, and a screen that freezes' },
  reunion: { floor: 3, when: 'septembre', what: 'Give an opinion, and get a word in' },
  expliquer: { floor: 3, when: 'octobre', what: 'Figures, a process, a demonstration' },
  cafe: { floor: 4, when: 'novembre', what: 'Small talk, humour, and office slang' },
  tempete: { floor: 4, when: 'décembre', what: 'A mistake, an angry customer, a clear “no”' },
  bilan: { floor: 5, when: 'janvier', what: 'Results, a rise, and what you want next' },
  toit: { floor: 5, when: 'juin, un an après', what: 'A speech, a promotion, and somebody new' },
  classeur: { floor: -1, when: 'toute l’année', what: 'Forty models to copy, and France / Québec' },
};
