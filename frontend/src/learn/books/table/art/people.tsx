// People, seen from above: hair, shoulders, two arms that go to what they do. Sizes for the big
// scenes: a head is about 30 wide. They look down the page (towards us) at `turn` 0… up at 180.
import type { ReactNode } from 'react';
import { SKIN, type SkinName } from './hand';
import { At, away, DARK, NIGHT } from './kit';
import { arc, blob, flecks, inDisc, loop, tube, type Pt } from './pen';

export type HairName = 'black' | 'brown' | 'fair' | 'grey' | 'white' | 'red';
const HAIR: Record<HairName, [string, string, string]> = { black: ['#2c2130', '#17101b', '#5d5170'], brown: ['#5a3521', '#3b2013', '#8a5a38'], fair: ['#d9a94f', '#a97a24', '#f3d48c'], grey: ['#a9adb8', '#7d8290', '#d5d8e0'], white: ['#eef0f4', '#c3c8d6', '#ffffff'], red: ['#b4532a', '#7d3214', '#e08a5a'] };
export type Style = 'short' | 'curly' | 'bun' | 'tails' | 'long' | 'bald' | 'afro' | 'braids';
export interface Someone {
  x?: number; y?: number; turn?: number; s?: number;
  hair?: HairName; style?: Style; skin?: SkinName;
  /** Clothes: plain, shade, light. */ wear?: string[];
  /** Where each hand is, from the middle of the head. Without it, the arm hangs along the body. */ left?: Pt; right?: Pt;
  /** A hat, a scarf: instead of the hair. */ hat?: ReactNode; /** A pattern on the shoulders. */ knit?: ReactNode; h?: number; bare?: boolean;
}
export const COAT = { green: ['#4f8f6a', '#2f5f45', '#86bd9c'], yellow: ['#f7c22f', '#c48c10', '#ffe58c'], red: ['#d9391f', '#9c2210', '#f28a74'], blue: ['#1f4fb0', '#173a86', '#7fa0e2'], sky: ['#8fc4e2', '#5f9dbe', '#d0e9f6'], night: ['#33305a', '#201d3e', '#6f6b9c'], cream: ['#f6f1e2', '#cfc6ae', '#ffffff'], violet: ['#7d4a9c', '#56306f', '#b893cf'], orange: ['#ee8a22', '#b75d0a', '#ffc27c'], pink: ['#ec8fa6', '#c15f7a', '#fccad6'], brown: ['#8a5a3a', '#5f3a22', '#c0926c'], grey: ['#8b90a3', '#636879', '#c4c8d6'], teal: ['#1f8a86', '#12605d', '#7cc9c4'] };
const n1 = (n: number) => n.toFixed(1);

