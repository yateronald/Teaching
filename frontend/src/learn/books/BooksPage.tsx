// The books: the library and « Book progress », inside the learner space, or one book, on the whole screen.
//
// Open to everyone; sample.ts can take it out of a build.
import { useState } from 'react';
import { crumbs, graph, ORG_REF, pageList, absUrl } from '../absUrl';
import MissingPage from '../pages/MissingPage';
import { BOOK_PROGRESS_SLUG, bookProgressPath, booksPath, hubPath } from '../paths';
import { useAccount } from '../account/store';
import { LearnShell } from '../shell';
import type { Lang } from '../types';
import { UI } from '../ui';
import { useMounted } from '../useMounted';
import { ABOUT, LIBRARY_SEO } from './descriptions';
import { bookAt, bookPath, CATALOG, type CatalogBook } from './catalog';
import { booksCopy } from './copy';
import { BookProgress } from './BookProgress';
import { Library } from './Library';
import { Room, RoomAsSent } from './Room';
import './books.css';

const nameOf = (b: CatalogBook) => (b.more ? `${b.title}, ${b.more}` : b.title);

/** What search engines are told of a book: its description, never its pages. */
function bookData(b: CatalogBook, lang: Lang) {
  const about = ABOUT[b.id];
  const url = absUrl(bookPath(lang, b));
  return graph({
    '@type': ['Book', 'LearningResource'], '@id': `${url}#book`, url, name: nameOf(b), description: about.description[lang],
    bookFormat: 'https://schema.org/EBook', learningResourceType: lang === 'fr' ? 'Livre interactif' : 'Interactive book',
    inLanguage: ['en', 'fr'], teaches: about.subjects, educationalLevel: about.level[lang === 'fr' ? 1 : 0],
    author: ORG_REF, publisher: ORG_REF, provider: ORG_REF,
    hasPart: about.parts.map((part, i) => ({ '@type': 'CreativeWork', position: i + 1, name: part.name[lang === 'fr' ? 1 : 0], description: part.what[lang === 'fr' ? 1 : 0] })),
  }, crumbs([[UI[lang].learnHome, hubPath(lang)], [booksCopy(lang).title, booksPath(lang)], [nameOf(b), bookPath(lang, b)]]));
}

export default function BooksPage({ lang, slug }: { lang: Lang; slug?: string }) {
  const c = booksCopy(lang);
  const mounted = useMounted();
  // Who is reading, 0 for a visitor. A connection that drops changes nothing: the book stays open.
  const { user, status } = useAccount();
  const [reader, setReader] = useState(0);
  const now = status === 'ready' ? user?.id ?? 0 : reader;
  if (now !== reader) setReader(now);
  if (slug === BOOK_PROGRESS_SLUG[lang]) return (
    <LearnShell lang={lang} alternates={{ en: bookProgressPath('en'), fr: bookProgressPath('fr') }} seo={{ title: c.progress.title, description: c.progress.sub, path: bookProgressPath(lang), noindex: true }}>
      <BookProgress lang={lang} />
    </LearnShell>
  );
  if (!slug) return (
    <LearnShell lang={lang} alternates={{ en: booksPath('en'), fr: booksPath('fr') }} seo={{
      title: LIBRARY_SEO.title[lang], description: LIBRARY_SEO.description[lang], path: booksPath(lang),
      jsonLd: graph(pageList(CATALOG.map(b => ({ name: nameOf(b), path: bookPath(lang, b) }))), crumbs([[UI[lang].learnHome, hubPath(lang)], [c.title, booksPath(lang)]])),
    }}>
      <Library lang={lang} />
    </LearnShell>
  );
  const book = bookAt(slug);
  if (!book) return <MissingPage lang={lang} />;
  const about = ABOUT[book.id];
  return (
    <LearnShell key={book.id} bare lang={lang} alternates={{ en: bookPath('en', book), fr: bookPath('fr', book) }}
      seo={{ title: about.title[lang], description: about.description[lang], path: bookPath(lang, book), jsonLd: bookData(book, lang) }}>
      {mounted ? <Room key={now} lang={lang} book={book} /> : <RoomAsSent lang={lang} book={book} />}
    </LearnShell>
  );
}
