// Under the closed book: what is inside, for whom, and where to go next. The part of a
// book search engines can read (descriptions.ts); its chapters are never here.
import type { ReactNode } from 'react';
import { ArrowRightOutlined } from '@ant-design/icons';
import { Link } from 'react-router-dom';
import { CATEGORIES, categoryPath } from '../categories';
import { booksPath, hubPath } from '../paths';
import { Crumbs } from '../shell';
import { tx, type Lang } from '../types';
import { UI } from '../ui';
import { ABOUT, ABOUT_ID } from './descriptions';
import { bookPath, CATALOG, type CatalogBook } from './catalog';
import type { BooksCopy } from './copy';

/** A French « : » stays on the line of the word before it. */
const kept = (s: string) => s.replace(/ ([:;?!»])/g, '\u00a0$1');

/** `action`: the button that opens the book, or the way to an account. */
export function About({ lang, book: b, c, action }: { lang: Lang; book: CatalogBook; c: BooksCopy; action: ReactNode }) {
  const about = ABOUT[b.id];
  const related = CATEGORIES.find(cat => cat.id === b.related);
  // The books for the same readers first, then the ones that come next on the shelf.
  const at = CATALOG.findIndex(o => o.id === b.id), alike = (o: CatalogBook) => Number(o.subject === b.subject);
  const others = [...CATALOG.slice(at + 1), ...CATALOG.slice(0, at)].sort((x, y) => alike(y) - alike(x)).slice(0, 4);
  return (
    <section id={ABOUT_ID} className="bk-about" aria-labelledby="bk-about-title">
      <div className="bk-about-in">
        <Crumbs lang={lang} items={[[UI[lang].learnHome, hubPath(lang)], [c.title, booksPath(lang)], [`${b.title}${b.more ? `, ${b.more}` : ''}`]]} />
        <h2 id="bk-about-title">{c.about.title}</h2>
        <dl className="bk-about-facts">
          <div><dt>{c.about.level}</dt><dd>{c.pick(about.level)}</dd></div>
          <div><dt>{c.about.chapters}</dt><dd>{b.chapters}</dd></div>
          <div><dt>{c.about.exercises}</dt><dd>{b.exercises}</dd></div>
          <div><dt>{c.about.language}</dt><dd>{c.about.english}</dd></div>
        </dl>
        {about.text.map(words => <p key={words[0]}>{kept(c.pick(words))}</p>)}
        <h2>{c.about.inside}</h2>
        <ol className="bk-about-parts">
          {about.parts.map(part => <li key={part.name[0]}><h3>{kept(c.pick(part.name))}</h3><p>{kept(c.pick(part.what))}</p></li>)}
        </ol>
        <p className="bk-about-go">{action}</p>
        <h2>{c.about.next}</h2>
        <ul className="bk-about-next">
          {others.map(o => <li key={o.id}><Link to={bookPath(lang, o)}><strong lang="fr">{o.title}{o.more && `, ${o.more}`}</strong><span>{c.pick(o.sub)}</span><ArrowRightOutlined aria-hidden /></Link></li>)}
          {related && <li><Link to={categoryPath(related, lang)}><strong>{tx(related.name, lang)}</strong><span>{c.about.courses}</span><ArrowRightOutlined aria-hidden /></Link></li>}
          <li><Link to={booksPath(lang)}><strong>{c.progress.all}</strong><ArrowRightOutlined aria-hidden /></Link></li>
        </ul>
      </div>
    </section>
  );
}
