// What a listen button says: used by the pages, and by the list of the lines to record.
import type { Voice } from '../../types';
import type { Said, Twin } from './types';

export const bareOf = (s: Said) => (s.say ?? s.fr).replace(/\*\*/g, '');
/** Two opposites in one recording: the day has the voice of a woman, the night the voice of a man. */
export function twinOf({ a, b }: Twin): { text: string; voice: Voice; parts: [string, Voice][] } {
  const x = bareOf(a), y = bareOf(b), v = a.v ?? 'f';
  return { text: `${x}${/[.,;:!?…]$/.test(x) ? ' ' : ', '}${y}`, voice: v, parts: [[x, v], [y, b.v ?? 'm']] };
}
