// The addresses of Hindi and Punjabi: /hi/… and /pa/….
//
// The strongest English pages have an address of their own in these languages
// (/hi/learn/french-grammar/), with a finished page behind it (scripts/prerender.mjs):
// a search engine lists a language only when it has its own address. The other
// English pages are read in Hindi or Punjabi at their English address, as before.
//
// Inside the site nothing changes: the router, the links and every page keep
// working with the English address ("/learn/french-grammar/"). The prefix is
// added where an address goes out (a link, the address bar, the canonical tag)
// and taken away where one comes in (history.ts, main.tsx).
import { locale, type Locale } from './core';

export type PrefixedLocale = Exclude<Locale, 'en'>;
export const PREFIXED: PrefixedLocale[] = ['hi', 'pa'];

/**
 * The English pages that exist at /hi/… and /pa/…. A page added here is
 * pre-rendered, linked and put in the sitemap by itself; the build warns about
 * an address that is not a page of the site.
 */
export const LOCALIZED_PAGES: readonly string[] = [
  '/',
  '/tcf-canada-preparation/', '/tef-canada-preparation/', '/tcf-quebec-tefaq-preparation/', '/delf-dalf-preparation/',
  '/online-french-classes/', '/business-french-classes/', '/french-classes-for-kids/', '/exam-simulator/', '/offers/',
  '/learn/', '/learn/library/', '/learn/french-level-test/', '/learn/games/',
  '/learn/practice/', '/learn/practice/reading/', '/learn/practice/listening/', '/learn/practice/dictation/',
  '/learn/practice/grammar/', '/learn/practice/vocabulary/',
  // The exam series of each skill.
  ...['reading', 'listening', 'dictation', 'grammar', 'vocabulary'].map(skill => `/learn/practice/${skill}/exams/`),
  ...['a1', 'a2', 'b1', 'b2', 'c1', 'c2'].map(level => `/learn/level/${level}/`),
  ...[
    // The learning paths.
    'beginner-french', 'french-grammar', 'french-conjugation', 'french-verbs', 'french-spelling', 'french-listening', 'french-reading',
    'french-pronunciation', 'french-conversation', 'french-expressions', 'tcf-canada', 'tef-canada-quebec', 'delf-dalf', 'living-in-france',
    'work-and-citizenship-in-canada', 'study-and-work-in-france', 'school-and-international-exams', 'business-french', 'sports-french',
    'culture-in-french', 'travel-in-french', 'environment-in-french', 'food-in-french', 'technology-in-french', 'wellbeing-in-french',
    'community-in-french', 'study-in-french',
    // The courses most people start with.
    'beginner-french/first-steps-in-french', 'beginner-french/french-for-travel', 'beginner-french/food-and-grocery-shopping', 'beginner-french/jobs-and-work',
    'french-grammar/french-present-tense', 'french-grammar/passe-compose-vs-imparfait', 'french-grammar/object-pronouns-le-lui-y-en', 'french-grammar/50-essential-french-verbs',
    'french-spelling/french-homophones', 'french-spelling/verb-endings-spelling',
    'french-listening/first-listening-practice-a1', 'french-listening/the-old-quebec-mystery', 'french-listening/french-on-the-phone',
    'french-reading/reading-real-life-documents',
    'french-conversation/survival-french-dialogues', 'french-conversation/settling-in-canada-in-french', 'french-conversation/real-spoken-french',
    'french-conversation/french-for-parents-your-childs-school',
    'tcf-canada/tcf-canada-listening-course', 'tcf-canada/tcf-canada-writing-course', 'tcf-canada/tcf-canada-speaking-course',
    'tef-canada-quebec/tef-canada-listening-course', 'tef-canada-quebec/tef-canada-writing-course', 'tef-canada-quebec/tef-canada-speaking-course',
    'business-french/french-for-customer-service',
  ].map(slug => `/learn/${slug}/`),
];
const LOCALIZED = new Set(LOCALIZED_PAGES);

/** Does this English page exist in Hindi and Punjabi at an address of its own? */
export const isLocalized = (path: string) => LOCALIZED.has(path.replace(/[?#].*$/, '').replace(/\/?$/, '/'));

/**
 * The address to show for a page of the site: "/learn/?x=1#y" → "/hi/learn/?x=1#y"
 * when the page exists in that language, the same address otherwise.
 */
export function publicAddress(path: string, to: Locale = locale()): string {
  // "?…" and "#…" alone stay on their page.
  return to !== 'en' && path.startsWith('/') && isLocalized(path) ? `/${to}${path}` : path;
}

/** The other way: "/hi/learn/" → Hindi, "/learn/". A page is always known by its English address inside the site. */
export function readAddress(pathname: string): { prefix: PrefixedLocale | null; pathname: string } {
  const m = /^\/(hi|pa)(\/.*)?$/.exec(pathname);
  if (!m) return { prefix: null, pathname };
  // One slash only: "//name" would be read as another website.
  return { prefix: m[1] as PrefixedLocale, pathname: (m[2] ?? '/').replace(/^\/+/, '/') };
}

/** The page on screen, by its address inside the site. */
export const pathOnScreen = () => readAddress(window.location.pathname).pathname;
