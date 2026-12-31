// The exercise of a list of words: its own examples, with the words taken out.
import type { Exercise } from '../../inside/types';
import type { WordList } from '../types';

const small = (s: string) => s[0].toLowerCase() + s.slice(1);
const taken = (example: string) => /\[([^\]]+)\]/.exec(example)![1];

export function bringBack(list: WordList): Exercise {
  const n = list.rows.length;
  return {
    id: list.id, kind: 'pick', title: 'Bring it back', how: 'Read the English, and choose the French that is missing.',
    cards: list.rows.map(([fr, en, example], i) => {
      const others = [list.rows[(i + 3) % n], list.rows[(i + 7) % n]].map(r => small(taken(r[2])));
      const ok = (i * 2 + 1) % 3;
      const options = [...others];
      options.splice(ok, 0, small(taken(example)));
      return { front: example.replace(/\[[^\]]+\]/, '___'), hint: en, options, ok, why: `**${fr}** ${en}.`.replace(/([.!?…])\.$/, '$1') };
    }),
  };
}
