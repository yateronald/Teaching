// The furniture of a house, thing by thing. Each one stands on its back left corner (x, y, z), in
// metres, and turns its front to the reader.
import { C, hull, path, seeded, type P2, type P3, type View } from './axo';
import { box, disc, dome, face, flat, G, line, mark, O, put, pushed, R, rod, RR, shade, tube, turned, blot } from './solid';

type Draw = (v: View, x: number, y: number, z: number, c?: string) => React.ReactNode;
const SPINES = [C.coral, C.sea, C.sun, C.leaf, C.cream, C.lilac, C.deep, C.rose, C.sand, C.brick];
/** A row of books between two points of a shelf, seen from the front. */
export function books(v: View, x: number, y: number, z: number, w: number, h: number, seed: number) {
  const rnd = seeded(seed), out: React.ReactNode[] = [];
  for (let u = 0; u < w * 100 - 3;) {
    const t = 3 + rnd() * 3.4, tall = h * 100 * (0.66 + rnd() * 0.3), c = SPINES[Math.floor(rnd() * SPINES.length)];
    if (rnd() < 0.09) { u += 7; continue; }
    if (u + t > w * 100) break;
    out.push(put(v, 'f', [x, y, z], R(u, -tall, t, tall), c), mark(v, 'f', [x, y, z], `M${u} ${-tall * 0.84}L${u + t} ${-tall * 0.84}M${u} ${-tall * 0.16}L${u + t} ${-tall * 0.16}`));
    u += t;
  }
  return G(...out);
}
/** A cushion that lies flat. */
export function cushion(v: View, x: number, y: number, z: number, w: number, d: number, h: number, c: string) {
  const ring = (k: number): P2[] => Array.from({ length: 24 }, (_, i): P2 => { const a = (i / 24) * 2 * Math.PI, e = (t: number) => Math.sign(t) * Math.abs(t) ** 0.42; return [x + w / 2 + (w / 2 - k) * e(Math.cos(a)), y + d / 2 + (d / 2 - k) * e(Math.sin(a))]; });
  const low = ring(0.02).map(([i, q]) => v.p(i, q, z + h * 0.2)), mid = ring(0).map(([i, q]) => v.p(i, q, z + h * 0.55)), top = ring(Math.min(w, d) * 0.1);
  return G(face(path(hull([...low, ...mid])), 'r', c), face(path(hull([...mid, ...top.map(([i, q]) => v.p(i, q, z + h))])), 'f', c), flat(path(top.map(([i, q]) => v.p(i, q, z + h * 0.98))), c, 't'));
}
/** A cushion that leans against something, seen from the front: its foot, its width and its height. */
export const squab = (v: View, x: number, y: number, z: number, w: number, h: number, c: string, deco = '') => { const W = w * 100, H = h * 100; return G(put(v, 'f', [x, y, z], `M2 -2Q${W * 0.5} 2 ${W - 2} -2Q${W - 5} ${-H * 0.5} ${W} ${-H}Q${W * 0.5} ${-H + 5} 0 ${-H}Q5 ${-H * 0.5} 2 -2Z`, c), deco && mark(v, 'f', [x, y, z], deco)); };

/* ── The bedroom ──────────────────────────────────────────────────────────── */

export interface BedLook { w?: number; d?: number; c?: string; sheet?: string; frame?: string; /** The bed is made. */ made?: boolean }
/** The head of the bed is on the left. */
export function bedFrame(v: View, x: number, y: number, z: number, { w = 2.05, d = 1.4, frame = C.wood }: BedLook = {}) {
  return G(shade(v, x, y, z, w, d, 0.5), box(v, x, y + 0.02, z, 0.09, d - 0.04, 1.02, frame), put(v, 'r', [x + 0.09, y + d - 0.12, z + 0.94], RR(0, 0, d * 100 - 24, 34, 6), frame),
    box(v, x + 0.14, y + d - 0.12, z, 0.08, 0.08, 0.13, frame), box(v, x + w - 0.16, y + d - 0.12, z, 0.08, 0.08, 0.13, frame), box(v, x + 0.09, y, z + 0.12, w - 0.09, d, 0.2, frame));
}
export const mattress = (v: View, x: number, y: number, z: number, { w = 2.05, d = 1.4, sheet = '#ffffff' }: BedLook = {}) => G(
  box(v, x + 0.1, y + 0.03, z + 0.32, w - 0.14, d - 0.06, 0.2, sheet), mark(v, 'f', [x + 0.1, y + d - 0.03, z + 0.42], `M0 0L${(w - 0.14) * 100} 0`));
