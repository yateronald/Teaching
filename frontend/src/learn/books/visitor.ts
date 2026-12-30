// A visitor sees every book, and reads with an account.
import { accountPath } from '../account/paths';
import type { AccountState } from '../account/store';
import type { Lang } from '../types';

/**
 * Nobody is signed in. Also before it is known, as the page is sent: on a device where
 * someone signed in, index.html hides the page until then. Without a connection nobody
 * is told to create an account they may have.
 */
export const isVisitor = (account: AccountState) => !account.user && account.status !== 'offline';

/** The way to an account and back to a book, which then opens by itself (Room.tsx). */
export const toRead = (page: 'signUp' | 'signIn', lang: Lang, book: string) => accountPath(page, lang, `${book}?open=1`);
export const asksToOpen = (search: string) => new URLSearchParams(search).has('open');
