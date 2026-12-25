// Build-time renderer for the public pages (used by scripts/prerender.mjs).
// Runs in Node: no window, no router history, no i18n detection.
import { renderToString } from 'react-dom/server';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter, Router, type Navigator } from 'react-router-dom';
import NotFound from './components/Landing/NotFound';
import { PUBLIC_PAGES, type PublicPage } from './components/Landing/sitePages';
import { SiteRoutes } from './App';

import { coursesOnPage } from './learn/content/onPage';
import { resolveLearnPath } from './learn/paths';
import { learnPages, prepareLearn } from './learn/ssr';
import LegalPage from './legal/LegalPage';
import { setLegalPage } from './legal/entry';
import { LOCALIZED_PAGES, PREFIXED, publicAddress, type PrefixedLocale } from './locale/addresses';
import { addTranslations, forgetTranslations, setLocale } from './locale/core';
import { linkTo } from './locale/history';
import { sourcesOf } from './pageSources';

export { LOCALIZED_PAGES, PREFIXED, publicAddress, PUBLIC_PAGES, sourcesOf };

/** The free courses: registered before rendering, listed for the pre-render and the sitemap. */
export function prepare(): string[] {
  setLegalPage(LegalPage);
  return prepareLearn();
}
export const LEARN_PAGES = () => learnPages();

// Rendered through the same routes as in the browser, so the browser can take
// the HTML over as it is (main.tsx hydrates it) instead of drawing it again.
export function render(page: Pick<PublicPage, 'path'>): string {
  return renderToString(
    <HelmetProvider>
      <MemoryRouter initialEntries={[page.path]}>
        <SiteRoutes />
      </MemoryRouter>
    </HelmetProvider>,
  );
}

/** Reads a dictionary of public/i18n (dist/i18n/hi/catalog.json: 'catalog'); null when there is none. */
export type Dictionary = (language: PrefixedLocale, name: string) => Record<string, string> | null;

/**
 * A page of /hi/… or /pa/…: the English page, drawn with the dictionaries the
 * browser downloads for it before taking it over (main.tsx, learn/entry.tsx,
 * content/registry.ts). The same texts on both sides: nothing is drawn twice.
 */
export function renderIn(language: PrefixedLocale, page: Pick<PublicPage, 'path'>, dictionary: Dictionary): string {
  const names = page.path.startsWith('/learn/')
    ? ['catalog', 'practice', ...coursesOnPage(resolveLearnPath(page.path)).map(id => `c/${id}`)]
    : [];
  forgetTranslations();
  setLocale(language);
  try {
    addTranslations(dictionary(language, 'interface'), 'interface');
    for (const name of names) addTranslations(dictionary(language, name), 'lessons');
    return renderToString(
      <HelmetProvider>
        <Router location={page.path} navigator={still}>
          <SiteRoutes />
        </Router>
      </HelmetProvider>,
    );
  } finally {
    setLocale('en');
    forgetTranslations();
  }
}
/** A page being made goes nowhere; only its links are read, with their /hi/ or /pa/. */
const still: Navigator = { createHref: linkTo, push: () => {}, replace: () => {}, go: () => {} };

/** dist/404.html: what the server sends, with a 404 status, for an unknown address. */
export function renderNotFound(): string {
  return renderToString(
    <HelmetProvider>
      <MemoryRouter initialEntries={['/404']}>
        <NotFound lang="en" />
      </MemoryRouter>
    </HelmetProvider>,
  );
}
