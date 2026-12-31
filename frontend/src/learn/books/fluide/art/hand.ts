// The hand that draws: small helpers that give points for trace.ts.
//   "10,20 40,60 !80,60": the line goes through them all; !: it turns there at once.
export interface Art { /** x, y, width, height */ box: [number, number, number, number]; line: string; patch?: string; sw?: number; /** Where the line is broken. */ cut?: string; /** The part of it on the right page: from, to. */ right?: [number, number] }
type Limb = [number, number, number, number?][];

const n = (v: number) => Math.round(v * 10) / 10;
export const disc = (x: number, y: number, r: number) => `M${x - r} ${y}A${r} ${r} 0 1 1 ${x + r} ${y}A${r} ${r} 0 1 1 ${x - r} ${y}Z`;
export const block = (x: number, y: number, w: number, h: number) => `M${x} ${y}H${x + w}V${y + h}H${x}Z`;
/** The upper half of a disc: a sun on the line of the ground. */
export const half = (x: number, y: number, r: number) => `M${x - r} ${y}A${r} ${r} 0 0 1 ${x + r} ${y}Z`;
/** A part of a circle, or of an ellipse: degrees, 0 on the right, 90 at the bottom. */
export function arc(cx: number, cy: number, r: number, from: number, to: number, ry = r, turn = 0) {
  const steps = Math.max(2, Math.round(Math.abs(to - from) / 30)), t = (turn * Math.PI) / 180;
  return Array.from({ length: steps + 1 }, (_, i) => {
    const a = ((from + ((to - from) * i) / steps) * Math.PI) / 180, x = r * Math.cos(a), y = ry * Math.sin(a);
    return `${n(cx + x * Math.cos(t) - y * Math.sin(t))},${n(cy + x * Math.sin(t) + y * Math.cos(t))}`;
  }).join(' ');
}
/** A line that turns towards the centre. */
export const spiral = (cx: number, cy: number, r: number, to: number, from: number, end: number) => { const k = Math.round(Math.abs(end - from) / 30); return Array.from({ length: k + 1 }, (_, i) => { const a = ((from + ((end - from) * i) / k) * Math.PI) / 180, q = r + ((to - r) * i) / k; return `${n(cx + q * Math.cos(a))},${n(cy + q * Math.sin(a))}`; }).join(' '); };
/** The same points somewhere else: moved, larger, seen from the other side (`flip`), drawn from their end (`back`), turned by some degrees. */
export function put(points: string, x: number, y: number, s = 1, flip?: boolean, back?: boolean, turn = 0) {
  const t = (turn * Math.PI) / 180;
  const list = points.trim().split(/\s+/).map(q => {
    const [a, b] = q.replace('!', '').split(',').map(Number), u = (flip ? -a : a) * s, v = b * s;
    return `${q.startsWith('!') ? '!' : ''}${n(x + u * Math.cos(t) - v * Math.sin(t))},${n(y + u * Math.sin(t) + v * Math.cos(t))}`;
  });
  return (back ? list.reverse() : list).join(' ');
}
/** An arm, a leg, a body: a middle line and its thickness on each side → its two contours. `l`: on the left of the way. */
export function limb(s: Limb) {
  const l: string[] = [], r: string[] = [];
  s.forEach(([x, y, a, b = a], i) => {
    const p = s[Math.max(0, i - 1)], q = s[Math.min(s.length - 1, i + 1)], dx = q[0] - p[0], dy = q[1] - p[1], d = Math.hypot(dx, dy) || 1, u = dy / d, v = -dx / d;
    l.push(`${n(x + u * a)},${n(y + v * a)}`); r.push(`${n(x - u * b)},${n(y - v * b)}`);
  });
  return { l: l.join(' '), r: r.join(' '), back: [...r].reverse().join(' ') };
}
