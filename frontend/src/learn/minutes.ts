import type { Lang } from './types';

/** « 5 min ». The English side is the one read in Hindi and Punjabi (src/locale/core.ts). */
export const minutesText = (n: number | string, lang: Lang): string => (lang === 'fr' ? `${n} min` : `${n} min`);
