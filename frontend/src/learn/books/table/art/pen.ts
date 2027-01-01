// The hand that draws this book: shapes made by code, always the same at every visit.
// Everything is seen from above; the light comes from the top left.
export type Pt = [number, number];
const f = (n: number) => String(Math.round(n * 10) / 10);
export const pt = (x: number, y: number) => `${f(x)} ${f(y)}`;
export const poly = (list: Pt[], close = true) => `M${list.map(p => pt(p[0], p[1])).join('L')}${close ? 'Z' : ''}`;

/** The same numbers every time. */
export function rnd(seed: number) {
  let s = Math.floor(Math.abs(seed) * 7919 + 13) % 2147483647;
  return (from = 0, to = 1) => { s = (s * 16807) % 2147483647; return from + ((s - 1) / 2147483646) * (to - from); };
}

/** A smooth closed line through the points. */
export function loop(points: Pt[], tight = 6): string {
  const n = points.length, at = (i: number) => points[(i + n) % n];
  let d = `M${pt(...points[0])}`;
  for (let i = 0; i < n; i++) {
    const [p0, p1, p2, p3] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    d += `C${pt(p1[0] + (p2[0] - p0[0]) / tight, p1[1] + (p2[1] - p0[1]) / tight)} ${pt(p2[0] - (p3[0] - p1[0]) / tight, p2[1] - (p3[1] - p1[1]) / tight)} ${pt(...p2)}`;
  }
  return `${d}Z`;
}
/** A smooth open line through the points. */
export function line(points: Pt[], tight = 6): string {
  const at = (i: number) => points[Math.max(0, Math.min(points.length - 1, i))];
  let d = `M${pt(...points[0])}`;
  for (let i = 0; i < points.length - 1; i++) {
    const [p0, p1, p2, p3] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    d += `C${pt(p1[0] + (p2[0] - p0[0]) / tight, p1[1] + (p2[1] - p0[1]) / tight)} ${pt(p2[0] - (p3[0] - p1[0]) / tight, p2[1] - (p3[1] - p1[1]) / tight)} ${pt(...p2)}`;
  }
  return d;
}
/** A round thing that no machine has made: `wob` says how much it is not round. */
export function blob(seed: number, r: number, { x = 0, y = 0, ry = r, wob = 0.05, n = 9, turn = 0 } = {}): string {
  const k = rnd(seed), list: Pt[] = [];
  for (let i = 0; i < n; i++) {
    const a = turn + ((i + k(-0.22, 0.22)) / n) * Math.PI * 2, m = 1 + k(-wob, wob);
    list.push([x + Math.cos(a) * r * m, y + Math.sin(a) * ry * m]);
  }
  return loop(list);
}
export const circle = (r: number, x = 0, y = 0, ry = r) => `M${pt(x - r, y)}a${f(r)} ${f(ry)} 0 1 0 ${f(2 * r)} 0a${f(r)} ${f(ry)} 0 1 0 ${f(-2 * r)} 0Z`;
/** A ring: a circle with a hole. */
export const ring = (r: number, inner: number, x = 0, y = 0) => `${circle(r, x, y)}M${pt(x + inner, y)}a${f(inner)} ${f(inner)} 0 1 0 ${f(-2 * inner)} 0a${f(inner)} ${f(inner)} 0 1 0 ${f(2 * inner)} 0Z`;
/** The moon that a round thing keeps on one side: light at the top left, shade at the bottom right. */
export function moon(r: number, w: number, side: 'light' | 'shade' = 'shade', x = 0, y = 0): string {
  const s = side === 'shade' ? 1 : -1, c = Math.SQRT1_2 * r;
  return `M${pt(x + c * s, y - c * s)}A${f(r)} ${f(r)} 0 0 1 ${pt(x - c * s, y + c * s)}A${f(r + w)} ${f(r + w)} 0 0 0 ${pt(x + c * s, y - c * s)}Z`;
}
/** A part of a round line, in turns (0: right, .25: bottom). */
export const arc = (r: number, a: number, b: number, x = 0, y = 0) => {
  const p = (t: number) => pt(x + r * Math.cos(t * 2 * Math.PI), y + r * Math.sin(t * 2 * Math.PI));
  return `M${p(a)}A${f(r)} ${f(r)} 0 ${Math.abs(b - a) > 0.5 ? 1 : 0} ${b > a ? 1 : 0} ${p(b)}`;
};
/** What a round thing of a certain height hides from the sun. */
export const sweep = (r: number, h: number, x = 0, y = 0) => {
  const c = Math.SQRT1_2 * r;
  return `M${pt(x + c, y - c)}A${f(r)} ${f(r)} 0 1 0 ${pt(x - c, y + c)}l${pt(h, h)}A${f(r)} ${f(r)} 0 0 0 ${pt(x + c + h, y - c + h)}Z`;
};

