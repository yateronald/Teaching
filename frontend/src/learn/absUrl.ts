// The absolute address of a page, for the structured data (schema.org), and the
// few pieces every structured data block shares. Small on purpose: the public
// site, the courses and the practice pages all use it.
import { publicAddress } from '../locale/addresses';

export const SITE = 'https://www.learnfrenchwithnatives.com';

/** "/learn/" → "https://www…/learn/", or "https://www…/hi/learn/" in a page read in Hindi. Addresses of pages only: pictures go through absoluteMediaUrl (mediaUrl.ts). */
export const absUrl = (path: string): string => (/^https?:\/\//.test(path) ? path : `${SITE}${publicAddress(path)}`);

/** The school, described the same way everywhere (its address does not change with the language). */
export const ORG = { '@type': 'EducationalOrganization', '@id': `${SITE}/#organization`, name: 'Learn French with Natives', url: `${SITE}/`, logo: `${SITE}/logo.png` };
export const ORG_REF = { '@id': ORG['@id'] };

export const LEVEL_TITLE: Record<string, string> = { A1: 'Beginner (CEFR A1)', A2: 'Elementary (CEFR A2)', B1: 'Intermediate (CEFR B1)', B2: 'Upper intermediate (CEFR B2)', C1: 'Advanced (CEFR C1)', C2: 'Proficient (CEFR C2)' };

/** Where a page sits in the site: [name, path] from the top. */
export const crumbs = (items: [string, string][]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: absUrl(path) })),
});

/** A list of pages, each described on its own page (what Google asks of a summary page). */
export const pageList = (items: { name: string; path: string }[]) => ({
  '@type': 'ItemList',
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, url: absUrl(it.path) })),
});

export const graph = (...nodes: object[]) => ({ '@context': 'https://schema.org', '@graph': [ORG, ...nodes] });
