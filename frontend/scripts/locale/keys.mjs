// Keys of the Hindi and Punjabi dictionaries: the same as src/locale/core.ts.
export const SHORT = 40;
export const SEP = '\u0001';

export function keyOf(text) {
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

/** The key of a unit: short texts are told apart by the French beside them. */
export const unitKey = (en, fr) => {
  const e = en.trim();
  return fr && e.length <= SHORT ? keyOf(e + SEP + fr.trim()) : keyOf(e);
};
