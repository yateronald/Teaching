// Which chapters a reader may open, and the pages themselves: only the server has them
// (backend/services/learnBookPages.js). How many chapters are free is a setting of each
// book in the administration; the others go with the courses.
import { useCallback, useEffect, useState } from 'react';
import { siteApi } from '../account/api';
import { effectiveLevel, registerAccessRevokeListener, useAccount } from '../account/store';
import type { BookPages } from './inside/types';

const FRESH = 5 * 60 * 1000;
const got = new Map<string, { at: number; pages: Promise<BookPages> }>();
if (typeof window !== 'undefined') registerAccessRevokeListener(() => got.clear());

/** `who`: the reader and their access (useWho): what was sent to one is not shown to another. */
export function getPages(book: string, who: string): Promise<BookPages> {
  const key = `${who}|${book}`;
  const known = got.get(key);
  if (known && Date.now() - known.at < FRESH) return known.pages;
  const pages = siteApi<BookPages>(`/learn/content/books/${encodeURIComponent(book)}`);
  got.set(key, { at: Date.now(), pages });
  pages.catch(() => { if (got.get(key)?.pages === pages) got.delete(key); });
  return pages;
}

/** Changes when other pages may be open to the person who is reading. `null`: not known yet. */
export function useWho(): string | null {
  const account = useAccount();
  return account.status === 'unknown' ? null : `${account.user?.id ?? 0}:${effectiveLevel(account)}`;
}

/** The whole book is free: more chapters than any book has. */
export const WHOLE = Infinity;
/** How many chapters are free: `usual` for a book that is not in the list. */
interface Free { usual: number; books: Record<string, number> }
let known: Free | null = null;
/**
 * How many chapters of a book are free, for a reader who has no plan: `WHOLE` when it is
 * the whole book. `null` for the others, who have every book, and until it is known.
 * For what is written on the shelves: the server decides by itself.
 */
export function useFreeChapters(): (book: { id: string; chapters: number }) => number | null {
  const account = useAccount();
  const limited = account.status !== 'unknown' && effectiveLevel(account) !== 'premium';
  const [free, setFree] = useState(known);
  useEffect(() => {
    if (!limited) return;
    let here = true;
    siteApi<Partial<Free>>('/learn/content/books').then(r => {
      // A server of another day, during a deployment, may answer something else.
      if (typeof r?.usual !== 'number' || typeof r.books !== 'object' || !r.books) return;
      known = { usual: r.usual, books: r.books };
      if (here) setFree(known);
    }).catch(() => { /* the shelves say nothing of it */ });
    return () => { here = false; };
  }, [limited]);
  return useCallback(({ id, chapters }) => {
    if (!limited || !free) return null;
    const n = free.books[id] ?? free.usual;
    return n < chapters ? n : WHOLE;
  }, [limited, free]);
}
