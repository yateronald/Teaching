// The town after dark: houses whose windows can be lit, stars, fireworks.
import { C, n1, seeded, type P3, type View } from './axo';
import { G, pushed, R } from './solid';

export const NAVY = '#16224f', WALLS = ['#3c4f95', '#4a3f86', '#2f5f8f', '#54407c', '#345a86'];
/** A house of the square, its roof along its wing: `l`, the left one (it looks to the right), `r`, the right one. */
export function home(v: View, wing: 'l' | 'r', from: number, w: number, h: number, c: string, roof = '#7c3f58', top = 1.1, deep = 2.4) {
  const s: [number, number][] = [[-deep, 0], [0, 0], [0, h], [0.14, h - 0.08], [-deep / 2, h + top], [-deep, h]];
  return pushed(v, wing === 'l' ? 'y' : 'x', s, from, from + w, c, { sides: { 3: roof, 4: roof } });
}
/** The windows of one of them: two floors, `n` in a row. */
export function panes(v: View, wing: 'l' | 'r', from: number, w: number, h: number, n: number, c: string, door = -1, rows = 2) {
  const out: React.ReactNode[] = [], W = 66, H = 104, step = w / n;
  for (let i = 0; i < n; i++) for (let j = 0; j < rows; j++) {
    const mid = from + (i + 0.5) * step, z = h - 0.5 - j * ((h - 0.5) / rows), isDoor = j === rows - 1 && i === door, at: P3 = wing === 'l' ? [0, mid + W / 200, z] : [mid - W / 200, 0, z], plane = wing === 'l' ? 'r' as const : 'f' as const, d = isDoor ? R(0, 0, W, z * 100) : R(0, 0, W, H);
    out.push(<g key={`${i}.${j}`}><path d={v.on(plane, at, d)} className="f" fill={isDoor ? C.coral : c} />{!isDoor && <path d={v.on(plane, at, `M${W / 2} 0L${W / 2} ${H}M0 ${H * 0.4}L${W} ${H * 0.4}`)} className="l" />}</g>);
  }
  return G(...out);
}
export const star = (x: number, y: number, r: number, c: string = '#ffe9a3', k = 'f') => <path key={`${x}.${y}`} d={`M${x} ${y - r}L${n1(x + r * 0.27)} ${n1(y - r * 0.33)}L${n1(x + r * 0.95)} ${n1(y - r * 0.31)}L${n1(x + r * 0.43)} ${n1(y + r * 0.13)}L${n1(x + r * 0.59)} ${n1(y + r * 0.81)}L${x} ${n1(y + r * 0.42)}L${n1(x - r * 0.59)} ${n1(y + r * 0.81)}L${n1(x - r * 0.43)} ${n1(y + r * 0.13)}L${n1(x - r * 0.95)} ${n1(y - r * 0.31)}L${n1(x - r * 0.27)} ${n1(y - r * 0.33)}Z`} className={k} fill={c} />;
/** Small ones, that no word is for. */
export const twinkle = (n: number, x: number, y: number, w: number, h: number, seed: number) => { const r = seeded(seed * 91); return <path d={Array.from({ length: n }, () => `M${n1(x + r() * w)} ${n1(y + r() * h)}h.1`).join('')} style={{ stroke: '#fff6d0', strokeWidth: 3, strokeLinecap: 'round' }} />; };
export const moon = (x: number, y: number, r: number) => G(<circle cx={x} cy={y} r={r} className="f" fill="#fff3c4" />, <circle cx={x - r * 0.35} cy={y - r * 0.2} r={r * 0.2} className="t" fill="#ecdca0" />, <circle cx={x + r * 0.3} cy={y + r * 0.36} r={r * 0.26} className="t" fill="#ecdca0" />, <circle cx={x + r * 0.3} cy={y - r * 0.45} r={r * 0.12} className="t" fill="#ecdca0" />);
/** A firework: rays and drops, from the middle. */
export const burst = (x: number, y: number, r: number, c: string, n = 14) => <g key={`${x}`}><path d={Array.from({ length: n }, (_, i) => { const a = (i / n) * 2 * Math.PI, at = (q: number) => `${n1(x + q * Math.cos(a))} ${n1(y + q * Math.sin(a))}`; return `M${at(r * 0.2)}L${at(r * 0.52)}M${at(r * 0.64)}L${at(r * 0.84)}`; }).join('')} className="o" style={{ strokeWidth: r > 50 ? 4 : 3.2, stroke: c }} />{Array.from({ length: n }, (_, i) => { const a = (i / n) * 2 * Math.PI; return <circle key={i} cx={n1(x + r * Math.cos(a))} cy={n1(y + r * Math.sin(a))} r={r > 50 ? 3.6 : 2.8} className="f n" fill={i % 2 ? '#fff6d0' : c} />; })}</g>;
export const bulbs = (pts: [number, number][], k = 1) => G(<path d={`M${pts[0].join(' ')}${pts.slice(1).map((p, i) => `Q${(pts[i][0] + p[0]) / 2} ${Math.max(pts[i][1], p[1]) + 26 * k} ${p.join(' ')}`).join('')}`} className="l" style={{ strokeWidth: 2 }} />, ...pts.slice(1).flatMap((p, i) => [0.14, 0.32, 0.5, 0.68, 0.86].map((t, j) => { const a = pts[i], m = [(a[0] + p[0]) / 2, Math.max(a[1], p[1]) + 26 * k], q = (k2: 0 | 1) => (1 - t) ** 2 * a[k2] + 2 * t * (1 - t) * m[k2] + t * t * p[k2]; return <circle key={`${i}.${j}`} cx={n1(q(0))} cy={n1(q(1) + 7 * k)} r={6.4 * k} className="f" fill={[C.coral, C.sun, '#7cc4e4', '#8fd38a', '#f8bdb5'][(i * 2 + j) % 5]} />; })));