export function duvet(v: View, x: number, y: number, z: number, { w = 2.05, d = 1.4, c = C.coral, made = true }: BedLook = {}) {
  const x0 = x + (made ? 0.62 : 0.86), W = (x + w + 0.02 - x0) * 100, D = d * 100 + 6, top = z + 0.63;
  const hem = `M0 0L${W} 0L${W} 36Q${W * 0.93} 41 ${W * 0.86} 37T${W * 0.7} 38T${W * 0.52} 37T${W * 0.34} 39T${W * 0.16} 37T0 38Z`;
  return G(
    put(v, 'r', [x + w + 0.02, y + d + 0.03, top], `M0 0L${D} 0L${D} 34Q${D * 0.8} 39 ${D * 0.6} 35T${D * 0.3} 36T0 36Z`, c), put(v, 'f', [x0, y + d + 0.03, top], hem, c),
    face(v.on('g', [x0, y - 0.03, top], `M0 0L${W} 0L${W} ${D}L0 ${D}Q-5 ${D * 0.75} -1 ${D * 0.5}T0 0Z`), 't', c),
    mark(v, 'g', [x0, y - 0.03, top], [0.25, 0.5, 0.75].map(t => `M${W * t} 0Q${W * t + 3} ${D / 2} ${W * t} ${D}`).join('') + [0.33, 0.66].map(t => `M0 ${D * t}Q${W / 2} ${D * t + 4} ${W} ${D * t}`).join('')),
    mark(v, 'f', [x0, y + d + 0.03, top], `M${W * 0.2} 6Q${W * 0.19} 22 ${W * 0.22} 34M${W * 0.47} 4Q${W * 0.49} 20 ${W * 0.46} 34M${W * 0.76} 8Q${W * 0.74} 24 ${W * 0.77} 33`),
    // The sheet folded over it
    put(v, 'g', [x0 - 0.02, y - 0.03, top + 0.01], `M0 0L20 0Q23 ${D / 2} 20 ${D}L0 ${D}Q-4 ${D / 2} 0 0Z`, '#ffffff'), put(v, 'f', [x0 - 0.02, y + d + 0.03, top + 0.01], 'M0 0L20 0L19 30Q9 34 1 31Z', '#ffffff'));
}
export const pillow = (v: View, x: number, y: number, z: number, c = '#ffffff') => cushion(v, x, y, z, 0.42, 0.6, 0.16, c);

export function clockAlarm(v: View, x: number, y: number, z: number, c: string = C.coral) {
  const r = 0.085, Z = z + 0.13;
  return G(rod(v, [x - 0.05, y, z], [x - 0.03, y, z + 0.06], 0.014, C.stone), rod(v, [x + 0.05, y, z], [x + 0.03, y, z + 0.06], 0.014, C.stone), rod(v, [x, y, Z + 0.08], [x, y, Z + 0.15], 0.01, C.stone),
    put(v, 'f', [x - 0.055, y, Z + 0.105], 'M-4 1Q-3.6 -5 2 -5.4Q4.4 -4 4.4 -1Z', C.sun), put(v, 'f', [x + 0.055, y, Z + 0.105], 'M4 1Q3.6 -5 -2 -5.4Q-4.4 -4 -4.4 -1Z', C.sun),
    disc(v, x, y - 0.02, Z, r, 0.06, c), put(v, 'f', [x, y + 0.04, Z], O(0, 0, 6.4), '#ffffff'), mark(v, 'f', [x, y + 0.04, Z], 'M0 0L0 -4.6M0 0L2.6 1.8M0 -6L0 -5.4M6 0L5.4 0M0 6L0 5.4M-6 0L-5.4 0', 0.9));
}
/** A lamp for a table; `on`: its shade. */
export const lampSmall: Draw = (v, x, y, z, c = C.sun) => G(blot(v, x, y, z, 0.07, 0.2), turned(v, x, y, z, [[0.07, 0], [0.085, 0.05], [0.05, 0.13], [0.018, 0.19], [0.018, 0.24]], C.sea, { soft: true }), turned(v, x, y, z + 0.2, [[0.15, 0], [0.085, 0.2]], c), mark(v, 'f', [x, y, z + 0.22], 'M-14 1Q0 6 14 1'));
export const lampFloor: Draw = (v, x, y, z, c = C.sun) => G(blot(v, x, y, z, 0.16, 0.5), tube(v, x, y, z, 0.15, 0.03, C.sea), rod(v, [x, y, z + 0.03], [x, y, z + 1.42], 0.025, C.sea), turned(v, x, y, z + 1.34, [[0.23, 0], [0.14, 0.32]], c));
export const lampHang: Draw = (v, x, y, z, c = C.sun) => G(rod(v, [x, y, z], [x, y, z - 0.42], 0.008, C.ink), turned(v, x, y, z - 0.68, [[0.22, 0], [0.2, 0.08], [0.06, 0.24], [0.03, 0.28]], c, { soft: true }));

