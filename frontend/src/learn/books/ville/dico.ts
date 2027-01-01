// The dictionary: made of the chapters that are open, when one comes to it. Nothing more is sent for it.
import type { Book } from '../inside/types';
import { DAY } from './chapters';
import type { ActsData, SceneData, Word } from './types';

/** A word, where it is drawn, and the page where it is. `fig`: a small figure of its chapter. */
export interface Entry { w: Word; chapter: string; sheet: string; at: string; fig?: true; page: string }
/** Without its article. */
export const bareWord = (fr: string) => fr.replace(/^(le |la |les |l’|un |une |se |s’(?=[aeéêhiou]))/, '');
export const plain = (t: string) => t.toLowerCase().replace(/œ/g, 'oe').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’']/g, '’');
export const letterOf = (e: Entry) => plain(bareWord(e.w.fr))[0].toUpperCase();

const made = new WeakMap<Book, Entry[]>();
export function entriesOf(book: Book): Entry[] {
  const had = made.get(book);
  if (had) return had;
  const out = new Map<string, Entry>();
  for (const c of DAY) {
    let page = '';
    for (const sheet of book.sheets) if (sheet.chapter === c.id) for (const b of sheet.blocks) {
      if (b.k !== 'view') continue;
      const d = b.data as Partial<SceneData & ActsData> | undefined, title = Array.isArray(d?.title) ? d.title[0] : '';
      if (title) page = title;
      const put = (w: Word, at: string, fig?: true) => { if (!out.has(w.fr)) out.set(w.fr, { w, chapter: c.id, sheet: sheet.id, at, ...(fig ? { fig } : {}), page }); };
      if (b.id === 'scene' && d?.scene) d.words!.forEach(w => put(w, d.scene!));
      if (b.id === 'plates') d!.words!.forEach(w => put(w, w.at!));
      if (b.id === 'acts') { d!.words!.forEach(w => put(w, w.id, true)); d!.talks?.forEach(t => t.words.forEach(w => put(w, t.id, true))); }
    }
  }
  const list = [...out.values()];
  made.set(book, list);
  return list;
}
export const inOrder = (list: Entry[]) => [...list].sort((a, b) => plain(bareWord(a.w.fr)).localeCompare(plain(bareWord(b.w.fr)), 'fr') || a.w.fr.localeCompare(b.w.fr, 'fr'));
