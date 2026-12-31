// The chapters of « Le code de la grammaire »: twelve points to win, and the test.
import type { Chapter } from '../inside/types';

export const ID = 'code-de-la-grammaire';
export const TITLE = 'Le code de la grammaire';
export const CHAPTERS: Chapter[] = [
  { id: 'cest-il-est', mark: '1', name: 'C’est ou il est ?', ink: 'g1' },
  { id: 'articles', mark: '2', name: 'Un, le, du, de', ink: 'g3' },
  { id: 'pronoms', mark: '3', name: 'Le, la, lui, leur', ink: 'g5' },
  { id: 'y-en', mark: '4', name: 'Y et en', ink: 'g4' },
  { id: 'relatifs', mark: '5', name: 'Qui, que, où, dont', ink: 'g1' },
  { id: 'temps', mark: '6', name: 'Depuis, pendant, dans', ink: 'g2' },
  { id: 'lieux', mark: '7', name: 'À, de, en, au, chez', ink: 'g3' },
  { id: 'accord', mark: '8', name: 'Pris, prise, mis, mise', ink: 'g4' },
  { id: 'negation', mark: '9', name: 'Ne… pas, plus, jamais', ink: 'g2' },
  { id: 'subjonctif', mark: '10', name: 'Il faut que ça roule', ink: 'g6' },
  { id: 'adjectif', mark: '11', name: 'Bon, bien, grand', ink: 'g5' },
  { id: 'rapporter', mark: '12', name: 'Il a dit que, si, plus que', ink: 'g1' },
  { id: 'examen', mark: '13', name: 'L’examen', ink: 'g6' },
];
/** What a chapter is about, the hour on the dashboard when it opens, and the kilometres since the morning. */
export const ROAD: Record<string, { what: string; hour: [number, number]; km: number }> = {
  'cest-il-est': { what: 'It is, he is, she is', hour: [7, 5], km: 0 },
  articles: { what: 'The articles', hour: [7, 50], km: 14 },
  pronoms: { what: 'Object pronouns', hour: [8, 40], km: 37 },
  'y-en': { what: 'The two shortest pronouns', hour: [9, 45], km: 81 },
  relatifs: { what: 'Joining two sentences', hour: [10, 50], km: 166 },
  temps: { what: 'For, since, ago, in', hour: [12, 10], km: 243 },
  lieux: { what: 'Places, countries, verbs', hour: [13, 55], km: 312 },
  accord: { what: 'The past participle', hour: [15, 0], km: 358 },
  negation: { what: 'Not, no more, never', hour: [16, 20], km: 401 },
  subjonctif: { what: 'The subjunctive: when', hour: [17, 35], km: 447 },
  adjectif: { what: 'Good, well, and where the adjective goes', hour: [18, 50], km: 498 },
  rapporter: { what: 'Reporting, supposing, comparing', hour: [20, 15], km: 571 },
  examen: { what: 'Forty questions by the sea', hour: [21, 30], km: 620 },
};
/** The chapters behind each thing that changes on the cover once they are finished: the twelve points of the licence. */
export const WINS: string[][] = CHAPTERS.slice(0, 12).map(c => [c.id]);
