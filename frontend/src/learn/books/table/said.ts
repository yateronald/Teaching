// What a listen button plays: used by the pages, and by the list of the lines to record.
import type { Said } from './types';

export const bareOf = (s: Said) => (s.say ?? s.fr).replace(/\*\*/g, '');
