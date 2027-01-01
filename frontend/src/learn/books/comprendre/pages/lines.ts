// Every line of the book that a listen button or a player plays, exactly as it is given to
// `say(text, voice)`: gathered from the pages themselves.
import { PAGES } from './index';
import { voiced, type Line } from './make';

export type { Line };
export const LINES: Line[] = voiced(PAGES.map(c => c.sheets));
