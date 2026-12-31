// The roofs: zinc, chimneys, attic windows, a cat.
import { F, tone } from './people';
import { L, R } from './things';

/** A zinc roof from x0 to x1: its ridge at `y`, its edge at `y + h`; the wall goes on below. */
export const Zinc = ({ x0, x1, y, h, t = 4, slope = 14, wall = 200, u = 2 }: { x0: number; x1: number; y: number; h: number; t?: number; slope?: number; wall?: number; u?: number }) => {
  const n = Math.max(2, Math.round((x1 - x0) / 17));
  return <g><R x={x0 + 3} y={y + h} w={x1 - x0 - 6} h={wall} t={u} /><F t={t} d={`M${x0 + slope} ${y}H${x1 - slope}L${x1} ${y + h}H${x0}Z`} /><F t={t + 1} d={`M${x0 + slope} ${y}h${(x1 - x0) * 0.16}L${x0 + (x1 - x0) * 0.14} ${y + h}H${x0}Z`} /><g stroke={tone(t + 2)} strokeWidth="1.200">{Array.from({ length: n - 1 }, (_, i) => { const k = (i + 1) / n; return <path key={i} d={`M${x0 + slope + (x1 - x0 - 2 * slope) * k} ${y}L${x0 + (x1 - x0) * k} ${y + h}`} />; })}</g><R x={x0 + slope - 3} y={y - 3} w={x1 - x0 - 2 * slope + 6} h={5} t={t + 2} r={1} /><R x={x0 - 3} y={y + h - 2} w={x1 - x0 + 6} h={5} t={t + 3} r={1} /></g>;
};
/** Chimney pots on their wall, from 0 0 up. */
export const Chimney = ({ n = 3, h = 34, t = 5, pot = 7 }: { n?: number; h?: number; t?: number; pot?: number }) => <g><R x={-n * 5 - 2} y={-h} w={n * 10 + 4} h={h} t={t} /><R x={-n * 5 - 2} y={-h} w={5} h={h} t={t + 1} /><R x={-n * 5 - 5} y={-h - 3} w={n * 10 + 10} h={5} t={t + 2} />{Array.from({ length: n }, (_, i) => <g key={i}><F t={pot} d={`M${-n * 5 + i * 10 + 1.5} ${-h - 3}l1 -13h5l1 13Z`} /><R x={-n * 5 + i * 10 + 1.4} y={-h - 18} w={7} h={3} t={pot + 1} /></g>)}</g>;
/** An attic window. */
export const Attic = ({ t = 3, lit }: { t?: number; lit?: boolean }) => <g><F t={t + 3} d="M-17 -30Q0 -46 17 -30V-26H-17Z" /><R x={-13} y={-28} w={26} h={30} t={t} /><R x={-9} y={-25} w={18} h={24} t={lit ? 0 : 8} /><path d="M0 -25V-1M-9 -13H9" stroke={tone(t)} strokeWidth="1.800" /></g>;
/** A black cat that walks to the right. */
export const Cat = ({ t = 9 }: { t?: number }) => <g><path d="M-16 -10L-19 0M-10 -10L-8 0M8 -10L6 0M13 -10L17 0" stroke={tone(t)} strokeWidth="3.600" strokeLinecap="round" /><F t={t} d="M-20 -12Q-20 -22 -8 -20Q6 -20 14 -20Q20 -16 16 -8Q0 -4 -18 -8Z" /><circle cx="20" cy="-23" r="7.500" fill={tone(t)} /><F t={t} d="M14 -27L14 -36L20 -30ZM20 -30L26 -36L27 -26Z" /><path d="M-18 -14Q-32 -16 -28 -34" stroke={tone(t)} strokeWidth="3.600" fill="none" strokeLinecap="round" /><circle cx="22" cy="-24" r="1.400" fill="#fff" /></g>;
export const Pigeon = ({ t = 6 }: { t?: number }) => <g><path d="M-2 0V-5M3 0V-5" stroke={tone(9)} strokeWidth="1.400" /><F t={t} d="M-18 -4Q-10 -16 4 -16Q12 -16 12 -9Q8 -3 -4 -3Z" /><circle cx="11" cy="-18" r="4.500" fill={tone(t + 1)} /><F t={9} d="M15 -19L20 -17L15 -16Z" /><circle cx="12" cy="-19" r=".9" fill="#fff" /></g>;
/** An umbrella, the hand at 0 0. */
export const Umbrella = ({ t = 7, len = 74 }: { t?: number; len?: number }) => <g><L d={`M0 6V${-len}`} t={9} w={2.2} /><F t={t} d={`M-46 ${-len + 34}Q-42 ${-len} 0 ${-len - 4}Q42 ${-len} 46 ${-len + 34}Q35 ${-len + 26} 23 ${-len + 34}Q12 ${-len + 26} 0 ${-len + 34}Q-12 ${-len + 26} -23 ${-len + 34}Q-35 ${-len + 26} -46 ${-len + 34}Z`} /><F t={t + 1} d={`M-46 ${-len + 34}Q-42 ${-len} 0 ${-len - 4}Q-24 ${-len + 8} -23 ${-len + 34}Q-35 ${-len + 26} -46 ${-len + 34}Z`} /></g>;
