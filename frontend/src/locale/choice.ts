// Which language the English pages are read in: English, Hindi or Punjabi.
//
//   1. what the visitor chose in the language menu (kept in this browser);
//   2. a link that says it (…?lang=hi);
//   3. their browser, when it is set in Hindi or Punjabi;
//   4. where they are: in India, the server tells which of the two is spoken
//      there (Delhi: Hindi; Punjab: Punjabi; Chennai: neither);
//   5. English.
//
// Only a visitor whose clock is set to India waits for step 4, for a second at
// most: for everyone else (and for search engines) nothing changes.
import { isLocale, setLocale, type Locale } from './core';

const KEY = 'lfwn-locale';
/** How the language was found: a choice of the visitor is never overruled. */
export type Origin = 'chosen' | 'link' | 'browser' | 'place';
interface Saved { locale: Locale; from: Origin; at: number }

/** A language found from the visitor's place is checked again after this long (people travel). */
const PLACE_DAYS = 30;

export function savedLocale(): Saved | null {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || 'null') as Saved | null;
    return v && isLocale(v.locale) ? v : null;
  } catch { return null; }
}
function save(locale: Locale, from: Origin) {
  try { localStorage.setItem(KEY, JSON.stringify({ locale, from, at: Date.now() } satisfies Saved)); } catch { /* private window: for this page only */ }
}

/** French pages (/fr/…) are French, whatever the visitor reads the English ones in. */
export const isFrenchPath = (pathname: string) => pathname === '/fr' || pathname.startsWith('/fr/');
/** The public site: the portal, the sign-in page and the exam space are not concerned. */
const PORTAL = /^\/(app|login|force-change-password|meeting|demo-availability|dashboard|teacher-|student-|profile|batches|my-(quizzes|results|marksheet|resources|schedule)|quiz-management|resources|schedules|o|verify)(\/|-|$)/i;
export const isPublicPath = (pathname: string) => !PORTAL.test(pathname);

const inIndia = () => {
  try { return /^Asia\/(Kolkata|Calcutta)$/.test(Intl.DateTimeFormat().resolvedOptions().timeZone); } catch { return false; }
};
/** The browser's own language (the first of its list). */
function fromBrowser(): Locale | null {
  const code = String(navigator.languages?.[0] ?? navigator.language ?? '').toLowerCase();
  // Punjabi of Pakistan is written in another script.
  if (/^pa\b/.test(code) && !/arab|-pk/.test(code)) return 'pa';
  return /^hi\b/.test(code) ? 'hi' : null;
}
/** null: the server did not say; it will be asked again on the next page. */
async function fromPlace(): Promise<Locale | null> {
  const stop = new AbortController();
  const timer = window.setTimeout(() => stop.abort(), 1200);
  try {
    const api = String(import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/+$/, '');
    const res = await fetch(`${api}/public/language`, { signal: stop.signal, cache: 'no-store' });
    if (!res.ok) return null;
    const { language } = await res.json();
    return isLocale(language) ? language : null;
  } catch { return null; } finally { window.clearTimeout(timer); }
}

/** A page that could not be shown in Hindi or Punjabi (a bug) is shown in English for this visit. */
const OFF = 'lfwn-locale-off';
const isOff = (pathname: string) => { try { return sessionStorage.getItem(OFF) === pathname; } catch { return false; } };
export function showInEnglish() {
  const { pathname } = window.location;
  try {
    if (isOff(pathname)) return;
    sessionStorage.setItem(OFF, pathname);
    // Without storage, the page would open again and again.
    if (!isOff(pathname)) return;
  } catch { return; }
  window.location.reload();
}

export interface Choice { locale: Locale; from: Origin | 'default'; fresh: boolean }
let current: Choice = { locale: 'en', from: 'default', fresh: false };
/** The language of this visit, and how it was found. */
export const currentChoice = () => current;

/**
 * Before the page is shown. Returns null when it is English at once (nearly
 * everyone), or a promise to wait for.
 */
export function chooseLocale(pathname: string, search: string): Promise<Locale> | null {
  // A French page is what it is; the language of the others is found when one is opened.
  if (!isPublicPath(pathname) || isFrenchPath(pathname) || isOff(pathname)) return null;
  const settle = (locale: Locale, from: Origin, fresh: boolean): Promise<Locale> | null => {
    if (fresh) save(locale, from);
    current = { locale, from, fresh };
    if (locale === 'en') return null;
    setLocale(locale);
    return Promise.resolve(locale);
  };
  const asked = new URLSearchParams(search).get('lang');
  if (isLocale(asked)) return settle(asked, 'link', true);
  const saved = savedLocale();
  if (saved && !(saved.from === 'place' && Date.now() - saved.at > PLACE_DAYS * 86_400_000)) return settle(saved.locale, saved.from, false);
  const spoken = fromBrowser();
  if (spoken) return settle(spoken, 'browser', true);
  if (!inIndia()) return null;
  return fromPlace().then(locale => {
    if (locale) void settle(locale, 'place', true);
    return locale ?? 'en';
  });
}

/** The visitor keeps the language the page is in: it is now their choice. */
export function confirmLocale(locale: Locale) {
  save(locale, 'chosen');
  current = { locale, from: 'chosen', fresh: false };
}

/**
 * The visitor picks a language in the menu: it is kept, and the page opens
 * again in that language (`to`: the same page in English, or in French).
 */
export function pickLocale(next: Locale | 'fr', to: string) {
  // French has its own addresses: the language of the English ones is left as it is.
  if (next !== 'fr') save(next, 'chosen');
  const here = `${window.location.pathname}${window.location.search}${window.location.hash}`;
  const url = new URL(to, window.location.origin);
  url.searchParams.delete('lang');
  const there = `${url.pathname}${url.search}${url.hash}`;
  if (there === here) window.location.reload();
  else window.location.assign(there);
}