/** Many small marks in one path: crumbs, salt, brown spots. `where` gives a point, `size` their width. */
export function dots(seed: number, n: number, where: (k: ReturnType<typeof rnd>) => Pt): string {
  const k = rnd(seed);
  let d = '';
  for (let i = 0; i < n; i++) d += `M${pt(...where(k))}h0`;
  return d;
}
/** Short strokes of the brush, all in one path: browned spots, grains of rice, threads. `where` gives a point and a direction. */
export function flecks(seed: number, n: number, where: (k: ReturnType<typeof rnd>) => [number, number, number?], [small, big]: [number, number]): string {
  const k = rnd(seed);
  let d = '';
  for (let i = 0; i < n; i++) { const [x, y, t = k(0, Math.PI)] = where(k), l = k(small, big); d += `M${pt(x, y)}l${pt(Math.cos(t) * l, Math.sin(t) * l)}`; }
  return d;
}
/** A closed shape with soft corners, in few letters. */
export function soft(list: Pt[]): string {
  const mid = (a: Pt, b: Pt): Pt => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], n = list.length;
  return `M${pt(...mid(list[n - 1], list[0]))}${list.map((p, i) => `Q${pt(...p)} ${pt(...mid(p, list[(i + 1) % n]))}`).join('')}Z`;
}
/** Stains and crumbs: each a little shape, all in one path. */
export function spots(seed: number, n: number, where: (k: ReturnType<typeof rnd>) => Pt, [small, big]: [number, number], flat = 0.7): string {
  const k = rnd(seed);
  let d = '';
  for (let i = 0; i < n; i++) {
    const [x, y] = where(k), r = small + (big - small) * k() ** 2, a = k(0, Math.PI), c = Math.cos(a), s = Math.sin(a);
    d += soft(Array.from({ length: 5 }, (_, j) => { const t = (j / 5) * 2 * Math.PI, u = r * k(0.8, 1.45) * Math.cos(t), v = r * flat * k(0.8, 1.45) * Math.sin(t); return [x + u * c - v * s, y + u * s + v * c] as Pt; }));
  }
  return d;
}
/** A point in a disc, a ring, a box. */
export const inDisc = (r: number, x = 0, y = 0, inner = 0) => (k: ReturnType<typeof rnd>): Pt => { const a = k(0, 2 * Math.PI), q = Math.sqrt(k((inner / r) ** 2, 1)) * r; return [x + Math.cos(a) * q, y + Math.sin(a) * q]; };
export const inBox = (x: number, y: number, w: number, h: number) => (k: ReturnType<typeof rnd>): Pt => [k(x, x + w), k(y, y + h)];

