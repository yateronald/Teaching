// What the small figures share: their point of view, their people, a few things.
import type { ReactNode } from 'react';
import { C, view, type View } from '../axo';
import { CAST, Head, Person, WHO, type Mood, type Pose } from '../people';
import { G, line, put, R, rod } from '../solid';
import * as T from '../things';

export const V = view(20, 16, 46, 18, 76);
export const at = (x: number, y: number, z = 0) => { const [a, b] = V.p(x, y, z); return { x: a, y: b }; };
/** Somebody on the ground (or higher). */
export const P = ({ who, x, y = 0.6, z = 0, high = 80, ...more }: { who: string; x: number; y?: number; z?: number; high?: number; pose?: Pose | string; mood?: Mood; flip?: boolean; near?: ReactNode; far?: ReactNode; shadow?: boolean; turn?: number }) => <Person look={WHO[who] ?? CAST[who]} {...at(x, y, z)} high={high} {...more} />;
/** The line of the ground. */
export const Ground = ({ from = -0.3, to = 2.5, y = 0 }: { from?: number; to?: number; y?: number }) => line(V.on('g', [from, y, 0], `M0 0L${(to - from) * 100} 0`), 0.8);
export const bed = (x: number, y: number, c: string = C.sea, { w = 1.9, d = 0.85, made = false, frame = C.oak }: { w?: number; d?: number; made?: boolean; frame?: string } = {}) => G(T.bedFrame(V, x, y, 0, { w, d, frame }), T.mattress(V, x, y, 0, { w, d }), T.cushion(V, x + 0.12, y + 0.08, 0.5, 0.4, d - 0.16, 0.16, '#ffffff'), c && T.duvet(V, x, y, 0, { w, d, c, made }));
/** A head on a pillow. */
export const Asleep = ({ who, x, y, z, high = 80, turn = -78, mood = 'sleep' as Mood }: { who: string; x: number; y: number; z: number; high?: number; turn?: number; mood?: Mood }) => { const p = at(x, y, z), s = high / 100; return <g transform={`translate(${p.x} ${p.y}) rotate(${turn}) scale(${s})`} style={{ '--k': 1 / s } as React.CSSProperties}><Head look={WHO[who] ?? CAST[who]} mood={mood} /></g>; };
/** Lines that say « it shines », « it rings ». */
export const rays = (x: number, y: number, r: number, n = 8, from = 0, to = 360, l = 5) => <path className="l" style={{ strokeWidth: 1.1 }} d={Array.from({ length: n }, (_, i) => { const a = ((from + ((to - from) * i) / (to - from === 360 ? n : n - 1)) * Math.PI) / 180; return `M${(x + r * Math.cos(a)).toFixed(1)} ${(y + r * Math.sin(a)).toFixed(1)}L${(x + (r + l) * Math.cos(a)).toFixed(1)} ${(y + (r + l) * Math.sin(a)).toFixed(1)}`; }).join('')} />;
export const wall = (x: number, w: number, h: number, c: string = C.cream, y = 0) => put(V, 'f', [x, y, h], R(0, 0, w * 100, h * 100), c);
export { C, G, line, put, R, rod, T, type View };
