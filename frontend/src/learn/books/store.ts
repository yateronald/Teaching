// What the reader leaves in a book: the ribbon, a name, the answers, the texts
// written on its pages, the pages read. It is written in this browser at once;
// for a signed-in learner it also goes to their account (sync.ts), so that the
// book opens at the same page everywhere. One book is open at a time.
import { createContext, useContext, useSyncExternalStore } from 'react';
import { signedInUserId } from '../account/store';
import { todayKey } from '../habits/model';
import { onStudied } from '../habits/useStudyClock';

export interface Place { sheet: string; part: number; /** The chapter, for « go on reading ». */ label?: string }
export type Answers = Record<string, string>;
export interface Kept {
  name: string;
  /** Where the ribbon is. */
  ribbon: Place | null;
  /** Exercise → its answers, by item. `last` is the one whose correction is shown. */
  answers: Record<string, Answers>;
  /** The texts written in the book. */
  notes: Record<string, string>;
  /** The sheets that have been read, and when. */
  read: Record<string, number>;
  /** When each of the things above was last changed (the names of `entriesOf`): two devices are put together with it. */
  at: Record<string, number>;
  /** Seconds of reading on this device, by day. */
  time: Record<string, number>;
  /** What the library and « Book progress » say of it without its pages. */
  mark: Mark | null;
}
export interface MarkChapter {
  id: string; mark: string; name: string; en?: boolean; ink: string;
  /** Its sheets in order: 1 for the ones that have been read. */
  pages: string;
  done: number; total: number;
}
/** An exercise that is finished. `about`: what its page is about, when the title does not say it. */
export interface MarkDone { id: string; chapter: string; title: string; about?: string; t: number; right: number; of: number }
/** A text written on the sheet `sheet`. */
export interface MarkText { id: string; sheet: string; chapter: string; title: string; t: number; words: number }
export interface Mark {
  done: number; total: number;
  /** What the cover shows. */
  won: boolean[];
  /** When the book was last used. */
  at: number;
  /** Where the ribbon is: the chapter, and the sheet in it. */
  pos?: { chapter: string; page: number };
  chapters?: MarkChapter[];
  finished?: MarkDone[];
  texts?: MarkText[];
}

const EMPTY: Kept = { name: '', ribbon: null, answers: {}, notes: {}, read: {}, at: {}, time: {}, mark: null };

/* ── Whose book it is ───────────────────────────────────────────────────── */

const visitorKey = (book: string) => `lfwn:book:${book}`;
const keyOf = (book: string, user: number | null) => (user ? `lfwn:book:u${user}:${book}` : visitorKey(book));
const stored = (key: string): Kept | null => {
  const raw = JSON.parse(localStorage.getItem(key) ?? 'null') as Partial<Kept> | null;
  if (!raw || typeof raw !== 'object') return null;
  const k = { ...EMPTY, ...raw };
  // What was left before the times were kept.
  const then = k.mark?.at || Date.now();
  const undated = [...(k.name ? ['name'] : []), ...(k.ribbon ? ['ribbon'] : []), ...Object.keys(k.answers).map(id => `a:${id}`), ...Object.keys(k.notes).map(id => `n:${id}`)].filter(key => !k.at[key]);
  return undated.length ? { ...k, at: { ...k.at, ...Object.fromEntries(undated.map(key => [key, then])) } } : k;
};
/** What was done in a book before signing in goes to the account, once: the next person on this browser does not find it. */
function adopt(book: string, user: number) {
  const found = stored(visitorKey(book));
  if (!found) return;
  const mine = stored(keyOf(book, user));
  const both = mine && {
    ...(merge(mine, entriesOf(found)) ?? mine),
    time: Object.fromEntries([...new Set([...Object.keys(mine.time), ...Object.keys(found.time)])].map(d => [d, (mine.time[d] ?? 0) + (found.time[d] ?? 0)])),
  };
  localStorage.setItem(keyOf(book, user), JSON.stringify(both ?? found));
  localStorage.removeItem(visitorKey(book));
}

