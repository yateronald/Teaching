// The books with what the reader has done in them: from this browser at once,
// then from the account, where the other devices have written too.
import { useEffect, useMemo, useState } from 'react';
import { useAccount } from '../account/store';
import { useMounted } from '../useMounted';
import { getSavedBooks, type SavedBook } from './api';
import { CATALOG, type CatalogBook } from './catalog';
import { peek, type Mark, type Place } from './store';

export interface OnShelf {
  book: CatalogBook;
  mark: Mark | null;
  ribbon: Place | null;
  /** Seconds of reading by day. */
  days: Record<string, number>;
  /** It has been opened at least once. */
  opened: boolean;
}

function put(book: CatalogBook, user: number | null, saved?: SavedBook): OnShelf {
  const here = peek(book.id, user);
  // The figures of the device where the book was used last.
  const there = saved?.summary && saved.summary.at > (here.mark?.at ?? 0) ? saved : null;
  const days = { ...saved?.days };
  // What has been read here and is still on its way.
  for (const [day, s] of Object.entries(here.time)) days[day] = Math.max(days[day] ?? 0, s);
  const mark = there?.summary ?? here.mark;
  return { book, mark, ribbon: there ? there.ribbon : here.ribbon, days, opened: !!mark?.at };
}

/** As the server draws it, for everybody. */
const untouched = (book: CatalogBook): OnShelf => ({ book, mark: null, ribbon: null, days: {}, opened: false });

/** `loading`: the account has not answered yet. `alone`: it could not, these are the figures of this browser. */
export function useShelf(): { items: OnShelf[]; state: 'loading' | 'ready' | 'alone' } {
  const { user, status } = useAccount();
  const mounted = useMounted();
  const id = user?.id ?? null;
  const [got, setGot] = useState<{ user: number; books: SavedBook[] | null } | null>(null);
  useEffect(() => {
    if (!id) return;
    let here = true;
    getSavedBooks().then(books => { if (here) setGot({ user: id, books }); }, () => { if (here) setGot({ user: id, books: null }); });
    return () => { here = false; };
  }, [id]);
  const mine = got && got.user === id ? got : null;
  const items = useMemo(() => CATALOG.map(b => (mounted ? put(b, id, mine?.books?.find(s => s.id === b.id)) : untouched(b))), [id, mine, mounted]);
  return { items, state: id ? (mine ? (mine.books ? 'ready' : 'alone') : 'loading') : status === 'unknown' ? 'loading' : 'ready' };
}
