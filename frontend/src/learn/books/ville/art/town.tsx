// Outside: houses, roofs and their tiles, shutters, balconies, trees, lamps, the pigeon.
import { C, INK, n1, path, pt, seeded, tone, type P2, type P3, type Plane, type View } from './axo';
import { blot, box, face, flat, G, line, mark, O, put, pushed, R, rod, tube, turned } from './solid';

/** Patches of round tiles on a slope: `W` along the roof, `H` down it, in centimetres. All over it when `all`. */
export function tiles(v: View, plane: Plane, at: P3, W: number, H: number, seed = 3, size = 26, all = false) {
  const rnd = seeded(seed * 911), rows = Math.floor(H / size), cols = Math.floor(W / size); let d = '';
  const patch = Array.from({ length: Math.max(3, Math.round((rows * cols) / 26)) }, () => [rnd() * rows, rnd() * cols, 1.2 + rnd() * 2.2, 1.6 + rnd() * 3]);
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    if (!all && !patch.some(([a, b, h, w]) => Math.abs(r - a) < h && Math.abs(c - b) < w)) continue;
    const x = c * size + (r % 2 ? size / 2 : 0), y = r * size + size * 0.4;
    if (x + size > W) continue;
    d += `M${x} ${y}Q${x + size * 0.1} ${y + size * 0.62} ${x + size / 2} ${y + size * 0.62}Q${x + size * 0.9} ${y + size * 0.62} ${x + size} ${y}`;
  }
  return <path d={v.on(plane, at, d)} className="l" />;
}
/** Bricks here and there on a wall. */
export function bricks(v: View, plane: 'f' | 'r', at: P3, W: number, H: number, seed = 5, n = 5) {
  const rnd = seeded(seed * 577); let d = '';
  for (let i = 0; i < n; i++) { const x = Math.floor((10 + rnd() * (W - 56)) / 12) * 12, y = Math.floor((rnd() * (H - 20)) / 8) * 8; d += `M${x} ${y}L${x + 24} ${y}M${x + 12} ${y}L${x + 12} ${y + 8}M${x - 8} ${y + 8}L${x + 30} ${y + 8}M${x + 24} ${y + 8}L${x + 24} ${y + 16}M${x + 2} ${y + 16}L${x + 36} ${y + 16}`; }
  return <path d={v.on(plane, at, d)} className="l" />;
}
const len = (a: P3, b: P3) => Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
const dir = (a: P3, b: P3): P3 => { const l = len(a, b); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l, (b[2] - a[2]) / l]; };
/** A slope of roof between its ridge (from, to) and its lower edge. */
export function slope(v: View, a: P3, b: P3, down: P3, side: 't' | 'f' | 'r', c: string, seed = 1, size = 26, all = false) {
  const e: P3 = [b[0] + down[0], b[1] + down[1], b[2] + down[2]], f: P3 = [a[0] + down[0], a[1] + down[1], a[2] + down[2]];
  return G(face(v.poly([a, b, e, f]), side, c), tiles(v, [dir(a, b), dir(a, f)], a, len(a, b) * 100, len(a, f) * 100, seed, size, all));
}
/** A window of a house seen from outside, with its shutters. */
export function pane(v: View, plane: 'f' | 'r', at: P3, w: number, h: number, { shut = '', sky = '#7cc4e4', sill = true, lit = false }: { shut?: string; sky?: string; sill?: boolean; lit?: boolean } = {}) {
  const slats = (x: number) => Array.from({ length: Math.floor((h - 12) / 9) }, (_, i) => `M${x + 3} ${9 + i * 9}L${x + w * 0.46 - 3} ${9 + i * 9}`).join('');
  return G(put(v, plane, at, R(-3, -3, w + 6, h + 6), '#ffffff'), put(v, plane, at, R(0, 0, w, h), lit ? C.sun : sky), mark(v, plane, at, `M${w / 2} 0L${w / 2} ${h}M0 ${h * 0.36}L${w} ${h * 0.36}`, 1.1),
    shut && G(put(v, plane, at, R(-w * 0.52, -1, w * 0.46, h + 2), shut), put(v, plane, at, R(w * 1.06, -1, w * 0.46, h + 2), shut), mark(v, plane, at, slats(-w * 0.52) + slats(w * 1.06))), sill && put(v, plane, at, R(-6, h + 3, w + 12, 5), '#ffffff'));
}
export interface HouseLook { wall?: string; roof?: string; ridge?: 'x' | 'y'; top?: number; far?: boolean; seed?: number; chimney?: boolean; win?: [number, number]; shut?: string; size?: number }
/** A whole house, from its back left corner. */
export function house(v: View, x: number, y: number, z: number, w: number, d: number, h: number, { wall = '#ffffff', roof = C.brick, ridge = 'x', top = 1.6, seed = 1, chimney = true, win = [2, 2], shut = '', size = 34 }: HouseLook = {}) {
  const Z = z + h, X = x + w, Y = y + d, k = 0.16, [nx, nz] = win, out: React.ReactNode[] = [];
  if (ridge === 'x') {
    out.push(pushed(v, 'x', [[y, z], [Y, z], [Y, Z], [y + d / 2, Z + top], [y, Z]], x, X, wall));
    if (chimney) out.push(box(v, x + w * 0.24, y + d * 0.3, Z + top * 0.55, 0.42, 0.42, top * 0.45 + 0.6, C.brick), box(v, x + w * 0.24 - 0.05, y + d * 0.3 - 0.05, Z + top + 0.6, 0.52, 0.52, 0.12, '#ffffff'));
    out.push(slope(v, [x - k, y + d / 2, Z + top + 0.06], [X + k, y + d / 2, Z + top + 0.06], [0, d / 2 + k, -top - (k * top * 2) / d], 'f', roof, seed, size), face(v.poly([[X + k, y + d / 2, Z + top + 0.06], [X + k, Y + k, Z - (k * top * 2) / d + 0.06], [X + k, Y + k, Z - (k * top * 2) / d - 0.08], [X + k, y + d / 2, Z + top - 0.08]]), 'r', '#ffffff'));
  } else {
    out.push(pushed(v, 'y', [[x, z], [X, z], [X, Z], [x + w / 2, Z + top], [x, Z]], y, Y, wall));
    if (chimney) out.push(box(v, x + w * 0.62, y + d * 0.3, Z + top * 0.4, 0.42, 0.42, top * 0.6 + 0.5, C.brick), box(v, x + w * 0.62 - 0.05, y + d * 0.3 - 0.05, Z + top + 0.5, 0.52, 0.52, 0.12, '#ffffff'));
    const e = (k * top * 2) / w;
    out.push(slope(v, [x + w / 2, Y + k, Z + top + 0.08], [x + w / 2, y - k, Z + top + 0.08], [w / 2 + k, 0, -top - e], 'r', roof, seed, size), face(v.poly([[x - k, Y + k, Z - e - 0.06], [x + w / 2, Y + k, Z + top - 0.08], [X + k, Y + k, Z - e - 0.06], [X + k, Y + k, Z - e + 0.08], [x + w / 2, Y + k, Z + top + 0.08], [x - k, Y + k, Z - e + 0.08]]), 'f', '#ffffff'));
  }
  const W = Math.min(90, (w * 100) / (nx * 1.9 + 0.4)), H = Math.min(130, (h * 100) / (nz * 1.8 + 0.2));
  for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) out.push(pane(v, 'f', [x + ((i + 0.5) * w) / nx - W / 200, Y, Z - ((j + 0.5) * h) / nz + H / 200], W, H, { shut, sill: false }));
  const m = Math.max(1, Math.round(d / 2.4));
  for (let i = 0; i < m; i++) for (let j = 0; j < nz; j++) out.push(pane(v, 'r', [X, Y - ((i + 0.5) * d) / m + W / 200, Z - ((j + 0.5) * h) / nz + H / 200], W, H, { sill: false }));
  return G(...out);
}
/** A house far away: a few faces, its windows in one stroke. */
export function tiny(v: View, x: number, y: number, z: number, w: number, d: number, h: number, top: number, wall: string, roof: string, ridge: 'x' | 'y') {
  const X = x + w, Y = y + d, Z = z + h, k = 0.18, side = V3(v, [[X, y, z], [X, Y, z], [X, Y, Z], ...(ridge === 'x' ? [[X, y + d / 2, Z + top] as P3] : []), [X, y, Z]]), front = V3(v, [[x, Y, z], [X, Y, z], [X, Y, Z], ...(ridge === 'y' ? [[x + w / 2, Y, Z + top] as P3] : []), [x, Y, Z]]);
  const n = Math.max(1, Math.round(w / 1.3)), m = Math.max(1, Math.round(h / 1.7)); let win = '', win2 = '';
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) win += v.on('f', [x + ((i + 0.5) * w) / n - 0.3, Y, Z - ((j + 0.5) * h) / m + 0.45], R(0, 0, 60, 90));
  for (let j = 0; j < m; j++) win2 += v.on('r', [X, y + d / 2 + 0.3, Z - ((j + 0.5) * h) / m + 0.45], R(0, 0, 60, 90));
  const slopes = ridge === 'x' ? <path d={V3(v, [[x - k, y + d / 2, Z + top + 0.05], [X + k, y + d / 2, Z + top + 0.05], [X + k, Y + k, Z - 0.12], [x - k, Y + k, Z - 0.12]])} className="f" fill={roof} /> : <path d={V3(v, [[x + w / 2, Y + k, Z + top + 0.05], [x + w / 2, y - k, Z + top + 0.05], [X + k, y - k, Z - 0.12], [X + k, Y + k, Z - 0.12]])} className="r" fill={tone(roof, 'r')} />;
  const rows = [0.25, 0.5, 0.75].map(t => (ridge === 'x' ? path([v.p(x - k, y + d / 2 + (d / 2 + k) * t, Z + top - (top + 0.12) * t), v.p(X + k, y + d / 2 + (d / 2 + k) * t, Z + top - (top + 0.12) * t)], false) : path([v.p(x + w / 2 + (w / 2 + k) * t, Y + k, Z + top - (top + 0.12) * t), v.p(x + w / 2 + (w / 2 + k) * t, y - k, Z + top - (top + 0.12) * t)], false))).join('');
  return G(<path d={side} className="r" fill={tone(wall, 'r')} />, <path d={front} className="f" fill={wall} />, <path d={win + win2} className="f" fill="#7cc4e4" />, slopes, <path d={rows} className="l" />);
}
const V3 = (v: View, pts: P3[]) => v.poly(pts);
/** The crown of a tree: balls of leaves, each with its side in the shade. */
export function crown(cx: number, cy: number, r: number, c: string, seed = 1) {
  const cloud = (x: number, y: number, q: number, n = 11): string => { const P = Array.from({ length: n + 1 }, (_, i): P2 => { const a = ((i / n) * 2 + 0.1) * Math.PI; return [x + q * Math.cos(a), y + q * 0.94 * Math.sin(a)]; }); return `M${pt(P[0])}${P.slice(1).map((p, i) => { const k = Math.hypot(p[0] - P[i][0], p[1] - P[i][1]) * 0.6; return `A${n1(k)} ${n1(k)} 0 0 1 ${pt(p)}`; }).join('')}Z`; };
  const rnd = seeded(seed * 131 + 7); let ticks = '';
  for (let i = 0; i < 16; i++) { const a = rnd() * 6.3, q = Math.sqrt(rnd()) * r * 0.82, x = cx + q * Math.cos(a), y = cy + q * Math.sin(a); ticks += `M${n1(x)} ${n1(y)}q${n1(r * 0.05)} ${n1(-r * 0.09)} ${n1(r * 0.12)} ${n1(-r * 0.02)}`; }
  return G(<path d={cloud(cx, cy, r)} className="f" fill={c} />, flat(`${cloud(cx + r * 0.3, cy + r * 0.28, r * 0.62, 9)}`, c, 'r'), <path d={cloud(cx, cy, r)} className="l" style={{ strokeWidth: 1.4 }} />, line(ticks));
}
export function tree(v: View, x: number, y: number, z: number, h: number, r: number, c: string = C.leaf, seed = 1) {
  const [cx, cy] = v.p(x, y, z + h), s = v.s;
  return G(blot(v, x + 0.3, y, z, r * 0.8, 0.2), rod(v, [x, y, z], [x, y, z + h], 0.16, C.oak), rod(v, [x, y, z + h * 0.62], [x + r * 0.42, y, z + h * 0.92], 0.07, C.oak), crown(cx - r * s * 0.5, cy + r * s * 0.05, r * s * 0.62, c, seed), crown(cx + r * s * 0.5, cy + r * s * 0.08, r * s * 0.6, c, seed + 2), crown(cx, cy - r * s * 0.42, r * s * 0.76, c, seed + 4));
}
export function bush(v: View, x: number, y: number, z: number, r: number, c: string = C.meadow, seed = 1, flowers = '') {
  const [cx, cy] = v.p(x, y, z), k = r * v.s, rnd = seeded(seed * 71);
  return G(blot(v, x, y, z, r, 0.2), crown(cx, cy - k * 0.62, k * 0.86, c, seed), flowers && Array.from({ length: 6 }, (_, i) => <circle key={i} cx={n1(cx + (rnd() - 0.5) * k * 1.4)} cy={n1(cy - k * 0.6 + (rnd() - 0.5) * k)} r={n1(k * 0.09)} className="f" fill={flowers} />));
}
export const streetLamp = (v: View, x: number, y: number, z: number, h = 3.2, on = false) => G(blot(v, x, y, z, 0.1, 0.6), tube(v, x, y, z, 0.11, 0.3, C.deep), rod(v, [x, y, z + 0.3], [x, y, z + h], 0.06, C.deep), turned(v, x, y, z + h, [[0.08, 0], [0.17, 0.34]], on ? C.sun : '#ffffff'), turned(v, x, y, z + h + 0.34, [[0.2, 0], [0.05, 0.14], [0.03, 0.22]], C.deep));
export function fence(v: View, x: number, y: number, z: number, w: number, c = '#ffffff', h = 0.8) {
  const n = Math.round(w / 0.19);
  return G(box(v, x, y - 0.03, z + 0.2, w, 0.03, 0.07, c, { o: false }), box(v, x, y - 0.03, z + h - 0.24, w, 0.03, 0.07, c, { o: false }), ...Array.from({ length: n }, (_, i) => put(v, 'f', [x + i * 0.19 + 0.03, y, z + h], `M0 8L6 0L12 8L12 ${h * 100 - 4}L0 ${h * 100 - 4}Z`, c)));
}
export function letterBox(v: View, x: number, y: number, z: number, c: string = C.sun) {
  return G(blot(v, x, y, z, 0.1, 0.5), rod(v, [x, y, z], [x, y, z + 0.9], 0.05, C.oak), box(v, x - 0.2, y - 0.14, z + 0.86, 0.42, 0.28, 0.3, c), pushed(v, 'x', [[y - 0.18, z + 1.16], [y + 0.18, z + 1.16], [y, z + 1.32]], x - 0.24, x + 0.26, C.coral), mark(v, 'f', [x - 0.2, y + 0.14, z + 1.16], 'M8 8L34 8', 1.8), put(v, 'f', [x - 0.2, y + 0.14, z + 1.16], 'M15 14L27 14L27 22L15 22Z', '#ffffff'), mark(v, 'f', [x - 0.2, y + 0.14, z + 1.16], 'M15 14L21 18L27 14'));
}
export function balcony(v: View, x: number, y: number, z: number, w: number, d = 0.5, c: string = C.deep) {
  let bars = '', side = ''; for (let i = 0; i <= w * 100; i += 11) bars += `M${i} 0L${i} 78`; for (let i = 0; i < w * 100 - 11; i += 22) bars += `M${i} 60Q${i + 11} 34 ${i + 22} 60`; for (let i = 0; i <= d * 100; i += 12) side += `M${i} 0L${i} 78`;
  return G(box(v, x, y, z - 0.12, w, d, 0.12, '#ffffff'), <path d={v.on('r', [x + w, y + d, z + 0.8], side)} className="l" style={{ stroke: c, strokeWidth: 1.1 }} />, <path d={v.on('f', [x, y + d, z + 0.8], bars)} className="l" style={{ stroke: c, strokeWidth: 1.1 }} />, rod(v, [x, y + d, z + 0.8], [x + w, y + d, z + 0.8], 0.035, c, [x + w, y, z + 0.8]));
}
/** The pigeon that nobody can name. It stays white. On 0 0, 20 high, looking to the right. */
export const Pigeon = ({ x, y, s = 1, flip, turn = 0 }: { x: number; y: number; s?: number; flip?: boolean; turn?: number }) => (
  <g transform={`translate(${n1(x)} ${n1(y)}) scale(${flip ? -s : s} ${s}) rotate(${turn})`} style={{ '--k': (1 / s).toFixed(2) } as React.CSSProperties} className="mv-pigeon">
    <path d="M-1.4 -3.4L-1.6 0M-1.6 0L-3 .4M-1.6 0L.4 .3M2 -3.2L2.2 0M2.2 0L.8 .4M2.2 0L4.2 .3" className="l" style={{ strokeWidth: 'calc(1.1px * var(--k, 1))' }} />
    <path d="M-13.6 -3.2L-7 -8.6C-4 -11.6 -.4 -12 1.8 -14.2C2.6 -18 5 -19.8 7.4 -19.6C9.8 -19.4 11 -17.6 10.8 -15.6L13.4 -14.4L10.6 -13.6C10.6 -8.6 8 -3 1.4 -2.8C-2.4 -2.6 -5 -4 -7 -4.4L-13 -1.8Z" className="f" fill="#fff" />
    <path d="M-10.6 -4.4C-7.4 -9.4 -2 -10.6 3.4 -9.4C3 -5.6 -1.4 -3.6 -5.8 -4.6ZM-6.6 -5.6L1 -7M-4 -4.8L1.8 -5.8M3 -14.4Q6.4 -11.8 10.4 -13.4M10.8 -15.6Q9.6 -15.4 9.8 -14.2" className="l" />
    <circle cx="8" cy="-16.8" r=".85" className="k n" />
  </g>
);
export { tone, INK, O, line };
