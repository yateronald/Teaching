// The room behind the cut. x goes right, y goes down, z goes away from the reader; at z = 0 (the
// cut) a point is where it is written. Everything behind goes to one vanishing point.
import { n1 } from './ink';

export type P3 = [x: number, y: number, z: number];
export type P2 = [x: number, y: number];
const PI2 = Math.PI * 2;

/** The outline of a cloud of points. */
export function hull(points: P2[]): P2[] {
  const p = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cross = (o: P2, a: P2, b: P2) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const half = (list: P2[]) => { const h: P2[] = []; for (const q of list) { while (h.length > 1 && cross(h[h.length - 2], h[h.length - 1], q) <= 0) h.pop(); h.push(q); } h.pop(); return h; };
  return [...half(p), ...half(p.reverse())];
}
export const path = (points: P2[], open?: boolean) => `M${points.map(([x, y]) => `${n1(x)} ${n1(y)}`).join('L')}${open ? '' : 'Z'}`;

export interface Lamp { x: number; /** The height of its rim. */ y: number; z: number; /** The radius of its rim. */ r: number; /** Half the angle of its cone, in degrees. */ a: number }

/** `vx`, `vy`: the vanishing point; `d`: how far the reader stands from the cut. */
export function space(vx: number, vy: number, d: number) {
  const k = (z: number) => d / (d + z);
  const at = (x: number, y: number, z = 0): P2 => [vx + (x - vx) * k(z), vy + (y - vy) * k(z)];
  const all = (p: P3[]) => p.map(q => at(...q));
  const ring = (x: number, y: number, z: number, r: number, m = 36): P2[] => Array.from({ length: m }, (_, i) => at(x + Math.cos((i / m) * PI2) * r, y, z + Math.sin((i / m) * PI2) * r));
  return {
    vx, vy, d, k, at,
    poly: (...p: P3[]) => path(all(p)),
    line: (...p: P3[]) => path(all(p), true),
    /** A circle lying flat. */
    disc: (x: number, y: number, z: number, r: number) => path(ring(x, y, z, r)),
    /** What a lamp lights in the air and on the floor `floor`. */
    cone: (l: Lamp, floor: number, wide = 1) => path(hull([...ring(l.x, l.y, l.z, l.r), ...ring(l.x, floor, l.z, l.r + (floor - l.y) * Math.tan((l.a * wide * Math.PI) / 180))])),
    pool: (l: Lamp, floor: number, wide = 1) => path(ring(l.x, floor, l.z, l.r + (floor - l.y) * Math.tan((l.a * wide * Math.PI) / 180), 48)),
    /** What it lights on the wall at the back (`z`), down to `floor`: a hyperbola. */
    scallop: (l: Lamp, z: number, floor: number, wide = 1) => {
      const t = Math.tan((l.a * wide * Math.PI) / 180), dz = z - l.z, top = l.y + Math.max(0, (dz - l.r) / t); if (top >= floor) return '';
      const side: P2[] = []; for (let i = 0; i <= 16; i++) { const y = top + (floor - top) * (i / 16) ** 2, r = l.r + (y - l.y) * t; side.push([Math.sqrt(Math.max(0, r * r - dz * dz)), y]); }
      return path([...side.map(([x, y]) => at(l.x + x, y, z)), ...side.reverse().map(([x, y]) => at(l.x - x, y, z))]);
    },
    /** The same on a wall at the side (`x`), from the cut to `z`. */
    side: (l: Lamp, x: number, z: number, floor: number, wide = 1) => {
      const t = Math.tan((l.a * wide * Math.PI) / 180), dx = Math.abs(x - l.x), up: P2[] = [], down: P2[] = [];
      for (let i = 0; i <= 24; i++) { const q = z * (i / 24), y = l.y + Math.max(0, (Math.hypot(dx, q - l.z) - l.r) / t); if (y < floor) { up.push(at(x, y, q)); down.unshift(at(x, floor, q)); } }
      return up.length < 2 ? '' : path([...up, ...down]);
    },
    /** A box standing on `y`: the faces one sees. `x`: its left side, `z`: its front. */
    box: (x: number, y: number, z: number, w: number, h: number, dd: number) => {
      const X = x + w, Y = y - h, Z = z + dd, f = (...p: P3[]) => path(all(p));
      return {
        front: f([x, Y, z], [X, Y, z], [X, y, z], [x, y, z]),
        top: Y > vy ? f([x, Y, z], [X, Y, z], [X, Y, Z], [x, Y, Z]) : '',
        under: y < vy ? f([x, y, z], [X, y, z], [X, y, Z], [x, y, Z]) : '',
        side: x > vx ? f([x, Y, z], [x, Y, Z], [x, y, Z], [x, y, z]) : X < vx ? f([X, Y, z], [X, Y, Z], [X, y, Z], [X, y, z]) : '',
      };
    },
    /** A drum standing on `y`: its body, its top and its foot. */
    drum: (x: number, y: number, z: number, r: number, h: number, r2 = r) => {
      const e = (yy: number, q: number) => { const [a, b] = at(x, yy, z), ry = Math.abs(at(x, yy, z - q)[1] - at(x, yy, z + q)[1]) / 2; return { x: a, y: b, rx: q * k(z), ry }; };
      const b = e(y, r), t = e(y - h, r2);
      return {
        body: `M${n1(t.x - t.rx)} ${n1(t.y)}A${n1(t.rx)} ${n1(t.ry)} 0 0 1 ${n1(t.x + t.rx)} ${n1(t.y)}L${n1(b.x + b.rx)} ${n1(b.y)}A${n1(b.rx)} ${n1(b.ry)} 0 0 1 ${n1(b.x - b.rx)} ${n1(b.y)}Z`,
        half: `M${n1(t.x)} ${n1(t.y + t.ry)}Q${n1(t.x + t.rx * 0.8)} ${n1(t.y + t.ry * 0.7)} ${n1(t.x + t.rx)} ${n1(t.y)}L${n1(b.x + b.rx)} ${n1(b.y)}Q${n1(b.x + b.rx * 0.8)} ${n1(b.y + b.ry * 0.7)} ${n1(b.x)} ${n1(b.y + b.ry)}Z`,
        top: t, foot: b,
      };
    },
  };
}
export type Space = ReturnType<typeof space>;
