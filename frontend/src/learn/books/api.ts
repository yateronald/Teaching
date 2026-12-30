// Calls to /api/learn/books (backend/routes/learnBooks.js): what a signed-in
// learner does in the books.
import { apiUrl, siteApi } from '../account/api';
import type { Entries, Mark, Place } from './store';

/** A book the learner has opened, as the account knows it. */
export interface SavedBook {
  id: string; summary: Mark | null; ribbon: Place | null;
  startedAt: string; openedAt: string; finishedAt: string | null;
  /** Seconds of reading by day, on all the devices. */
  days: Record<string, number>;
}
export interface BookSave { entries: Entries; summary?: Mark; time?: { device: string; days: Record<string, number> } }

const at = (book: string) => `/learn/books/${encodeURIComponent(book)}`;
export const getSavedBooks = () => siteApi<{ books: SavedBook[] }>('/learn/books').then(r => r.books);
/** `at`: when the figures the account has were made. */
export const getBook = (book: string) => siteApi<{ entries: Entries; at: number }>(at(book));
export const putBook = (book: string, body: BookSave) => siteApi<{ ok: true; newer: Entries }>(at(book), { method: 'PUT', body });

/** The page is closing: sent without waiting for an answer. The browser takes 64 kB at most. */
export function putBookLast(book: string, body: BookSave) {
  const text = JSON.stringify(body);
  if (text.length > 20000 && new Blob([text]).size > 60000) return;
  try { void fetch(apiUrl(at(book)), { method: 'PUT', credentials: 'include', keepalive: true, headers: { 'Content-Type': 'application/json' }, body: text }).catch(() => {}); } catch { /* sent next time */ }
}
