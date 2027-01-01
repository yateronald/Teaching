// 13. Le registre des invités: all the masks of the night in alphabetical order, both ways. It writes itself from the chapters.
import type { BookPages } from '../../inside/types';
import type { GuestRow, PosterData, Word, WordsData } from '../types';
import { chapter, open, own, t } from './make';

const ROWS = 13, BACK = 21;
const plain = (x: string) => x.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/œ/g, 'oe').replace(/’/g, '\'');
/** What a word is filed under: without its article, its accents and its *se*. */
const filed = (x: string) => plain(x).replace(/^(les? |la |l'|une? |des |du |de la |de l'|se |s'|a |an |the |to |some )/, '').replace(/[^a-z ]/g, '');
/** What the label of a page says in passing, said again for an index. */
const SAID_AGAIN: Record<string, string> = { 'on both banks': 'a child', 'a dramatic change': 'dramatic', 'parking is difficult': 'to park', 'three years in prison': 'a sentence, in court' };
const cut = <T,>(all: T[], n: number) => Array.from({ length: Math.ceil(all.length / n) }, (_, i) => all.slice(i * n, (i + 1) * n));

export function registre(before: BookPages['chapters']) {
  const met = new Map<string, GuestRow>();
  before.forEach((c, i) => c.sheets.forEach(sheet => sheet.blocks.forEach(b => {
    if (b.k !== 'view' || !['words', 'room', 'poster', 'list'].includes(b.id)) return;
    const list: Word[] = b.id === 'poster' ? [(b.data as PosterData).word] : (b.data as WordsData).list;
    // (A true friend has nothing to do in this book, and a word that comes back is written once.)
    for (const w of list) if (w.kind !== 'twin' && !met.has(w.fr)) met.set(w.fr, { fr: w.fr, v: w.v, k: w.kind, means: w.means, ...(w.twin ? { too: w.twin.means } : {}), ...(w.banks ? { banks: true } : {}), en: w.other.en, back: w.other.fr, c: i + 1, at: sheet.id });
  })));
  const all = [...met.values()].sort((a, b) => (filed(a.fr) < filed(b.fr) ? -1 : 1)), first = (x: string) => filed(x)[0].toUpperCase();
  // (For a word of Québec, the other half is how one says it in France: the English is what it means.)
  const back = new Map(all.map(x => ({ ...x, en: x.en === 'in France' ? x.means : SAID_AGAIN[x.en] ?? x.en })).map(x => [`${x.en}|${x.back}`, x]));
  const pages = cut(all, ROWS), turned = cut([...back.values()].sort((a, b) => (filed(a.en) < filed(b.en) ? -1 : 1)), BACK);
  const letters: Record<string, string> = {};
  pages.forEach((l, i) => l.forEach(x => { letters[first(x.fr)] ??= `registre-${i + 1}`; }));
  const span = (l: GuestRow[], of: (x: GuestRow) => string): [string, string] => [first(of(l[0])), first(of(l[l.length - 1]))];

  return chapter('registre',
    open('Sept heures. Chacun reprend son nom.', 'Seven o’clock. Everybody takes their own name back.', [
      `*${all.length} false friends*, from A to Z`,
      'The other way: from English to French',
      'One word at random, every morning',
    ]),
    own('chercher', 'find', { head: 'A page to look for a word, in French or in English.', letters, list: all }),
    own('hasard', 'draw', { head: 'A word at random: do you still know it?', list: all.filter(x => x.back !== x.fr).map(x => [x.fr, x.means, x.en, x.back, x.v]) }),
    ...pages.map((list, i) => own(String(i + 1), 'guests', { head: `The false friends from ${span(list, x => x.fr).join(' to ')}.`, letters: span(list, x => x.fr), n: i, list })),
    ...turned.map((list, i) => own(`en-${i + 1}`, 'turned', { head: `From English to French, from ${span(list, x => x.en).join(' to ')}.`, letters: span(list, x => x.en), n: i, list: list.map(x => [x.en, x.back]) })),
    own('or', 'gold', { head: 'What the guests have written in the book.', rows: [
      ['theiere', t('Quelle soirée ! Je suis restée assise.', 'What an evening! I stayed in my chair.')],
      ['coq', t('Il me manque un bouton de gilet.', 'There’s a button missing on my waistcoat.')],
      ['citron', t('Les frites étaient formidables.', 'The chips were wonderful.')],
      ['zebre', t('Vos portes ne sont pas assez larges.', 'Your doors aren’t wide enough.')],
      ['renard', t('Je repars en voiture. Pas en car !', 'I’m going home by car. Not by coach!')],
      ['lune', t('Le jour se lève. Je me sauve !', 'The sun is coming up. I must run!')],
      ['hibou', t('J’ai oublié mon panier au vestiaire.', 'I left my basket in the cloakroom.')],
      ['carpe', t('Merci. Vous êtes de vrais amis.', 'Thank you. You are true friends.')],
    ] }),
    own('signer', 'sign', { head: 'The last line of the book is yours.' }),
  );
}
