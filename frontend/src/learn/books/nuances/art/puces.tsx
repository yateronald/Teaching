// What one finds at the flea market: each thing stands on 0 0.
import type { ReactNode } from 'react';
import { F, tone } from './people';
import { L, O, R } from './things';

/** A tall clock. */
export const Clock = ({ t = 7 }: { t?: number }) => <g><F t={t} d="M-15 0V-8H-12V-66H-16V-104Q0 -124 16 -104V-66H12V-8H15V0Z" /><F t={t + 1} d="M-15 0V-8H-12V-66H-16V-104Q-12 -110 -8 -112V0Z" /><circle cx="1" cy="-88" r="11" fill={tone(1)} /><path d="M1 -88V-96M1 -88L7 -85" stroke={tone(9)} strokeWidth="1.800" strokeLinecap="round" /><R x={-6} y={-60} w={13} h={42} t={2} /><path d="M0 -60V-32" stroke={tone(8)} strokeWidth="1.400" /><circle cx="0" cy="-29" r="4.500" fill={tone(6)} /></g>;
/** The old horn that sings. */
export const Phono = () => <g><F t={7} d="M-18 0V-14H18V0Z" /><F t={8} d="M-18 0V-14H-8V0Z" /><O x={0} y={-15} rx={15} ry={3.500} t={9} /><path d="M8 -16Q18 -26 8 -36" stroke={tone(8)} strokeWidth="4" fill="none" /><F t={5} d="M10 -30Q-6 -44 -28 -44Q-34 -62 -20 -74Q0 -66 16 -38Z" /><F t={4} d="M-28 -44Q-36 -60 -20 -74Q-14 -58 -28 -44Z" /><O x={-25} y={-59} rx={5} ry={11} t={8} /></g>;
export const Globe = ({ t = 5 }: { t?: number }) => <g><F t={8} d="M-9 0Q0 -8 9 0ZM-1.500 -4V-12H1.500V-4Z" /><path d="M-13 -38A19 19 0 1 0 12 -40" stroke={tone(8)} strokeWidth="2.600" fill="none" /><circle cx="0" cy="-28" r="15" fill={tone(t)} /><F t={2} d="M-9 -38Q0 -42 4 -36Q0 -30 -6 -30Q-12 -32 -9 -38ZM2 -26Q10 -28 12 -22Q8 -14 2 -16Z" /></g>;
export const Teapot = ({ t = 4 }: { t?: number }) => <g><path d="M12 -8Q24 -10 20 -20Q16 -24 11 -19" stroke={tone(t + 1)} strokeWidth="3" fill="none" /><F t={t} d="M-14 -12Q-14 -24 0 -24Q14 -24 14 -12Q14 0 0 0Q-14 0 -14 -12Z" /><F t={t} d="M-12 -14Q-22 -16 -25 -24L-20 -25Q-16 -20 -10 -19Z" /><F t={t + 2} d="M-9 -23Q0 -30 9 -23Z" /><circle cx="0" cy="-28" r="2.200" fill={tone(t + 2)} /></g>;
export const Frame = ({ t = 7, w = 40, h = 50, children }: { t?: number; w?: number; h?: number; children?: ReactNode }) => <g><R x={-w / 2} y={-h} w={w} h={h} t={t} /><R x={-w / 2 + 4} y={-h + 4} w={w - 8} h={h - 8} t={2} />{children}</g>;
export const LampOld = ({ t = 3 }: { t?: number }) => <g><F t={8} d="M-9 0Q0 -7 9 0ZM-1.600 -3V-34H1.600V-3Z" /><F t={t} d="M-16 -32L-9 -54H9L16 -32Q0 -28 -16 -32Z" /><F t={t + 2} d="M-16 -32L-9 -54H-4L-8 -30.500Z" /></g>;
/** An old car, looking to the right; 130 long. */
export const Car = ({ t = 6 }: { t?: number }) => (
  <g><F t={t} d="M-64 -12Q-66 -32 -46 -34L-34 -56Q-30 -62 -20 -62H12Q22 -62 28 -54L40 -36Q62 -34 64 -22V-12Z" /><F t={t + 1} d="M-64 -20H64V-12H-64Z" /><F t={1} d="M-36 -36L-28 -52Q-26 -56 -20 -56H-8V-36ZM-2 -56H12Q18 -56 22 -50L30 -36H-2Z" /><circle cx="58" cy="-26" r="4.500" fill={tone(1)} /><R x={-68} y={-14} w={136} h={5} t={9} r={2} /><path d="M2 -28h9" stroke={tone(t + 2)} strokeWidth="2.400" strokeLinecap="round" />{[-40, 40].map(x => <g key={x}><circle cx={x} cy={-11} r="12" fill={tone(9)} /><circle cx={x} cy={-11} r="5" fill={tone(2)} /></g>)}</g>
);
export const Horse = ({ t = 3 }: { t?: number }) => <g><path d="M-34 -6Q0 10 34 -6" stroke={tone(8)} strokeWidth="4" fill="none" strokeLinecap="round" /><path d="M-18 -4L-14 -28M18 -4L14 -28" stroke={tone(t + 2)} strokeWidth="6" /><F t={t} d="M-22 -40Q0 -30 16 -42L24 -66L42 -58Q46 -50 36 -48L28 -48L22 -26Q0 -18 -20 -26Z" /><F t={8} d="M22 -66Q8 -58 12 -40L18 -42Q18 -56 28 -64ZM-22 -40Q-36 -36 -32 -18Q-26 -24 -20 -28Z" /><circle cx="33" cy="-56" r="1.700" fill={tone(9)} /><F t={7} d="M-8 -37Q0 -34 8 -38L6 -26H-6Z" /></g>;
/** The awning of a stall, from x0 to x1. */
export const Awning = ({ x0, x1, y, t = 6, u = 1, h = 30 }: { x0: number; x1: number; y: number; t?: number; u?: number; h?: number }) => { const n = Math.round((x1 - x0) / 18), w = (x1 - x0) / n; return <g>{Array.from({ length: n }, (_, i) => <F key={i} t={i % 2 ? u : t} d={`M${x0 + i * w + 8} ${y}H${x0 + (i + 1) * w + 8 - (i + 1 === n ? 16 : 0)}L${x0 + (i + 1) * w} ${y + h}Q${x0 + (i + 0.5) * w} ${y + h + 10} ${x0 + i * w} ${y + h}Z`} />)}</g>; };
/** Nobody knows what it is for. */
export const Gizmo = () => <g><path d="M0 4V-14M0 -14Q-10 -20 -8 -32Q0 -40 8 -32Q10 -20 0 -14M0 -14V-37M-14 -8H14" stroke={tone(9)} strokeWidth="2.200" fill="none" strokeLinecap="round" /><circle cx="-14" cy="-8" r="3" fill={tone(7)} /><circle cx="14" cy="-8" r="3" fill={tone(7)} /><L d="M8 4q6 0 6 6" t={9} w={2} /></g>;
