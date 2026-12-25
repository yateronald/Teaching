// dist/sitemap.xml: every page search engines may list, in its languages.
//
//   - each language version is an entry of its own and names all the others
//     (hreflang), Hindi and Punjabi included (src/locale/addresses.ts);
//   - <lastmod> is the day the text of the page last changed, from git
//     (scripts/sitemap-dates.mjs, src/pageSources.ts). Unknown: left out.
//     Google ignores <changefreq> and <priority>, so they are not written.
import { bornOn, laterOf, lastChangeDates, pageDate } from './sitemap-dates.mjs';

/** The pages of /hi/… and /pa/… first existed with this file: none can be older. */
const LOCALIZED_WITH = 'src/locale/addresses.ts';
/** What one sitemap file may hold (sitemaps.org). */
const MAX_URLS = 50_000;

const xml = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/**
 * `pages`: { path, alternates, sources: { kind, files }, localized } — `localized` for a /hi/ or /pa/ page.
 * Returns { text, dated, reason }: how many pages have a date, and why not when none has.
 */
export async function sitemap(pages, { site, root }) {
  if (pages.length > MAX_URLS) throw new Error(`${pages.length} addresses: more than one sitemap file may hold`);
  const dates = await lastChangeDates(root);
  let dated = 0;
  const urls = pages.map(p => {
    let date = dates.ok ? pageDate(p.sources.kind, p.sources.files) : null;
    if (p.localized) date = laterOf(date, bornOn(LOCALIZED_WITH));
    if (date) dated++;
    const languages = Object.entries(p.alternates);
    // A page in one language only has no other version to name.
    const alternates = languages.length < 2 ? [] : [...languages, ['x-default', p.alternates.en]]
      .map(([lang, href]) => `    <xhtml:link rel="alternate" hreflang="${lang}" href="${xml(site + href)}" />`);
    return ['  <url>', `    <loc>${xml(site + p.path)}</loc>`, ...(date ? [`    <lastmod>${date}</lastmod>`] : []), ...alternates, '  </url>'].join('\n');
  });
  return {
    dated,
    reason: dates.ok ? '' : dates.reason,
    missing: dates.missing(),
    text: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`,
  };
}