export function nightTable(v: View, x: number, y: number, z: number, c: string = C.wood) {
  return G(shade(v, x, y, z, 0.46, 0.4, 0.5), box(v, x, y, z + 0.12, 0.46, 0.4, 0.4, c), rod(v, [x + 0.04, y + 0.38, z], [x + 0.04, y + 0.38, z + 0.12], 0.03, c), rod(v, [x + 0.42, y + 0.38, z], [x + 0.42, y + 0.38, z + 0.12], 0.03, c),
    mark(v, 'f', [x, y + 0.4, z + 0.52], `${R(4, 5, 38, 13)}${R(4, 21, 38, 15)}`), put(v, 'f', [x + 0.23, y + 0.4, z + 0.41], O(0, 0, 2.2), C.sun), put(v, 'f', [x + 0.23, y + 0.4, z + 0.24], O(0, 0, 2.2), C.sun));
}
export function chest(v: View, x: number, y: number, z: number, c: string = C.sea, open = false) {
  const w = 1.1, h = 0.86, d = 0.46;
  return G(shade(v, x, y, z, w, d, h), box(v, x + 0.03, y + d - 0.1, z, 0.07, 0.07, 0.08, c), box(v, x + w - 0.1, y + d - 0.1, z, 0.07, 0.07, 0.08, c), box(v, x, y, z + 0.08, w, d, h - 0.08, c),
    ...[0, 1, 2].flatMap(i => { const Z = z + h - 0.05 - i * 0.25, pull = open && i === 0 ? 0.2 : 0; return [
      pull ? G(box(v, x + 0.05, y + d, Z - 0.21, w - 0.1, pull, 0.2, c, { t: '#ffffff' }), put(v, 'g', [x + 0.08, y + d, Z], 'M2 2L40 0L44 14L4 15ZM50 1L90 3L88 15L52 14Z', C.rose)) : mark(v, 'f', [x, y + d, Z], R(5, 1, w * 100 - 10, 21), 0.85),
      ...[0.28, 0.82].map(u => put(v, 'f', [x + u, y + d + pull, Z - 0.115], O(0, 0, 2.4), C.sun))]; }));
}
/** On a wall that faces the reader. */
export function windowIn(v: View, x: number, y: number, z: number, w: number, h: number, { sky = C.sky, frame = '#ffffff', view: seen }: { sky?: string; frame?: string; view?: React.ReactNode } = {}) {
  const W = w * 100, H = h * 100;
  return G(put(v, 'f', [x, y, z + h], R(-6, -6, W + 12, H + 12), frame), put(v, 'f', [x, y, z + h], R(0, 0, W, H), sky), seen, put(v, 'f', [x, y, z + h], `${R(0, 0, W, H)}M4 4L4 ${H - 4}L${W / 2 - 2} ${H - 4}L${W / 2 - 2} 4ZM${W / 2 + 2} 4L${W / 2 + 2} ${H - 4}L${W - 4} ${H - 4}L${W - 4} 4Z`, frame), mark(v, 'f', [x, y, z + h], `M4 ${H * 0.36}L${W / 2 - 2} ${H * 0.36}M${W / 2 + 2} ${H * 0.36}L${W - 4} ${H * 0.36}`, 1), box(v, x - 0.09, y, z - 0.1, w + 0.18, 0.1, 0.05, frame));
}
/** Two halves of a curtain on their rail. `open`: 0 to 1. */
export function curtains(v: View, x: number, y: number, z: number, w: number, h: number, c: string = C.coral, open = 0.62) {
  const W = w * 100, H = h * 100, half = (W / 2 + 14) * (1 - open * 0.72);
  const one = (u: number, dir: 1 | -1) => { const n = 5, k = half / n; let d = `M${u} 0L${u + dir * half} 0`; d += `Q${u + dir * (half + 4)} ${H * 0.5} ${u + dir * half} ${H}`; for (let i = n; i > 0; i--) d += `Q${u + dir * (i - 0.5) * k} ${H + (i % 2 ? 5 : -1)} ${u + dir * (i - 1) * k} ${H}`; return [`${d}Z`, Array.from({ length: n - 1 }, (_, i) => `M${u + dir * (i + 1) * k} 3Q${u + dir * ((i + 1) * k + 2)} ${H * 0.5} ${u + dir * (i + 1) * k} ${H - 2}`).join('')]; };
  const a = one(-14, 1), b = one(W + 14, -1), at: P3 = [x, y + 0.06, z + h];
  return G(rod(v, [x - 0.24, y + 0.06, z + h + 0.04], [x + w + 0.24, y + 0.06, z + h + 0.04], 0.03, C.oak), put(v, 'f', at, a[0], c), mark(v, 'f', at, a[1]), put(v, 'f', at, b[0], c), mark(v, 'f', at, b[1]));
}
export function rug(v: View, x: number, y: number, z: number, w: number, d: number, c: string = C.sea, c2: string = C.sand) {
  const W = w * 100, D = d * 100, zig = (y0: number) => { let s = `M12 ${y0}`; const n = Math.max(4, Math.round(W / 16)); for (let i = 1; i <= n; i++) s += `L${12 + ((W - 24) * i) / n} ${y0 + (i % 2 ? 7 : 0)}`; return s; };
  let fringe = ''; for (let i = 0; i <= D / 5; i++) fringe += `M0 ${i * 5}L-5 ${i * 5 + 1}M${W} ${i * 5}L${W + 5} ${i * 5 + 1}`;
  return G(mark(v, 'g', [x, y, z], fringe), put(v, 'g', [x, y, z + 0.01], R(0, 0, W, D), c), put(v, 'g', [x, y, z + 0.01], R(8, 8, W - 16, D - 16), c2), put(v, 'g', [x, y, z + 0.01], `M${W / 2} 14L${W * 0.72} ${D / 2}L${W / 2} ${D - 14}L${W * 0.28} ${D / 2}Z`, c), put(v, 'g', [x, y, z + 0.01], `M${W / 2} ${D * 0.3}L${W * 0.6} ${D / 2}L${W / 2} ${D * 0.7}L${W * 0.4} ${D / 2}Z`, C.sun), mark(v, 'g', [x, y, z + 0.01], zig(12) + zig(D - 19)));
}
export const rugRound: Draw = (v, x, y, z, c = C.sun) => G(put(v, 'g', [x, y, z + 0.01], O(0, 0, 80), c), put(v, 'g', [x, y, z + 0.01], O(0, 0, 60), '#ffffff'), put(v, 'g', [x, y, z + 0.01], O(0, 0, 42), c), put(v, 'g', [x, y, z + 0.01], O(0, 0, 20), '#ffffff'));
export function slippers(v: View, x: number, y: number, z: number, c: string = C.lilac) {
  const one = (u: number, k: number) => G(put(v, 'g', [x + u, y + k, z + 0.02], 'M2 6Q0 0 8 0L20 1Q30 2 30 6Q30 11 20 11L8 12Q0 12 2 6Z', c), put(v, 'g', [x + u + 0.13, y + k, z + 0.05], 'M0 0Q8 -3 15 1Q18 6 14 9Q7 13 0 11Q4 6 0 0Z', c));
  return G(one(0, 0), one(0.05, 0.17));
}
export function mirrorOval(v: View, x: number, y: number, z: number, c: string = C.sun) { return G(put(v, 'f', [x, y, z], O(0, 0, 25, 34), c), put(v, 'f', [x, y, z], O(0, 0, 20, 29), '#e4f3fa'), mark(v, 'f', [x, y, z], 'M-10 6L6 -16M-7 14L12 -12M-1 16L10 2')); }
export function frame(v: View, x: number, y: number, z: number, w: number, h: number, art: React.ReactNode, c: string = C.oak) { const W = w * 100, H = h * 100; return G(put(v, 'f', [x, y, z + h], R(-4, -4, W + 8, H + 8), c), put(v, 'f', [x, y, z + h], R(0, 0, W, H), '#ffffff'), art); }
export const sea = (v: View, x: number, y: number, z: number, w: number, h: number) => { const W = w * 100, H = h * 100, at: P3 = [x, y, z + h]; return G(put(v, 'f', at, R(0, 0, W, H * 0.55), C.sky), put(v, 'f', at, R(0, H * 0.55, W, H * 0.45), C.sea), put(v, 'f', at, O(W * 0.74, H * 0.28, H * 0.12), C.sun), put(v, 'f', at, `M${W * 0.2} ${H * 0.6}L${W * 0.56} ${H * 0.6}L${W * 0.48} ${H * 0.74}L${W * 0.28} ${H * 0.74}Z`, C.coral), put(v, 'f', at, `M${W * 0.38} ${H * 0.56}L${W * 0.38} ${H * 0.12}L${W * 0.58} ${H * 0.52}Z`, '#ffffff')); };
export function teddy(v: View, x: number, y: number, z: number, c: string = C.oak) {
  const at: P3 = [x, y, z];
  return G(put(v, 'f', at, O(-7, -4, 5.4, 4.4), c), put(v, 'f', at, O(8, -4, 5.4, 4.4), c), put(v, 'f', at, O(0, -13, 9.4, 11), c), put(v, 'f', at, O(-8.4, -16, 3.6, 5.4), c), put(v, 'f', at, O(8.6, -16, 3.6, 5.4), c), put(v, 'f', at, O(0.4, -11, 5.4, 6.6), C.sand), put(v, 'f', at, O(-7, -33.4, 3.4), c), put(v, 'f', at, O(6.6, -33.4, 3.4), c), put(v, 'f', at, O(0, -27, 8.6, 8), c), put(v, 'f', at, O(0.6, -24.4, 4, 3.2), C.sand), mark(v, 'f', at, 'M-3.4 -28.6L-3.3 -28.4M3.8 -28.6L3.9 -28.4M-.4 -25.6L1.6 -25.6L.6 -24.4ZM.6 -24.4L.6 -23', 1.2));
}
export function radiator(v: View, x: number, y: number, z: number, w = 0.9, c = '#ffffff') {
  const n = Math.round(w / 0.1);
  return G(...Array.from({ length: n }, (_, i) => pushed(v, 'y', dome(x + i * 0.1, z + 0.1, 0.092, 0.56, 0.04, 2), y + 0.03, y + 0.12, c, { soft: true })), rod(v, [x + w - 0.02, y + 0.08, z + 0.18], [x + w + 0.08, y + 0.08, z + 0.18], 0.025, C.sun, [x + w + 0.08, y + 0.08, z]));
}

