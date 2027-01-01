// What is good to eat, and how it is painted: flat tones, one over the other, and marks made by code.
import { blob, dots, flecks, inDisc, line, loop, rnd, type Pt } from './pen';

/** The edge of something round that was poured: small waves on large ones. */
export const poured = (seed: number, r: number, wob = 0.02) => { const k = rnd(seed), p = [k(0, 6), k(0, 6), k(0, 6)], n = 30; return loop(Array.from({ length: n }, (_, i) => { const t = (i / n) * 2 * Math.PI, m = r * (1 + wob * (0.55 * Math.sin(2 * t + p[0]) + 0.45 * Math.sin(5 * t + p[1]) + 0.3 * Math.sin(9 * t + p[2]) + k(-0.3, 0.3))); return [Math.cos(t) * m, Math.sin(t) * m] as Pt; })); };
/** A place on the way of the rake: a spiral from the middle to the edge, and the direction it has there. `loose`: how many of the marks forget the spiral. */
const swirl = (r: number, wide: number, a0: number, loose = 0.3) => (k: ReturnType<typeof rnd>): [number, number, number] => { const t = Math.sqrt(k(0.004, 1)), free = k() < loose, a = free ? k(0, 7) : a0 + t * 21 + k(-0.3, 0.3), q = r * (free ? t : Math.min(1, t + k(-wide, wide))); return [Math.cos(a) * q, Math.sin(a) * q, a + Math.PI / 2 + k(-0.6, 0.6)]; };
/** One crêpe, flat: smooth and golden, a few soft clouds where it touched the iron, hundreds of small bubbles that left a ring, and a thin dark lace along the edge. `done`: 0 raw, 1 just set, 2 golden, 3 burnt. */
export function Crepe({ r = 60, seed = 3, x = 0, y = 0, done = 2 }: { r?: number; seed?: number; x?: number; y?: number; done?: 0 | 1 | 2 | 3 }) {
  /** Edge, paste, light, cloud, ring. */
  const c = [['#efd08d', '#f9e9bd', '#fdf5d8', '#f3dda6', '#dfbf78'], ['#dda851', '#f8dc97', '#fdedbf', '#f2cb7c', '#cf9342'], ['#b9691f', '#f4c466', '#fce3a2', '#e8a94b', '#a9591a'], ['#4a240e', '#a86228', '#c88843', '#7d4119', '#351a0a']][done], k = rnd(seed), a0 = k(0, 6), n = Math.max(46, r * r / 60), p1 = (v: number) => v.toFixed(1);
  const edge = (w: number) => (q: ReturnType<typeof rnd>): [number, number, number] => { const t = q(0, 2 * Math.PI), m = r * (0.985 - w * q() ** 2); return [Math.cos(t) * m, Math.sin(t) * m, t + Math.PI / 2 + q(-0.4, 0.4)]; };
  const rings = (m: number, lo: number, hi: number, wide: number) => Array.from({ length: Math.round(m) }, () => { const [u, v] = swirl(r * 0.93, wide, a0, 0.45)(k), q = r * k(lo, hi); return `M${p1(u - q)} ${p1(v)}a${p1(q)} ${p1(q)} 0 1 1 0 .1`; }).join('');
  const cloud = Array.from({ length: 6 }, (_, i) => { const t = a0 + i * 1.15 + k(-0.3, 0.3), q = r * k(0.3, 0.7); return blob(seed + i, r * k(0.13, 0.24), { ry: r * k(0.09, 0.16), wob: 0.13, n: 8, x: Math.cos(t) * q, y: Math.sin(t) * q, turn: t + 1.5 }); }).join('');
  return (
    <g transform={x || y ? `translate(${x} ${y})` : undefined} fill="none" strokeLinecap="round">
      <path d={poured(seed, r)} fill={c[0]} /><path d={poured(seed, r * 0.968, 0.026)} fill={c[1]} />
      <path d={flecks(seed + 1, n * 0.4, swirl(r * 0.88, 0.05, a0 + 0.9), [r * 0.05, r * 0.2])} stroke={c[2]} strokeWidth={r * 0.045} opacity=".6" />
      {done > 0 && <>
        <path d={cloud} fill={c[3]} opacity=".38" />
        <path d={flecks(seed + 2, n * 0.5, edge(0.17), [r * 0.02, r * 0.08])} stroke={c[3]} strokeWidth={r * 0.05} opacity=".7" />
        <path d={rings(n * (r > 70 ? 0.6 : 1.1), 0.012, 0.028, 0.06)} stroke={c[4]} strokeWidth={r * 0.0105} opacity=".85" /><path d={rings(n * 0.24, 0.028, 0.05, 0.09)} stroke={c[4]} strokeWidth={r * 0.013} opacity=".6" /><path d={rings(n * 0.12, 0.035, 0.05, 0.08)} fill={c[3]} opacity=".6" />
        <path d={flecks(seed + 4, n * 1.2, swirl(r * 0.95, 0.045, a0 + 0.05, 0.5), [0.1, r * 0.018])} stroke={c[4]} strokeWidth={r * 0.017} opacity=".75" />
        <path d={flecks(seed + 5, n * 1.1, edge(0.05), [0.1, r * 0.055])} stroke={c[4]} strokeWidth={r * 0.02} opacity=".9" />
        <path d={flecks(seed + 6, n * 0.6, swirl(r * 0.93, 0.06, a0, 0.5), [0.1, r * 0.012])} stroke={c[2]} strokeWidth={r * 0.024} />
      </>}
      {done === 0 && <path d={flecks(seed + 5, 34, swirl(r * 0.85, 0.2, a0, 0.6), [0.1, 0.3])} stroke={c[4]} strokeWidth={r * 0.02} opacity=".7" />}
    </g>
  );
}

