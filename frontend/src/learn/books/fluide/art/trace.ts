// From a list of points to one smooth line: the pencil goes through each of them and never leaves the paper.
//   "10,20 40,60 !80,60 …"   !: a corner, the line turns there at once.
type P = [number, number];
const f = (n: number) => String(Math.round(n * 10) / 10);

/** A Catmull-Rom line (centripetal: no loop, no overshoot between two points that are close), as Bézier curves. */
function run(p: P[]): string {
  if (p.length === 2) return `L${f(p[1][0])} ${f(p[1][1])}`;
  let d = '';
  for (let i = 0; i < p.length - 1; i++) {
    const p1 = p[i], p2 = p[i + 1];
    const p0 = p[i - 1] ?? p1, p3 = p[i + 2] ?? p2;
    const a = Math.sqrt(Math.hypot(p1[0] - p0[0], p1[1] - p0[1])), b = Math.sqrt(Math.hypot(p2[0] - p1[0], p2[1] - p1[1])) || 1e-6, c = Math.sqrt(Math.hypot(p3[0] - p2[0], p3[1] - p2[1]));
    const c1 = [0, 1].map(k => (a < 1e-6 ? p1[k] : (a * a * p2[k] - b * b * p0[k] + (2 * a * a + 3 * a * b + b * b) * p1[k]) / (3 * a * (a + b))));
    const c2 = [0, 1].map(k => (c < 1e-6 ? p2[k] : (c * c * p1[k] - b * b * p3[k] + (2 * c * c + 3 * c * b + b * b) * p2[k]) / (3 * c * (c + b))));
    d += `C${f(c1[0])} ${f(c1[1])} ${f(c2[0])} ${f(c2[1])} ${f(p2[0])} ${f(p2[1])}`;
  }
  return d;
}

const done = new Map<string, string>();
export function trace(points: string): string {
  const kept = done.get(points);
  if (kept) return kept;
  const list = points.trim().split(/\s+/).map(s => ({ corner: s.startsWith('!'), at: s.replace('!', '').split(',').map(Number) as P }));
  let d = `M${f(list[0].at[0])} ${f(list[0].at[1])}`;
  let part: P[] = [list[0].at];
  list.slice(1).forEach((x, i) => {
    part.push(x.at);
    if (x.corner || i === list.length - 2) { d += run(part); part = [x.at]; }
  });
  done.set(points, d);
  return d;
}
