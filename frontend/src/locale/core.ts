// Hindi and Punjabi, on top of the English site.
//
// The site is written in two languages, English and French, and stays that
// way: nothing here changes what an English or a French visitor sees. Hindi
// and Punjabi are READING languages of the English pages: same addresses, same
// lessons, but every English text is looked up in a dictionary just before it
// is shown. A text without a translation yet stays in English. The French being
// taught is never touched.
//
// The dictionaries are files the visitor downloads only when they read the site
// in one of these languages (packs.ts). A key is a short hash of the English
// text (plus the French one for short texts: « light » is not the same word
// beside « léger » and beside « lumière »).
//
// This file imports nothing, so any module may use it without a cycle.

export type Locale = 'en' | 'hi' | 'pa';
export const LOCALES: Locale[] = ['en', 'hi', 'pa'];
export const isLocale = (v: unknown): v is Locale => v === 'en' || v === 'hi' || v === 'pa';

/** Texts up to this length are told apart by the French beside them. */
export const SHORT = 40;
/** Between the English and the French of a short text, in its key. */
const SEP = '\u0001';

// ── Keys ───────────────────────────────────────────────────────────────────

/** cyrb53, in base 36. scripts/locale/keys.mjs is the same function: change both. */
export function keyOf(text: string): string {
  let h1 = 0xdeadbeef;
  let h2 = 0x41c6ce57;
  for (let i = 0; i < text.length; i++) {
    const c = text.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 2654435761);
    h2 = Math.imul(h2 ^ c, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36);
}

// ── State ──────────────────────────────────────────────────────────────────

let active: Locale = 'en';
let version = 0;
/** Interface texts (reviewed), and lesson texts. The interface never reads the second one: */
/** « travel » may be a word of a lesson and the id of a page at the same time. */
const interfaceTexts = new Map<string, string>();
const lessonTexts = new Map<string, string>();
const memo = new Map<string, string>();
/** What is shown → the English it stands for (what is sent to the server stays in English). */
const sources = new Map<string, string>();

/** The language the English pages are read in. Always 'en' on the server and for English visitors. */
export const locale = (): Locale => active;
export function setLocale(next: Locale) {
  if (next === active) return;
  active = next;
  memo.clear();
  version++;
}
/** The `lang` attribute of a page written in `lang`. */
export const htmlLang = (lang: 'en' | 'fr'): string => (lang === 'en' ? active : lang);

/** The language of dates and of "2 days ago": Hindi or Punjabi when the English pages are read in it, else the page's own format. */
export const dateTag = (lang: 'en' | 'fr', en = 'en-GB', fr = 'fr-FR'): string => (lang === 'fr' ? fr : active === 'en' ? en : `${active}-IN`);

export function addTranslations(entries: Record<string, string> | null | undefined, kind: 'interface' | 'lessons') {
  if (!entries) return;
  const into = kind === 'interface' ? interfaceTexts : lessonTexts;
  for (const k in entries) into.set(k, entries[k]);
  memo.clear();
  version++;
}

/**
 * Build time only (entry-prerender.tsx): each Hindi or Punjabi page is made with the
 * dictionaries its reader's browser will have, and no text left by another page.
 */
export function forgetTranslations() {
  interfaceTexts.clear();
  lessonTexts.clear();
  sources.clear();
  memo.clear();
  version++;
}

// ── Looking a text up ──────────────────────────────────────────────────────

function find(text: string, fr: string | undefined): string | undefined {
  if (fr !== undefined && text.length <= SHORT) {
    const pair = keyOf(text + SEP + fr);
    const exact = lessonTexts.get(pair) ?? interfaceTexts.get(pair);
    if (exact !== undefined) return exact;
  }
  const key = keyOf(text);
  return lessonTexts.get(key) ?? interfaceTexts.get(key);
}

/** The keys a text may be found under, as `loc` looks it up. */
export function textKeys(text: string, fr?: string): string[] {
  const core = text.trim();
  return fr && core.length <= SHORT ? [keyOf(core + SEP + fr.trim()), keyOf(core)] : [keyOf(core)];
}

