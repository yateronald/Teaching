// Lists the English texts inside a piece of content (a course, a reading text,
// a catalogue…), with the French each one goes with. The rules are those of the
// screens that show them: tx(), gloss() and the few places that read an English
// field directly (src/learn).
const isText = (s) => typeof s === 'string' && /\p{L}/u.test(s);

/** The French a gloss explains, as the screens pass it to gloss(). */
const wordOf = (o) => (typeof o.fr === 'string' ? o.fr
  : typeof o.text === 'string' ? o.text
  : Array.isArray(o.words) ? o.words.join(' ')
  : Array.isArray(o.options) && typeof o.options[0] === 'string' ? o.options[0]
  : typeof o.w === 'string' ? o.w : undefined);

/**
 * @param value any content
 * @param {(en: string, fr: string | undefined) => void} add
 * @param {{ same?: boolean }} opts `same`: keep the texts written alike in both languages (names of a catalogue)
 */
export function walk(value, add, { same = false } = {}) {
  const seen = new Set();
  const put = (en, fr) => {
    if (!isText(en)) return;
    // « Bonjour » / « Bonjour »: French content, not an English text.
    if (fr !== undefined && en.trim() === fr.trim() && !same) return;
    add(en.trim(), fr?.trim() || undefined);
  };
  const pairs = (list) => { for (const [fr, en] of list) if (typeof en === 'string') put(en, fr); else visit(en); };
  const visit = (x) => {
    if (!x || typeof x !== 'object' || seen.has(x)) return;
    seen.add(x);
    if (Array.isArray(x)) { x.forEach(visit); return; }
    if (typeof x.en === 'string' && typeof x.fr === 'string') { put(x.en, x.fr); return; }
    for (const [k, v] of Object.entries(x)) {
      if (k === 'slug') continue;
      if (k === 'tr' && typeof v === 'string') { put(v, wordOf(x)); continue; }
      if (k === 'qEn' && typeof v === 'string') { put(v, x.q); continue; }
      if (k === 'translation' && typeof v === 'string') { put(v, undefined); continue; }
      if (k === 'vocab' && Array.isArray(v)) { pairs(v); continue; }
      // The sentences of a reading text: [French, English].
      if (k === 's' && Array.isArray(v) && Array.isArray(v[0]) && v[0].length === 2 && typeof v[0][1] === 'string') { pairs(v); continue; }
      visit(v);
    }
  };
  visit(value);
}