/* ── The living room ──────────────────────────────────────────────────────── */

export function sofa(v: View, x: number, y: number, z: number, w = 2, c: string = C.leaf) {
  const d = 0.82;
  return G(shade(v, x, y, z, w, d, 0.6), ...[0.1, w - 0.16].map(u => rod(v, [x + u, y + d - 0.08, z], [x + u, y + d - 0.08, z + 0.12], 0.04, C.oak)),
    pushed(v, 'y', dome(x + 0.1, z + 0.12, w - 0.2, 0.76, 0.1), y, y + 0.24, c, { soft: true }), pushed(v, 'y', dome(x + 0.16, z + 0.12, w - 0.32, 0.34, 0.04), y + 0.2, y + d - 0.04, c, { soft: true }),
    mark(v, 'f', [x + w / 2, y + d - 0.04, z + 0.46], 'M0 0L0 20'), mark(v, 'g', [x + w / 2, y + 0.24, z + 0.46], 'M0 0L0 54'), mark(v, 'f', [x + 0.16, y + d - 0.04, z + 0.26], `M0 0L${w * 100 - 32} 0`),
    pushed(v, 'y', dome(x, z + 0.1, 0.2, 0.52, 0.09), y + 0.04, y + d, c, { soft: true }), pushed(v, 'y', dome(x + w - 0.2, z + 0.1, 0.2, 0.52, 0.09), y + 0.04, y + d, c, { soft: true }));
}
export const armchair = (v: View, x: number, y: number, z: number, c: string = C.coral) => {
  const w = 0.88, d = 0.8;
  return G(shade(v, x, y, z, w, d, 0.6), ...[0.08, w - 0.12].map(u => rod(v, [x + u, y + d - 0.06, z], [x + u, y + d - 0.06, z + 0.14], 0.035, C.oak)), pushed(v, 'y', dome(x + 0.06, z + 0.14, w - 0.12, 0.86, 0.26, 6), y, y + 0.22, c, { soft: true }), pushed(v, 'y', dome(x + 0.14, z + 0.14, w - 0.28, 0.32, 0.05), y + 0.2, y + d - 0.04, c, { soft: true }), pushed(v, 'y', dome(x, z + 0.14, 0.17, 0.46, 0.08), y + 0.04, y + d, c, { soft: true }), pushed(v, 'y', dome(x + w - 0.17, z + 0.14, 0.17, 0.46, 0.08), y + 0.04, y + d, c, { soft: true }), mark(v, 'f', [x + w / 2, y + 0.22, z + 0.86], 'M-16 2L-15.8 2.2M0 -4L.2 -3.8M16 2L16.2 2.2M-8 14L-7.8 14.2M8 14L8.2 14.2', 1.6));
};
export function tableLow(v: View, x: number, y: number, z: number, c: string = C.wood) {
  const oval = Array.from({ length: 24 }, (_, i): P2 => { const a = (i / 24) * 2 * Math.PI; return [x + 0.5 + 0.5 * Math.cos(a), y + 0.28 + 0.28 * Math.sin(a)]; });
  return G(shade(v, x + 0.1, y + 0.08, z, 0.8, 0.4, 0.38), ...([[0.2, 0.08], [0.8, 0.08], [0.18, 0.46], [0.82, 0.46]] as P2[]).map(([i, j]) => rod(v, [x + i, y + j, z], [x + (i < 0.5 ? i + 0.06 : i - 0.06), y + j, z + 0.36], 0.03, c)), pushed(v, 'z', oval, z + 0.36, z + 0.41, c, { soft: true }));
}
export function bookcase(v: View, x: number, y: number, z: number, w: number, h: number, seed: number, c: string = C.wood) {
  const d = 0.3, n = Math.round(h / 0.38), k = (h - 0.06) / n;
  return G(shade(v, x, y, z, w, d, h), box(v, x, y, z, w, d, h, c), put(v, 'f', [x, y + d, z + h], R(5, 5, w * 100 - 10, h * 100 - 10), '#7d5230'),
    ...Array.from({ length: n }, (_, i) => { const Z = z + 0.05 + i * k; return G(books(v, x + 0.07, y + d, Z + 0.015, w - 0.14, k - 0.05, seed + i * 7), put(v, 'f', [x, y + d, Z + 0.015], R(5, 0, w * 100 - 10, 3), c)); }));
}
/** A tall plant in its pot. */
export function plant(v: View, x: number, y: number, z: number, high = 1, c: string = C.leaf, pot: string = C.brick) {
  const [cx, cy] = v.p(x, y, z + 0.3 * Math.min(1, high)), s = v.s * high, L = (a: number, len: number, w: number) => {
    const r = (a * Math.PI) / 180, X = Math.cos(r) * len * s, Y = -Math.sin(r) * len * s, nx = Math.sin(r) * w * s, ny = Math.cos(r) * w * s, bend = Math.cos(r) * 0.1 * s;
    const tip = [cx + X, cy + Y + Math.abs(bend)], m = [cx + X * 0.55, cy + Y * 0.62], q = (n: number) => n.toFixed(1);
    return G(<path d={`M${q(cx)} ${q(cy)}Q${q(m[0] - nx)} ${q(m[1] - ny)} ${q(tip[0])} ${q(tip[1])}Q${q(m[0] + nx)} ${q(m[1] + ny)} ${q(cx)} ${q(cy)}Z`} className="f" fill={c} />, line(`M${q(cx)} ${q(cy)}Q${q(m[0])} ${q(m[1])} ${q(tip[0])} ${q(tip[1])}`));
  };
  return G(blot(v, x, y, z, 0.15 * high, 0.4), L(150, 0.62, 0.1), L(34, 0.6, 0.1), L(118, 0.86, 0.11), L(62, 0.84, 0.11), L(90, 0.98, 0.11), L(168, 0.44, 0.09), L(14, 0.46, 0.09), L(132, 0.6, 0.1), L(50, 0.58, 0.1), turned(v, x, y, z, [[0.11 * high, 0], [0.16 * high, 0.26 * high], [0.175 * high, 0.26 * high], [0.175 * high, 0.31 * high]], pot, { open: '#6b4a3a' }), L(104, 0.44, 0.09), L(74, 0.5, 0.09));
}
export function television(v: View, x: number, y: number, z: number, c: string = C.oak) {
  return G(shade(v, x, y, z, 1.5, 0.36, 0.4), box(v, x + 0.06, y + 0.26, z, 0.06, 0.06, 0.1, c), box(v, x + 1.38, y + 0.26, z, 0.06, 0.06, 0.1, c), box(v, x, y, z + 0.1, 1.5, 0.36, 0.34, c), mark(v, 'f', [x, y + 0.36, z + 0.44], `${R(4, 5, 45, 25)}${R(52, 5, 46, 25)}${R(101, 5, 45, 25)}`), mark(v, 'f', [x, y + 0.36, z + 0.44], 'M24 17L29 17M72 17L77 17M121 17L126 17', 1.6));
}
export const screen = (v: View, x: number, y: number, z: number) => G(rod(v, [x + 0.56, y + 0.1, z], [x + 0.56, y + 0.1, z + 0.1], 0.05, C.ink), box(v, x, y + 0.06, z + 0.08, 1.12, 0.05, 0.66, '#3a4568'), put(v, 'f', [x, y + 0.11, z + 0.74], R(4, 4, 104, 58), '#7cc4e4'), put(v, 'f', [x, y + 0.11, z + 0.74], 'M4 62L4 44L30 26L52 46L74 34L108 56L108 62Z', C.leaf), put(v, 'f', [x, y + 0.11, z + 0.74], O(80, 18, 8), C.sun));
export const phone: Draw = (v, x, y, z, c = C.coral) => G(put(v, 'f', [x, y, z], 'M-11 0L11 0L9 -9Q7 -13 0 -13Q-7 -13 -9 -9Z', c), put(v, 'f', [x, y, z], O(0, -6, 3.4), '#ffffff'), put(v, 'f', [x, y, z], 'M-13 -13Q-13 -19 -6 -18Q0 -16.5 6 -18Q13 -19 13 -13L7.6 -12.4L7 -15Q0 -14 -7 -15L-7.6 -12.4Z', c), line(v.on('f', [x, y, z], 'M11 -2Q17 0 15 4'), 0.9));
export const radio: Draw = (v, x, y, z, c = C.sun) => G(box(v, x, y, z, 0.34, 0.12, 0.2, c), put(v, 'f', [x + 0.09, y + 0.12, z + 0.1], O(0, 0, 6.4), '#ffffff'), mark(v, 'f', [x + 0.09, y + 0.12, z + 0.1], 'M-4 -2L4 -2M-5 0L5 0M-4 2L4 2'), put(v, 'f', [x + 0.18, y + 0.12, z + 0.17], R(0, 0, 13, 6), '#ffffff'), mark(v, 'f', [x + 0.18, y + 0.12, z + 0.17], 'M4 1L4 5M8 1L8 5M10 2L10 4'), rod(v, [x + 0.3, y + 0.06, z + 0.2], [x + 0.46, y + 0.06, z + 0.42], 0.006, C.stone));
export const clockWall: Draw = (v, x, y, z, c = C.coral) => G(disc(v, x, y, z, 0.19, 0.05, c), put(v, 'f', [x, y + 0.05, z], O(0, 0, 15.4), '#ffffff'), mark(v, 'f', [x, y + 0.05, z], 'M0 0L0 -11M0 0L-7 5M0 -14L0 -12M14 0L12 0M0 14L0 12M-14 0L-12 0', 1.1));

