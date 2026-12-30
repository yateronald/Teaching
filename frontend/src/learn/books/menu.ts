// What the menus of the website need of the books: their address and their name.
// Only light imports: the header is in the main bundle, and must not take the courses with it.
import { locale } from '../../locale/core';
import type { Lang } from '../types';

export const BOOKS_SLUG: Record<Lang, string> = { en: 'books', fr: 'livres' };
export const BOOKS_HOME: Record<Lang, string> = { en: `/learn/${BOOKS_SLUG.en}/`, fr: `/fr/apprendre/${BOOKS_SLUG.fr}/` };

export const booksLabel = (lang: Lang): string =>
  (lang === 'fr' ? 'Livres' : locale() === 'hi' ? 'किताबें' : locale() === 'pa' ? 'ਕਿਤਾਬਾਂ' : 'Books');
