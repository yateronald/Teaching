// The things that come back from picture to picture. Each stands on 0 0, in tones of the page.
import type { ReactNode } from 'react';
import { brushEdge, wob } from './geo';
import { F, tone } from './people';

export const R = ({ x, y, w, h, t, r, o }: { x: number; y: number; w: number; h: number; t: number; r?: number; o?: number }) => <rect x={x} y={y} width={w} height={h} rx={r} fill={tone(t)} opacity={o} />;
export const O = ({ x, y, rx, ry = rx, t, o }: { x: number; y: number; rx: number; ry?: number; t: number; o?: number }) => <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={tone(t)} opacity={o} />;
export const L = ({ d, t, w = 1.5, dash }: { d: string; t: number; w?: number; dash?: string }) => <path d={d} fill="none" stroke={tone(t)} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={dash} />;
export const At = ({ x, y, s = 1, turn, flip, children }: { x: number; y: number; s?: number; turn?: number; flip?: boolean; children: ReactNode }) => <g transform={`translate(${x} ${y})${turn ? ` rotate(${turn})` : ''} scale(${flip ? -s : s} ${s})`}>{children}</g>;

/** A tin of paint, open or not. `t`: the paint; `b`: the tin. */
export const Tin = ({ t, b = 2, open, label = true }: { t: number; b?: number; open?: boolean; label?: boolean }) => (
  <g>
    <F t={b} d="M-20 -46V-5Q-20 0 0 0Q20 0 20 -5V-46Z" /><F t={b + 2} d="M-20 -46V-5Q-20 -1 -11 -.5V-46Z" /><F t={b + 1} d="M8 -46V-.6Q20 -1 20 -5V-46Z" />
    {label && <><F t={t} d="M-20 -36V-14Q0 -9 20 -14V-36Q0 -31 -20 -36Z" /><F t={t + 1} d="M-20 -36V-14Q-16 -12.500 -11 -12V-34Q-16 -34.500 -20 -36Z" /></>}
    <ellipse cx="0" cy="-46" rx="21" ry="5.500" fill={tone(b + 1)} /><ellipse cx="0" cy="-46.500" rx="17.500" ry="4" fill={tone(open ? t : b)} />
    {open && <F t={t} d="M9 -48Q17 -46 15 -40V-28Q14 -24.500 11.500 -28V-40Q11 -42 8 -43Z" />}
    <path d="M-20 -42Q-26 -20 0 -20Q26 -20 20 -42" fill="none" stroke={tone(b + 3)} strokeWidth="1.300" />
  </g>
);
/** A flat brush, the hairs up, dipped in `t`. */
export const Brush = ({ t, h = 7 }: { t: number; h?: number }) => (
  <g><F t={h} d="M-3 0Q-4 -20 -3.500 -34H3.500Q4 -20 3 0Q0 4 -3 0Z" /><F t={3} d="M-8 -34H8V-44H-8Z" /><F t={4} d="M-8 -34H-3V-44H-8ZM-8 -40H8V-38.500H-8Z" /><F t={5} d="M-8 -44H8L9 -54H-9Z" /><F t={t} d="M-9 -52H9L8 -66Q5 -62 3 -68Q0 -63 -3 -67Q-5 -62 -8 -64Z" /></g>
);
export const Roller = ({ t }: { t: number }) => <g><F t={8} d="M-3 0V-28H3V0Z" /><L d="M0 -28V-36H20V-47H16" t={7} w={2.6} /><R x={-22} y={-56} w={40} h={17} t={t} r={5} /><F t={t + 1} d="M-22 -44Q-22 -39 -17 -39H13Q18 -39 18 -44Z" /></g>;
export const Tomato = ({ t = 6 }: { t?: number }) => <g><O x={0} y={-8} rx={10} ry={8.5} t={t} /><F t={t + 1} d="M-9.900 -7Q-8 .5 0 .5Q-6 -4 -5 -14Q-9.600 -11.500 -9.900 -7Z" /><O x={4} y={-11} rx={2.8} ry={1.8} t={t - 3} /><F t={8} d="M0 -15L-6 -17L-1.500 -17.500L0 -21L2 -17.500L6 -16.500Z" /></g>;
export const Pot = ({ t = 7, w = 1, lid }: { t?: number; w?: number; lid?: boolean }) => (
  <g transform={`scale(${w} 1)`}><F t={t} d="M-26 -32H26V-7Q26 0 18 0H-18Q-26 0 -26 -7Z" /><F t={t + 1} d="M-26 -32H-16V0H-18Q-26 0 -26 -7Z" /><F t={t - 2} d="M12 -28H18V-5H12Z" /><O x={0} y={-32} rx={27} ry={5.5} t={t + 1} />{lid ? <><F t={t - 1} d="M-26 -33Q-20 -44 0 -44Q20 -44 26 -33Q0 -28 -26 -33Z" /><O x={0} y={-46} rx={4} t={t + 1} /></> : <O x={0} y={-32.5} rx={23.5} ry={4} t={t - 2} />}<L d="M-26 -24H-32M26 -24H32" t={t + 1} w={4} /></g>
);
export const Pan = ({ t = 5 }: { t?: number }) => <g><L d="M0 0V26" t={t + 2} w={3} /><circle cx="0" cy="42" r="17" fill={tone(t)} /><path d="M-17 42A17 17 0 0 1 0 25Q-10 34 -8 57A17 17 0 0 1 -17 42Z" fill={tone(t + 1)} /><circle cx="2" cy="42" r="12" fill={tone(t - 1)} /></g>;
export const Bottle = ({ t = 7 }: { t?: number }) => <g><F t={t} d="M-7 0V-26Q-7 -33 -3 -36V-50H3V-36Q7 -33 7 -26V0Z" /><F t={t + 1} d="M-7 0V-26Q-7 -33 -3 -36V-50H-1V-34Q-3.500 -30 -3.500 -26V0Z" /><R x={-7} y={-22} w={14} h={12} t={2} /></g>;
export const Jar = ({ t = 5, h = 20, w = 9 }: { t?: number; h?: number; w?: number }) => <g><path d={`M${-w} 0V${-h}Q${-w} ${-h - 3} ${-w + 3} ${-h - 3}H${w - 3}Q${w} ${-h - 3} ${w} ${-h}V0Z`} fill={tone(t)} /><path d={`M${-w} 0V${-h}Q${-w} ${-h - 3} ${-w + 3} ${-h - 3}V0Z`} fill={tone(t + 1)} /><R x={-w + 1} y={-h - 7} w={2 * w - 2} h={4.5} t={t + 2} r={1} /></g>;
export const Plate = ({ t = 1, food = 6 }: { t?: number; food?: number }) => <g><O x={0} y={0} rx={24} ry={7} t={t + 2} /><O x={0} y={-1.5} rx={24} ry={7} t={t} /><O x={0} y={-1.5} rx={16} ry={4.4} t={t + 1} />{food > 0 && <O x={0} y={-3} rx={12} ry={4} t={food} />}</g>;
export const Glass = ({ t = 6 }: { t?: number }) => <g><F t={1} d="M-7 -30Q-8 -13 0 -13Q8 -13 7 -30Z" o={0.75} /><F t={t} d="M-7.400 -24Q-7 -13 0 -13Q7 -13 7.400 -24Z" /><L d="M0 -13V0M-6 0H6" t={1} w={1.6} /></g>;
export const Bread = ({ t = 4 }: { t?: number }) => <g><F t={t} d="M-32 -2Q-34 -11 -20 -12H22Q34 -10 31 -2Q10 2 -32 -2Z" /><F t={t + 1} d="M-32 -2Q-34 -6 -31 -8Q0 -2 32 -5Q32 -3 31 -2Q10 2 -32 -2Z" /><L d="M-18 -10L-12 -5M-6 -11L0 -5.500M7 -11L13 -5.500M19 -10.500L24 -6" t={t - 2} w={2} /></g>;
export const Chair = ({ t = 7 }: { t?: number }) => <g><path d="M-15 0L-13 -46M15 0L13 -46M-13 -46L-17 -96M-9 -20H12" fill="none" stroke={tone(t + 1)} strokeWidth="4" strokeLinecap="round" /><F t={t} d="M-17 -50H16V-44H-17ZM-19 -98Q-16 -101 -13 -97L-10 -70H-16Z" /></g>;
export const Plant = ({ t = 6, p = 4 }: { t?: number; p?: number }) => <g>{[-54, -30, -8, 16, 38, 60].map((a, i) => <path key={a} d={`M0 -18Q${-7 + i} -40 0 ${-62 + Math.abs(a) * 0.3}Q${8 - i} -40 0 -18Z`} fill={tone(t + (i % 3))} transform={`rotate(${a} 0 -18)`} />)}<F t={p} d="M-13 -20H13L10 0H-10Z" /><F t={p + 1} d="M-13 -20H-6L-5 0H-10Z" /></g>;
export const Cloud = ({ t = 1 }: { t?: number }) => <F t={t} d="M-40 0Q-52 -2 -48 -13Q-40 -22 -29 -16Q-24 -34 -4 -32Q12 -30 15 -17Q28 -24 38 -13Q46 -2 34 0Z" />;
/** What a wide brush leaves at the foot of a picture: the paper shows through. */
export const Painted = ({ w = 300, y = 330, deep = 20, seed = 1 }: { w?: number; y?: number; deep?: number; seed?: number }) => <path d={`M-60 ${y + 40}V${y - deep}${brushEdge(-60, w + 60, y - deep, deep, seed)}H${w + 70}V${y + 40}Z`} fill="var(--paper, #fff)" />;
/** Rays, dust, rain: many small things, always the same. */
export const Many = ({ n, make }: { n: number; make: (a: number, b: number, c: number, i: number) => ReactNode }) => <>{Array.from({ length: n }, (_, i) => make(wob(i), wob(i, 5), wob(i, 9), i))}</>;
