// The library: the books stand on their shelves, cover to the front.
//
// With a few books, each one has its description beside it. With more, the ones
// being read come first, then one shelf for each subject (catalog.ts).
//
// A visitor sees the same shelves, with what a book is and how to get an account.
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAccount } from '../account/store';
import { booksPath, hubPath } from '../paths';
import { Crumbs } from '../shell';
import type { Lang } from '../types';
import { UI } from '../ui';
import { useMounted } from '../useMounted';
import { PageHead } from '../workspace/Page';
import { useFreeChapters } from './access';
import { bookPath, SUBJECTS } from './catalog';
import { booksCopy, type BooksCopy } from './copy';
import { Join } from './Join';
import { useShelf, type OnShelf } from './shelf';
import openBook from './shots/open.webp';
import kidsPage from './shots/kids.webp';
import lessonPage from './shots/lesson.webp';
import practicePage from './shots/practice.webp';
import writingPage from './shots/writing.webp';
import { Standing } from './Standing';
import './library.css';

/** `free`: how many chapters of a book are free; `null` for a reader who has them all. */
interface ShelfProps { lang: Lang; c: BooksCopy; free: ReturnType<typeof useFreeChapters>; items: OnShelf[]; /** Has an account. */ member: boolean }

const FEW = 4;
const MANY = 8;
const bare = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

function Done({ c, item: { book, mark } }: { c: BooksCopy; item: OnShelf }) {
  const done = mark?.done ?? 0;
  const total = mark?.total || book.exercises;
  if (!done) return <p className="bk-lib-facts">{c.chapters(book.chapters)}, {c.exercises(book.exercises)}</p>;
  return <div className="bk-lib-done"><p className="bk-lib-facts">{c.done(done, total)}</p><i aria-hidden="true"><b style={{ width: `${Math.max(2, (done / total) * 100)}%` }} /></i></div>;
}

/** Books with their description beside them. */
function LargeShelf({ lang, c, free, items, member }: ShelfProps) {
  return (
    <ul className="bk-lib-shelf is-large">
      {items.map(item => {
        const { book } = item;
        const to = bookPath(lang, book);
        const open = free(book);
        return (
          <li key={book.id} className={book.look}>
            <Link to={to} className="bk-lib-book" tabIndex={-1} aria-hidden="true"><Standing item={item} /></Link>
            <div className="bk-lib-text">
              <h3 lang="fr"><Link to={to}>{book.title}{book.more && <small>{book.more}</small>}</Link></h3>
              <p>{c.pick(book.sub)}</p>
              <Done c={c} item={item} />
              {open !== null && <p className="bk-lib-free">{c.free(open)}</p>}
              <Link to={to} state={member ? { open: true } : undefined} className="bk-lib-go">{!member ? c.shop.see : item.ribbon ? c.goOn : c.open}</Link>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

/** Many books side by side, their title under the shelf. */
function Shelf({ lang, c, free, items }: ShelfProps) {
  return (
    <ul className="bk-lib-shelf is-small">
      {items.map(item => ({ item, open: free(item.book) })).map(({ item, open }) => (
        <li key={item.book.id} className={item.book.look}>
          <Link to={bookPath(lang, item.book)} className="bk-lib-book">
            <Standing item={item} />
            <span className="bk-lib-label">
              <strong lang="fr">{item.book.title}{item.book.more && <small>{item.book.more}</small>}</strong>
              <span>{item.mark?.done ? c.done(item.mark.done, item.mark.total || item.book.exercises) : c.exercises(item.book.exercises)}</span>
              {open !== null && <span>{c.free(open)}</span>}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** What a page looks like, lesson, exercise, writing page and picture book, then the way to an account. */
function Inside({ lang, c: { shop } }: { lang: Lang; c: BooksCopy }) {
  const pages = [
    [lessonPage, shop.lesson, shop.lessonText],
    [practicePage, shop.practice, shop.practiceText],
    [writingPage, shop.writing, shop.writingText],
    [kidsPage, shop.kids, shop.kidsText],
  ];
  return <>
    <section className="bk-lib-inside" aria-labelledby="bk-lib-inside">
      <h2 id="bk-lib-inside">{shop.inside}</h2>
      <ul>
        {pages.map(([picture, name, text]) => <li key={name}><img src={picture} alt="" width="720" height="540" loading="lazy" decoding="async" /><h3>{name}</h3><p>{text}</p></li>)}
      </ul>
    </section>
    <section className="bk-lib-start" aria-labelledby="bk-lib-start">
      <div><h2 id="bk-lib-start">{shop.start}</h2><p>{shop.startText}</p></div>
      <p className="bk-lib-join"><Join lang={lang} next={booksPath(lang)} /></p>
    </section>
  </>;
}

export function Library({ lang }: { lang: Lang }) {
  const c = booksCopy(lang);
  const { user } = useAccount();
  const member = useMounted() && !!user;
  const { items } = useShelf();
  const [find, setFind] = useState('');
  const words = bare(find).split(/\s+/).filter(Boolean);
  const found = items.filter(({ book: b }) => { const text = bare(`${b.title} ${b.more ?? ''} ${c.pick(b.sub)} ${c.subjects[b.subject]}`); return words.every(w => text.includes(w)); });
  const reading = items.filter(i => i.ribbon).sort((a, b) => (b.mark?.at ?? 0) - (a.mark?.at ?? 0)).slice(0, 2);
  const shelves = SUBJECTS.map(s => ({ s, list: items.filter(i => i.book.subject === s) })).filter(x => x.list.length);
  const search = items.length > MANY && (
    <input type="search" className="bk-lib-find" value={find} onChange={e => setFind(e.target.value)} placeholder={c.find} aria-label={c.find} />
  );
  const free = useFreeChapters();
  const shelf = { lang, c, free, member };
  return (
    <div className="lp-wrap ws-section bk-lib">
      {member ? <PageHead title={c.title} sub={c.sub}>{search}</PageHead> : (
        <header className="bk-lib-head">
          <Crumbs lang={lang} items={[[UI[lang].learnHome, hubPath(lang)], [c.title]]} />
          <img src={openBook} alt="" width="1200" height="863" loading="lazy" decoding="async" />
          <h1>{c.shop.title}</h1>
          <p>{c.shop.sub}</p>
          <p className="bk-lib-join"><Join lang={lang} next={booksPath(lang)} /></p>
          <p className="bk-lib-account">{c.shop.account}</p>
          {search}
        </header>
      )}
      {words.length > 0 ? (
        <section className="bk-lib-wall" aria-live="polite">{found.length ? <Shelf {...shelf} items={found} /> : <p className="bk-lib-none">{c.none}</p>}</section>
      ) : items.length <= FEW ? (
        <section className="bk-lib-wall"><LargeShelf {...shelf} items={items} /></section>
      ) : <>
        {reading.length > 0 && <section className="bk-lib-wall"><h2>{c.reading}</h2><LargeShelf {...shelf} items={reading} /></section>}
        {/* A shelf for each subject once there are enough books: one book alone on each would leave them empty. */}
        {shelves.length * 2 > items.length ? <section className="bk-lib-wall"><h2>{c.progress.all}</h2><Shelf {...shelf} items={items} /></section> : shelves.map(({ s, list }) => (
          <section key={s} className="bk-lib-wall"><h2>{c.subjects[s]}</h2><Shelf {...shelf} items={list} /></section>
        ))}
      </>}
      {!member && <Inside lang={lang} c={c} />}
    </div>
  );
}
