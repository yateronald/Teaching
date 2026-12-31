// What stands along the roads of the book: trees, clouds, stones, cones, lamps, hills.
import { C, dark, lit, n } from './ink';
import { spot, type Lay } from './road';

interface At { x: number; y: number; s?: number }
/** A cloud: circles with a flat foot. */
export const Cloud = ({ x, y, s = 1, fill = '#fff', flip }: At & { fill?: string; flip?: boolean }) => <path transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} d="M-44 0A14 14 0 0 1 -34 -23A20 20 0 0 1 2 -32A17 17 0 0 1 30 -20A11 11 0 0 1 42 0Z" fill={fill} />;
/** A round tree, its foot at x y, about 100 high; the light comes from the left (`flip`: from the right). */
export const Tree = ({ x, y, s = 1, c = C.leaf, trunk = C.wood, flip }: At & { c?: string; trunk?: string; flip?: boolean }) => <g transform={`translate(${n(x)} ${n(y)}) scale(${n4(flip ? -s : s)} ${n4(s)})`}><path d="M-4 0V-40H4V0Z" fill={trunk} /><circle cy="-66" r="33" fill={c} /><path d="M8 -98A33 33 0 0 1 8 -34A44 44 0 0 0 8 -98Z" fill={dark(c, 0.26)} /></g>;
export const Cypress = ({ x, y, s = 1, c = C.forest }: At & { c?: string }) => <g transform={`translate(${n(x)} ${n(y)}) scale(${n4(s)})`}><path d="M-3 0V-12H3V0Z" fill={C.wood} /><path d="M0 -118Q17 -70 14 -24Q12 -8 0 -8T-14 -24Q-17 -70 0 -118Z" fill={c} /><path d="M0 -118Q17 -70 14 -24Q12 -8 0 -8Q8 -50 0 -118Z" fill={dark(c, 0.3)} /></g>;
export const Fir = ({ x, y, s = 1, c = C.forest }: At & { c?: string }) => <g transform={`translate(${n(x)} ${n(y)}) scale(${n4(s)})`}><path d="M-4 0V-16H4V0Z" fill={C.wood} /><path d="M0 -120L20 -78H11L27 -46H16L34 -12H-34L-16 -46H-27L-11 -78H-20Z" fill={c} /><path d="M0 -120L20 -78H11L27 -46H16L34 -12H6Z" fill={dark(c, 0.3)} /></g>;
/** A pine of the coast: a leaning trunk, a flat top. */
export const Pine = ({ x, y, s = 1, c = C.forest, flip }: At & { c?: string; flip?: boolean }) => <g transform={`translate(${n(x)} ${n(y)}) scale(${n4(flip ? -s : s)} ${n4(s)})`}><path d="M-5 0Q2 -44 -8 -84H0Q10 -44 6 0ZM0 -60L24 -84H30L4 -52Z" fill={C.wood} /><path d="M-54 -84Q-52 -104 -26 -106Q-12 -124 14 -114Q42 -116 50 -92Q52 -82 40 -82H-44Q-54 -78 -54 -84Z" fill={c} /><path d="M14 -114Q42 -116 50 -92Q52 -82 40 -82H4Q30 -92 14 -114Z" fill={dark(c, 0.28)} /></g>;
const n4 = (x: number) => Math.round(x * 1e4) / 1e4;

export const Cone = ({ x, y, s = 1 }: At) => <g transform={`translate(${n(x)} ${n(y)}) scale(${n4(s)})`}><path d="M-17 0V-5H17V0Z" fill={C.tar0} /><path d="M-12 -5L-3 -40H3L12 -5Z" fill={C.car} /><path d="M-9.700 -14L-7.400 -23H7.400L9.700 -14ZM-5.400 -31L-4.100 -36H4.100L5.400 -31Z" fill="#fff" /><path d="M1 -40H3L12 -5H5Z" fill="#000" opacity=".16" /></g>;
/** A street lamp; `on`: its light. */
export const Lamp = ({ x, y, s = 1, on, flip }: At & { on?: boolean; flip?: boolean }) => <g transform={`translate(${n(x)} ${n(y)}) scale(${n4(flip ? -s : s)} ${n4(s)})`}><path d="M-2.500 0V-140Q-2.500 -158 16 -158H30V-153H16Q2.500 -153 2.500 -140V0Z" fill={C.tar2} /><path d="M24 -160H46Q46 -152 40 -152H28Q24 -152 24 -160Z" fill={on ? '#ffe9a0' : C.kerb} /></g>;

