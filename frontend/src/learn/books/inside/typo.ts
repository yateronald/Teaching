/** The spaces and apostrophes of a printed page: ’, the thin fixed space before ? ! : ; », and an ending such as « -ons » never cut after its hyphen. */
export const typo = (s: string) => s
  .replace(/'/g, '’')
  .replace(/ ([?!:;»…])/g, '\u202f$1')
  .replace(/« /g, '«\u202f')
  .replace(/(^|[\s*(])-(?=\p{L})/gu, '$1-\u2060');

/** The end of a text that holds to the word after it: « j’ », « n’ », « l’ ». */
export const lead = (s: string) => /[^\s]*['’]$/.exec(s)?.[0] ?? '';

/** Two spellings of the same answer: case, apostrophes, spaces. */
export const plain = (s: string) => s.trim().toLowerCase().replace(/[’`´]/g, "'").replace(/\s+/g, ' ').replace(/[.!?]+$/, '').trim();
/** The same without accents: « almost », when only an accent is missing. */
export const bare = (s: string) => plain(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '');
