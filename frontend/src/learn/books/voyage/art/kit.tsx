// Pieces of landscape used in several posters: the glow of a sun, houses, a plane, a palm
// tree, the suitcase of the journey.
import type { ReactNode } from 'react';
import { dark, lit, n, P } from './ink';

/** The light around a sun: flat discs, one inside the other, as a poster is printed. */
export const Glow = ({ x, y, r, inks }: { x: number; y: number; r: number[]; inks: string[] }) => <g>{r.map((q, i) => <circle key={q} cx={x} cy={y} r={q} fill={inks[i]} />)}</g>;
/** Rays from one point, every second one. */
export function Rays({ x, y, r, count, fill, from = 0, opacity = 1 }: { x: number; y: number; r: number; count: number; fill: string; from?: number; opacity?: number }) {
  const at = (a: number) => `${n(x + r * Math.cos(a))} ${n(y + r * Math.sin(a))}`;
  return <path opacity={opacity} fill={fill} d={Array.from({ length: count }, (_, i) => { const a = from + (i / count) * 2 * Math.PI; return `M${x} ${y}L${at(a)}L${at(a + Math.PI / count)}Z`; }).join('')} />;
}
/** Windows in rows: a path, to be filled. */
export const panes = (x: number, y: number, w: number, h: number, cols: number, rows: number, pw: number, ph: number, skip: (i: number) => boolean = () => false) =>
  Array.from({ length: cols * rows }, (_, i) => (skip(i) ? '' : `M${n(x + ((i % cols) + 0.5) * (w / cols) - pw / 2)} ${n(y + Math.floor(i / cols) * (h / rows))}h${pw}v${ph}h${-pw}Z`)).join('');