/** The same thing again and again along the road: a list of depths, on one side. */
export function Along({ l, u, at, size, children }: { l: Lay; u: number; at: number[]; size: number; children: (p: { x: number; y: number; s: number }, i: number) => React.ReactNode }) {
  return <>{[...at].sort((a, b) => b - a).map((z, i) => { const [x, y, s] = spot(l, z, u); return <g key={z}>{children({ x, y, s: s * size }, i)}</g>; })}</>;
}
/** The crash barrier: posts, and its band. */
export function Rail({ l, u, from = 1, to = 9, step = 0.7, c = '#dfe3e6', h = 34 }: { l: Lay; u: number; from?: number; to?: number; step?: number; c?: string; h?: number }) {
  let posts = '', a = '', b = '', m = '', k = '';
  for (let z = from; z <= to; z += step) { const [x, y, s] = spot(l, z, u); posts += `M${n(x - 3 * s)} ${n(y)}V${n(y - h * s)}h${n(6 * s)}V${n(y)}Z`; }
  for (let i = 0; i <= 24; i++) { const z = 1 / (1 / from + (1 / to - 1 / from) * (i / 24)), [x, y, s] = spot(l, z, u); a += `${i ? 'L' : 'M'}${n(x)} ${n(y - (h + 4) * s)}`; b = `L${n(x)} ${n(y - (h - 17) * s)}${b}`; m += `${i ? 'L' : 'M'}${n(x)} ${n(y - (h - 5) * s)}`; k = `L${n(x)} ${n(y - (h - 9) * s)}${k}`; }
  return <g><path d={posts} fill={dark(c, 0.4)} /><path d={`${a}${b}Z`} fill={c} /><path d={`${m}${k}Z`} fill={dark(c, 0.26)} /></g>;
}
/** A sun and its discs. */
export const Sun = ({ x, y, r, inks }: { x: number; y: number; r: number[]; inks: string[] }) => <g>{r.map((q, i) => <circle key={q} cx={x} cy={y} r={q} fill={inks[i]} />)}</g>;
/** Rows of a field, meeting far away at x y. */
export const rows = (x: number, y: number, x0: number, x1: number, foot: number, count: number) => Array.from({ length: count }, (_, i) => { const w = (x1 - x0) / count, a = x0 + i * w; return `M${n(x)} ${n(y)}L${n(a)} ${foot}H${n(a + w / 2)}Z`; }).join('');
/** A small house seen from far: x y at the foot of its left wall. */
export const Hut = ({ x, y, w = 30, h = 20, c = C.bone, roof = C.brick, on }: At & { w?: number; h?: number; c?: string; roof?: string; on?: boolean }) => <g><path d={`M${x} ${y}V${y - h}H${x + w}V${y}Z`} fill={c} /><path d={`M${n(x + w * 0.62)} ${y}V${y - h}H${x + w}V${y}Z`} fill={dark(c, 0.16)} /><path d={`M${n(x - w * 0.08)} ${y - h}L${n(x + w * 0.12)} ${n(y - h - w * 0.3)}H${n(x + w * 0.88)}L${n(x + w * 1.08)} ${y - h}Z`} fill={roof} /><path d={`M${n(x + w * 0.2)} ${n(y - h * 0.7)}h${n(w * 0.16)}v${n(h * 0.34)}h${n(-w * 0.16)}ZM${n(x + w * 0.7)} ${n(y - h * 0.7)}h${n(w * 0.16)}v${n(h * 0.34)}h${n(-w * 0.16)}Z`} fill={on ? '#ffd76a' : C.night2} /></g>;
export { lit };
