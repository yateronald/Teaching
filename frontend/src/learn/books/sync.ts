// The open book and the account: what another device left is fetched when the
// book is taken from the shelf, and what changes here is sent a moment later.
// Nothing waits for it: without a connection the book goes on in this browser,
// and everything the account does not have is sent the next time.
import { getBook, putBook, putBookLast, type BookSave } from './api';
import { current, entriesOf, receive, subscribe, type Entries } from './store';

const DEVICE_KEY = 'lfwn:device';
let device = '';
/** This browser, for the minutes: a random name, that says nothing of the person. */
function deviceId() {
  if (device) return device;
  try { device = localStorage.getItem(DEVICE_KEY) ?? ''; } catch { /* private window: a name for this visit */ }
  if (!/^[a-z0-9]{4,16}$/.test(device)) {
    device = Array.from(crypto.getRandomValues(new Uint8Array(10)), n => (n % 36).toString(36)).join('');
    try { localStorage.setItem(DEVICE_KEY, device); } catch { /* the same */ }
  }
  return device;
}

/** What the account has: the time of each thing, of the figures (`at`), and the minutes sent. */
interface Known { t: Record<string, number>; at: number; time: string }

const AFTER = 2500;
/** A game where one touches the page all the time is saved too: this long after the first change. */
const AT_MOST = 10000;
const RETRY = [5000, 15000, 60000];

/** Follows the book `book` of the learner `user` until the function given back is called. */
export function follow(book: string, user: number): { ready: Promise<void>; stop: () => void } {
  let known: Known | null = null;
  let timer = 0;
  let sending = false;
  let failed = 0;
  /** When the first thing that waits has changed. */
  let since = 0;
  let over = false;
  let off = false;
  const learn = (entries: Entries) => { for (const [k, e] of Object.entries(entries)) known!.t[k] = Math.max(known!.t[k] ?? 0, e.t); };

  /** What the account does not have yet. */
  const due = (): { body: BookSave; at: number; days: string } | null => {
    const now = current();
    if (!known || now.book !== book || now.user !== user) return null;
    const entries = Object.fromEntries(Object.entries(entriesOf(now.kept)).filter(([k, e]) => e.t > (known!.t[k] ?? 0)));
    const mark = now.kept.mark?.chapters && now.kept.mark.at > known.at ? now.kept.mark : null;
    const recent = Object.fromEntries(Object.entries(now.kept.time).sort(([a], [b]) => (a < b ? 1 : -1)).slice(0, 14));
    const days = JSON.stringify(recent);
    if (!Object.keys(entries).length && !mark && days === known.time) return null;
    return { body: { entries, ...(mark ? { summary: mark } : {}), ...(days !== known.time ? { time: { device: deviceId(), days: recent } } : {}) }, at: mark?.at ?? known.at, days };
  };

  const later = (ms: number) => { window.clearTimeout(timer); timer = window.setTimeout(() => void send(), ms); };
  const send = async () => {
    if (sending || off) return;
    since = 0;
    const next = due();
    if (!next) return;
    sending = true;
    try {
      const { newer } = await putBook(book, next.body);
      learn(next.body.entries);
      learn(newer);
      known!.at = next.at;
      known!.time = next.days;
      failed = 0;
      if (Object.keys(newer).length) receive(book, user, newer);
      if (!over) later(AFTER);
    } catch (e) {
      // Signed out, or refused: it would be refused again.
      const status = (e as { status?: number }).status ?? 0;
      if (status === 401 || status === 409 || status === 413) off = true;
      else if (!over) later(RETRY[Math.min(failed++, RETRY.length - 1)]);
    } finally { sending = false; }
  };

  // The book is shown after the first try. Without a connection, or while the account does not keep the books yet, the others follow.
  const ready = new Promise<void>(done => {
    const ask = () => void getBook(book).then(({ entries, at }) => {
      known = { t: {}, at, time: '{}' };
      failed = 0;
      learn(entries);
      receive(book, user, entries);
      later(AFTER);
    }, e => {
      if ((e as { status?: number }).status === 401) off = true;
      else if (!over) timer = window.setTimeout(ask, RETRY[Math.min(failed++, RETRY.length - 1)]);
    }).finally(done);
    ask();
  });

  const unsubscribe = subscribe(() => {
    if (!known || off || sending || failed) return;
    since ||= Date.now();
    later(Math.max(0, Math.min(AFTER, since + AT_MOST - Date.now())));
  });
  const last = () => { const next = off ? null : due(); if (next) putBookLast(book, next.body); };
  const hidden = () => { if (document.hidden) last(); };
  window.addEventListener('pagehide', last);
  document.addEventListener('visibilitychange', hidden);
  return {
    ready,
    stop: () => {
      over = true;
      window.clearTimeout(timer);
      unsubscribe();
      window.removeEventListener('pagehide', last);
      document.removeEventListener('visibilitychange', hidden);
      last();
    },
  };
}
