// The two ways to an account, wherever a visitor may start to read.
import { Link } from 'react-router-dom';
import { ACCOUNT_COPY } from '../account/copy';
import { accountPath } from '../account/paths';
import type { Lang } from '../types';
import { toRead } from './visitor';

/** `book`: its address, to open it on the way back; without one, back to `next`. */
export function Join({ lang, next, book }: { lang: Lang } & ({ next: string; book?: undefined } | { book: string; next?: undefined })) {
  const words = ACCOUNT_COPY[lang];
  const to = (page: 'signUp' | 'signIn') => (book ? toRead(page, lang, book) : accountPath(page, lang, next));
  return <>
    <Link to={to('signUp')} className={book ? 'bk-open' : 'lp-btn lp-btn-primary'}>{words.signUp}</Link>
    <Link to={to('signIn')} className={book ? 'bk-other' : 'lp-btn lp-btn-ghost'}>{words.signIn}</Link>
  </>;
}
