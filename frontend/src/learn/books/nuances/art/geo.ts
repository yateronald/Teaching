// The geometry of the figures: limbs that get thinner, joints that bend.
export type Pt = [number, number];
const f = (n: number) => String(Math.round(n * 10) / 10);

/** Two circles and the skin stretched over them: a forearm, a thigh, a branch. */
export function cap([x0, y0]: Pt, r0: number, [x1, y1]: Pt, r1: number): string {
  const dx = x1 - x0, dy = y1 - y0, d = Math.hypot(dx, dy);
  if (d <= Math.abs(r0 - r1) + 0.01) { const [x, y, r] = r0 > r1 ? [x0, y0, r0] : [x1, y1, r1]; return `M${f(x - r)} ${f(y)}a${f(r)} ${f(r)} 0 1 0 ${f(2 * r)} 0a${f(r)} ${f(r)} 0 1 0 ${f(-2 * r)} 0Z`; }
  const a = Math.atan2(dy, dx), b = Math.acos((r0 - r1) / d), on = (x: number, y: number, r: number, t: number) => `${f(x + r * Math.cos(t))} ${f(y + r * Math.sin(t))}`;
  return `M${on(x0, y0, r0, a + b)}L${on(x1, y1, r1, a + b)}A${f(r1)} ${f(r1)} 0 ${2 * b > Math.PI ? 1 : 0} 0 ${on(x1, y1, r1, a - b)}L${on(x0, y0, r0, a - b)}A${f(r0)} ${f(r0)} 0 ${2 * b < Math.PI ? 1 : 0} 0 ${on(x0, y0, r0, a + b)}Z`;
}
/** From a joint, at an angle (0 hangs down, 90 points forward), over a length. */
export const go = ([x, y]: Pt, deg: number, len: number): Pt => [x + Math.sin(deg * Math.PI / 180) * len, y + Math.cos(deg * Math.PI / 180) * len];
export const shift = ([x, y]: Pt, dx: number, dy: number): Pt => [x + dx, y + dy];
/** A number that is always the same for the same place: the drawings must not change by themselves. */
export const wob = (i: number, k = 1) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
/** The edge left by a wide brush, from x0 to x1, around y: long and short hairs, the paper between them. */
export function brushEdge(x0: number, x1: number, y: number, deep: number, seed = 1): string {
  let d = '', x = x0, i = 0;
  while (x < x1) {
    const w = 1.6 + wob(i, seed) * 5.5, slow = 0.5 + 0.5 * Math.sin(x / 31 + seed * 2.1), h = deep * (0.18 + 0.5 * slow + 0.5 * wob(i, seed + 7) ** 2), gap = wob(i, seed + 3) < 0.3 ? 0.9 + wob(i, seed + 4) * 1.6 : 0;
    d += `V${f(y + h)}Q${f(x + w / 2)} ${f(y + h + 1.6)} ${f(x + w)} ${f(y + h)}`; x += w;
    if (gap) { d += `V${f(y + h * 0.12)}H${f(x + gap)}`; x += gap; }
    i++;
  }
  return `${d}V${f(y)}`;
}
