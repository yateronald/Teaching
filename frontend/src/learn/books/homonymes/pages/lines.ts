// Every line of the book that a listen button plays, exactly as it is given to `say(text, voice)`:
// found by walking the pages, so that nothing is missing and nothing is there for no one.
import type { Voice } from '../../../types';
import type { ChapterData } from '../types';
import { PAGES } from './index';
import { bare, saids } from './make';

export interface Line { text: string; voice: Voice; /** What the voice must read, when it is not what is written: « 17 h 35 » → « dix-sept heures trente-cinq ». */ read?: string; /** Several people in one line, or a pause: the recordings are put together. */ parts?: [string, Voice][] }
/** What the voice reads when the text has figures. */
const READ: Record<string, string> = { 'Tu en veux un peu plus ?': 'Tu en veux un peu plusse ?', 'Moi, j’en veux un peu plus !': 'Moi, j’en veux un peu plusse !', 'Alors, plus de crêpes, ou plus de crêpes ?': 'Alors, plusse de crêpes, ou plus de crêpes ?',};
const all = PAGES.flatMap(c => { const d = c.data as ChapterData; return [{ fr: c.sheets[0].plate!.line, v: d.v }, ...d.seek, ...saids(c.sheets)]; });
export const LINES: Line[] = [...new Map(all.map(x => [`${x.v}|${bare(x.fr)}`, { text: bare(x.fr), voice: x.v, ...(READ[bare(x.fr)] ? { read: READ[bare(x.fr)] } : {}) }])).values()];