/** An English text, in the visitor's language. `fr` is the French beside it, when there is one. */
export function loc(text: string, fr?: string): string {
  if (active === 'en' || !text) return text;
  const id = fr === undefined ? text : text + SEP + fr;
  const known = memo.get(id);
  if (known !== undefined) return known;
  const core = text.trim();
  let out = text;
  let hit = core ? find(core, fr?.trim()) : undefined;
  if (hit === undefined && core.includes('\n« ')) {
    // A question of a quiz: the instruction, then the French sentence it is about.
    const at = core.indexOf('\n« ');
    const instruction = find(core.slice(0, at).trim(), fr?.split('\n« ')[0].trim());
    if (instruction !== undefined) hit = instruction + core.slice(at);
  }
  if (hit !== undefined) {
    out = core === text ? hit : text.replace(core, () => hit);
    sources.set(out, text);
  }
  memo.set(id, out);
  return out;
}

/** The English behind a displayed text: statistics and saved data stay in English. */
export const sourceOf = (text: string): string => (active === 'en' ? text : sources.get(text) ?? text);

// ── Called by the code the build prepares (scripts/vite-locale.mjs) ────────

/** A template literal: `${n} lessons` is looked up as « {0} lessons ». */
export function t(strings: TemplateStringsArray, ...values: unknown[]): string {
  let plain = strings[0];
  for (let i = 0; i < values.length; i++) plain += String(values[i]) + strings[i + 1];
  if (active === 'en') return plain;
  let key = strings[0];
  for (let i = 0; i < values.length; i++) key += `{${i}}${strings[i + 1]}`;
  const core = key.trim();
  const hit = core ? interfaceTexts.get(keyOf(core)) : undefined;
  if (hit === undefined) return plain;
  const lead = key.slice(0, key.indexOf(core));
  const trail = key.slice(lead.length + core.length);
  const out = lead + hit.replace(/\{(\d+)\}/g, (m, i) => (Number(i) < values.length ? String(values[Number(i)]) : m)) + trail;
  sources.set(out, plain);
  return out;
}

/**
 * A template inside an object of texts: it is read once, when its module loads
 * and before any dictionary. It is remembered, to be found again by its result.
 */
const prepared = new Map<string, [TemplateStringsArray, unknown[]]>();
export function h(strings: TemplateStringsArray, ...values: unknown[]): string {
  let plain = strings[0];
  for (let i = 0; i < values.length; i++) plain += String(values[i]) + strings[i + 1];
  prepared.set(plain, [strings, values]);
  return plain;
}

const copies = new WeakMap<object, { version: number; copy: unknown }>();
const isPlain = (v: object) => {
  const proto = Object.getPrototypeOf(v);
  return (proto === Object.prototype || proto === null) && !('$$typeof' in v);
};

/** Properties that name a thing instead of saying something to the reader. */
const NAMES = new Set(['id', 'key', 'topic', 'href', 'to', 'slug', 'icon', 'image', 'img', 'src', 'className', 'lang', 'fr', 'kind', 'variant', 'tone', 'related', 'links']);
/** A list of ids (`['online', 'kids']`) is not a list of words. */
const isId = (v: unknown) => typeof v === 'string' && /^[a-z][a-z0-9_-]*$/.test(v);

function uiText(text: string): string {
  const template = prepared.get(text);
  if (template) return t(template[0], ...template[1]);
  const core = text.trim();
  const hit = core ? interfaceTexts.get(keyOf(core)) : undefined;
  if (hit === undefined) return text;
  const out = core === text ? hit : text.replace(core, () => hit);
  sources.set(out, text);
  return out;
}

/** A whole object of texts (the words of a page): a translated copy, kept until a dictionary arrives. */
function copyOf<V>(value: V): V {
  if (typeof value === 'string') return uiText(value) as V;
  if (typeof value !== 'object' || value === null) return value;
  const list = Array.isArray(value);
  if (!list && !isPlain(value)) return value;
  if (list && value.length && value.every(isId)) return value;
  const hit = copies.get(value);
  if (hit && hit.version === version) return hit.copy as V;
  const copy: unknown = list ? value.map(copyOf) : Object.fromEntries(Object.entries(value).map(([k, v]) => [k, NAMES.has(k) ? v : copyOf(v)]));
  copies.set(value, { version, copy });
  return copy as V;
}

/** Any English value: a text, or an object of texts. */
export const l = <V>(value: V): V => (active === 'en' ? value : copyOf(value));

/** `texts[lang]`, in the visitor's language when that is the English entry. */
export function p<O extends object, K extends keyof O>(texts: O, lang: K): O[K] {
  const value = texts[lang];
  if (active === 'en' || lang !== 'en') return value;
  const fr = (texts as { fr?: unknown }).fr;
  if (typeof value === 'string') return loc(value, typeof fr === 'string' ? fr : undefined) as O[K];
  return copyOf(value);
}
