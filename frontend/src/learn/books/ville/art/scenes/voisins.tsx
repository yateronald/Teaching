// Chapter 5: the twelve neighbours, for the game of the clues. 500 x 700.
import { C } from '../axo';
import { frameOf, man } from '../facade';
import { CAST } from '../people';
import { G } from '../solid';

const ROOMS = ['#cfe6f8', '#ffe9a8', '#fbd0c4', '#cfe9d3', '#e2d8f5'];
export const Voisins = () => G(...['ana', 'sam', 'lin', 'paul', 'awa', 'tom', 'nour', 'hugo', 'rosa', 'emil', 'jade', 'leon'].map((k, i) => {
  const x = 20 + (i % 4) * 122, y = 100 + Math.floor(i / 4) * 150;
  return frameOf(k, x, y, 94, 106, [C.sea, C.coral, C.leaf, C.wood][(i * 3) % 4], ROOMS[(i * 2) % 5], man({ look: CAST[k], x: x + 45, y: y + 232, high: 214, mood: i % 3 ? 'smile' : 'calm' }));
}));
