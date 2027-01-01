// Big limbs, in the flat of the page: a line, its width at each point, and the side that is in the shade.
import type { ReactNode } from 'react';
import { n1, path, tone, type P2 } from './axo';
import { flat, G, line } from './solid';

/** Points and widths along a smooth line. */
function along(pts: P2[], ws: number[], k = 7) {
  const out: { p: P2; w: number }[] = [], q = (i: number) => pts[Math.max(0, Math.min(pts.length - 1, i))];
  for (let i = 0; i < pts.length - 1; i++) for (let s = 0; s < k; s++) {
    const t = s / k, f = (a: number, b: number, c: number, d: number) => 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3), [a, b, c, d] = [q(i - 1), q(i), q(i + 1), q(i + 2)];
    out.push({ p: [f(a[0], b[0], c[0], d[0]), f(a[1], b[1], c[1], d[1])], w: ws[i] + (ws[i + 1] - ws[i]) * (t * t * (3 - 2 * t)) });
  }
  out.push({ p: pts[pts.length - 1], w: ws[ws.length - 1] });
  return out;
}
/** A thick thing that follows a line. `cap`: its end is round. `shade`: 1 or -1, the side in the shade. */
export function thick(pts: P2[], ws: number[], c: string, { cap = true, foot, shade, open }: { cap?: boolean; /** Its beginning is round too. */ foot?: boolean; shade?: 1 | -1; open?: boolean } = {}) {
  const S = along(pts, ws), N = S.map((_, i): P2 => { const a = S[Math.max(0, i - 1)].p, b = S[Math.min(S.length - 1, i + 1)].p, l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; });
  const off = (i: number, k: number): P2 => [S[i].p[0] + N[i][0] * S[i].w * k, S[i].p[1] + N[i][1] * S[i].w * k], all = S.map((_, i) => i);
  const side = shade ?? (N.reduce((t, n) => t + n[0] * 0.5 + n[1], 0) > 0 ? 1 : -1), e = S.length - 1, a = Math.atan2(N[e][1], N[e][0]);
  const round = cap ? [0.2, 0.4, 0.6, 0.8].map((t): P2 => [S[e].p[0] + Math.cos(a - Math.PI * t) * S[e].w * 0.5, S[e].p[1] + Math.sin(a - Math.PI * t) * S[e].w * 0.5]) : [];
  const start = foot ? [0.2, 0.4, 0.6, 0.8].map((t): P2 => { const [x, y] = N[0], c = Math.cos(Math.PI * t), s = Math.sin(Math.PI * t), r = S[0].w / 2; return [S[0].p[0] - (x * c + y * s) * r, S[0].p[1] - (y * c - x * s) * r]; }) : [];
  const edge = [...all.map(i => off(i, 0.5)), ...round, ...all.map(i => off(i, -0.5)).reverse(), ...start];
  return G(flat(path(edge), c), flat(path([...all.map(i => off(i, side * 0.5)), ...all.map(i => off(i, side * 0.2)).reverse()]), c, 'r'), <path d={path(edge, !open)} className="o" style={{ strokeWidth: 1.9 }} />);
}
/** A round part, and its shade. */
export const lump = (x: number, y: number, rx: number, ry: number, c: string, turn = 0): ReactNode => <g transform={`rotate(${turn} ${x} ${y})`}><ellipse cx={x} cy={y} rx={rx} ry={ry} className="f n" fill={c} /><path d={`M${n1(x + rx * 0.5)} ${n1(y - ry * 0.86)}A${rx} ${ry} 0 0 1 ${n1(x - rx * 0.2)} ${n1(y + ry * 0.98)}Q${n1(x + rx * 0.75)} ${n1(y + ry * 0.55)} ${n1(x + rx * 0.5)} ${n1(y - ry * 0.86)}Z`} className="r n" fill={tone(c, 'r')} /><ellipse cx={x} cy={y} rx={rx} ry={ry} className="o" style={{ strokeWidth: 1.9 }} /></g>;
/** A hand, open, seen from its palm; its fingers up. 100 high. */
export const palm = (c: string) => ({
  thumb: thick([[-14, -14], [-36, -34], [-46, -54]], [26, 19, 15], c), hand: <><path d="M-24 0C-28 -16 -27 -34 -24 -46L24 -48C28 -34 26 -14 20 0Z" className="f" fill={c} />{line('M-18 -30Q-4 -22 18 -36M-16 -12Q-10 -30 6 -42', 1)}</>,
  fingers: [[-18, -44, -24, -92, 14], [-6, -47, -7, -102, 14.5], [7, -48, 11, -99, 14], [19, -45, 28, -84, 12.5]].map(([a, b, d, e, w], i) => <g key={i}>{thick([[a, b], [(a + d) / 2, (b + e) / 2], [d, e]], [w + 1, w, w - 1.5], c)}{line(`M${n1(a + (d - a) * 0.42 - 5)} ${n1(b + (e - b) * 0.42)}L${n1(a + (d - a) * 0.42 + 5)} ${n1(b + (e - b) * 0.42 - 1)}`)}</g>),
});
