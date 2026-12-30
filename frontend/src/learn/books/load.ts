// The books are a download of their own: only for those who open their pages.
import type { ComponentType } from 'react';
import { BOOKS_SAMPLE } from './sample';
import type { Lang } from '../types';

/** None on the live site for now: see sample.ts. */
export const loadBooks = BOOKS_SAMPLE ? () => import('./BooksPage') : null;
/** `Page`: already here, for a page as the server sent it, taken over by the browser. */
export const books: { Page: ComponentType<{ lang: Lang; slug?: string }> | null } = { Page: null };