/** What is kept for a book that is not open (the shelf). */
export function peek(book: string, user = signedInUserId()): Kept {
  try {
    if (user) adopt(book, user);
    return stored(keyOf(book, user)) ?? EMPTY;
  } catch { return EMPTY; }
}

let open = '';
let owner: number | null = null;
let kept: Kept | null = null;
/** What does not need to be kept after the visit: words being typed, which control is on. */
let drafts: Record<string, string> = {};
let timer = 0;
const listeners = new Set<() => void>();
const get = () => (kept ??= peek(open, owner));
const tell = () => listeners.forEach(f => f());
export const subscribe = (f: () => void) => { listeners.add(f); return () => { listeners.delete(f); }; };

function write() {
  window.clearTimeout(timer);
  timer = 0;
  if (!kept) return;
  try { localStorage.setItem(keyOf(open, owner), JSON.stringify(kept)); } catch { /* private window: kept until the page closes */ }
}
/** `soon`: while one types, the text is written down once the hand stops. `what`: the things that have changed. */
function save(next: Kept, what: string[] = [], soon = false) {
  const now = Date.now();
  kept = what.length ? { ...next, at: { ...next.at, ...Object.fromEntries(what.map(k => [k, now])) } } : next;
  if (soon) { window.clearTimeout(timer); timer = window.setTimeout(write, 500); } else write();
  tell();
}
if (typeof window !== 'undefined') {
  window.addEventListener('pagehide', () => { if (timer) write(); });
  document.addEventListener('visibilitychange', () => { if (timer && document.hidden) write(); });
}

/** Takes a book from the shelf: from now on, everything here is about that one, and that reader. */
export function takeBook(book: string) {
  const user = signedInUserId();
  if (book === open && user === owner) return;
  if (timer) write();
  open = book;
  owner = user;
  kept = null;
  drafts = {};
  // Just after: a room takes its book while it is being drawn, and nothing else can be drawn again in the middle of that.
  if (listeners.size) queueMicrotask(tell);
}

/** Whether what is written here goes to that book. */
export const isTaken = (book: string) => open === book;

/** One thing kept in the book. `pick` must give back what is stored, not a new object. */
export const useKept = <T>(pick: (k: Kept) => T): T => useSyncExternalStore(subscribe, () => pick(get()), () => pick(EMPTY));

const NONE: Answers = {};
/** Inside it, every exercise shows as new: the pages are cut the same way whatever has been answered. */
export const AsNew = createContext(false);
export function useAnswers(exercise: string): Answers {
  const answers = useKept(k => k.answers[exercise]);
  return useContext(AsNew) ? NONE : answers ?? NONE;
}
export const setName = (name: string) => save({ ...get(), name: name.slice(0, 40) }, ['name'], true);
export const setRibbon = (ribbon: Place) => {
  const now = get().ribbon;
  if (now?.sheet !== ribbon.sheet || now.part !== ribbon.part) save({ ...get(), ribbon }, ['ribbon']);
};
/** A sheet has been in front of the reader long enough to be read. */
export function setRead(sheets: string[]) {
  const k = get();
  const fresh = sheets.filter(s => !k.read[s]);
  if (fresh.length) save({ ...k, read: { ...k.read, ...Object.fromEntries(fresh.map(s => [s, Date.now()])) } });
}
/** `used`: the book has just been opened, even if nothing has changed in it yet. */
export function setMark(change: Partial<Mark>, used = false) {
  const old = get().mark ?? { done: 0, total: 0, won: [], at: 0 };
  const mark = { ...old, ...change };
  if (used || JSON.stringify(mark) !== JSON.stringify(old)) save({ ...get(), mark: { ...mark, at: Date.now() } });
}
export function answer(exercise: string, change: Answers) {
  const k = get();
  save({ ...k, answers: { ...k.answers, [exercise]: { ...k.answers[exercise], ...change } } }, [`a:${exercise}`]);
}
export function startAgain(exercise: string) {
  const k = get();
  const answers = { ...k.answers };
  delete answers[exercise];
  drafts = Object.fromEntries(Object.entries(drafts).filter(([key]) => !key.startsWith(`${exercise}/`)));
  save({ ...k, answers }, [`a:${exercise}`]);
}

