// The shop of Madame Garance: its shelves of tins, its counter.
import type { ReactNode } from 'react';
import { wob } from './geo';
import { F, tone } from './people';
import { At, L, R, Tin } from './things';

/** A wall of tins, from x0 to x1; `n`: another arrangement. */
export const Shelves = ({ x0 = -60, x1 = 360, n = 1, rows = [40, 84, 128] }: { x0?: number; x1?: number; n?: number; rows?: number[] }) => (
  <g>{rows.map((y, r) => (
    <g key={y}>
      {Array.from({ length: Math.floor((x1 - x0) / 22) }, (_, i) => { const w = wob(i + r * 31, n); return w < 0.12 ? null : <At key={i} x={x0 + 12 + i * 22} y={y} s={0.42 + (w > 0.8 ? 0.06 : 0)}><Tin t={2 + Math.floor(wob(i + r * 17, n + 3) * 6)} b={w > 0.5 ? 1 : 2} /></At>; })}
      <R x={x0} y={y} w={x1 - x0} h={4} t={7} /><R x={x0} y={y + 4} w={x1 - x0} h={3} t={5} o={0.5} />
    </g>
  ))}</g>
);
export const Counter = ({ y = 150, children, t = 7 }: { y?: number; children?: ReactNode; t?: number }) => (
  <g><R x={-60} y={y} w={420} h={60} t={t} /><F t={t + 1} d={`M-60 ${y + 8}H360V${y + 13}H-60Z`} /><R x={-66} y={y - 5} w={432} h={9} t={2} /><R x={-66} y={y + 2} w={432} h={3} t={3} /><g stroke={tone(t + 1)} strokeWidth="1.200"><path d={`M20 ${y + 13}V220M100 ${y + 13}V220M180 ${y + 13}V220M260 ${y + 13}V220`} /></g>{children}</g>
);
/** The fan of colour cards, open on the counter. */
export const FanCards = ({ n = 7 }: { n?: number }) => <g>{Array.from({ length: n }, (_, i) => <g key={i} transform={`rotate(${-66 + i * (132 / (n - 1))})`}><R x={-5} y={-46} w={10} h={46} t={0} r={1} /><R x={-5} y={-46} w={10} h={34} t={1 + i} /></g>)}<circle r="2.200" fill={tone(9)} /></g>;
export const Lamp = ({ x, t = 6, len = 26 }: { x: number; t?: number; len?: number }) => <g><L d={`M${x} -10V${len}`} t={8} w={1.4} /><F t={t} d={`M${x - 14} ${len + 13}Q${x - 12} ${len} ${x} ${len}Q${x + 12} ${len} ${x + 14} ${len + 13}Z`} /><F t={1} d={`M${x - 10} ${len + 13}Q${x} ${len + 19} ${x + 10} ${len + 13}Z`} /></g>;
