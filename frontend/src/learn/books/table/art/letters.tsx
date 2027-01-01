// The letters of the book, painted with a flat brush, stroke by stroke, as on the shop signs and
// the faience of a port. Units: the line is at 0, a small letter is 50 high, a tall one 78.
import { brush, type Pt } from './pen';

/** Part of a round letter, in degrees: 0 is the right, 90 the bottom, 180 the left, 270 the top. */
const o = (x: number, y: number, rx: number, ry: number, from: number, to: number): Pt[] => {
  const n = Math.max(2, Math.round(Math.abs(to - from) / 24));
  return Array.from({ length: n + 1 }, (_, i) => { const t = ((from + ((to - from) * i) / n) * Math.PI) / 180; return [x + rx * Math.cos(t), y + ry * Math.sin(t)]; });
};
/** `s`: the strokes; `h`: the thin ones; `o`: the drops of paint: x, y, size. */
interface Glyph { w: number; s: Pt[][]; h?: Pt[][]; o?: [number, number, number][] }
const stem = (x: number, top = -46, end = 0): Pt[] => [[x, top], [x, end]];
/** A stem that leaves its foot towards the next letter. */
const foot = (x: number, top = -46): Pt[] => [[x, top], [x, -22], [x, -11], [x + 2.6, -3.6], [x + 8, -1.4], [x + 13.5, -5.5]];
const arch = (x: number, w: number): Pt[] => [[x, -28], [x + 5, -38], [x + w * 0.48, -46.5], [x + w * 0.8, -46.5], [x + w, -38], [x + w, -24]];
const G: Record<string, Glyph> = {
  a: { w: 52, s: [o(23, -24, 17.5, 23.5, -52, -300), foot(39)] },
  T: { w: 52, s: [[[5, -70], [16, -74], [30, -73.5], [44, -76], [51, -74]], [[29, -73], [27.5, -40], [27, -18], [26, 0]]] },
  ',': { w: 18, s: [[[8.5, -4], [9.5, 3], [7, 10], [1.5, 15]]], o: [[8, -5, 6.4]] },
  b: { w: 48, s: [[[10, -78], [10, -40], [10, -20], [12, -8], [18, -2], [25, -0.8]], o(25, -24, 16.5, 23.5, 90, -148)] },
  c: { w: 40, s: [o(23, -24, 17, 23.5, -60, -318)], o: [[32, -38, 6]] },
  d: { w: 52, s: [o(23, -24, 17.5, 23.5, -52, -300), foot(39, -78)] },
  e: { w: 43, s: [[[7, -25], [20, -26.5], [31, -29], [37, -33], [36, -41], [29.5, -46.5], [22, -47.5], [13.5, -43.5], [7.5, -34], [6, -23], [8.5, -11.5], [15, -3.2], [23, -0.8], [31, -3], [38, -9.5]]] },
  f: { w: 31, s: [[[29, -73], [23, -78], [16.5, -73], [14.5, -60], [14.5, -30], [14.5, 0]]], h: [[[4, -45], [27, -46]]], o: [[29, -70, 5.4]] },
  g: { w: 49, s: [o(23, -25, 17.5, 22.5, -52, -300), [[39, -46], [39, -15], [39, 4], [35.5, 15.5], [27, 21], [17, 20], [9, 15]]], o: [[9.5, 13, 5]] },
  h: { w: 53, s: [stem(10, -78), arch(10, 28), foot(38, -30)] },
  i: { w: 25, s: [foot(10)], o: [[10.5, -64, 7]] },
  j: { w: 24, s: [[[13, -46], [13, -10], [13, 6], [9, 17], [1, 20], [-5, 16]]], o: [[13.5, -64, 7]] },
  k: { w: 50, s: [stem(10, -78), [[19, -27], [29, -14], [36, -4], [43, -1.5], [48, -5]]], h: [[[10, -24], [24, -32], [35, -45]]], o: [[34, -43, 5]] },
  l: { w: 25, s: [foot(10, -78)] },
  m: { w: 80, s: [stem(10), arch(10, 26), stem(36, -30), arch(36, 27), foot(63, -30)] },
  n: { w: 53, s: [stem(10), arch(10, 28), foot(38, -30)] },
  o: { w: 47, s: [o(24, -24, 17.8, 23.6, -80, -445)] },
  p: { w: 49, s: [stem(10, -46, 25), [[10, -30], ...o(26, -24, 16.5, 23.5, 236, 440)]] },
  q: { w: 50, s: [o(23, -24, 17.5, 23.5, -52, -300), stem(39, -46, 25)] },
  r: { w: 38, s: [stem(10), [[10, -28], [15, -38], [22, -45], [29, -46]]], o: [[31.5, -41.5, 6.4]] },
  s: { w: 37, s: [[[30, -40], [26, -45.5], [19, -47.5], [11.5, -44.5], [8.5, -37.5], [11.5, -30], [19, -25], [27, -19.5], [30, -12], [26.5, -4.5], [18.5, -0.8], [10.5, -2.8], [6, -9]]], o: [[30.5, -37.5, 5], [6, -11, 5]] },
  t: { w: 34, s: [[[14, -64], [14, -30], [14, -12], [16.5, -4], [22, -1.4], [28, -5.5]]], h: [[[3, -45], [27, -46.5]]] },
  u: { w: 54, s: [[[10, -46], [10, -20], [12, -8], [18.5, -1.2], [26, -2.5], [34, -9.5], [40, -22]], foot(40)] },
  v: { w: 43, s: [[[5, -46], [12, -26], [21, -1]]], h: [[[21, -1], [30, -22], [37, -44]]], o: [[37, -42, 5]] },
  x: { w: 45, s: [[[6, -46], [22, -23], [39, -1]]], h: [[[38, -45], [22, -23], [5, -1]]] },
  y: { w: 47, s: [[[6, -46], [13, -26], [23, -3]]], h: [[[40, -46], [30, -20], [20, 6], [11, 18], [2, 19]]], o: [[2.5, 16.5, 5]] },
  z: { w: 45, s: [[[6, -40], [13, -46.5], [25, -42.5], [38, -47]], [[38, -47], [25, -25], [6, -2]], [[6, -2], [17, -6], [28, -0.5], [40, -5.5]]] },
  A: { w: 66, s: [[[33, -76], [45, -38], [57, 0]]], h: [[[33, -76], [19, -36], [6, 0]], [[16, -26], [50, -27.5]]] },
  C: { w: 60, s: [o(33, -38, 26, 37.5, -56, -314)], o: [[51, -62, 6.5]] },
  L: { w: 53, s: [[[12, -76], [12, -30], [12, -2]]], h: [[[12, -2], [30, -1.5], [43, -4], [48, -14]]] },
  '0': { w: 52, s: [o(26, -38, 19.5, 37, -80, -445)] },
  '1': { w: 32, s: [stem(20, -76)], h: [[[6, -60], [20, -76]]] },
  '2': { w: 47, s: [[[8, -60], [12, -71], [22, -76], [33, -72], [37, -60], [32, -44], [20, -25], [6, -3]], [[6, -3], [18, -5.5], [30, -1], [42, -6]]], o: [[9.5, -58, 6]] },
  '3': { w: 46, s: [[[8, -64], [14, -73], [24, -76], [34, -70], [35, -58], [29, -47], [19, -42.5]], [[19, -42.5], [31, -41], [39.5, -31], [38.5, -15], [30, -3], [18, -0.8], [8, -7], [6, -14]]], o: [[9, -61, 5.6], [7, -15, 5.6]] },
  '4': { w: 50, s: [stem(34, -48)], h: [[[27, -76], [16, -46], [5, -22]], [[5, -22], [45, -23.5]]] },
  '5': { w: 46, s: [[[11, -43], [20, -49], [32, -46], [39.5, -34], [38, -16], [30, -4], [18, -0.8], [8, -7], [6, -14]], [[13, -75], [24, -73], [38, -76]]], h: [[[13, -75], [11, -43]]], o: [[7, -15, 5.6]] },
  '6': { w: 48, s: [[[36, -73], [24, -66], [13, -50], [7, -30], [8, -14], [15, -3.5], [25, -0.8], [35, -6], [40, -19], [37, -33], [28, -41], [18, -39], [9, -28]]] },
  '7': { w: 43, s: [[[5, -72], [16, -76], [28, -72], [39, -76]], [[39, -76], [27, -44], [19, -20], [16, 0]]] },
  '8': { w: 47, s: [[[36, -63], [31, -73], [22, -76], [13, -71], [10.5, -60], [16, -49], [27, -41], [37, -31], [40, -18], [34, -6], [23, -0.8], [12, -4.5], [6.5, -16], [10, -29], [20, -39], [31, -48], [36, -63]]] },
  '9': { w: 48, s: [[[39, -48], [30, -37], [20, -35], [11, -42], [8, -57], [13, -70], [23, -76], [33, -73], [40, -62], [41, -46], [35, -26], [24, -10], [12, -2]]] },
  '’': { w: 18, s: [[[11, -74], [10, -65], [5, -57]]], o: [[10.5, -73, 6.6]] },
  '!': { w: 25, s: [[[14, -78], [13, -50], [12, -21]]], o: [[12, -4, 8]] },
  '?': { w: 41, s: [[[8, -62], [12, -72], [21, -76], [31, -72], [35, -61], [30, -49], [22, -39], [20, -28], [20, -21]]], o: [[9, -60, 5.6], [20, -4, 8]] },
  '-': { w: 30, s: [[[5, -24], [25, -26]]] },
  ' ': { w: 25, s: [] },
};
/** The accents, over a letter whose middle is at `x` and whose top is at `y`. */
const MARKS: Record<string, (x: number, y: number) => Pt[][]> = {
  '\u0300': (x, y) => [[[x - 9, y - 21], [x + 5, y - 10]]],
  '\u0301': (x, y) => [[[x + 9, y - 21], [x - 5, y - 10]]],
  '\u0302': (x, y) => [[[x - 11, y - 9], [x, y - 20], [x + 0.5, y - 20], [x + 11, y - 9]]],
  '\u0327': x => [[[x, 2], [x + 5, 8], [x + 1, 15], [x - 6, 15]]],
};
const MIDDLE: Record<string, number> = { a: 23, e: 22, i: 10, o: 23, u: 25, c: 23, A: 33 };