/** A soft limb: a finger, an arm, a handle. A width for each point; round at the end, open or round at the start. */
export function tube(points: Pt[], widths: number[], { steps = 6, tail = false } = {}): string {
  const c: Pt[] = [], w: number[] = [], at = <T,>(l: T[], i: number) => l[Math.max(0, Math.min(l.length - 1, i))];
  for (let i = 0; i < points.length - 1; i++) {
    const p = [at(points, i - 1), points[i], points[i + 1], at(points, i + 2)];
    for (let s = 0; s < steps; s++) {
      const t = s / steps, t2 = t * t, t3 = t2 * t;
      c.push([0, 1].map(a => 0.5 * (2 * p[1][a] + (p[2][a] - p[0][a]) * t + (2 * p[0][a] - 5 * p[1][a] + 4 * p[2][a] - p[3][a]) * t2 + (3 * p[1][a] - p[0][a] - 3 * p[2][a] + p[3][a]) * t3)) as Pt);
      w.push(widths[i] + (widths[i + 1] - widths[i]) * t);
    }
  }
  c.push(points[points.length - 1]); w.push(widths[widths.length - 1]);
  const left: Pt[] = [], right: Pt[] = [], n = c.length - 1;
  const dir = (i: number) => { const a = at(c, i - 1), b = at(c, i + 1); return Math.atan2(b[1] - a[1], b[0] - a[0]); };
  c.forEach((p, i) => { const a = dir(i), r = w[i] / 2; left.push([p[0] + Math.sin(a) * r, p[1] - Math.cos(a) * r]); right.unshift([p[0] - Math.sin(a) * r, p[1] + Math.cos(a) * r]); });
  const cap = (i: number, back: boolean): Pt[] => { const a = dir(i) + (back ? Math.PI : 0), r = w[i] / 2; return [-60, -30, 0, 30, 60].map(q => { const t = a + (q * Math.PI) / 180; return [c[i][0] + Math.cos(t) * r, c[i][1] + Math.sin(t) * r]; }); };
  return poly([...left, ...cap(n, false), ...right, ...(tail ? cap(0, true) : [])]);
}

/** A line painted with a flat brush: `a` wide, `b` thin, held at `turn`. The ends are round, as with a full brush. */
export function brush(points: Pt[], a: number, b: number, turn = -0.6, steps = 7): string {
  const at = (i: number) => points[Math.max(0, Math.min(points.length - 1, i))], c: Pt[] = [];
  if (points.length === 2) c.push(points[0], points[1]);
  else {
    for (let i = 0; i < points.length - 1; i++) {
      const p = [at(i - 1), at(i), at(i + 1), at(i + 2)];
      for (let s = 0; s < steps; s++) { const t = s / steps, t2 = t * t, t3 = t2 * t; c.push([0, 1].map(q => 0.5 * (2 * p[1][q] + (p[2][q] - p[0][q]) * t + (2 * p[0][q] - 5 * p[1][q] + 4 * p[2][q] - p[3][q]) * t2 + (3 * p[1][q] - p[0][q] - 3 * p[2][q] + p[3][q]) * t3)) as Pt); }
    }
    c.push(points[points.length - 1]);
  }
  const C = Math.cos(turn), S = Math.sin(turn);
  /** The furthest point of the brush in a direction. */
  const far = (t: number): Pt => { const x = Math.cos(t), y = Math.sin(t), u = x * C + y * S, v = -x * S + y * C, q = Math.hypot(a * u, b * v) || 1, m = (a * a * u) / q, k = (b * b * v) / q; return [(m * C - k * S) / 2, (m * S + k * C) / 2]; };
  const n = c.length - 1, dir = (i: number) => { const p = c[Math.max(0, i - 1)], q = c[Math.min(n, i + 1)]; return Math.atan2(q[1] - p[1], q[0] - p[0]); };
  const add = (p: Pt, o: Pt): Pt => [p[0] + o[0], p[1] + o[1]], out: Pt[] = [];
  c.forEach((p, i) => out.push(add(p, far(dir(i) - Math.PI / 2))));
  for (let q = 1; q < 7; q++) out.push(add(c[n], far(dir(n) - Math.PI / 2 + (q / 7) * Math.PI)));
  for (let i = n; i >= 0; i--) out.push(add(c[i], far(dir(i) + Math.PI / 2)));
  for (let q = 1; q < 7; q++) out.push(add(c[0], far(dir(0) + Math.PI / 2 + (q / 7) * Math.PI)));
  return poly(out);
}
