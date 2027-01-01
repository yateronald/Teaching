// What rolls and what stands in a street. Metres; everything that rolls goes along x, and shows
// its side (the plane f) and one end.
import type { ReactNode } from 'react';
import { C, INK, type P2, type View } from './axo';
import { man, type Who } from './facade';
import { box, disc, G, line, mark, O, pushed, put, R, rod, RR, shade, tube, turned } from './solid';

/** Somebody who stands on the ground of a view. */
export const folk = (v: View, x: number, y: number, who: Who, high = 1.68, k?: string) => { const [a, b] = v.p(x, y); return <g key={k}><path className="s" d={`M${a - 0.2 * v.s} ${b}a${0.34 * v.s} ${0.13 * v.s} 0 1 0 ${0.9 * v.s} ${-0.04 * v.s}a${0.34 * v.s} ${0.13 * v.s} 0 1 0 ${-0.9 * v.s} ${0.04 * v.s}z`} />{man({ ...who, x: a, y: b, high: high * v.s * v.ce * 1.12 })}</g>; };
export const wheel = (v: View, x: number, y: number, r = 0.31) => G(disc(v, x, y - 0.18, r, r, 0.18, INK), put(v, 'f', [x, y, r], O(0, 0, r * 52), '#ffffff'), put(v, 'f', [x, y, r], O(0, 0, r * 16), C.stone));
const turnX = (pts: P2[], w: number, flip: boolean): P2[] => (flip ? pts.map(([a, b]): P2 => [w - a, b]).reverse() : pts);
/** x goes to the right; `flip`: it drives to the left. A small drawing on its side, turned with it. */
const sideOn = (w: number, flip: boolean) => (d: string) => (flip ? d.replace(/(-?[\d.]+)[ ,]+(-?[\d.]+)/g, (_, a: string, b: string) => `${w * 100 - +a} ${b}`) : d);
interface Roll { flip?: boolean; c?: string; on?: ReactNode }
export function car(v: View, x: number, y: number, { flip = false, c = C.coral, on }: Roll = {}) {
  const L = 3.9, W = 1.7, Y = y + W, q = sideOn(L, flip), body: P2[] = [[0, 0.3], [L, 0.3], [L, 0.72], [3.72, 0.9], [0.1, 0.92], [0, 0.8]], top: P2[] = [[0.35, 0.9], [2.95, 0.9], [2.4, 1.44], [0.95, 1.44]];
  const sh = (p: P2[]) => turnX(p, L, flip).map(([a, b]): P2 => [x + a, b]);
  return G(shade(v, x, y, 0, L, W, 0.8), pushed(v, 'y', sh(body), y, Y, c), pushed(v, 'y', sh(top), y + 0.12, Y - 0.12, c, { sides: flip ? { 3: '#a9dcf0', 1: '#a9dcf0' } : { 1: '#a9dcf0', 3: '#a9dcf0' } }),
    put(v, 'f', [x, Y - 0.12, 1.44], q('M106 8L160 8L160 48L66 48Z'), '#a9dcf0'), put(v, 'f', [x, Y - 0.12, 1.44], q('M170 8L234 8L272 48L170 48Z'), '#a9dcf0'), mark(v, 'f', [x, Y, 0.92], q('M165 0L165 50M176 14L192 14M60 14L76 14')),
    put(v, 'r', [x + L, Y - 0.2, 0.72], R(0, 0, 30, 14), flip ? C.coral : C.sun), put(v, 'r', [x + L, y + 0.5, 0.72], R(0, 0, 30, 14), flip ? C.coral : C.sun), put(v, 'r', [x + L, Y - 0.62, 0.62], R(0, 0, 46, 14), '#ffffff'), wheel(v, x + 0.78, Y), wheel(v, x + 3.08, Y), on);
}
export const taxi = (v: View, x: number, y: number, flip = false) => car(v, x, y, { flip, c: C.sun, on: G(box(v, x + 1.4, y + 0.6, 1.44, 0.7, 0.34, 0.24, '#ffffff'), <text transform={v.matrix('f', [x + 1.75, y + 0.94, 1.5])} fontSize="20" textAnchor="middle" className="mv-paint" fill={INK}>TAXI</text>, put(v, 'f', [x, y + 1.7, 0.78], Array.from({ length: 12 }, (_, i) => R(80 + i * 16, i % 2 ? 8 : 0, 8, 8)).join(''), INK)) });
export function bus(v: View, x: number, y: number, { flip = false, c = C.leaf, on }: Roll = {}) {
  const L = 7.8, W = 2.2, Y = y + W, q = sideOn(L, flip);
  return G(shade(v, x, y, 0, L, W, 1.5), box(v, x, y, 0.3, L, W, 2.35, c), put(v, 'f', [x, Y, 2.65], R(0, 34, 780, 88), '#ffffff'), put(v, 'f', [x, Y, 2.65], [0, 1, 2, 3, 4].map(i => q(R(28 + i * 116, 40, 104, 74))).join(''), '#a9dcf0'), put(v, 'f', [x, Y, 2.55], q(R(626, 30, 122, 196)), '#a9dcf0'), mark(v, 'f', [x, Y, 2.55], q('M687 30L687 226'), 1.1), put(v, 'f', [x, Y, 1.2], q(R(0, 10, 616, 12)), C.sun),
    put(v, 'r', [x + L, Y - 0.12, 2.5], R(0, 6, 196, 104), '#a9dcf0'), put(v, 'r', [x + L, Y - 0.2, 0.86], R(0, 0, 34, 18), flip ? C.coral : C.sun), put(v, 'r', [x + L, y + 0.55, 0.86], R(0, 0, 34, 18), flip ? C.coral : C.sun), wheel(v, x + (flip ? 2.3 : 1.4), Y, 0.4), wheel(v, x + (flip ? 6.4 : 5.5), Y, 0.4), on);
}
export function truck(v: View, x: number, y: number, { flip = false, c = C.sea, on }: Roll = {}) {
  const W = 2.1, Y = y + W, cab = flip ? x : x + 4.6, load = flip ? x + 1.7 : x, q = sideOn(1.6, flip);
  const a = G(box(v, cab, y + 0.05, 0.35, 1.6, W - 0.1, 1.75, c), put(v, 'f', [cab, Y - 0.05, 2.1], q('M54 16L136 16L154 76L54 76Z'), '#a9dcf0'), !flip && put(v, 'r', [cab + 1.6, Y - 0.15, 2.1], R(0, 12, 176, 66), '#a9dcf0'), mark(v, 'f', [cab, Y - 0.05, 2.1], q('M46 10L46 168M60 92L76 92'))), b = box(v, load, y, 0.55, 4.5, W, 2.4, '#ffffff');
  return G(shade(v, x, y, 0, 6.2, W, 1.5), box(v, x + 0.1, y + 0.1, 0.3, 6, W - 0.2, 0.26, INK), flip ? G(a, b) : G(b, a), on, wheel(v, x + 0.95, Y, 0.38), wheel(v, x + (flip ? 3.4 : 2.9), Y, 0.38), wheel(v, x + 5.2, Y, 0.38));
}
/** Drawn flat, in the plane of the street. `u`: in centimetres. */
export function moto(v: View, x: number, y: number, c: string = C.coral, who?: Who) {
  const at = (z = 0) => [x, y, z] as [number, number, number];
  const [a, b] = v.p(x + 0.92, y, 0.52);
  return G(shade(v, x, y - 0.2, 0, 1.9, 0.4, 0.5), wheel(v, x + 0.3, y, 0.3), wheel(v, x + 1.62, y, 0.3), put(v, 'f', at(1), 'M22 40L60 20L104 26L128 14L152 22L140 52L112 76L62 78L44 60Z', c), put(v, 'f', at(1), 'M18 34L66 14L100 22L98 32L30 44Z', INK), rod(v, [x + 1.62, y, 0.3], [x + 1.42, y, 1.02], 0.06, C.stone), rod(v, [x + 1.42, y, 1.02], [x + 1.28, y, 1.06], 0.06, INK), who && man({ ...who, x: a, y: b + v.s * 0.6, high: v.s * 1.72, pose: { n: [4, -80], h: [-6, -49], l: [[10, -36], [4, -14]], m: [[14, -36], [9, -12]], a: [[12, -66], [24, -60]], b: [[14, -66], [26, -60]], ha: 'fist', hb: 'fist', ...who.pose } }));
}
export function scooter(v: View, x: number, y: number, c: string = C.leaf, flip = false) {
  const k = flip ? -1 : 1;
  return G(shade(v, x - (flip ? 1 : 0), y - 0.1, 0, 1, 0.2, 0.2), wheel(v, x + 0.06 * k, y, 0.11), wheel(v, x + 0.94 * k, y, 0.11), rod(v, [x, y, 0.16], [x + 0.82 * k, y, 0.16], 0.07, c), rod(v, [x + 0.94 * k, y, 0.14], [x + 0.8 * k, y, 1.02], 0.05, C.stone), rod(v, [x + 0.8 * k, y - 0.18, 1.04], [x + 0.8 * k, y + 0.18, 1.04], 0.05, INK));
}
/** The three lights. */
export const lights = (v: View, x: number, y: number, lit = 0) => G(tube(v, x, y, 0, 0.07, 1.9, C.deep), box(v, x - 0.19, y - 0.14, 1.8, 0.38, 0.28, 1.02, INK), ...[C.coral, C.sun, C.leaf].map((c, i) => <g key={i}>{put(v, 'f', [x, y + 0.14, 2.64 - i * 0.32], O(0, 0, 12.5), i === lit ? c : '#8f9ab5')}</g>));
/** A road sign: round, with its drawing. */
export const sign = (v: View, x: number, y: number, c: string, draw: string, paint = '#ffffff', h = 2.1, square = false) => G(tube(v, x, y, 0, 0.05, h - 0.2, C.stone), put(v, 'f', [x, y + 0.06, h], square ? RR(-34, -34, 68, 68, 8) : O(0, 0, 36), '#ffffff'), put(v, 'f', [x, y + 0.06, h], square ? RR(-30, -30, 60, 60, 6) : O(0, 0, 31), c), put(v, 'f', [x, y + 0.06, h], draw, paint, ' n'));
export const kiosk = (v: View, x: number, y: number, on?: ReactNode) => G(shade(v, x, y, 0, 2, 1.7, 1.4), box(v, x, y, 0, 2, 1.7, 2.1, C.leaf), put(v, 'f', [x, y + 1.7, 1.95], R(16, 0, 168, 104), '#fff1c9'), put(v, 'f', [x, y + 1.7, 0.86], R(6, 0, 188, 10), C.wood), on, box(v, x - 0.2, y - 0.2, 2.1, 2.4, 2.1, 0.16, C.deep), turned(v, x + 1, y + 0.85, 2.26, [[1, 0], [0.9, 0.24], [0.5, 0.52], [0.1, 0.62], [0.05, 0.9]], C.leaf, { soft: true }));
/** White lines on the ground, one beside the other. */
export const zebra = (v: View, x: number, y: number, w: number, d: number, n: number) => <path d={Array.from({ length: n }, (_, i) => v.poly([[x, y + (d * i) / n, 0], [x + w, y + (d * i) / n, 0], [x + w, y + (d * (i + 0.55)) / n, 0], [x, y + (d * (i + 0.55)) / n, 0]])).join('')} className="t" fill="#ffffff" />;
export const slab = (v: View, x: number, y: number, w: number, d: number, c: string, z = 0) => <path d={v.poly([[x, y, z], [x + w, y, z], [x + w, y + d, z], [x, y + d, z]])} className="t" fill={c} />;
export { line };
