// Volumes: a box, a cylinder, a turned piece, a shape pushed along an axis, a cast shadow. Each
// face has the class of its light (t, f, r): white until the thing has found its word (art.css).
import { createElement, Fragment, type ReactNode } from 'react';
import { hull, n1, path, tone, type P2, type P3, type Plane, type View } from './axo';

/** Several drawings, one over the other. */
export const G = (...list: ReactNode[]) => createElement(Fragment, null, ...list);
type Side = 't' | 'f' | 'r';
export const face = (d: string, side: Side, c: string, k = '') => <path d={d} className={side + k} fill={tone(c, side)} />;
/** Flat paint without a line. */
export const flat = (d: string, c: string, side: Side = 'f') => <path d={d} className={`${side} n`} fill={tone(c, side)} />;
/** A thin line. */
export const line = (d: string, w?: number) => <path d={d} className="l" strokeWidth={w} />;
/** The outline of a whole thing. */
export const edge = (pts: P2[], w?: number) => <path d={path(pts)} className="o" strokeWidth={w} />;
export const ink = (d: string) => <path d={d} className="k" />;

export interface BoxLook { /** The colours of the top and of the side, when they are not the one of the front. */ t?: string; r?: string; /** No outline. */ o?: false }
/** From its back left corner: x, y, z, then its width, its depth, its height. */
export function box(v: View, x: number, y: number, z: number, w: number, d: number, h: number, c: string, look: BoxLook = {}) {
  const Y = y + d, X = x + w, Z = z + h, p = v.p;
  const a = p(x, Y, z), b = p(X, Y, z), e = p(X, y, z), a2 = p(x, Y, Z), b2 = p(X, Y, Z), e2 = p(X, y, Z), g2 = p(x, y, Z);
  return G(face(path([a2, b2, e2, g2]), 't', look.t ?? c), face(path([a, b, b2, a2]), 'f', c), face(path([b, e, e2, b2]), 'r', look.r ?? c), look.o !== false && edge([a, b, e, e2, g2, a2]));
}
/** What a thing hides from the light: its foot, and how high it is. */
export function shade(v: View, x: number, y: number, z: number, w: number, d: number, h: number) {
  const dx = Math.min(h, 1.5) * 0.5, dy = -Math.min(h, 1.5) * 0.12;
  return <path className="s" d={path(hull([[x, y], [x + w, y], [x + w, y + d], [x, y + d]].flatMap(([i, j]) => [v.p(i, j, z), v.p(i + dx, j + dy, z)])))} />;
}
/** The same under something round. */
export function blot(v: View, x: number, y: number, z: number, r: number, h = r) {
  const [cx, cy] = v.p(x, y, z), a = r * v.s, b = a * v.se, k = Math.min(h, 1.2) * 0.42 * v.s, arc = `A${n1(a)} ${n1(b)} 0 0 1 `;
  return <path className="s" d={`M${n1(cx)} ${n1(cy + b)}${arc}${n1(cx - a)} ${n1(cy)}${arc}${n1(cx)} ${n1(cy - b)}L${n1(cx + k)} ${n1(cy - b)}${arc}${n1(cx + k + a)} ${n1(cy)}${arc}${n1(cx + k)} ${n1(cy + b)}Z`} />;
}

