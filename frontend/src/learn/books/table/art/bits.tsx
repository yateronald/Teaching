// Small tools that the pictures of the chapters share: things in a heap, a floor made of one tile,
// a scale with something on it, a guest at a table, a table seen from the ceiling.
import type { ReactNode } from 'react';
import { DARK, NIGHT } from './kit';
import { circle, type Pt } from './pen';
import { Scale } from './things';

export type Pictures = Record<string, () => ReactNode>;
/** `n` places in a round heap, from the middle to the edge. */
export const heap = (n: number, r: number, off = 0.5): Pt[] => Array.from({ length: n }, (_, i) => { const a = i * 2.39996 + off, q = r * Math.sqrt((i + 0.3) / n); return [+(Math.cos(a) * q).toFixed(1), +(Math.sin(a) * q).toFixed(1)]; });
/** `n` places in a ring. */
export const ringOf = (n: number, r: number, off = 0): [number, number, number][] => Array.from({ length: n }, (_, i) => { const a = ((i + off) / n) * 2 * Math.PI; return [+(Math.cos(a) * r).toFixed(1), +(Math.sin(a) * r).toFixed(1), Math.round((a * 180) / Math.PI)]; });
/** One tile, stamped all over: a `pattern` would vanish on a phone, where the first half of a picture can be out of sight. */
export const Tiled = ({ id, w, h, tw, th, x = 0, y = 0, fill, children }: { id: string; w: number; h: number; tw: number; th: number; x?: number; y?: number; fill: string; children: ReactNode }) => <>
  <defs><g id={`rcf-${id}`}>{children}</g></defs><path d={`M${x} ${y}h${w}v${h}h${-w}Z`} fill={fill} />
  {Array.from({ length: Math.ceil(w / tw) * Math.ceil(h / th) }, (_, i) => { const c = Math.ceil(w / tw); return <use key={i} href={`#rcf-${id}`} x={x + (i % c) * tw} y={y + Math.floor(i / c) * th} />; })}
</>;
/** Something on the kitchen scales. */
export const On = ({ text, s = 0.42, children }: { text: string; s?: number; children: ReactNode }) => <Scale text={text}><g transform={`scale(${s})`}>{children}</g></Scale>;
/** A round table, or a square one, under its cloth, seen from the ceiling. */
export const RoundTable = ({ x, y, r, c, children }: { x: number; y: number; r: number; c: [string, string, string?]; children?: ReactNode }) => <g transform={`translate(${x} ${y})`}><path d={circle(r)} transform={`translate(${r * 0.2} ${r * 0.2})`} fill={NIGHT} opacity={DARK} /><circle r={r} fill={c[1]} /><circle cx="-1" cy="-1" r={r - 2} fill={c[0]} />{c[2] && <circle cx="-1" cy="-1" r={r - 7} fill="none" stroke={c[2]} strokeWidth="2" />}{children}</g>;
export const Stool = ({ x, y, r = 15, c = ['#c98f4a', '#8f5926', '#e6b673'] }: { x: number; y: number; r?: number; c?: string[] }) => <g transform={`translate(${x} ${y})`}><circle cx="6" cy="6" r={r} fill={NIGHT} opacity={DARK} /><circle r={r} fill={c[1]} /><circle cx="-.6" cy="-.6" r={r - 1.4} fill={c[0]} /><path d={`M${-r * 0.55} ${-r * 0.3}Q0 ${-r * 0.75} ${r * 0.5} ${-r * 0.4}`} stroke={c[2]} strokeWidth="2.4" strokeLinecap="round" fill="none" /></g>;
/** A chair of the garden: a seat, a back, two arms. */
export const Chair = ({ x, y, turn = 0, s = 1, c = ['#fdfcf7', '#d5d3de', '#bfc3d6'] }: { x: number; y: number; turn?: number; s?: number; c?: string[] }) => <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${s})`}><path d="M-19 -17H19V19H-19Z" transform="translate(6 7)" fill={NIGHT} opacity={DARK} /><path d="M-19 -14Q-19 -20 -13 -20H13Q19 -20 19 -14V14H15V17Q0 21 -15 17V14H-19Z" fill={c[1]} /><path d="M-14 -13H14V13Q0 17 -14 13Z" fill={c[0]} /><path d="M-15 -17H15" stroke={c[0]} strokeWidth="4.5" strokeLinecap="round" /><path d="M-7 -9V10M0 -9V11M7 -9V10" stroke={c[2]} strokeWidth="1.8" strokeLinecap="round" /></g>;