/** A crêpe folded in four: a fan with its layers at the round edge. It points to the left; `turn` in degrees. */
export function Folded({ x = 0, y = 0, r = 60, turn = 0, seed = 1, shadow = '#2a1a4a', high = 4 }: { x?: number; y?: number; r?: number; turn?: number; seed?: number; shadow?: string; high?: number }) {
  const fan = (q: number, a: number, b: number, wob: number, s: number, dx = 0): string => { const k = rnd(s), l: Pt[] = [[dx, 0]]; for (let i = 0; i <= 9; i++) { const t = a + ((b - a) * i) / 9, m = q * (1 + k(-wob, wob)); l.push([dx + Math.cos(t) * m, Math.sin(t) * m]); } return `M${l[0].map(v => v.toFixed(1)).join(' ')}L${l[1].map(v => v.toFixed(1)).join(' ')}${line(l.slice(1)).replace(/^M[^C]*/, '')}Z`; };
  const A = -0.76, C = 0.8, rad = (turn * Math.PI) / 180, sx = high * Math.cos(rad) + high * Math.sin(rad), sy = -high * Math.sin(rad) + high * Math.cos(rad);
  const inside = (q0: number, q1: number, p = 0.5) => (k: ReturnType<typeof rnd>): [number, number, number] => { const q = q0 + (q1 - q0) * k() ** p, t = k(A + 0.07 / q, C - 0.13 - 0.055 / q); return [Math.cos(t) * q * r, Math.sin(t) * q * r, t + Math.PI / 2 + k(-0.4, 0.4)]; };
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn})`}>
      <path d={fan(r, A, C, 0.02, seed)} transform={`translate(${sx.toFixed(1)} ${sy.toFixed(1)})`} fill={shadow} opacity=".28" />
      <path d={fan(r, A, C, 0.02, seed)} fill="#a8611f" />
      <path d={fan(r * 0.975, A - 0.01, C - 0.03, 0.02, seed + 1)} fill="#f0bd62" />
      <path d={fan(r * 0.925, A + 0.01, C - 0.05, 0.022, seed + 2)} fill="#c07a2a" />
      <path d={fan(r * 0.9, A, C - 0.075, 0.025, seed + 3)} fill="#f7d083" />
      <path d={fan(r * 0.845, A + 0.012, C - 0.1, 0.022, seed + 4)} fill="#cf8b36" />
      <path d={fan(r * 0.822, A, C - 0.12, 0.024, seed + 5)} fill="#f4c56b" />
      <path d={`M${r * 0.1} ${-r * 0.06}L${Math.cos(A) * r * 0.76} ${Math.sin(A) * r * 0.72}`} stroke="#fde6a8" strokeWidth={r * 0.07} strokeLinecap="round" opacity=".85" />
      <g fill="none" strokeLinecap="round">
        <path d={flecks(seed + 12, r * r / 260, inside(0.24, 0.72), [r * 0.02, r * 0.1])} stroke="#fbe0a0" strokeWidth={r * 0.05} />
        <path d={flecks(seed + 6, r * r / 170, inside(0.17, 0.75), [r * 0.004, r * 0.06])} stroke="#dc9438" strokeWidth={r * 0.052} opacity=".85" />
        <path d={flecks(seed + 7, r * r / 120, inside(0.15, 0.77), [0.1, r * 0.035])} stroke="#a85c1b" strokeWidth={r * 0.022} opacity=".85" />
        <path d={flecks(seed + 8, r * r / 200, inside(0.74, 0.79, 1), [r * 0.02, r * 0.1])} stroke="#c67a27" strokeWidth={r * 0.03} opacity=".8" />
      </g>
    </g>
  );
}

/** Half a lemon, cut side up. */
export function LemonHalf({ x = 0, y = 0, r = 20, turn = 0, seed = 2 }: { x?: number; y?: number; r?: number; turn?: number; seed?: number }) {
  const n = 9, k = rnd(seed), seg = Array.from({ length: n }, (_, i) => { const a = (i / n) * 2 * Math.PI, b = ((i + 1) / n) * 2 * Math.PI, g = 0.075, q = r * 0.76, p = (t: number, z: number): Pt => [Math.cos(t) * z, Math.sin(t) * z]; return loop([p((a + b) / 2, r * 0.11), p(a + g, r * 0.42), p(a + g * 0.8, q * 0.93), p((a + b) / 2, q * 1.02), p(b - g * 0.8, q * 0.93), p(b - g, r * 0.42)], 7); }).join('');
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn})`}>
      <path d={blob(seed, r, { wob: 0.015, n: 12 })} fill="#e9a90f" /><path d={blob(seed, r * 0.955, { wob: 0.015, n: 12 })} fill="#f9cf33" /><path d={blob(seed, r * 0.87, { wob: 0.012, n: 12 })} fill="#fdf4d2" />
      <path d={seg} fill="#f7ce3a" />
      <path d={Array.from({ length: 30 }, () => { const i = Math.floor(k(0, n)), t = ((i + k(0.25, 0.75)) / n) * 2 * Math.PI, q = r * k(0.28, 0.62), l = r * 0.1; return `M${(Math.cos(t) * q).toFixed(1)} ${(Math.sin(t) * q).toFixed(1)}l${(Math.cos(t) * l).toFixed(1)} ${(Math.sin(t) * l).toFixed(1)}`; }).join('')} stroke="#fff3b0" strokeWidth={r * 0.045} strokeLinecap="round" />
    </g>
  );
}

