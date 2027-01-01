// Every line of the book that a listen button or a game plays, exactly as it is given to
// `say(text, voice)`: gathered from the pages themselves.
import type { Voice } from '../../../types';
import { PAGES } from './index';
import { bare, voiced } from './make';

export interface Line { text: string; voice: Voice; /** What the voice must read, when it is not what is written: « 17 h 35 » → « dix-sept heures trente-cinq ». */ read?: string; /** Several people in one line, or a pause: the recordings are put together. */ parts?: [string, Voice][] }
export const LINES: Line[] = [...new Map(voiced(PAGES.map(c => c.sheets)).map(s => [`${s.v}|${bare(s.fr)}`, { text: bare(s.fr), voice: s.v, ...(s.read ? { read: s.read } : {}) }])).values()];
