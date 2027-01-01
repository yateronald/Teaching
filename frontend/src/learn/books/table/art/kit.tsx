// The things of the kitchen, all seen from above, in the same light: it comes from the top left, so
// every thing throws one sharp shadow to the bottom right, as long as the thing is high.
import type { ReactNode } from 'react';
import { arc, circle, line, moon, sweep, tube, type Pt } from './pen';

export const NIGHT = '#241a4d', DARK = 0.27;
/** What the whole book is painted with. */
export const C = {
  china: '#fdfcf7', china2: '#e4e4ec', china3: '#c3c6d8', blue: '#1f4fb0', blue2: '#173a86', sky: '#c9d9f2', lemon: '#f7c92f', tomato: '#d9391f', herb: '#4f7d2c', herb2: '#335a1d',
  wood: '#d79a57', wood2: '#b87a3b', wood3: '#8f5926', wood0: '#ecbd80', iron: '#2b2a35', iron2: '#3e3d4c', iron3: '#17161f', steel: '#ccd3de', steel2: '#9aa5b8', steel3: '#6c778d', steel0: '#f3f6fa',
} as const;

/** The shadow of one or several flat shapes that are `h` high. */
export const Cast = ({ d, h = 5, at }: { d: string; h?: number; at?: string }) => <g transform={at}><path d={d} transform={`translate(${h} ${h})`} fill={NIGHT} opacity={DARK} /></g>;
/** The shadow of a round thing that stands: a bowl, a jug. */
export const CastRound = ({ r, h, x = 0, y = 0 }: { r: number; h: number; x?: number; y?: number }) => <path d={sweep(r, h, x, y)} fill={NIGHT} opacity={DARK} />;
export const At = ({ x = 0, y = 0, turn = 0, s = 1, children, className }: { x?: number; y?: number; turn?: number; s?: number; children: ReactNode; className?: string }) => <g className={className} transform={`translate(${x} ${y})${turn ? ` rotate(${turn})` : ''}${s === 1 ? '' : ` scale(${s})`}`}>{children}</g>;
/** Where the light comes from, for a thing turned by `turn` degrees: an offset of `d` towards the bottom right of the page. */
export const away = (turn: number, d: number): Pt => { const a = (turn * Math.PI) / 180; return [d * Math.cos(a) + d * Math.sin(a), -d * Math.sin(a) + d * Math.cos(a)]; };
/** A flat thing in two tones with its shadow, whatever its angle. */
export function Flat({ d, x = 0, y = 0, turn = 0, h = 4, fill, side, lift = 1.4, children }: { d: string; x?: number; y?: number; turn?: number; h?: number; fill: string; side: string; lift?: number; children?: ReactNode }) {
  const [sx, sy] = away(turn, h), [lx, ly] = away(turn, lift);
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn})`}>
      <path d={d} transform={`translate(${sx.toFixed(1)} ${sy.toFixed(1)})`} fill={NIGHT} opacity={DARK} />
      <path d={d} transform={`translate(${lx.toFixed(1)} ${ly.toFixed(1)})`} fill={side} /><path d={d} fill={fill} />{children}
    </g>
  );
}

/* ── China ────────────────────────────────────────────────────────────────── */

/** Small strokes of paint all around a rim. */
export const petals = (r: number, n: number, len: number, off = 0, lean = 0.5) => Array.from({ length: n }, (_, i) => { const a = ((i + off) / n) * 2 * Math.PI, p = (t: number, q: number) => `${(Math.cos(t) * q).toFixed(1)} ${(Math.sin(t) * q).toFixed(1)}`; return `M${p(a, r)}L${p(a + (len / r) * lean, r + len)}`; }).join('');
export const pearls = (r: number, n: number, off = 0) => Array.from({ length: n }, (_, i) => { const a = ((i + off) / n) * 2 * Math.PI; return `M${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}h0`; }).join('');
/** A plate: a wide rim, a hollow. `rim`: what is painted on it. */
export function Plate({ x = 0, y = 0, r = 60, well = 0.66, h = 5, fill = C.china, side = C.china2, deep = C.china3, rim, children }: { x?: number; y?: number; r?: number; well?: number; h?: number; fill?: string; side?: string; deep?: string; rim?: ReactNode; children?: ReactNode }) {
  const w = r * well;
  return (
    <g transform={`translate(${x} ${y})`}>
      <CastRound r={r} h={h} />
      <circle r={r} fill={side} /><circle cx={-r * 0.012} cy={-r * 0.012} r={r * 0.976} fill={fill} />
      <path d={moon(r * 0.97, r * 0.05, 'shade')} fill={side} />
      {rim}
      <circle r={w} fill={side} /><path d={moon(w, w * 0.12, 'light')} fill={deep} opacity=".75" /><circle cx={r * 0.012} cy={r * 0.012} r={w * 0.93} fill={fill} />
      {children}
    </g>
  );
}
/** The painted rim of the port: blue lines, yellow line, blue strokes. */
export const FaienceRim = ({ r, one = C.blue, two = C.lemon, n = 30 }: { r: number; one?: string; two?: string; n?: number }) => (
  <g fill="none" strokeLinecap="round"><circle r={r * 0.945} stroke={one} strokeWidth={r * 0.03} /><circle r={r * 0.71} stroke={two} strokeWidth={r * 0.026} /><path d={petals(r * 0.78, n, r * 0.085)} stroke={one} strokeWidth={r * 0.042} /><path d={pearls(r * 0.815, n, 0.62)} stroke={two} strokeWidth={r * 0.045} /></g>
);

/** A bowl: its wall, and what is in it. `level`: how full (0 to 1). */
export function Bowl({ x = 0, y = 0, r = 50, h = 16, wall = 0.07, fill = C.china, side = C.china2, deep = C.china3, level = 0.8, inside, rim, children }: { x?: number; y?: number; r?: number; h?: number; wall?: number; fill?: string; side?: string; deep?: string; level?: number; /** The colour of what is in it. */ inside?: string; rim?: ReactNode; children?: ReactNode }) {
  const i = r * (1 - wall), l = i * (0.62 + 0.36 * level), drop = (i - l) * 0.5;
  return (
    <g transform={`translate(${x} ${y})`}>
      <CastRound r={r} h={h} />
      <circle r={r} fill={side} /><circle cx={-0.7} cy={-0.7} r={r - 0.9} fill={fill} />{rim}
      <circle r={i} fill={side} /><path d={moon(i, i * 0.3, 'light')} fill={deep} />
      {inside && <><circle cx={drop * 0.3} cy={drop * 0.3} r={l} fill={inside} /><path d={moon(l, l * 0.17, 'light', drop * 0.3, drop * 0.3)} fill={NIGHT} opacity=".16" /></>}
      {children}
    </g>
  );
}

/* ── Wood, iron, steel ────────────────────────────────────────────────────── */

/** The veins of a piece of wood that lies along the page: straight lines that hesitate. */
export function veins(x: number, y: number, w: number, h: number, n: number, seed = 1): string {
  let d = '';
  for (let i = 0; i < n; i++) { const v = y + ((i + 0.5 + 0.3 * Math.sin(i * 5.3 + seed)) / n) * h, a = Math.sin(i * 2.7 + seed) * h * 0.02, from = x + w * (0.02 + 0.2 * Math.abs(Math.sin(i * 1.9 + seed))), to = x + w * (0.98 - 0.25 * Math.abs(Math.cos(i * 2.3 + seed))); d += line([[from, v], [x + w * 0.4, v + a], [x + w * 0.7, v - a], [to, v]] as Pt[]); }
  return d;
}
/** The long flat piece of wood that turns the crêpes: the « spanell » of Brittany. */
export const Spanell = ({ x, y, turn = 0, len = 170, h = 5 }: { x: number; y: number; turn?: number; len?: number; h?: number }) => (
  <Flat x={x} y={y} turn={turn} h={h} d={`M0 -6Q3 -9 12 -8.5L${len - 20} -5.5Q${len} -5 ${len} 0Q${len} 5 ${len - 20} 5.5L12 8.5Q3 9 0 6Q-3 0 0 -6Z`} fill={C.wood} side={C.wood3}><path d={veins(4, -7, len - 14, 14, 4, 2)} stroke={C.wood2} strokeWidth=".9" fill="none" /><path d={`M8 -5.5L${len - 24} -3.5`} stroke={C.wood0} strokeWidth="1.6" strokeLinecap="round" /></Flat>
);
/** The rake that spreads the batter: the « rozell ». */
export const Rozell = ({ x, y, turn = 0, h = 6 }: { x: number; y: number; turn?: number; h?: number }) => (
  <g>
    <Flat x={x} y={y} turn={turn} h={h} d="M-3 6H3V92Q3 96 0 96Q-3 96 -3 92Z" fill={C.wood} side={C.wood3}><path d="M-1.3 10V88" stroke={C.wood0} strokeWidth="1.3" strokeLinecap="round" /></Flat>
    <Flat x={x} y={y} turn={turn} h={h} d="M-34 -5Q-36 -5 -36 0Q-36 5 -34 5H34Q36 5 36 0Q36 -5 34 -5Z" fill={C.wood} side={C.wood3}><path d="M-32 -2.5H32" stroke={C.wood0} strokeWidth="1.6" strokeLinecap="round" /><path d="M-30 1.5H12M-6 3H31" stroke={C.wood2} strokeWidth=".9" strokeLinecap="round" /></Flat>
  </g>
);
/** The round iron plate where they are baked: the « bilig ». Its handles are where the page wants them. */
export const Bilig = ({ x = 0, y = 0, r = 140, children }: { x?: number; y?: number; r?: number; children?: ReactNode }) => (
  <g transform={`translate(${x} ${y})`}>
    <CastRound r={r} h={16} />
    <circle r={r} fill={C.iron3} /><circle cx={-1.2} cy={-1.2} r={r - 2} fill={C.iron2} /><path d={moon(r - 2, 5, 'light')} fill="#6a6980" /><circle r={r * 0.955} fill={C.iron} />
    <path d={[0.9, 0.93].map(q => circle(r * q)).join('')} fill="none" stroke={C.iron2} strokeWidth="1" /><path d={arc(r * 0.915, 0.5, 0.72)} fill="none" stroke="#77768e" strokeWidth="2.4" strokeLinecap="round" />
    {children}
  </g>
);
/** A frying pan with its handle. `turn`: where the handle goes (0: to the right). */
export const Pan = ({ x = 0, y = 0, r = 60, turn = 0, long = 86, children }: { x?: number; y?: number; r?: number; turn?: number; long?: number; children?: ReactNode }) => {
  const d = tube([[r - 4, 0], [r + long * 0.4, 0], [r + long, 0]], [13, 11, 15]), [sx, sy] = away(turn, 9), [lx, ly] = away(turn, -1.4);
  return (
    <g transform={`translate(${x} ${y})`}>
      <CastRound r={r} h={10} />
      <g transform={`rotate(${turn})`}><path d={d} transform={`translate(${sx.toFixed(1)} ${sy.toFixed(1)})`} fill={NIGHT} opacity={DARK} /><path d={d} fill={C.iron3} /><path d={tube([[r + 2, 0], [r + long * 0.4, 0], [r + long - 2, 0]], [9, 7.4, 11])} transform={`translate(${lx.toFixed(1)} ${ly.toFixed(1)})`} fill={C.iron2} /><circle cx={r + long - 3} r="3.2" fill={C.iron3} /></g>
      <circle r={r} fill={C.iron3} /><circle cx={-0.8} cy={-0.8} r={r - 1.4} fill="#55546a" /><circle r={r * 0.94} fill={C.iron3} /><path d={moon(r * 0.94, r * 0.09, 'light')} fill="#0e0d15" /><circle cx={r * 0.012} cy={r * 0.012} r={r * 0.86} fill={C.iron} /><path d={arc(r * 0.8, 0.06, 0.2)} stroke={C.iron2} strokeWidth={r * 0.04} strokeLinecap="round" fill="none" />
      {children}
    </g>
  );
};
export const Whisk = ({ x, y, turn = 0, h = 6 }: { x: number; y: number; turn?: number; h?: number }) => {
  const wires = 'M0 0C-20 -14 -17 -52 0 -56C17 -52 20 -14 0 0M0 0C-11 -14 -10 -52 0 -56C10 -52 11 -14 0 0M0 0V-56', grip = tube([[0, -2], [0, 30], [0, 58]], [7, 8.6, 9.4], { tail: true }), [sx, sy] = away(turn, h), [lx, ly] = away(turn, -1.2);
  return <g transform={`translate(${x} ${y}) rotate(${turn})`}><g transform={`translate(${sx.toFixed(1)} ${sy.toFixed(1)})`} opacity={DARK}><path d={wires} fill="none" stroke={NIGHT} strokeWidth="1.8" /><path d={grip} fill={NIGHT} /></g><path d={wires} fill="none" stroke={C.steel3} strokeWidth="2" /><path d={wires} fill="none" stroke={C.steel0} strokeWidth=".8" /><path d={grip} fill={C.steel3} /><path d={tube([[0, 0], [0, 30], [0, 56]], [4.6, 6, 6.8], { tail: true })} transform={`translate(${lx.toFixed(1)} ${ly.toFixed(1)})`} fill={C.steel} /></g>;
};
/** A ladle: the cup, its handle, and what is in it. */
export const Ladle = ({ x, y, turn = 0, h = 9, r = 17, long = 88, inside }: { x: number; y: number; turn?: number; h?: number; r?: number; long?: number; inside?: string }) => {
  const d = tube([[0, r - 3], [0, r + long * 0.5], [0, r + long]], [7, 5.4, 9]), [sx, sy] = away(turn, h), [lx, ly] = away(turn, -0.9);
  return <g transform={`translate(${x} ${y})`}><path d={sweep(r, h)} fill={NIGHT} opacity={DARK} /><g transform={`rotate(${turn})`}><path d={d} transform={`translate(${sx.toFixed(1)} ${sy.toFixed(1)})`} fill={NIGHT} opacity={DARK} /><path d={d} fill={C.steel3} /><path d={tube([[0, r - 3], [0, r + long * 0.5], [0, r + long - 1]], [4.4, 3.2, 6.4])} transform={`translate(${lx.toFixed(1)} ${ly.toFixed(1)})`} fill={C.steel} /></g><circle r={r} fill={C.steel3} /><circle cx="-.6" cy="-.6" r={r - 1} fill={C.steel0} /><circle r={r - 2.6} fill={C.steel} /><path d={moon(r - 2.6, 7, 'light')} fill={C.steel2} />{inside && <><circle r={r - 4} fill={inside} /><path d={moon(r - 4, 3, 'light')} fill={NIGHT} opacity=".15" /></>}</g>;
};
export const Knife = ({ x, y, turn = 0, h = 3, s = 1 }: { x: number; y: number; turn?: number; h?: number; s?: number }) => (
  <At x={x} y={y} s={s}><Flat turn={turn} h={h} d="M-6 0Q-6.5 -46 2 -60Q6 -46 6 0Z" fill={C.steel} side={C.steel3} lift={0.8}><path d="M-3.5 -2Q-4 -40 1 -52" stroke={C.steel0} strokeWidth="2" strokeLinecap="round" fill="none" /></Flat><Flat turn={turn} h={h} d="M-5 0H5.5L7 44Q7 50 0 50Q-7 50 -6 44Z" fill={C.blue} side={C.blue2}><path d="M-2 5L-3 42" stroke="#7fa0e2" strokeWidth="1.8" strokeLinecap="round" /></Flat></At>
);

/* ── Paper ────────────────────────────────────────────────────────────────── */

/** A sheet of paper that lies on the table. */
export const Sheet = ({ x, y, w, hgt, turn = 0, fill = '#fffef8', h = 3, children }: { x: number; y: number; w: number; hgt: number; turn?: number; fill?: string; h?: number; children?: ReactNode }) => <Flat x={x} y={y} turn={turn} h={h} d={`M0 0H${w}V${hgt}H0Z`} fill={fill} side="#d9d6cb" lift={0.5}>{children}</Flat>;
/** Sugar, flour, salt that has fallen: a cloud of grains. */