/** A knob of butter: a flat square that begins to melt. */
export function Butter({ x = 0, y = 0, s = 1, turn = 12, melt = true }: { x?: number; y?: number; s?: number; turn?: number; melt?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${s})`}>
      {melt && <path d={blob(7, 17, { wob: 0.16, n: 8 })} fill="#e8a12c" opacity=".55" />}
      <path d="M-9 -8H10V11H-9Z" fill="#dba62f" /><path d="M-10 -9.5Q-10 -11 -8.5 -11H7.5Q9 -11 9 -9.5V7.5Q9 9 7.5 9H-8.5Q-10 9 -10 7.5Z" fill="#fbe08a" /><path d="M-7.5 -8.5H4" stroke="#fff7d3" strokeWidth="2" strokeLinecap="round" />
    </g>
  );
}

/** A whole egg, lying down. */
export function Egg({ x = 0, y = 0, r = 15, turn = 0, tone = 0, high = 5, shadow = '#2a1a4a' }: { x?: number; y?: number; r?: number; turn?: number; tone?: number; high?: number; shadow?: string }) {
  const c = [['#e9b48c', '#c98a60', '#f8d5b8'], ['#f3dcc3', '#d5b292', '#fff3e4'], ['#d99a6f', '#b17146', '#eebd99']][tone % 3], a = (turn * Math.PI) / 180, un = (d: number): Pt => [d * Math.cos(a) + d * Math.sin(a), -d * Math.sin(a) + d * Math.cos(a)];
  const e = (n: number) => (n * r).toFixed(1), shape = `M0 ${e(-1.3)}C${e(0.52)} ${e(-1.3)} ${e(1)} ${e(-0.56)} ${e(1)} ${e(0.04)}C${e(1)} ${e(0.6)} ${e(0.58)} ${e(1)} 0 ${e(1)}C${e(-0.58)} ${e(1)} ${e(-1)} ${e(0.6)} ${e(-1)} ${e(0.04)}C${e(-1)} ${e(-0.56)} ${e(-0.52)} ${e(-1.3)} 0 ${e(-1.3)}Z`, [sx, sy] = un(high), [lx, ly] = un(-r * 0.1), [hx, hy] = un(-r * 0.36);
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn})`}>
      <path d={shape} transform={`translate(${sx.toFixed(1)} ${sy.toFixed(1)})`} fill={shadow} opacity=".28" />
      <path d={shape} fill={c[1]} /><path d={shape} transform={`translate(${lx.toFixed(1)} ${ly.toFixed(1)}) scale(.88)`} fill={c[0]} />
      <ellipse cx={hx.toFixed(1)} cy={(hy - r * 0.1).toFixed(1)} rx={(r * 0.26).toFixed(1)} ry={(r * 0.36).toFixed(1)} fill={c[2]} />
      <path d={dots(turn + 31, 16, inDisc(r * 0.8))} stroke={c[1]} strokeWidth={r * 0.06} strokeLinecap="round" opacity=".55" />
    </g>
  );
}
/** An egg that has just been broken into a bowl. */
export const Yolk = ({ x = 0, y = 0, r = 12, seed = 4 }: { x?: number; y?: number; r?: number; seed?: number }) => (
  <g transform={`translate(${x} ${y})`}><path d={blob(seed, r * 2, { wob: 0.14, n: 8 })} fill="#fff7dc" opacity=".72" /><circle r={r} fill="#e98a10" /><circle cx={-r * 0.09} cy={-r * 0.09} r={r * 0.88} fill="#f8ab1f" /><path d={`M${-r * 0.55} ${-r * 0.2}Q${-r * 0.5} ${-r * 0.6} ${-r * 0.08} ${-r * 0.62}`} stroke="#fff1bd" strokeWidth={r * 0.2} strokeLinecap="round" fill="none" /></g>
);