/** A house with a stepped gable, its foot at x y. */
export function Gable({ x, y, w, h, steps = 4, fill, rows = 3, cols = 3, pane = P.night, light = P.sun, on = [] as number[], step = 7 }: { x: number; y: number; w: number; h: number; steps?: number; fill: string; rows?: number; cols?: number; pane?: string; light?: string; on?: number[]; step?: number }) {
  const s = w / (steps * 2 + 1.4), top = Array.from({ length: steps }, () => `v${-step}h${n(s)}`).join(''), down = Array.from({ length: steps }, () => `h${n(s)}v${step}`).join('');
  const d = `M${x} ${y}V${y - h}${top}h0v${-step}h${n(w - s * steps * 2)}v${step}${down.replace(/h[\d.]+v[\d.]+$/, `h${n(s)}`)}V${y}Z`;
  const pw = Math.min(7, w / cols * 0.42), ph = pw * 1.7, box = [x + 3, y - h + 6, w - 6, h - 4] as const;
  return (
    <g>
      <path d={d} fill={fill} /><path d={`M${x} ${y}V${y - h}h${n(w * 0.16)}V${y}Z`} fill={dark(fill, 0.22)} />
      <path d={panes(...box, cols, rows, pw, ph, i => on.includes(i))} fill={pane} />{on.length > 0 && <path d={panes(...box, cols, rows, pw, ph, i => !on.includes(i))} fill={light} />}
      <circle cx={x + w / 2} cy={y - h - steps * step * 0.42} r={n(Math.min(4, w * 0.08)) as unknown as number} fill={pane} />
    </g>
  );
}
export const Cloud = ({ x, y, s = 1, fill = P.white, flip }: { x: number; y: number; s?: number; fill?: string; flip?: boolean }) => <path transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} d="M-52 8Q-52 -1 -41 -2Q-38 -12 -26 -11Q-19 -24 -3 -21Q10 -26 19 -14Q32 -15 34 -5Q48 -6 50 8Z" fill={fill} />;
/** A palm tree: a bent trunk and nine leaves, half of them in the light. */
export function Palm({ x, y, h = 90, lean = 14, s = 1, leaf = P.green, trunk = P.woodD }: { x: number; y: number; h?: number; lean?: number; s?: number; leaf?: string; trunk?: string }) {
  const L = [[-168, 44], [-146, 50], [-118, 46], [-92, 40], [-64, 45], [-38, 50], [-14, 46], [8, 38], [172, 36]];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={`M-4 0Q${n(lean * 0.1 - 2)} ${-h * 0.55} ${lean - 1.8} ${-h}H${lean + 1.8}Q${n(lean * 0.2 + 3)} ${-h * 0.5} 4 0Z`} fill={trunk} />
      <g transform={`translate(${lean} ${-h})`}>{L.map(([a, len], i) => <path key={a} transform={`rotate(${a})`} d={`M0 0Q${len * 0.5} ${a < -90 || a > 90 ? 11 : -11} ${len} ${a < -90 || a > 90 ? -5 : 5}Q${len * 0.55} ${a < -90 || a > 90 ? 1 : -1} 0 3Z`} fill={i % 2 ? leaf : dark(leaf, 0.3)} />)}<g fill={P.woodD}><circle cx="-3" cy="4" r="3" /><circle cx="3" cy="4.6" r="3" /></g></g>
    </g>
  );
}
/** A plane seen from the side, flying to the right: 100 long. */
export const Plane = ({ x, y, s = 1, turn = 0, body = P.white, tail = P.red, flip }: { x: number; y: number; s?: number; turn?: number; body?: string; tail?: string; flip?: boolean }) => (
  <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${flip ? -s : s} ${s})`}>
    <path d="M-8 3L-34 24H-24L12 5Z" fill={dark(body, 0.4)} /><path d="M-44 -3L-56 -23H-47L-28 -6Z" fill={tail} />
    <path d="M-50 -4Q-30 -8.5 30 -8.5Q46 -8 51 0Q49 6 32 6.5H-20Q-40 4 -50 -4Z" fill={body} /><path d="M-50 -4Q-20 3 51 0Q49 6 32 6.5H-20Q-40 4 -50 -4Z" fill={dark(body, 0.2)} />
    <path d="M36 -6Q43 -5 46.6 -2.2H37Z" fill={P.night} /><path d={Array.from({ length: 13 }, (_, i) => `M${-26 + i * 4.4} -4.6h2.2v2.6h-2.2Z`).join('')} fill={P.night} />
    <path d="M-40 -4L-56 -8H-50L-32 -5Z" fill={dark(body, 0.3)} /><path d="M4 0L-24 -19H-16L20 -1Z" fill={lit(body, 0.4)} opacity="0" /><path d="M10 6.5h12q3 2.6 0 5.2h-12q-3 -2.6 0 -5.2Z" fill={tail} />
  </g>
);
/** The suitcase, 100 wide and 70 high, its foot at x y. */
export const Case = ({ x, y, s = 1, fill = P.orange, turn = 0, children, flat }: { x: number; y: number; s?: number; fill?: string; turn?: number; children?: ReactNode; flat?: true }) => (
  <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${s})`}>
    <path d="M-15 -70V-79Q-15 -84 -10 -84H10Q15 -84 15 -79V-70H9.6V-78.4H-9.6V-70Z" fill={P.ink} />
    <path d="M-46 -70H46Q50 -70 50 -66V-4Q50 0 46 0H-46Q-50 0 -50 -4V-66Q-50 -70 -46 -70Z" fill={fill} /><path d="M-46 -70H-34V0H-46Q-50 0 -50 -4V-66Q-50 -70 -46 -70Z" fill={dark(fill, 0.22)} />
    {children}
    {!flat && <><path d="M-30 -70H-23V0H-30ZM23 -70H30V0H23Z" fill={dark(fill, 0.5)} /><path d="M-31 -44H-22V-36H-31ZM22 -44H31V-36H22Z" fill={P.sun} /></>}
    <path d="M-50 -14V-4Q-50 0 -46 0H-36Q-37 -11 -50 -14ZM50 -14V-4Q50 0 46 0H36Q37 -11 50 -14ZM-50 -56V-66Q-50 -70 -46 -70H-36Q-37 -59 -50 -56ZM50 -56V-66Q50 -70 46 -70H36Q37 -59 50 -56Z" fill={dark(fill, 0.55)} />
  </g>
);
export const PanamaHat = ({ x, y, s = 1, turn = 0 }: { x: number; y: number; s?: number; turn?: number }) => <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${s})`}><path d="M-17 -5Q-17 -24 -5 -24Q0 -21 5 -24Q17 -24 17 -5Z" fill={P.cream} /><path d="M-17 -5Q-17 -24 -5 -24Q-9 -16 -8 -5Z" fill={dark(P.cream, 0.18)} /><path d="M-17.4 -4Q0 1 17.4 -4L17 -10Q0 -5 -17 -10Z" fill={P.ink} /><path d="M-31 -2Q-16 -7 -16 -4.6Q0 0 16 -4.6Q16 -7 31 -2Q16 7 0 7T-31 -2Z" fill={lit(P.cream, 0.4)} /></g>;
/** The name of a place, in the letters of a poster: from x, `w` wide. */
export const Name = ({ children, y, x = 20, w = 260, size, fill, opacity }: { children: string; y: number; x?: number; w?: number; size: number; fill: string; opacity?: number }) => <text x={x} y={y} className="vy-poster" fontSize={size} textLength={w} lengthAdjust="spacingAndGlyphs" fill={fill} opacity={opacity}>{children}</text>;
/** A leaf of a palm tree, from x0 y0 to x1 y1, bent towards cx cy; `len`: its leaflets. */
export function frond([x0, y0]: [number, number], [cx, cy]: [number, number], [x1, y1]: [number, number], len: number, count = 15) {
  let d = '';
  const q = (a: number, b: number, c: number, t: number) => (1 - t) * (1 - t) * a + 2 * (1 - t) * t * b + t * t * c;
  for (let i = 1; i <= count; i++) {
    const t = i / (count + 1), x = q(x0, cx, x1, t), y = q(y0, cy, y1, t), dx = q(x0, cx, x1, t + 0.02) - x, dy = q(y0, cy, y1, t + 0.02) - y, a = Math.atan2(dy, dx), l = len * Math.sin(Math.PI * (0.16 + t * 0.8)), w = l * 0.09 + 1;
    for (const side of [-1, 1]) {
      const b = a + side * (1 - t * 0.45), px = x + l * Math.cos(b), py = y + l * Math.sin(b) + l * 0.14;
      d += `M${n(x - w * Math.cos(a))} ${n(y - w * Math.sin(a))}Q${n((x + px) / 2 - side * w * Math.sin(a))} ${n((y + py) / 2 + side * w * Math.cos(a) - 2)} ${n(px)} ${n(py)}L${n(x + w * Math.cos(a))} ${n(y + w * Math.sin(a))}Z`;
    }
  }
  return `${d}M${x0} ${n(y0 - 1.6)}Q${cx} ${n(cy - 1.4)} ${x1} ${y1}Q${cx} ${n(cy + 1.4)} ${x0} ${n(y0 + 1.6)}Z`;
}
/** A plain small house, x y at the foot of its left wall. */
export const House = ({ x, y, w, h, c, roof = P.brick, pane }: { x: number; y: number; w: number; h: number; c: string; roof?: string; pane?: string }) => (
  <g><path d={`M${x} ${y}V${y - h}H${x + w}V${y}Z`} fill={c} /><path d={`M${x} ${y}V${y - h}H${x + w * 0.3}V${y}Z`} fill={dark(c, 0.16)} /><path d={`M${n(x - w * 0.1)} ${y - h}L${n(x + w / 2)} ${n(y - h - w * 0.5)}L${n(x + w * 1.1)} ${y - h}Z`} fill={roof} />{pane && <path d={`M${n(x + w * 0.45)} ${n(y - h * 0.72)}h${n(w * 0.26)}v${n(h * 0.36)}h${n(-w * 0.26)}Z`} fill={pane} />}</g>
);
