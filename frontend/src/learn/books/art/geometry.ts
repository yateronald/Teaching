// The drawings of a watchmaker: rosettes, teeth, points on a dial.
const f = (n: number) => n.toFixed(1);

/** A point at `hour` (0 to 12) on a circle. */
export function onDial(cx: number, cy: number, r: number, hour: number): [number, number] {
  const a = (hour / 12) * 2 * Math.PI - Math.PI / 2;
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
}

/** The engraved rosette of a watch dial: the same wave drawn again and again, a little further round. */
export function rosette(cx: number, cy: number, r: number, { waves = 12, lines = 10, depth = 0.2, points = 144 } = {}): string {
  let d = '';
  for (let k = 0; k < lines; k++) {
    const phase = (k / lines) * 2 * Math.PI;
    for (let i = 0; i <= points; i++) {
      const a = (i / points) * 2 * Math.PI;
      const rr = r * (1 - depth + depth * Math.cos(waves * a + phase));
      d += `${i ? 'L' : 'M'}${f(cx + rr * Math.cos(a))} ${f(cy + rr * Math.sin(a))}`;
    }
  }
  return d;
}

/** Short lines around a circle: the minutes of a dial, the rays of a sun. */
export function ticks(cx: number, cy: number, r1: number, r2: number, n: number, skip: (i: number) => boolean = () => false): string {
  let d = '';
  for (let i = 0; i < n; i++) {
    if (skip(i)) continue;
    const a = (i / n) * 2 * Math.PI - Math.PI / 2;
    d += `M${f(cx + r1 * Math.cos(a))} ${f(cy + r1 * Math.sin(a))}L${f(cx + r2 * Math.cos(a))} ${f(cy + r2 * Math.sin(a))}`;
  }
  return d;
}

/** A toothed wheel. */
export function gear(cx: number, cy: number, r: number, teeth: number, height: number): string {
  const step = (2 * Math.PI) / teeth;
  let d = '';
  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    const p = (radius: number, at: number) => `${f(cx + radius * Math.cos(a + at * step))} ${f(cy + radius * Math.sin(a + at * step))}`;
    d += `${i ? 'L' : 'M'}${p(r, 0)}L${p(r, 0.24)}L${p(r + height, 0.36)}L${p(r + height, 0.64)}L${p(r, 0.76)}`;
  }
  return `${d}Z`;
}

/** The same numbers at every visit (snow, windows): a drawing must not change by itself. */
export function seeded(seed: number) {
  let s = seed;
  return () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
}

type Point = [number, number];
/** A smooth line through the points, cut in short steps. */
export function curve(points: Point[], steps = 22): Point[] {
  const out: Point[] = [];
  for (let i = 0; i < points.length - 1; i++) {
    const [p0, p1, p2, p3] = [points[i - 1] ?? points[i], points[i], points[i + 1], points[i + 2] ?? points[i + 1]];
    for (let k = 0; k < steps; k++) {
      const t = k / steps, t2 = t * t, t3 = t2 * t;
      out.push([0, 1].map(a => 0.5 * (2 * p1[a] + (p2[a] - p0[a]) * t + (2 * p0[a] - 5 * p1[a] + 4 * p2[a] - p3[a]) * t2 + (3 * p1[a] - p0[a] - 3 * p2[a] + p3[a]) * t3)) as Point);
    }
  }
  out.push(points[points.length - 1]);
  return out;
}

/** A stroke of ink: thick when the pen goes down, thin when it goes up, as a broad nib writes. */
export function stroke(points: Point[], thin: number, thick: number, { nib = -0.7, start = 0.4, end = 0.15 } = {}): string {
  const line = curve(points);
  const n = line.length - 1;
  const left: string[] = [], right: string[] = [];
  let last = thin;
  line.forEach(([x, y], i) => {
    const [ax, ay] = line[Math.max(0, i - 1)], [bx, by] = line[Math.min(n, i + 1)];
    const a = Math.atan2(by - ay, bx - ax);
    const taper = Math.min(1, start + (1 - start) * (i / n) * 7, end + (1 - end) * ((n - i) / n) * 7);
    last = last * 0.7 + (thin + (thick - thin) * Math.abs(Math.sin(a - nib))) * 0.3;
    const w = (last * taper) / 2;
    left.push(`${f(x - Math.sin(a) * w)} ${f(y + Math.cos(a) * w)}`);
    right.unshift(`${f(x + Math.sin(a) * w)} ${f(y - Math.cos(a) * w)}`);
  });
  return `M${left.join('L')}L${right.join('L')}Z`;
}
export const lineOf = (points: Point[]) => `M${curve(points, 14).map(([x, y]) => `${f(x)} ${f(y)}`).join('L')}`;

/** A maple leaf, as a plain sign: 1 high, centred on 0 0. */
export const MAPLE = 'M0 -.5L.085 -.33Q.1 -.31 .125 -.32L.215 -.365L.165 -.12Q.16 -.09 .185 -.1L.3 -.225L.325 -.165Q.332 -.15 .35 -.153L.47 -.178L.43 -.05Q.425 -.034 .44 -.028L.5 0L.29 .17Q.275 .183 .28 .2L.3 .27L.045 .232Q.022 .23 .022 .252L.034 .5H-.034L-.022 .252Q-.022 .23 -.045 .232L-.3 .27L-.28 .2Q-.275 .183 -.29 .17L-.5 0L-.44 -.028Q-.425 -.034 -.43 -.05L-.47 -.178L-.35 -.153Q-.332 -.15 -.325 -.165L-.3 -.225L-.185 -.1Q-.16 -.09 -.165 -.12L-.215 -.365L-.125 -.32Q-.1 -.31 -.085 -.33Z';