export function Person({ x = 0, y = 0, turn = 0, s = 1, hair = 'brown', style = 'short', skin = 'rosy', wear = COAT.blue, left, right, hat, knit, h = 9, bare }: Someone) {
  const c = HAIR[hair], [lit, plain, shade] = SKIN[skin], [sx, sy] = away(turn, h);
  const arm = (side: 1 | -1, to?: Pt) => { const a: Pt = [side * 24, 1], b: Pt = to ?? [side * 29, 17], bend = to ? 0.22 : 0.1, d = Math.hypot(b[0] - a[0], b[1] - a[1]), m: Pt = [(a[0] + b[0]) / 2 + side * d * bend, (a[1] + b[1]) / 2 - d * 0.04]; return { a, m, b, sleeve: tube([a, m, [m[0] + (b[0] - m[0]) * (bare ? 0.1 : 0.72), m[1] + (b[1] - m[1]) * (bare ? 0.1 : 0.72)]], [15, 12.5, 11], { steps: 4 }), skin: tube([a, m, b], [11, 9.5, 8], { steps: 4 }) }; };
  const L = arm(-1, left), R = arm(1, right), body = loop([[-31, 2], [-25, -10], [-9, -13], [9, -13], [25, -10], [31, 2], [26, 12], [9, 15], [-9, 15], [-26, 12]]);
  const fist = (p: Pt, side: number, from: Pt) => { const a = Math.atan2(p[1] - from[1], p[0] - from[0]), w = (r: number, o: number): Pt => [p[0] + Math.cos(a + o) * r, p[1] + Math.sin(a + o) * r]; return <g key={side}><path d={tube([p, w(7.5, side * 1)], [5, 4.4], { steps: 2 })} fill={shade} /><path d={loop([w(5.6, 2.4), w(5.4, 1.2), w(9.6, 0.45), w(10.4, 0), w(9.6, -0.45), w(5.4, -1.2), w(5.6, -2.4)])} fill={plain} /><path d={[-0.3, 0, 0.3].map(o => `M${w(6, o).map(n1).join(' ')}L${w(9.6, o * 0.8).map(n1).join(' ')}`).join('')} stroke={shade} strokeWidth=".9" strokeLinecap="round" /></g>; };
  return (
    <At x={x} y={y} turn={turn} s={s}>
      <g transform={`translate(${n1(sx)} ${n1(sy)})`} opacity={DARK} fill={NIGHT}><path d={body} /><path d={L.sleeve + R.sleeve + L.skin + R.skin} /><circle cy="-1" r="16" cx="3" /></g>
      <path d={L.skin + R.skin} fill={plain} />{fist(L.b, 1, L.m)}{fist(R.b, -1, R.m)}
      <path d={L.sleeve + R.sleeve} fill={wear[1]} /><path d={L.sleeve + R.sleeve} transform={`translate(${n1(-sx * 0.11)} ${n1(-sy * 0.11)})`} fill={wear[0]} />
      <path d={body} fill={wear[1]} /><path d={body} transform={`translate(${n1(-sx * 0.12)} ${n1(-sy * 0.12)}) scale(.97)`} fill={wear[0]} />{knit}
      <path d="M-24 -5Q-18 -8.5 -10 -9.5" stroke={wear[2]} strokeWidth="2.6" strokeLinecap="round" fill="none" />
      <ellipse cy="3" rx="9.5" ry="7.5" fill={shade} /><path d="M-3.5 14Q0 19.5 3.5 14Z" fill={plain} /><ellipse cx="-15" cy="1.5" rx="2.6" ry="4" fill={plain} /><ellipse cx="15" cy="1.5" rx="2.6" ry="4" fill={shade} />
      {hat ?? <Hair c={c} style={style} lit={lit} plain={plain} />}
    </At>
  );
}
function Hair({ c, style, lit, plain }: { c: string[]; style: Style; lit: string; plain: string }) {
  const strands = (r: number, n = 26) => flecks(5, n, k => { const t = k(0, 6.283), q = r * k(0.35, 0.92); return [Math.cos(t) * q, Math.sin(t) * q - 1, t]; }, [2, 6]);
  if (style === 'bald') return <><circle r="15" cy="-1" fill={plain} /><path d="M-15 -2A15 15 0 0 1 15 -2Q15 -8 10 -12Q0 -17 -10 -12Q-15 -8 -15 -2Z" fill={c[0]} /><circle r="10.5" cy=".5" fill={plain} /><path d={arc(7, 0.55, 0.75, 0, 0)} stroke={lit} strokeWidth="3" strokeLinecap="round" fill="none" /></>;
  if (style === 'curly' || style === 'afro') { const r = style === 'afro' ? 19 : 16.5; return <><path d={blob(6, r, { wob: 0.07, n: 16, y: -1 })} fill={c[1]} /><path d={blob(8, r * 0.92, { wob: 0.07, n: 15, x: -0.7, y: -1.6 })} fill={c[0]} /><path d={Array.from({ length: style === 'afro' ? 26 : 16 }, (_, i) => { const a = i * 2.4, q = r * 0.86 * Math.sqrt((i + 0.6) / (style === 'afro' ? 26 : 16)); return arc(style === 'afro' ? 2 : 2.8, (i * 0.37) % 1, ((i * 0.37) % 1) + 0.62, Math.cos(a) * q, Math.sin(a) * q - 1); }).join('')} stroke={c[2]} strokeWidth="1.3" strokeLinecap="round" fill="none" opacity=".75" /></>; }
  return (
    <>
      {style === 'long' && <path d={loop([[-14, -4], [-17, -16], [-12, -28], [0, -31], [12, -28], [17, -16], [14, -4]])} fill={c[1]} />}{style === 'long' && <path d="M-9 -12Q-11 -20 -8 -26M0 -13V-28M9 -12Q11 -20 8 -26" stroke={c[2]} strokeWidth="1.3" strokeLinecap="round" fill="none" />}
      {style === 'tails' && <><path d="M-13 -5Q-28 -12 -27 1Q-26 9 -18 9Q-20 1 -13 2ZM13 -5Q28 -12 27 1Q26 9 18 9Q20 1 13 2Z" fill={c[0]} /><circle cx="-14.5" cy="-2" r="3" fill="#d9391f" /><circle cx="14.5" cy="-2" r="3" fill="#d9391f" /></>}
      <path d={blob(5, 15.6, { wob: 0.02, y: -1, n: 12 })} fill={c[1]} /><path d={blob(5, 14.6, { wob: 0.02, x: -0.6, y: -1.7, n: 12 })} fill={c[0]} />
      {style === 'braids' ? <path d="M-10 -11Q-12 0 -9 10M-5 -14Q-6.5 0 -4.5 13M0 -15V14M5 -14Q6.5 0 4.5 13M10 -11Q12 0 9 10" stroke={c[2]} strokeWidth="1.4" strokeDasharray="2.4 1.2" fill="none" /> : <path d={strands(14.5)} stroke={c[2]} strokeWidth="1.2" strokeLinecap="round" opacity=".7" />}
      {(style === 'long' || style === 'tails') && <path d="M0 -15V9" stroke={plain} strokeWidth="1.2" />}
      {style === 'bun' && <><circle cy="-9" r="8.5" fill={c[1]} /><circle cx="-.6" cy="-9.7" r="7.8" fill={c[0]} /><path d={arc(5, 0.1, 0.9, 0, -9.7) + arc(2.4, 0.5, 1.3, 0, -9.7)} stroke={c[2]} strokeWidth="1.3" strokeLinecap="round" fill="none" /></>}
    </>
  );
}
/** Hats and scarves. */
export const Cap = ({ c = ['#33305a', '#201d3e', '#6f6b9c'], peak = true }: { c?: string[]; peak?: boolean }) => <>{peak && <path d="M-11 9Q0 26 11 9Z" fill={c[1]} />}<circle r="17" cy="-1" fill={c[1]} /><circle r="16" cx="-.6" cy="-1.6" fill={c[0]} /><path d="M0 -17Q-3 -1 0 14M-16 -3Q0 1 15 -3" stroke={c[1]} strokeWidth="1.2" fill="none" /><circle r="2" cy="-1" fill={c[2]} /><path d={arc(12, 0.55, 0.72, 0, -1)} stroke={c[2]} strokeWidth="2.4" strokeLinecap="round" fill="none" /></>;
export const Wool = ({ c = ['#d9391f', '#9c2210', '#f28a74'], pom = '#fffdf4' }: { c?: string[]; pom?: string }) => <><circle r="17.5" cy="-1" fill={c[1]} /><circle r="16.5" cx="-.6" cy="-1.6" fill={c[0]} /><path d={Array.from({ length: 14 }, (_, i) => { const a = (i / 14) * 6.283; return `M${n1(Math.cos(a) * 6)} ${n1(Math.sin(a) * 6 - 1)}L${n1(Math.cos(a) * 15.5)} ${n1(Math.sin(a) * 15.5 - 1)}`; }).join('')} stroke={c[1]} strokeWidth="1.3" /><circle r="13" cy="-1" fill="none" stroke={c[2]} strokeWidth="1.6" strokeDasharray="3 2.4" /><path d={blob(4, 6.5, { wob: 0.12, y: -1, n: 11 })} fill={pom} /><path d={flecks(3, 12, inDisc(5), [1, 3])} stroke="#c8c5b6" strokeWidth="1" strokeLinecap="round" /></>;
/** A scarf tied over the hair. */
export const Wrap = ({ c = ['#ee8a22', '#b75d0a', '#ffd08a'] }: { c?: string[] }) => <><path d={blob(3, 18, { wob: 0.05, y: -1, n: 11 })} fill={c[1]} /><path d={blob(3, 17, { wob: 0.05, x: -0.6, y: -1.7, n: 11 })} fill={c[0]} /><path d={arc(13, 0.05, 0.4, 0, -1) + arc(11, 0.5, 0.85, 1, -2) + arc(6, 0.2, 0.7, 1, -2)} stroke={c[1]} strokeWidth="1.8" strokeLinecap="round" fill="none" /><path d={arc(14.5, 0.55, 0.75, 0, -1)} stroke={c[2]} strokeWidth="2.4" strokeLinecap="round" fill="none" /><path d={blob(6, 5, { wob: 0.14, x: 5, y: -9 })} fill={c[2]} /></>;
export const Straw = ({ c = ['#ecc77c', '#b98a3c', '#fbe7b4'], band = '#d9391f' }: { c?: string[]; band?: string }) => <><circle r="25" cx="3" cy="3" fill={NIGHT} opacity=".2" /><circle r="25" fill={c[1]} /><circle r="24" cx="-.6" cy="-.6" fill={c[0]} /><g fill="none" stroke={c[1]} strokeWidth="1"><circle r="21.5" /><circle r="18.5" /></g><circle r="14.5" fill={band} /><circle r="12.5" cx="-.6" cy="-.6" fill={c[0]} /><g fill="none" stroke={c[1]} strokeWidth="1"><circle r="9" /><circle r="5.5" /></g><path d={arc(22, 0.55, 0.72)} stroke={c[2]} strokeWidth="2.2" strokeLinecap="round" fill="none" /></>;
export const Umbrella = ({ x = 0, y = 0, r = 46, c = ['#d9391f', '#f28a74'], turn = 0, h = 18 }: { x?: number; y?: number; r?: number; c?: string[]; turn?: number; h?: number }) => { const n = 8, o = (q: number, i: number) => { const a = (i / n) * 6.283; return `${n1(Math.cos(a) * r * q)} ${n1(Math.sin(a) * r * q)}`; }, edge = `M${o(1, 0)}${Array.from({ length: n }, (_, i) => `Q${o(0.94, i + 0.5)} ${o(1, i + 1)}`).join('')}Z`, [sx, sy] = away(turn, h); return <At x={x} y={y} turn={turn}><path d={edge} transform={`translate(${n1(sx)} ${n1(sy)})`} fill={NIGHT} opacity={DARK} /><path d={edge} fill={c[0]} /><path d={Array.from({ length: n / 2 }, (_, i) => `M0 0L${o(1, i * 2)}Q${o(0.94, i * 2 + 0.5)} ${o(1, i * 2 + 1)}Z`).join('')} fill={c[1]} /><path d={Array.from({ length: n }, (_, i) => `M0 0L${o(1, i)}`).join('')} stroke={NIGHT} strokeWidth="1" opacity=".25" /><circle r="3" fill={NIGHT} opacity=".6" /></At>; };