/* ── The hall, the attic, the cellar ──────────────────────────────────────── */

/** A flight that goes up to the left: its foot on the right. n steps. */
export function stairs(v: View, x: number, y: number, z: number, n: number, run: number, rise: number, d: number, c: string = C.wood, solid = true) {
  const pts: P2[] = [[x + n * run, z]];
  for (let i = 0; i < n; i++) { const X = x + (n - i) * run; pts.push([X, z + (i + 1) * rise], [X - run, z + (i + 1) * rise]); }
  pts.push(...(solid ? [[x, z] as P2] : [[x, z + n * rise - 0.3] as P2, [x + (n - 1.4) * run, z] as P2]));
  return pushed(v, 'y', pts, y, y + d, c, { cap: C.cream });
}
export function rail(v: View, x: number, y: number, z: number, n: number, run: number, rise: number, c: string = C.oak) {
  // The foot is on the right, like the one of the stairs.
  const at = (i: number): P3 => [x + (n - i - 0.5) * run, y, z + (i + 1) * rise];
  return G(...Array.from({ length: n }, (_, i) => { const [a, b, q] = at(i); return rod(v, [a, b, q], [a, b, q + 0.82], 0.02, '#ffffff'); }), rod(v, [at(0)[0] + run * 0.6, y, at(0)[2] + 0.82 - rise * 0.6], [at(n - 1)[0], y, at(n - 1)[2] + 0.82], 0.05, c));
}
/** On the back wall, with its frame. `open`: the leaf turned towards us. */
export function door(v: View, x: number, y: number, z: number, c: string = C.coral, { w = 0.9, h = 2.05, open = false, glass = false, beyond = C.sky }: { w?: number; h?: number; open?: boolean; glass?: boolean; beyond?: string } = {}) {
  const W = w * 100, H = h * 100, at: P3 = [x, y, z + h], pan = (k: number) => (glass ? `${RR(12 * k, 12, W * k - 24 * k, H * 0.42, 3)}` : `${R(12 * k, 12, W * k - 24 * k, H * 0.4)}`) + R(12 * k, H * 0.55, W * k - 24 * k, H * 0.36);
  return G(put(v, 'f', at, R(-8, -8, W + 16, H + 8), '#ffffff'), open
    ? G(put(v, 'f', at, R(0, 0, W, H), beyond), (() => { const pl: [P3, P3] = [[0.34, 0.94, 0], [0, 0, -1]]; return G(put(v, pl, at, R(0, 0, W, H), c), mark(v, pl, at, pan(1), 0.85), put(v, pl, at, O(W - 9, H * 0.5, 3), C.sun)); })())
    : G(put(v, 'f', at, R(0, 0, W, H), c), glass && put(v, 'f', at, RR(12, 12, W - 24, H * 0.42, 3), C.sky), mark(v, 'f', at, pan(1), 0.85), put(v, 'f', at, O(W - 8, H * 0.52, 2.8), C.sun)));
}
export function hooks(v: View, x: number, y: number, z: number) {
  const at: P3 = [x, y, z];
  return G(put(v, 'f', at, R(0, 0, 92, 9), C.oak), ...[12, 34, 57, 80].map(u => rod(v, [x + u / 100, y + 0.02, z - 0.05], [x + u / 100, y + 0.09, z - 0.08], 0.02, C.sun)));
}
export const coat = (v: View, x: number, y: number, z: number, c: string = C.deep) => G(put(v, 'f', [x, y, z], 'M-3 0Q0 -3 3 0L13 7Q19 24 21 52L14 54L12 30L13 82Q0 87 -13 82L-12 30L-14 54L-21 52Q-19 24 -13 7Z', c), mark(v, 'f', [x, y, z], 'M0 4L0 84M-3 0L0 8L3 0M4 24L4.2 24.2M4 42L4.2 42.2M-10 56L-4 55M5 55L10 56'));
export const hatOn = (v: View, x: number, y: number, z: number, c: string = C.sand) => G(put(v, 'f', [x, y, z], 'M-19 0Q-8 5 0 4Q10 5 19 0Q10 -3 9 -3Q9 -15 0 -13Q-9 -15 -9 -3Q-12 -3 -19 0Z', c), put(v, 'f', [x, y, z], 'M-9.2 -3Q0 0 9.2 -3L9 -7Q0 -4 -9 -7Z', C.coral));
export function mat(v: View, x: number, y: number, z: number, c: string = C.brick) { return G(put(v, 'g', [x, y, z + 0.015], R(0, 0, 84, 46), c), mark(v, 'g', [x, y, z + 0.015], `${R(5, 5, 74, 36)}M12 12L72 12M12 34L72 34`)); }
export function trunk(v: View, x: number, y: number, z: number, c: string = C.sea) {
  const w = 1, d = 0.56, lid: P2[] = Array.from({ length: 9 }, (_, i): P2 => { const a = (i / 8) * Math.PI; return [y + d / 2 + (d / 2) * Math.cos(a), z + 0.42 + 0.2 * Math.sin(a)]; });
  return G(shade(v, x, y, z, w, d, 0.6), box(v, x, y, z, w, d, 0.42, c), pushed(v, 'x', lid, x, x + w, c, { soft: true }), mark(v, 'f', [x, y + d, z + 0.42], 'M0 0L100 0', 1.2), put(v, 'f', [x, y + d, z + 0.42], `${R(14, 0, 7, 42)}${R(79, 0, 7, 42)}`, C.oak), put(v, 'f', [x, y + d, z + 0.46], RR(44, 0, 12, 14, 2), C.sun), mark(v, 'f', [x, y + d, z + 0.46], 'M50 5L50 9', 1.4));
}
export function carton(v: View, x: number, y: number, z: number, w: number, d: number, h: number, open = false, c: string = '#e3b77f') {
  return G(shade(v, x, y, z, w, d, h), box(v, x, y, z, w, d, h, c, open ? { t: '#a8743f' } : {}), open ? G(face(v.poly([[x, y + d, z + h], [x + w, y + d, z + h], [x + w * 0.94, y + d + 0.16, z + h - 0.12], [x + w * 0.06, y + d + 0.16, z + h - 0.12]]), 'f', c), face(v.poly([[x + w, y, z + h], [x + w, y + d, z + h], [x + w + 0.16, y + d * 0.94, z + h - 0.06], [x + w + 0.16, y + d * 0.06, z + h - 0.06]]), 'r', c)) : G(put(v, 'g', [x, y, z + h], R(0, d * 46, w * 100, d * 9), C.sand), put(v, 'f', [x, y + d, z + h], R(w * 78, h * 14, 14, h * 26), '#ffffff'), mark(v, 'f', [x, y + d, z + h], `M${w * 14} ${h * 60}L${w * 14} ${h * 86}M${w * 14} ${h * 60}L${w * 9} ${h * 70}M${w * 14} ${h * 60}L${w * 19} ${h * 70}`, 1)));
}
export function ladder(v: View, x: number, y: number, z: number, h: number, lean = 0.5, w = 0.42, c: string = C.wood) {
  const n = Math.floor(h / 0.3);
  return G(rod(v, [x, y, z], [x + lean, y, z + h], 0.04, c), ...Array.from({ length: n }, (_, i) => { const t = (i + 0.7) / n; return rod(v, [x + lean * t, y, z + h * t], [x + w + lean * t, y, z + h * t], 0.028, c); }), rod(v, [x + w, y, z], [x + w + lean, y, z + h], 0.04, c));
}
export function bottles(v: View, x: number, y: number, z: number, rows: number, cols: number) {
  const out: React.ReactNode[] = [box(v, x, y, z, cols * 0.13 + 0.06, 0.34, rows * 0.13 + 0.06, C.oak)];
  for (let r = 0; r < rows; r++) for (let i = 0; i < cols; i++) out.push(put(v, 'f', [x + 0.095 + i * 0.13, y + 0.34, z + 0.095 + r * 0.13], O(0, 0, 5), (r * 3 + i) % 7 === 3 ? '#4a2f1e' : [C.leaf, C.brick, C.deep][(r + i * 2) % 3]));
  return G(shade(v, x, y, z, cols * 0.13, 0.3, rows * 0.13), ...out);
}
export { flat };
