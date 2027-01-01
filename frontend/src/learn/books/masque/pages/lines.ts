// Every line of the book that a listen button plays, exactly as it is given to `say(text, voice)`.
// The list is made from the pages themselves.
import { audioKey } from '../../../audio';
import type { Voice } from '../../../types';
import { PAGES } from '.';
import { heard } from './make';

export interface Line { text: string; voice: Voice; /** What the voice must read, when it is not what is written. */ read?: string; /** Several people in one line: the recordings are put together. */ parts?: [string, Voice][] }
/** Figures and hours, in letters. */
const READ: Record<string, string> = {};
const seen = new Map<string, Line>();
for (const l of heard(PAGES.map(c => c.sheets))) {
  const key = audioKey(l.text, l.voice);
  if (!seen.has(key)) seen.set(key, { ...l, ...(READ[l.text] ? { read: READ[l.text] } : {}) });
}
export const LINES: Line[] = [...seen.values()];
