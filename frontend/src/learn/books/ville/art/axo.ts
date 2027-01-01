// The drawing board of the town: an exact axonometry. x goes down to the right, y down to the
// left, towards the reader, z goes up. Everything is in metres; a view turns it into the
// units of the picture. Light comes from the left: a top is light, a front has the colour, a
// right side is in the shade.
export type P2 = [number, number];
export type P3 = [number, number, number];
/** A plane one can draw on: the front of a thing, its right side, the ground (or the top), or any other one by its two directions. */
export type Plane = 'f' | 'r' | 'g' | [P3, P3];
export interface View {
  s: number; ca: number; sa: number; se: number; ce: number;
  p: (x: number, y: number, z?: number) => P2;
  /** The path of a flat face. */
  poly: (pts: P3[]) => string;
  /** A small drawing (in centimetres, u to the right, w down; M L Q C Z only) on a plane that starts at a point. */
  on: (plane: Plane, at: P3, d: string) => string;
  /** The same plane, for a text. In centimetres. */
  matrix: (plane: Plane, at: P3) => string;
}
export const n1 = (n: number) => String(Math.round(n * 10) / 10);
export const pt = ([x, y]: P2) => `${n1(x)} ${n1(y)}`;
export const path = (pts: P2[], close = true) => `M${pts.map(pt).join('L')}${close ? 'Z' : ''}`;

export function view(azimuth: number, elevation: number, s: number, ox = 0, oy = 0): View {
  const a = (azimuth * Math.PI) / 180, e = (elevation * Math.PI) / 180;
  const ca = Math.cos(a), sa = Math.sin(a), se = Math.sin(e), ce = Math.cos(e);
  const p = (x: number, y: number, z = 0): P2 => [ox + s * (x * ca - y * sa), oy + s * ((x * sa + y * ca) * se - z * ce)];
  const flatOf = ([x, y, z]: P3): P2 => [x * ca - y * sa, (x * sa + y * ca) * se - z * ce];
  const axes: Record<string, [P2, P2]> = { f: [[ca, sa * se], [0, ce]], r: [[sa, -ca * se], [0, ce]], g: [[ca, sa * se], [-sa, ca * se]] };
  const axis = (q: Plane): [P2, P2] => (typeof q === 'string' ? axes[q] : [flatOf(q[0]), flatOf(q[1])]);
  return {
    s, ca, sa, se, ce, p,
    poly: pts => path(pts.map(q => p(...q))),
    on: (plane, at, d) => {
      const [u, w] = axis(plane), [x0, y0] = p(...at), k = s / 100;
      return d.replace(/(-?[\d.]+)[ ,]+(-?[\d.]+)/g, (_, i: string, j: string) => pt([x0 + k * (+i * u[0] + +j * w[0]), y0 + k * (+i * u[1] + +j * w[1])]));
    },
    matrix: (plane, at) => {
      const [u, w] = axis(plane), [x0, y0] = p(...at), k = s / 100, m = (n: number) => (n * k).toFixed(4);
      return `matrix(${m(u[0])} ${m(u[1])} ${m(w[0])} ${m(w[1])} ${n1(x0)} ${n1(y0)})`;
    },
  };
}
/** The outline of a cloud of points. */
export function hull(list: P2[]): P2[] {
  const q = [...list].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const turn = (o: P2, a: P2, b: P2) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const half = (pts: P2[]) => { const h: P2[] = []; for (const c of pts) { while (h.length > 1 && turn(h[h.length - 2], h[h.length - 1], c) <= 0) h.pop(); h.push(c); } h.pop(); return h; };
  return [...half(q), ...half(q.reverse())];
}

/* ── Colours ──────────────────────────────────────────────────────────────── */

export const INK = '#1b2a5c';
export const C = {
  paper: '#ffffff', sky: '#bfe4f2', sea: '#2f8fc4', deep: '#1f5f95', coral: '#f0644b', sun: '#ffc83d', leaf: '#46a86c', meadow: '#a9d98a', sand: '#f7e2b8', brick: '#cf6a45', wood: '#dfa566', oak: '#b97a45',
  rose: '#f8bdb5', lilac: '#b9a1dc', stone: '#d8e0e8', cream: '#fff3d9', ink: INK,
} as const;
const rgb = (h: string) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const hex = (c: number[]) => `#${c.map(x => Math.max(0, Math.min(255, Math.round(x))).toString(16).padStart(2, '0')).join('')}`;
const memo = new Map<string, string>();
/** t: a top, in the light; f: a front, the colour itself; r: a side in the shade. */
export function tone(c: string, side: 't' | 'f' | 'r'): string {
  if (side === 'f') return c;
  const key = side + c, had = memo.get(key);
  if (had) return had;
  const [r, g, b] = rgb(c);
  const out = hex(side === 't' ? [r + (255 - r) * 0.3, g + (255 - g) * 0.3, b + (255 - b) * 0.3] : [r * 0.79, g * 0.815, b * 0.9]);
  memo.set(key, out);
  return out;
}
/** The same numbers at every visit. */
export function seeded(seed: number) { let s = seed; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; }
