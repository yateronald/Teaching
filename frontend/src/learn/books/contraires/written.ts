// The texts that the reader writes in the book: one for each question of the last debate.
export const CUT = '\u001f';
const PAGE = 'tard-debat';
export const noteKey = (question: string) => `write:${PAGE}-${question}`;
/** For « Book progress »: what has been written, and how many words. */
export const textsIn = (notes: Record<string, string>) => ['0', '1', '2'].flatMap(q => {
  const words = (notes[noteKey(q)] ?? '').split(/[\s\u001f]+/).filter(Boolean).length;
  return words ? [{ key: noteKey(q), sheet: PAGE, title: 'Le pour et le contre', words }] : [];
});