export interface Word { d: string; w: number }
/** A word, as one path. `a`, `b`: how wide and how thin the brush is; `lean`: how much the letters lean. */
export function painted(text: string, a = 13.5, b = 4.6, { space = 1, turn = 0.16, steps = 5, lean = 0.13 } = {}): Word {
  let x = 0, d = '';
  const put = (s: Pt[], q: number, r = a) => { d += brush(s.map(([u, v]) => [u + x - v * lean, v] as Pt), r, q, turn, s.length > 8 ? 3 : steps); };
  for (const c of text.replace(/[\u00a0\u202f]/g, ' ')) {
    const [base, ...marks] = c.normalize('NFD'), g = G[base];
    if (!g) continue;
    g.s.forEach(s => put(s, b));
    g.h?.forEach(s => put(s, b * 1.05, a * 0.5));
    if (!(marks.length && base === 'i')) g.o?.forEach(([u, v, r]) => { const k = (r * a) / 13.5; const e = (n: number) => Math.round(n * 10) / 10; d += `M${e(u + x - v * lean - k)} ${e(v)}a${e(k)} ${e(k * 0.92)} 0 1 1 ${e(2 * k)} 0a${e(k)} ${e(k * 0.92)} 0 1 1 ${e(-2 * k)} 0Z`; });
    marks.forEach(m => MARKS[m]?.(MIDDLE[base] ?? 22, base === base.toUpperCase() ? -76 : -49).forEach(s => put(s, b * 1.25, a * 0.72)));
    x += g.w * space;
  }
  return { d, w: x };
}
const cache = new Map<string, Word>();
const kept = (text: string, a?: number, b?: number, space?: number) => { const k = `${text}|${a}|${b}|${space}`; if (!cache.has(k)) cache.set(k, painted(text, a, b, { space })); return cache.get(k)!; };

/** Painted words inside a drawing: `size` is the height of a small letter. */
export function Paint({ text, x = 0, y = 0, size = 50, fill = 'currentColor', at = 'middle', a, b, space }: { text: string; x?: number; y?: number; size?: number; fill?: string; at?: 'start' | 'middle' | 'end'; a?: number; b?: number; space?: number }) {
  const { d, w } = kept(text, a, b, space), k = Math.round(size * 20) / 1000;
  return <path d={d} fill={fill} transform={`translate(${Math.round((x - (at === 'middle' ? (w * k) / 2 : at === 'end' ? w * k : 0)) * 10) / 10} ${y}) scale(${k})`} />;
}
/** Painted words on a page: as high as its line, read aloud as text. */
export function Painted({ text, className, a, b }: { text: string; className?: string; a?: number; b?: number }) {
  const { d, w } = kept(text, a, b);
  return <svg className={className} viewBox={`-4 -86 ${Math.round(w + 12)} 112`} role="img" aria-label={text} style={{ aspectRatio: `${Math.round(w + 12)} / 112` }}><path d={d} fill="currentColor" /></svg>;
}
