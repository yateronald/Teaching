// The burin of the book. A picture is shaded with parallel lines: they undulate where one
// listens, they lie straight where one reads.
type P = [number, number];
export const n1 = (n: number) => String(Math.round(n * 10) / 10);

/** A line that swings: `amp` says how much at each place. Half a wave is `half` long. */
export function waver(x0: number, x1: number, y: number, half: number, amp: (x: number) => number, up = true): string {
  let d = `M${n1(x0)} ${n1(y)}`, flat = 0, s = up ? -1 : 1;
  const count = Math.round((x1 - x0) / half), step = (x1 - x0) / count;
  for (let i = 0; i < count; i++, s = -s) {
    const a = amp(x0 + (i + 0.5) * step);
    if (Math.abs(a) < 0.12) { flat += step; continue; }
    if (flat) { d += `h${n1(flat)}`; flat = 0; }
    d += `q${n1(step / 2)} ${n1(s * a * 2)} ${n1(step)} 0`;
  }
  return d + (flat ? `h${n1(flat)}` : '');
}
/** Around a place where there is sound: 1 at its centre, 0 far from it. */
export const around = (x: number, y: number, cx: number, cy: number, rx: number, ry = rx) => Math.exp(-(((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2));

/** How loud a text is, letter after letter: the vowels are open, a space is a breath, a full stop a silence. */
export function loudness(text: string, points: number): number[] {
  const raw: number[] = [];
  for (const c of text.normalize('NFD').replace(/[\u0300-\u036f«»]/g, '').toLowerCase()) {
    if ('.!?…:'.includes(c)) raw.push(0, 0, 0, 0); else if (',;—'.includes(c)) raw.push(0.05, 0);
    else if (c === ' ') raw.push(0.12); else if (/[aeiouy]/.test(c)) raw.push(0.78 + ((raw.length * 7) % 5) / 18);
    else raw.push('mnlrjvz'.includes(c) ? 0.56 : 0.34);
  }
  if (!raw.length) return Array(points).fill(0);
  const wide = Math.max(1, raw.length / points);
  return Array.from({ length: points }, (_, i) => {
    const at = (i + 0.5) / points * raw.length; let sum = 0, n = 0;
    for (let k = Math.floor(at - wide); k <= at + wide; k++) if (raw[k] !== undefined) { sum += raw[k]; n++; }
    return n ? sum / n : 0;
  });
}
/** A voice, engraved: the same wave again and again, each time a little smaller, from node to node. */
export function voiceLines(levels: number[], w: number, y: number, high: number, lines = 4): string {
  const step = w / levels.length; let d = '';
  for (let k = 1; k <= lines; k++) for (const side of [1, -1]) {
    d += `M0 ${n1(y)}`;
    levels.forEach((a, i) => { const h = Math.max(0.03, a) * high * (k / lines) * (i % 2 ? 1 : -1) * side * 2; d += `q${n1(step / 2)} ${n1(h)} ${n1(step)} 0`; });
  }
  return d;
}

/* ── Tones ────────────────────────────────────────────────────────────────── */

export const PITCH = 2.8;
/** How thick the line is, for each tone. */
const THICK = [0, 0.34, 0.62, 0.95, 1.35, 1.85];
export interface Grain { ink: string; tone: number; dir: string }
/** The tile of a tone. `dir`: h along the lines, v upright, d and u slanted. */
export const tile = ({ tone, dir }: Grain, wavy: boolean) => ({
  w: 12, h: PITCH,
  d: wavy && dir === 'h' ? [-1, 0, 1].map(k => `M-3 ${n1(PITCH * (k + 0.5))}q3 -1.500 6 0t6 0t6 0`).join('') : `M-1 ${PITCH / 2}H13`,
  width: THICK[tone],
  turn: { h: 0, v: 90, d: 45, u: -45, s: 18, z: -18 }[dir] ?? 0,
});

/* ── Shapes ───────────────────────────────────────────────────────────────── */

export const path = (pts: P[], close = true) => `M${pts.map(([x, y]) => `${n1(x)} ${n1(y)}`).join('L')}${close ? 'Z' : ''}`;
/** Lines that go around a body: between two edges, bent by `bend`. */
export function hoops(left: (t: number) => P, right: (t: number) => P, n: number, bend: number): string {
  let d = '';
  for (let i = 0; i < n; i++) { const t = (i + 0.5) / n, [a, b] = left(t), [c, e] = right(t); d += `M${n1(a)} ${n1(b)}Q${n1((a + c) / 2)} ${n1((b + e) / 2 + bend)} ${n1(c)} ${n1(e)}`; }
  return d;
}
/** Curly hair: small open rings, the same at every visit. */
export function curls(inside: (x: number, y: number) => boolean, box: [number, number, number, number], n: number, size: number, rnd: () => number): string {
  let d = '';
  for (let i = 0, k = 0; k < n && i < n * 14; i++) {
    const x = box[0] + rnd() * (box[2] - box[0]), y = box[1] + rnd() * (box[3] - box[1]), r = size * (0.6 + rnd() * 0.7), a = rnd() * 6.28;
    if (!inside(x, y)) continue;
    k++;
    d += `M${n1(x + r * Math.cos(a))} ${n1(y + r * Math.sin(a))}A${n1(r)} ${n1(r)} 0 1 1 ${n1(x + r * Math.cos(a + 5))} ${n1(y + r * Math.sin(a + 5))}`;
  }
  return d;
}
/** A smooth line through points. */
export function smooth(pts: P[], close = false): string {
  const n = pts.length, at = (i: number) => (close ? pts[(i + n) % n] : pts[Math.min(n - 1, Math.max(0, i))]);
  let d = `M${n1(pts[0][0])} ${n1(pts[0][1])}`;
  for (let i = 0; i < (close ? n : n - 1); i++) {
    const [a, b, c, e] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    d += `C${n1(b[0] + (c[0] - a[0]) / 6)} ${n1(b[1] + (c[1] - a[1]) / 6)} ${n1(c[0] - (e[0] - b[0]) / 6)} ${n1(c[1] - (e[1] - b[1]) / 6)} ${n1(c[0])} ${n1(c[1])}`;
  }
  return d + (close ? 'Z' : '');
}
/** An arm, a finger, a leg, a branch: points with the half width at each; the end is round, the start is open. */
export function limb(pts: [number, number, number][], round = true): string {
  const side = (s: 1 | -1): P[] => pts.map(([x, y, w], i) => {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    return [x - (s * w * (b[1] - a[1])) / l, y + (s * w * (b[0] - a[0])) / l];
  });
  const L = side(1), R = side(-1).reverse(), w = pts[pts.length - 1][2];
  return `${smooth(L)}${round ? `A${n1(w)} ${n1(w)} 0 0 0 ${n1(R[0][0])} ${n1(R[0][1])}` : `L${n1(R[0][0])} ${n1(R[0][1])}`}${smooth(R).replace(/^M[^C]*/, '')}`;
}
