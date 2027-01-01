// The tarte Tatin itself: quarters of apple that shine, the caramel between them, the pastry one hardly sees; the
// hand of Solange, and what she serves it with.
import type { ReactNode } from 'react';
import { ringOf } from './bits';
import { Hand, type HandProps } from './hand';
import { At, away, C, Flat, NIGHT, Plate } from './kit';
import { arc, blob, flecks, line, loop, spots, type Pt } from './pen';

/** Solange: a violet cardigan, a cuff of white beads. */
export const Solange = (p: HandProps) => <Hand skin="rosy" sleeve={['#8f6bb5', '#654689']} knit={<path d="M-12 29h0M-6 31h0M0 32h0M6 31h0M12 29h0" stroke="#fffdf4" strokeWidth="4.6" strokeLinecap="round" />} {...p} />;

/* ── The tart ──────────────────────────────────────────────────────────────── */

const PIECE: Pt[] = [[-1, -0.02], [-0.92, -0.58], [-0.46, -0.96], [0.42, -0.98], [0.93, -0.6], [1, 0.02], [0.84, 0.6], [0.4, 0.97], [-0.36, 0.98], [-0.82, 0.62]];
const AMBER = [['#7a330a', '#c96a18', '#e8973a', '#ffd48a'], ['#82380b', '#d67c22', '#f0aa48', '#ffe0a2'], ['#6b2a08', '#b9590f', '#db8429', '#fbc374']], RAW = [['#c9b074', '#f3e2ac', '#fdf4d0', '#ffffff'], ['#c4a968', '#efdba0', '#fbefc4', '#ffffff'], ['#cdb47a', '#f6e8b8', '#fff8dc', '#ffffff']];
/** A quarter of an apple, on its cut side, its round back towards us: `w` and `l` are half its width and half its length. */
export const Quarter = ({ x = 0, y = 0, turn = 0, w = 12, l = 17, c = 0, raw, seed = 1, high = 1 }: { x?: number; y?: number; turn?: number; w?: number; l?: number; c?: number; raw?: boolean; seed?: number; high?: number }) => {
  const [edge, body, mid, lit] = (raw ? RAW : AMBER)[c % 3], [lx, ly] = away(turn, -1), d = (k: number, q = 0) => loop(PIECE.map(([a, b], i): Pt => { const v = 1 + 0.05 * Math.sin(i * 2.1 + seed * 1.7); return [a * w * k * v + lx * q, b * l * k * v + ly * q]; }));
  const lamp = Math.atan2(ly, lx), shine = (from: number, to: number, k: number) => line(Array.from({ length: 6 }, (_, i): Pt => { const t = lamp + from + ((to - from) * i) / 5; return [Math.cos(t) * w * k, Math.sin(t) * l * k]; }));
  const vein = (u: number) => line([[u * w * 0.7, -l * 0.55], [u * w * 1.05, -l * 0.1], [u * w * 0.96, l * 0.34], [u * w * 0.6, l * 0.66]]);
  return <At x={x} y={y} turn={turn}><path d={d(1)} transform={`translate(${(-lx * w * 0.13 * high).toFixed(1)} ${(-ly * w * 0.13 * high).toFixed(1)})`} fill={raw ? NIGHT : '#3a1204'} opacity={raw ? 0.28 : 0.7} /><path d={d(1)} fill={edge} /><path d={d(0.91, w * 0.05)} fill={body} /><path d={d(0.66, w * 0.12)} fill={mid} /><path d={vein(-0.42) + vein(0.4)} stroke={raw ? edge : lit} strokeWidth={w * 0.06} strokeLinecap="round" fill="none" opacity={raw ? 0.5 : 0.5} />{!raw && <path d={shine(2.5, 3.7, 0.84)} stroke={edge} strokeWidth={w * 0.16} strokeLinecap="round" fill="none" opacity=".6" />}<path d={shine(-0.5, 0.42, 0.72)} stroke={raw ? '#ffffff' : '#fff3d2'} strokeWidth={w * 0.15} strokeLinecap="round" fill="none" />{!raw && <path d={shine(0.66, 0.72, 0.72)} stroke="#fff3d2" strokeWidth={w * 0.13} strokeLinecap="round" fill="none" />}</At>;
};
type Out = [number, number];
/** The tart, turned out. `gone`: from which turn to which turn (0 to 1) it has been eaten. */
export const Tatin = ({ r = 60, x = 0, y = 0, turn = 0, gone, plate = true, rim }: { r?: number; x?: number; y?: number; turn?: number; gone?: Out; plate?: boolean; rim?: ReactNode }) => {
  const free = (a: number) => !gone || !(((a % 360) + 360) % 360 > gone[0] * 360 && ((a % 360) + 360) % 360 < gone[1] * 360), n = 9, at = (t: number, q = 1): Pt => [Math.cos(t * 6.2832) * r * q, Math.sin(t * 6.2832) * r * q];
  const cake = gone ? (q: number) => { const [a, b] = [gone[1], gone[0] + 1], steps = 26; return `M0 0${Array.from({ length: steps + 1 }, (_, i) => { const t = a + ((b - a) * i) / steps, k = q * (1 + 0.012 * Math.sin(i * 1.9)); return `L${at(t, k).map(v => v.toFixed(1)).join(' ')}`; }).join('')}Z`; } : (q: number) => blob(6, r * q, { wob: 0.014, n: 18 });
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn})`}>
      {plate && <Plate r={r * 1.34} well={0.86} h={r * 0.09} rim={rim ?? <><circle r={r * 1.27} fill="none" stroke="#8f6bb5" strokeWidth={r * 0.028} /><path d={ringOf(24, r * 1.2).map(([a, b]) => `M${a} ${b}h0`).join('')} stroke="#8f6bb5" strokeWidth={r * 0.05} strokeLinecap="round" /></>} />}
      <path d={blob(9, r * 1.09, { wob: 0.045, n: 13, x: r * 0.02, y: r * 0.03 })} fill="#d98a2c" opacity=".85" /><path d={arc(r * 1.075, 0.3, 0.44) + arc(r * 1.08, 0.82, 0.9)} stroke="#ffd48a" strokeWidth={r * 0.022} strokeLinecap="round" fill="none" />
      {gone && <><path d={`M0 0L${Array.from({ length: 9 }, (_, i) => at(gone[0] + ((gone[1] - gone[0]) * i) / 8, 1.13).map(v => v.toFixed(1)).join(' ')).join('L')}Z`} fill={C.china} /><path d={flecks(7, 16, k => { const t = k(gone[0], gone[1]), [a, b] = at(t, Math.sqrt(k(0.12, 1))); return [a, b, t * 6.283]; }, [r * 0.02, r * 0.12])} stroke="#dd9238" strokeWidth={r * 0.05} strokeLinecap="round" opacity=".75" /></>}
      <path d={cake(1.02)} transform={`translate(${r * 0.05} ${r * 0.06})`} fill={NIGHT} opacity=".3" /><path d={cake(1.02)} fill="#8f5318" /><path d={cake(1.005)} fill="#d99a4a" /><path d={flecks(4, 60, k => { const t = k(0, 1); const [a, b] = at(t, k(0.975, 1)); return free(t * 360) ? [a, b, t * 6.283] : [0, 0, 0]; }, [r * 0.01, r * 0.03])} stroke="#a8641f" strokeWidth={r * 0.018} strokeLinecap="round" />
      <path d={cake(0.965)} fill="#5a2107" /><path d={cake(0.94)} fill="#7d340a" />
      <path d={spots(8, 26, k => { const t = k(0, 1), [a, b] = at(t, Math.sqrt(k(0.02, 0.84))); return free(t * 360) && free(t * 360 + 12) && free(t * 360 - 12) ? [a, b] : [0, 0]; }, [r * 0.03, r * 0.08])} fill="#c0661a" />
      {ringOf(n, r * 0.665, 0.2).map(([a, b, t], i) => free(t) && free(t + 15) && free(t - 15) && <Quarter key={i} x={a} y={b} turn={t + 90 + (i === 4 ? 24 : Math.sin(i * 2.3) * 7)} w={r * (0.247 + 0.012 * Math.sin(i * 3.1))} l={r * (0.28 + 0.016 * Math.cos(i * 2.2))} c={i * 2 + (i > 6 ? 1 : 0)} seed={i} />)}
      {ringOf(4, r * 0.235, 0.35).map(([a, b, t], i) => free(t) && free(t + 20) && free(t - 20) && <Quarter key={`i${i}`} x={a} y={b} turn={t + 90 + Math.sin(i * 1.7) * 12} w={r * 0.202} l={r * 0.212} c={i + 1} seed={i + 5} />)}
      {ringOf(9, r * 0.46, 0.1).filter((_, i) => i % 2 === 0).map(([a, b, t], i) => free(t) && free(t + 10) && free(t - 10) && <path key={`g${i}`} d={`M${a} ${b}l${r * 0.05} ${-r * 0.03}`} stroke="#ffcf7c" strokeWidth={r * 0.035} strokeLinecap="round" />)}
      {gone && <><path d={`M0 0L${at(gone[1], 1).map(v => v.toFixed(1)).join(' ')}M0 0L${at(gone[0], 1).map(v => v.toFixed(1)).join(' ')}`} stroke="#c07a2c" strokeWidth={r * 0.05} strokeLinecap="round" /><path d={`M0 0L${at(gone[1], 0.98).map(v => v.toFixed(1)).join(' ')}M0 0L${at(gone[0], 0.98).map(v => v.toFixed(1)).join(' ')}`} stroke="#f0c98a" strokeWidth={r * 0.018} strokeLinecap="round" /></>}
    </g>
  );
};
/** One part of it, its point towards us. */
export const Part = ({ x = 0, y = 0, turn = 0, s = 1 }: { x?: number; y?: number; turn?: number; s?: number }) => { const d = 'M0 34L-22 -26Q0 -36 22 -26Z', [sx, sy] = away(turn, 5); return <At x={x} y={y} turn={turn} s={s}><path d={blob(3, 27, { wob: 0.14, y: 2, ry: 30 })} fill="#d98a2c" opacity=".7" /><path d={d} transform={`translate(${sx.toFixed(1)} ${sy.toFixed(1)})`} fill={NIGHT} opacity=".3" /><path d="M0 36L-24 -27Q0 -38 24 -27Z" fill="#a8641f" /><path d="M0 34L-22 -26Q0 -36 22 -26Z" fill="#e2ab5c" /><path d="M0 30L-19 -24Q0 -33 19 -24Z" fill="#6b2a08" /><Quarter x={-9.5} y={-13} turn={-14} w={9.4} l={13.5} c={0} seed={2} /><Quarter x={9.5} y={-13} turn={15} w={9.4} l={13.5} c={1} seed={4} /><Quarter x={0} y={11} turn={4} w={7.4} l={12.5} c={2} seed={7} /></At>; };

/** Under the tart, a server of old silver. */
export const Server = ({ x, y, turn = 0, s = 1 }: { x: number; y: number; turn?: number; s?: number }) => <At x={x} y={y} s={s}><Flat turn={turn} h={6} d="M-15 0Q-19 -44 0 -60Q19 -44 15 0Q6 6 5 16H-5Q-6 6 -15 0Z" fill={C.steel} side={C.steel3} lift={1}><path d="M-9 -6Q-11 -36 0 -48" stroke={C.steel0} strokeWidth="2.4" fill="none" strokeLinecap="round" /></Flat><Flat turn={turn} h={6} d="M-5 14H5L8 70Q8 78 0 78Q-8 78 -8 70Z" fill="#fdfaf0" side="#c9c2ac" lift={1} /></At>;
