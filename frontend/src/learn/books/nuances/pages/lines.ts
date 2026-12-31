// Every line of the book that a listen button plays, exactly as it is given to `say(text, voice)`:
// read from the pages themselves, so that none is forgotten and none is there for nothing.
import type { Voice } from '../../../types';
import { PAGES } from './index';
import { spoken, textOf } from './make';

export interface Line { text: string; voice: Voice; /** What the voice must read, when it is not what is written: « 17 h 35 » → « dix-sept heures trente-cinq ». */ read?: string; /** Several people in one line, or a pause: the recordings are put together. */ parts?: [string, Voice][] }
const all = new Map<string, Line>();
for (const x of spoken(PAGES.map(p => p.sheets))) all.set(`${x.v}|${textOf(x)}`, { text: textOf(x), voice: x.v, ...(x.read ? { read: x.read } : {}) });
export const LINES: Line[] = [...all.values()];
