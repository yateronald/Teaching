// A model answer turned into an exercise: the phrases printed in bold go out of
// the text, and the reader puts them back.
import type { Pair } from '../../inside/types';

/** What stays printed: a verb of the scenery is not a linking word, and one short word alone gives nothing to think about. */
const STAYS = /^(et|donc|c’est|mais|juste|\S*(ait|aient)|j’avais)$/i;

export function gapsOf(paras: Pair[][]): { text: string[]; en: string[] } {
  const en: string[] = [];
  const text = paras.map(p => p.map(([fr, translated]) => fr.replace(/\*\*([^*]+)\*\*/g, (_, phrase: string) => {
    if (STAYS.test(phrase)) return phrase;
    en.push(translated);
    // The comma or the full stop stays on the page.
    const [, words, end] = /^(.*?)([,.]?)$/.exec(phrase)!;
    return `[${words}]${end}`;
  })).join(' '));
  return { text, en };
}

/** The same in two halves when there are many gaps: each half has its own words to choose from. */
export function halves(paras: Pair[][], most = 8) {
  const all = gapsOf(paras);
  if (all.en.length <= most || paras.length < 2) return [all];
  const count = (k: number) => gapsOf(paras.slice(0, k)).en.length;
  let cut = 1;
  for (let k = 1; k < paras.length; k++) if (Math.abs(count(k) - all.en.length / 2) < Math.abs(count(cut) - all.en.length / 2)) cut = k;
  return [gapsOf(paras.slice(0, cut)), gapsOf(paras.slice(cut))];
}