/** A turned piece on the point x, y, z: its radius at each height, from the foot to the top. `soft`: a curved profile. `open`: one sees inside. */
export function turned(v: View, x: number, y: number, z: number, prof: [number, number][], c: string, { soft = false, open = '' }: { soft?: boolean; open?: string } = {}) {
  const [cx, cy] = v.p(x, y, z), s = v.s, tan = v.se / v.ce, T = Math.PI / 180;
  // The profile, in small steps when it is curved.
  const q: [number, number][] = [prof[0]];
  for (let i = 0; i < prof.length - 1; i++) {
    const [a, b, e, g] = [prof[i - 1] ?? prof[i], prof[i], prof[i + 1], prof[i + 2] ?? prof[i + 1]];
    if (soft && prof.length > 2) for (const t of [0.25, 0.5, 0.75]) q.push([0, 1].map(k => 0.5 * (2 * b[k] + (e[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * e[k] - g[k]) * t * t + (3 * b[k] - a[k] - 3 * e[k] + g[k]) * t ** 3)) as [number, number]);
    q.push(e);
  }
  const n = q.length - 1, [r1, h1] = q[n], at = (r: number, h: number, a: number): P2 => [cx + r * s * Math.cos(a * T), cy - h * s * v.ce + r * s * v.se * Math.sin(a * T)];
  // Where the outline touches each circle: the steeper it widens, the more it comes to the front.
  const tip = (i: number) => { const [r, h] = q[i], [r2, h2] = q[i + 1], k = h2 === h ? Math.sign(r2 - r) * 9 : ((r2 - r) / (h2 - h)) * tan; return Math.asin(Math.max(-1, Math.min(1, k))) / T; };
  const right: P2[] = []; let last = 90;
  const turnTo = (i: number, to: number) => { const m = Math.ceil(Math.abs(to - last) / 14); for (let k = 1; k < m; k++) right.push(at(q[i][0], q[i][1], last + ((to - last) * k) / m)); last = to; };
  for (let i = 0; i < n; i++) { const a = tip(i); turnTo(i, a); right.push(at(q[i][0], q[i][1], a), at(q[i + 1][0], q[i + 1][1], a)); }
  turnTo(n, -90);
  const left = right.map(([a, b]): P2 => [2 * cx - a, b]).reverse(), front = at(q[0][0], q[0][1], 90), back = at(r1, h1, -90), body = path([front, ...right, back, ...left]);
  const K = q.map(([r, h]) => at(r, h, 63)), foot = [0, 1].map(k => at(q[0][0], q[0][1], 63 - k * 25)), dark = path([...foot, ...right.filter(([a, b]) => a > K[0][0] || b < K[0][1]), ...K.reverse()]);
  return G(<path d={body} className="u" />, flat(body, c), flat(dark, c, 'r'), r1 > 0.0001 && <ellipse cx={n1(cx)} cy={n1(cy - h1 * s * v.ce)} rx={n1(r1 * s)} ry={n1(r1 * s * v.se)} className={open ? 'r' : 't'} fill={open || tone(c, 't')} />);
}
export const tube = (v: View, x: number, y: number, z: number, r: number, h: number, c: string) => turned(v, x, y, z, [[r, 0], [r, h]], c);

/** Which light a face has, by where it looks. */
const light = (nx: number, ny: number, nz: number): Side => (nz > 0.72 * Math.hypot(nx, ny, nz) ? 't' : nx > 0.62 * Math.hypot(nx, ny, nz) ? 'r' : ny > 0.3 || nz > 0 ? 'f' : 'r');
interface Look { /** Rounded: no line between its faces, only around it. */ soft?: true; /** Another colour for some of the faces, by the number of the side. */ sides?: Record<number, string>; /** The colour of the face in front. */ cap?: string; o?: false }
/** A shape pushed along an axis: `y`, its outline in x and z (the front of a gable, a letter); `x`, in y and z (a sofa, a flight of stairs); `z`, in x and y (a floor, a table). From `a` to `b`. */
export function pushed(v: View, axis: 'x' | 'y' | 'z', shape: P2[], a: number, b: number, c: string, look: Look = {}) {
  const at = ([i, j]: P2, k: number): P3 => (axis === 'y' ? [i, k, j] : axis === 'x' ? [k, i, j] : [i, j, k]);
  const area = shape.reduce((n, [x, y], i) => { const [x2, y2] = shape[(i + 1) % shape.length]; return n + x * y2 - x2 * y; }, 0), turn = area > 0 ? 1 : -1;
  const eye: P3 = [v.sa * v.ce, v.ca * v.ce, v.se];
  const sides = shape.map((q, i) => {
    const r = shape[(i + 1) % shape.length], nu = (r[1] - q[1]) * turn, nw = -(r[0] - q[0]) * turn, n = at([nu, nw], 0);
    const see = n[0] * eye[0] + n[1] * eye[1] + n[2] * eye[2], m = at([(q[0] + r[0]) / 2, (q[1] + r[1]) / 2], (a + b) / 2);
    return { i, see, far: m[0] * eye[0] + m[1] * eye[1] + m[2] * eye[2], d: v.poly([at(q, a), at(r, a), at(r, b), at(q, b)]), side: light(...n) };
  }).filter(f => f.see > 1e-6).sort((f, g) => f.far - g.far);
  const cap: Side = axis === 'y' ? 'f' : axis === 'x' ? 'r' : 't';
  return G(...sides.map(f => (look.soft ? <path d={f.d} className={`${f.side} q`} fill={tone(look.sides?.[f.i] ?? c, f.side)} style={{ stroke: tone(look.sides?.[f.i] ?? c, f.side) }} /> : face(f.d, f.side, look.sides?.[f.i] ?? c))), look.soft && <path d={path(hull(shape.flatMap(q => [v.p(...at(q, a)), v.p(...at(q, b))])))} className="o" />, face(v.poly(shape.map(q => at(q, b))), cap, look.cap ?? c), look.o !== false && !look.soft && <path d={path(hull(shape.flatMap(q => [v.p(...at(q, a)), v.p(...at(q, b))])))} className="o" />);
}

/** A drawing in centimetres on a plane, filled. */
export const put = (v: View, plane: Plane, at: P3, d: string, c: string, k = '') => <path d={v.on(plane, at, d)} className={(plane === 'g' ? 't' : typeof plane === 'string' ? plane : 'f') + k} fill={plane === 'r' ? tone(c, 'r') : c} />;
/** A round thing that faces the reader: a clock, a wheel. Its middle, its radius and its thickness. */
export const disc = (v: View, x: number, y: number, z: number, r: number, thick: number, c: string, plane: 'f' | 'r' = 'f') => {
  const ring = (k: number) => Array.from({ length: 28 }, (_, i): P2 => { const a = (i / 28) * 2 * Math.PI; return plane === 'f' ? v.p(x + r * Math.cos(a), y + k, z + r * Math.sin(a)) : v.p(x + k, y + r * Math.cos(a), z + r * Math.sin(a)); });
  return G(<path d={path(hull([...ring(0), ...ring(thick)]))} className="r" fill={tone(c, 'r')} />, <path d={path(ring(thick))} className={plane} fill={plane === 'r' ? tone(c, 'r') : c} />);
};
/** A bar between two points: a leg, a rail, a handle. `w`: how thick, in metres. */
export const rod = (v: View, a: P3, b: P3, w: number, c: string, ...more: P3[]) => { const d = path([a, b, ...more].map(q => v.p(...q)), false), k = w * v.s; return G(<path d={d} fill="none" className="ro" style={{ strokeWidth: k + 1.5 }} />, <path d={d} fill="none" className="rd" style={{ strokeWidth: k, stroke: c }} />); };
/** The points of a rectangle whose top corners are round (x and z, or y and z). */
export const dome = (x: number, z: number, w: number, h: number, r: number, n = 4): P2[] => [[x, z], [x + w, z], ...Array.from({ length: n + 1 }, (_, i): P2 => { const a = (i / n) * Math.PI / 2; return [x + w - r + r * Math.cos(a), z + h - r + r * Math.sin(a)]; }), ...Array.from({ length: n + 1 }, (_, i): P2 => { const a = Math.PI / 2 + (i / n) * Math.PI / 2; return [x + r + r * Math.cos(a), z + h - r + r * Math.sin(a)]; })];
export const mark = (v: View, plane: Plane, at: P3, d: string, w?: number) => line(v.on(plane, at, d), w);
/** A rectangle, a circle and a rounded rectangle, in centimetres. */
export const R = (x: number, y: number, w: number, h: number) => `M${x} ${y}L${x + w} ${y}L${x + w} ${y + h}L${x} ${y + h}Z`;
export const O = (x: number, y: number, r: number, q = r) => { const k = 0.552; return `M${x - r} ${y}C${x - r} ${y - q * k} ${x - r * k} ${y - q} ${x} ${y - q}C${x + r * k} ${y - q} ${x + r} ${y - q * k} ${x + r} ${y}C${x + r} ${y + q * k} ${x + r * k} ${y + q} ${x} ${y + q}C${x - r * k} ${y + q} ${x - r} ${y + q * k} ${x - r} ${y}Z`; };
export const RR = (x: number, y: number, w: number, h: number, r: number) => `M${x + r} ${y}L${x + w - r} ${y}Q${x + w} ${y} ${x + w} ${y + r}L${x + w} ${y + h - r}Q${x + w} ${y + h} ${x + w - r} ${y + h}L${x + r} ${y + h}Q${x} ${y + h} ${x} ${y + h - r}L${x} ${y + r}Q${x} ${y} ${x + r} ${y}Z`;
/** Words on a plane. */
export const words = (v: View, plane: Plane, at: P3, text: string, size: number, c: string, { anchor = 'middle', cls = '', spacing }: { anchor?: 'start' | 'middle' | 'end'; cls?: string; spacing?: number } = {}) => (
  <text transform={v.matrix(plane, at)} fontSize={size} textAnchor={anchor} fill={c} letterSpacing={spacing} className={`mv-paint ${cls}`}>{text}</text>
);
