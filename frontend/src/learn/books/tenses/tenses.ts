// The twelve hours of the clock: every tense of the book, in its place.
import type { Ink } from '../inside/types';

export type TenseId =
  | 'present' | 'passe-recent' | 'passe-compose' | 'imparfait' | 'plus-que-parfait' | 'passe-simple'
  | 'passe-anterieur' | 'futur-proche' | 'futur-simple' | 'futur-anterieur' | 'conditionnel' | 'subjonctif';

export interface Tense {
  id: TenseId;
  /** Its place on the clock of the book, 1 to 12. */
  hour: number;
  roman: string;
  name: string;
  ink: Ink;
  /** What it is for, in one line. */
  use: string;
  /** « Léna ouvre la boutique », in this tense. */
  example: [string, string];
  /** « Elle part », in this tense: the line of time. */
  short: [string, string];
}

export const TENSES: Tense[] = [
  {
    id: 'present', hour: 1, roman: 'I', name: 'Le présent', ink: 'now',
    use: 'What is happening, what is always true, and what started before and still goes on.',
    example: ['Léna **ouvre** la boutique.', 'Léna opens, or is opening, the shop.'],
    short: ['elle **part**', 'she leaves'],
  },
  {
    id: 'passe-recent', hour: 2, roman: 'II', name: 'Le passé récent', ink: 'past',
    use: 'What happened a moment ago.',
    example: ["Léna **vient d'ouvrir** la boutique.", 'Léna has just opened the shop.'],
    short: ['elle **vient de partir**', 'she has just left'],
  },
  {
    id: 'passe-compose', hour: 3, roman: 'III', name: 'Le passé composé', ink: 'past',
    use: 'What happened: an event, finished, that you can put in a list.',
    example: ['Léna **a ouvert** la boutique.', 'Léna opened, or has opened, the shop.'],
    short: ['elle **est partie**', 'she left'],
  },
  {
    id: 'imparfait', hour: 4, roman: 'IV', name: "L'imparfait", ink: 'past',
    use: 'What it was like: the scenery, the habits, what was going on.',
    example: ['Léna **ouvrait** la boutique à huit heures.', 'Léna used to open the shop at eight.'],
    short: ['elle **partait**', 'she was leaving'],
  },
  {
    id: 'plus-que-parfait', hour: 5, roman: 'V', name: 'Le plus-que-parfait', ink: 'past',
    use: 'The past of the past: what was already done when something else happened.',
    example: ['Léna **avait** déjà **ouvert** la boutique quand je suis arrivé.', 'Léna had already opened the shop when I arrived.'],
    short: ['elle **était partie**', 'she had left'],
  },
  {
    id: 'passe-simple', hour: 6, roman: 'VI', name: 'Le passé simple', ink: 'past',
    use: 'The event, as novels and history books write it. You read it; you hardly ever say it.',
    example: ['Léna **ouvrit** la boutique.', 'Léna opened the shop.'],
    short: ['elle **partit**', 'she left (in books)'],
  },
  {
    id: 'passe-anterieur', hour: 7, roman: 'VII', name: 'Le passé antérieur', ink: 'past',
    use: 'In books, what was done just before a passé simple.',
    example: ['Dès que Léna **eut ouvert** la boutique, un client entra.', 'As soon as Léna had opened the shop, a customer came in.'],
    short: ['quand elle **fut partie**', 'when she had left'],
  },
  {
    id: 'futur-proche', hour: 8, roman: 'VIII', name: 'Le futur proche', ink: 'next',
    use: 'What is about to happen, or already decided.',
    example: ['Léna **va ouvrir** la boutique.', 'Léna is going to open the shop.'],
    short: ['elle **va partir**', 'she is going to leave'],
  },
  {
    id: 'futur-simple', hour: 9, roman: 'IX', name: 'Le futur simple', ink: 'next',
    use: 'What will be: plans, promises, forecasts.',
    example: ['Léna **ouvrira** la boutique.', 'Léna will open the shop.'],
    short: ['elle **partira**', 'she will leave'],
  },
  {
    id: 'futur-anterieur', hour: 10, roman: 'X', name: 'Le futur antérieur', ink: 'next',
    use: 'What will already be done at a moment in the future.',
    example: ['À neuf heures, Léna **aura ouvert** la boutique.', 'At nine, Léna will have opened the shop.'],
    short: ['elle **sera partie**', 'she will have left'],
  },
  {
    id: 'conditionnel', hour: 11, roman: 'XI', name: 'Le conditionnel', ink: 'if',
    use: 'What would happen, if. Also the polite way to ask.',
    example: ['Léna **ouvrirait** la boutique si elle avait la clé.', 'Léna would open the shop if she had the key.'],
    short: ['elle **partirait**', 'she would leave'],
  },
  {
    id: 'subjonctif', hour: 12, roman: 'XII', name: 'Le subjonctif', ink: 'if',
    use: 'What someone wants, fears or requires, after que.',
    example: ['Il faut que Léna **ouvre** la boutique.', 'Léna has to open the shop.'],
    short: ["il faut qu'elle **parte**", 'she has to leave'],
  },
];

export const tenseById = (id: TenseId) => TENSES.find(t => t.id === id)!;
