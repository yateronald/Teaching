// A chapter that is not open to this reader. Old French books were sold with their
// pages still folded together, and one cut them while reading: this one too.
import { openPremiumModal } from '../../account/premiumModal';
import { closedWith } from './assemble';
import { chapterOf, useBook } from './book';
import { useNav } from './nav';
import { Rich } from './Text';
import { typo } from './typo';

const INK = '#1d2540';
const FOLDS = 7;

/** The edge of the book: the first leaves are cut, the others still folded two by two. */
function Folded() {
  const y = (i: number) => 24 + i * 11;
  return (
    <svg className="bk-folded" viewBox="0 0 260 112" aria-hidden="true">
      <g fill="#fffdf6" stroke={INK} strokeWidth=".9" strokeLinejoin="round">
        {Array.from({ length: FOLDS }, (_, i) => FOLDS - 1 - i).map(i => (i < 2
          ? <path key={i} d={`M14 ${y(i) + 9}C70 ${y(i) + 7} 130 ${y(i) + 8} ${186 - i * 3} ${y(i) - 3 + i * 3}M14 ${y(i) + 4}C70 ${y(i) + 1} 128 ${y(i) + 1} ${182 - i * 3} ${y(i) - 11 + i * 4}`} fill="none" />
          : <path key={i} d={`M14 ${y(i)}C70 ${y(i) - 2} 130 ${y(i) + 1} 184 ${y(i)}a4.6 4.6 0 0 1 0 9.2C130 ${y(i) + 10} 70 ${y(i) + 7} 14 ${y(i) + 9}Z`} />))}
      </g>
      <path d="M14 20V106" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      <g className="bk-knife">
        <path d="M150 52.4C166 46.6 188 43.4 206 42.8V51.4C188 53 168 54 150 52.4Z" fill="#efe3c4" stroke={INK} strokeWidth=".9" strokeLinejoin="round" />
        <path d="M158 51.4C174 48.4 190 47 205 46.6" fill="none" stroke="#b9a06a" strokeWidth=".6" />
        <rect x="206" y="41.6" width="4.6" height="11" rx="1" fill="#c79a4a" stroke={INK} strokeWidth=".8" />
        <path d="M210.6 42.6C224 40.4 240 40.6 247 44.4a3.4 3.4 0 0 1 0 5.6C240 53.4 224 53.4 210.6 51.6Z" className="bk-knife-handle" stroke={INK} strokeWidth=".9" />
      </g>
    </svg>
  );
}

export function ClosedPage({ chapter: id }: { chapter: string }) {
  const book = useBook();
  const { go } = useNav();
  const chapter = chapterOf(book, id)!;
  const shut = book.closed.find(c => c.id === id)!;
  const open = book.chapters.find(c => !book.closed.some(x => x.id === c.id));
  const n = shut.sheets.length, heads = shut.heads.slice(0, 7), more = shut.heads.length - heads.length;
  return (
    <div className="bk-closed">
      <Folded />
      <p className="bk-kicker">Pages not yet cut</p>
      <h2 lang={chapter.en ? undefined : 'fr'}>{typo(chapter.name)}</h2>
      <p>French books used to be sold with their pages folded together, and one cut them while reading. The {n} pages of this chapter are still folded, with {shut.ex.length} exercises inside.</p>
      <ul>{heads.map(h => <li key={h}><Rich text={h} /></li>)}{more > 0 && <li className="is-more">and {more} more</li>}</ul>
      <p className="bk-closed-go"><button type="button" className="bk-cut" onClick={() => openPremiumModal({ title: `${book.title}: ${chapter.name}`, tier: 'premium', to: window.location.pathname })}>Open it with Premium</button></p>
      {open && <p className="bk-small">You can read <button type="button" className="bk-link is-inline" onClick={() => go(open.id)}><span lang={open.en ? undefined : 'fr'}>{typo(open.name)}</span></button> for free.</p>}
    </div>
  );
}

/** In the contents: the small lock of a page that is not open. */
export function Shut({ to }: { to: string }) {
  const book = useBook();
  if (!closedWith(book, to)) return null;
  return <svg className="bk-shut" viewBox="0 0 12 14" role="img" aria-label="Opens with Premium"><path d="M3 6V4a3 3 0 0 1 6 0v2" fill="none" stroke="currentColor" strokeWidth="1.3" /><rect x="1.4" y="6" width="9.2" height="7" rx="1.2" fill="currentColor" /></svg>;
}
