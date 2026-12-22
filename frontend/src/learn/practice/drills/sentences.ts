// The sentence around a gap or a mistake, told again on the results page with the
// right words in **bold**.
import type { ClozeStep, HuntStep } from './types';

const OPEN = '«#';
const CLOSE = '#»';

/** What follows a word put in a gap: no space after an apostrophe (« n’ » + « ai »). */
export const afterWord = (word: string | undefined, next: string): string => (word && /[’']$/.test(word) ? next.replace(/^ /, '') : next);

function sentenceOf(text: string): string {
  const hit = text.split(/\n+|(?<=[.!?…])\s+/).find(s => s.includes(OPEN)) ?? text;
  return hit.replace(' | ', ' : ').replace(/\*\*/g, '').replace(OPEN, '**').replace(CLOSE, '**').trim();
}

export function sentenceWithGap(step: ClozeStep, at: number): string {
  let n = 0;
  return sentenceOf(step.text.replace(/___( ?)/g, (_, space: string) => {
    const i = n++;
    const word = step.gaps[i].a;
    return (i === at ? `${OPEN}${word}${CLOSE}` : word) + afterWord(word, space);
  }));
}

export function sentenceCorrected(step: HuntStep, at: number): string {
  let n = 0;
  return sentenceOf(step.text.replace(/\[\[(.*?)\]\]/g, () => {
    const i = n++;
    const right = step.errors[i].o[0];
    return i === at ? `${OPEN}${right}${CLOSE}` : right;
  }));
}

/** The four parts of an « error » question: [[A]] [[B]] [[C]] [[D]], with what stands between them. */
export function errorParts(fr: string): { part: string; k: number }[] {
  let k = 0;
  return fr.split(/(\[\[.*?\]\])/g).filter(Boolean).map(p => (p.startsWith('[[') ? { part: p.slice(2, -2), k: k++ } : { part: p, k: -1 }));
}
