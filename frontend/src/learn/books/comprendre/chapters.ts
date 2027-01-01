// The chapters of « TCF Canada », Compréhension orale et écrite. The ink says the side: blue for
// the ear, black for the eye, gold for both, red for the traps.
import type { Chapter } from '../inside/types';

export const ID = 'tcf-canada-comprehension';
export const TITLE = 'TCF Canada';
export type Side = 'ear' | 'eye' | 'both' | 'trap';
const LIST: [id: string, name: string, side: Side, what: string][] = [
  ['epreuves', 'Les deux épreuves', 'both', 'What is coming, and a first test'],
  ['images', 'Une image, une réplique', 'ear', 'Questions 1 to 10'],
  ['messages', 'Votre attention, s’il vous plaît', 'ear', 'Messages, announcements, figures'],
  ['dialogues', 'Ils changent d’avis', 'ear', 'Conversations'],
  ['radio', 'À la radio', 'ear', 'News, interviews, reports'],
  ['debats', 'Ce qu’on ne dit pas', 'ear', 'Debates, talks, what is implied'],
  ['vite', 'D’un coup d’œil', 'eye', 'Signs, notes, timetables, ads'],
  ['courrier', 'Vous avez du courrier', 'eye', 'Emails and letters'],
  ['articles', 'Dans le journal', 'eye', 'Articles'],
  ['textes', 'Entre les lignes', 'eye', 'Editorials, essays, a page of a novel'],
  ['pieges', 'Les huit pièges', 'trap', 'Why a wrong answer looks right'],
  ['blanc-ecouter', 'Trente-cinq minutes', 'ear', 'Mock test: listening'],
  ['blanc-lire', 'Soixante minutes', 'eye', 'Mock test: reading'],
  ['trente', 'Trente jours', 'both', 'The programme, and the day itself'],
];
const INK = { ear: 'e1', eye: 'e6', both: 'e2', trap: 'e4' } as const;
export const CHAPTERS: Chapter[] = LIST.map(([id, name, side], i) => ({ id, mark: String(i + 1), name, ink: INK[side] }));
export const ABOUT: Record<string, { side: Side; what: string }> = Object.fromEntries(LIST.map(([id, , side, what]) => [id, { side, what }]));
/** The chapters behind each thing that changes on the cover once they are finished: the seal of the ear, the seal of the eye. */
export const WINS: string[][] = (['ear', 'eye'] as const).map(side => LIST.filter(c => c[2] === side).map(c => c[0]));
