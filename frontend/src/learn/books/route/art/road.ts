// A road in perspective, worked out and not guessed: every strip of paint, every tree and
// every sign beside it is at its place on the ground.
import { n } from './ink';

/** `x y`: the point on the horizon where a straight road ends. `w h`: half its width, and how far under the horizon it is, at the foot of the picture (z = 1). */
export interface Lay { x: number; y: number; w: number; h: number; /** How far it turns (to the right) and falls, at the depth z. */ bend?: (z: number) => number; fall?: (z: number) => number }
/** The place of a thing beside the road (u = 1: its edge) at the depth z: x, y, and its size. */
export const spot = (l: Lay, z: number, u: number): [number, number, number] => [l.x + (u * l.w + (l.bend?.(z) ?? 0)) / z, l.y + (l.h + (l.fall?.(z) ?? 0)) / z, 1 / z];
/** A strip of the ground, from u0 to u1, between two depths. */
export function strip(l: Lay, u0: number, u1: number, z0 = 1, z1 = 40, steps = 26) {
  const at = (u: number, i: number) => { const z = 1 / (1 / z0 + (1 / z1 - 1 / z0) * (i / steps)), [x, y] = spot(l, z, u); return `${n(x)} ${n(y)}`; };
  const list = Array.from({ length: steps + 1 }, (_, i) => i);
  return `M${list.map(i => at(u0, i)).join('L')}L${list.map(i => at(u1, steps - i)).join('L')}Z`;
}
/** A broken line: a dash of `len` every `gap`. */
export const dashes = (l: Lay, u = 0, { from = 1, to = 14, gap = 0.9, len = 0.5, half = 0.022 } = {}) => {
  let d = '';
  for (let z = from; z < to; z += gap) d += strip(l, u - half, u + half, z, Math.min(z + len, to), 3);
  return d;
};
/** A point above the ground: at the depth z, u across, h up (in the units of the foot of the picture). */
export const pt = (l: Lay, z: number, u: number, h = 0): [number, number] => { const [x, y, s] = spot(l, z, u); return [x, y - h * s]; };
const quad = (p: [number, number][]) => `M${p.map(([x, y]) => `${n(x)} ${n(y)}`).join('L')}Z`;
/** A wall that goes away beside the road, from the depth z0 to z1, h0 to h1 high. */
export const wall = (l: Lay, u: number, z0: number, z1: number, h0: number, h1: number) => quad([pt(l, z0, u, h0), pt(l, z0, u, h1), pt(l, z1, u, h1), pt(l, z1, u, h0)]);
/** A wall that faces us, at the depth z. */
export const front = (l: Lay, z: number, u0: number, u1: number, h0: number, h1: number) => quad([pt(l, z, u0, h0), pt(l, z, u0, h1), pt(l, z, u1, h1), pt(l, z, u1, h0)]);
/** Openings in a wall that goes away: `cols` along it, one row for each [bottom, top]. */
export const holes = (l: Lay, u: number, z0: number, z1: number, cols: number, rows: [number, number][], fill = 0.5) => rows.map(([a, b]) => Array.from({ length: cols }, (_, i) => { const w = (z1 - z0) / cols, z = z0 + (i + (1 - fill) / 2) * w; return wall(l, u, z, z + w * fill, a, b); }).join('')).join('');