/** A text written on a page. It stays from one visit to the next. */
export function useNote(key: string): [string, (v: string) => void] {
  const note = useKept(k => k.notes[key] ?? '');
  return [useContext(AsNew) ? '' : note, v => { const k = get(); save({ ...k, notes: { ...k.notes, [key]: v } }, [`n:${key}`], true); }];
}

/** Wipes some of the texts written in the book. */
export function clearNotes(keys: string[]) {
  const k = get();
  save({ ...k, notes: Object.fromEntries(Object.entries(k.notes).filter(([key]) => !keys.includes(key))) }, keys.filter(key => key in k.notes).map(key => `n:${key}`));
}

/** A value of the page that the turning copy of the page must show too. */
export function useDraft(key: string, first: string): [string, (v: string) => void] {
  const value = useSyncExternalStore(subscribe, () => drafts[key] ?? first, () => first);
  return [value, v => { drafts = { ...drafts, [key]: v }; tell(); }];
}

/* ── The time spent reading ─────────────────────────────────────────────── */

let reading = false;
/** The book is open in front of the reader: the minutes of the study clock are for it. */
export function setReading(on: boolean) { reading = on; }
if (typeof window !== 'undefined') onStudied(seconds => {
  if (!reading || !open) return;
  const k = get();
  const day = todayKey();
  save({ ...k, time: { ...k.time, [day]: Math.min(86400, (k.time[day] ?? 0) + seconds) } });
});

/* ── For the account (sync.ts) ──────────────────────────────────────────── */

/** One thing, with the time of its last change. `v: null`: it has been wiped. */
export interface Entry { t: number; v: unknown }
export type Entries = Record<string, Entry>;
export const current = () => ({ book: open, user: owner, kept: get() });

/** Everything the reader left, thing by thing. */
export function entriesOf(k: Kept): Entries {
  const out: Entries = {};
  const put = (key: string, v: unknown) => { out[key] = { t: k.at[key] ?? 1, v }; };
  if (k.name || k.at.name) put('name', k.name);
  if (k.ribbon) put('ribbon', k.ribbon);
  for (const [id, a] of Object.entries(k.answers)) put(`a:${id}`, a);
  for (const [id, text] of Object.entries(k.notes)) put(`n:${id}`, text);
  for (const key of Object.keys(k.at)) if (!(key in out) && /^[an]:/.test(key)) put(key, null);
  for (const [sheet, t] of Object.entries(k.read)) out[`s:${sheet}`] = { t, v: 1 };
  return out;
}

/** `k` with what is later in `entries`, or null when nothing is. */
function merge(k: Kept, entries: Entries): Kept | null {
  const mine = entriesOf(k);
  const next: Kept = { ...k, answers: { ...k.answers }, notes: { ...k.notes }, read: { ...k.read }, at: { ...k.at } };
  let changed = false;
  for (const [key, e] of Object.entries(entries)) {
    if (!e || !(e.t > (mine[key]?.t ?? 0))) continue;
    changed = true;
    const id = key.slice(2);
    if (key.startsWith('s:')) { next.read[id] = e.t; continue; }
    next.at[key] = e.t;
    if (key === 'name') next.name = String(e.v ?? '');
    else if (key === 'ribbon') next.ribbon = e.v as Place | null;
    else if (key.startsWith('a:')) { if (e.v) next.answers[id] = e.v as Answers; else delete next.answers[id]; }
    else if (key.startsWith('n:')) { if (typeof e.v === 'string') next.notes[id] = e.v; else delete next.notes[id]; }
  }
  return changed ? next : null;
}

/** What another device left later than this one. */
export function receive(book: string, user: number, entries: Entries) {
  if (book !== open || user !== owner) return;
  const next = merge(get(), entries);
  if (next) save(next);
}
