// The dictionaries of Hindi and Punjabi: static files, downloaded only by
// visitors who read the site in one of these languages. Their texts are made by
// scripts/locale (translate.mjs, then pack.mjs during the build).
import { addTranslations, locale, textKeys, type Locale } from './core';

/** Changes whenever a dictionary does (scripts/vite-locale.mjs): a new build is never read with an old file. */
declare const __LOCALE_PACKS__: string;
const packsVersion = () => (typeof __LOCALE_PACKS__ === 'undefined' ? '' : __LOCALE_PACKS__);

/** A slow or missing dictionary never holds the page back: the text stays in English. */
const PATIENCE_MS = 9000;
/** On a page that is already readable in its language (/hi/…), nobody waits for the dictionary. */
const READABLE_MS = 60_000;
let patience = PATIENCE_MS;
export const readableMeanwhile = (yes: boolean) => { patience = yes ? READABLE_MS : PATIENCE_MS; };

const asked = new Map<string, Promise<void>>();
/** The dictionaries still on their way, or lost: how to ask for each of them again. */
const lost = new Map<string, () => Promise<void>>();
export const allArrived = () => !lost.size;
export const askLostAgain = () => Promise.all([...lost.values()].map(ask => ask()));

async function download(lang: Locale, name: string, kind: 'interface' | 'lessons'): Promise<void> {
  const id = `${lang}/${name}`;
  const stop = new AbortController();
  const timer = window.setTimeout(() => stop.abort(), patience);
  lost.set(id, () => load(name, kind));
  try {
    const res = await fetch(`/i18n/${id}.json?v=${packsVersion()}`, { signal: stop.signal });
    const json = res.ok && /json/.test(res.headers.get('content-type') ?? '');
    if (json) addTranslations(await res.json(), kind);
    // The server answered: a course without a dictionary is no accident.
    if (json || (name !== 'interface' && res.status < 500)) lost.delete(id);
    else asked.delete(id);
  } catch { asked.delete(id); } finally {
    window.clearTimeout(timer);
  }
}

function load(name: string, kind: 'interface' | 'lessons'): Promise<void> {
  const lang = locale();
  if (lang === 'en' || typeof window === 'undefined') return Promise.resolve();
  const id = `${lang}/${name}`;
  let p = asked.get(id);
  if (!p) { p = download(lang, name, kind); asked.set(id, p); }
  return p;
}

/** The words of the screens: before anything is shown. */
export const loadInterface = () => load('interface', 'interface');
/** Titles and descriptions of the learning space, and its open practice items. */
export const loadCatalog = () => Promise.all([load('catalog', 'lessons'), load('practice', 'lessons')]).then(() => {});
/** The public part of a course. Locked lessons bring their own (content/registry.ts). */
export const loadCourseTexts = (courseId: string) => load(`c/${courseId}`, 'lessons');
/** The letters of the script, and for Punjabi the names of the months and days. */
export const loadLetters = (): Promise<unknown> => (locale() === 'hi' ? import('./hi.css') : locale() === 'pa' ? Promise.all([import('./pa.css'), import('./paDates').then(m => m.addPunjabiDates()).catch(() => {})]) : Promise.resolve());

/** Asks the server for texts that come from many lessons at once, by their keys. */
async function askTexts(keys: Set<string>): Promise<void> {
  const language = locale();
  if (language === 'en') return;
  const all = [...keys].filter(k => !askedKeys.has(k));
  const api = String(import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/+$/, '');
  for (let i = 0; i < all.length; i += 1200) {
    const part = all.slice(i, i + 1200);
    const stop = new AbortController();
    const timer = window.setTimeout(() => stop.abort(), PATIENCE_MS);
    try {
      const res = await fetch(`${api}/learn/content/texts`, {
        method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ language, keys: part }), signal: stop.signal,
      });
      if (!res.ok) return;
      addTranslations((await res.json()).texts, 'lessons');
      for (const k of part) askedKeys.add(k);
    } catch { return; } finally { window.clearTimeout(timer); }
  }
}
const askedKeys = new Set<string>();

/** The meanings of the words a learner reviews. */
export function loadWordTexts(words: { w: string; e?: string; f?: string }[]): Promise<void> {
  if (locale() === 'en') return Promise.resolve();
  return askTexts(new Set(words.flatMap(c => (c.e ? textKeys(c.e, c.f || c.w) : []))));
}

/** The questions of a quiz, or their corrections: every { en, fr } found in the answer of the server. */
export async function loadQuizTexts<V>(value: V): Promise<V> {
  if (locale() === 'en') return value;
  const keys = new Set<string>();
  const add = (en: string, fr?: string) => { for (const k of textKeys(en, fr)) keys.add(k); };
  const visit = (v: unknown) => {
    if (Array.isArray(v)) { v.forEach(visit); return; }
    if (typeof v !== 'object' || v === null) return;
    const { en, fr } = v as { en?: unknown; fr?: unknown };
    if (typeof en === 'string') {
      const french = typeof fr === 'string' ? fr : undefined;
      add(en, french);
      if (en.includes('\n« ')) add(en.split('\n« ')[0], french?.split('\n« ')[0]);
    }
    Object.values(v).forEach(visit);
  };
  visit(value);
  await askTexts(keys);
  return value;
}
