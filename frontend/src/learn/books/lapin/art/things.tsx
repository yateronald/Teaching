// The furniture and the objects. Unless it is said otherwise, `0 0` is the ground under the
// middle of the thing.
import type { ReactNode } from 'react';
import { At, Dot, Dots, F, L, O, S, T, ink } from './ink';

/* ── To sit, to eat, to sleep ─────────────────────────────────────────────── */

/** A bistro chair, seen from the side; its back on the left. The seat is at -40. */
export const Chair = ({ f = 'a', h = 40 }: { f?: string; h?: number }) => (
  <g><L d={`M-17 ${-h}L-21 0M17 ${-h}L20 0M-18 ${-h}Q-26 ${-h - 30} -22 ${-h - 58}`} w={7} /><L d={`M-17 ${-h}L-21 0M17 ${-h}L20 0M-18 ${-h}Q-26 ${-h - 30} -22 ${-h - 58}`} w={1.6} l={f} /><S d={`M-22 ${-h - 4}H20Q24 ${-h - 4} 23 ${-h + 3}H-22Z`} f={f} /></g>
);
/** The same, from the front or from the back. */
export const ChairFront = ({ f = 'a', h = 40 }: { f?: string; h?: number }) => (
  <g><L d={`M-18 ${-h}V0M18 ${-h}V0`} w={5} /><S d={`M-20 ${-h}V${-h - 46}Q0 ${-h - 60} 20 ${-h - 46}V${-h}Z`} f={f} /><L d={`M-10 ${-h - 4}V${-h - 48}M0 ${-h - 4}V${-h - 52}M10 ${-h - 4}V${-h - 48}`} w={2.4} /><S d={`M-23 ${-h}H23L26 ${-h + 8}H-26Z`} f={f} /></g>
);
/** A round table with one foot. `cloth`: down to there. */
export const Bistro = ({ w = 62, h = 66, f = 'p', cloth }: { w?: number; h?: number; f?: string; cloth?: number }) => (
  <g>
    <L d={`M0 ${-h}V-6M0 -8L-20 0M0 -8L20 0`} w={6} />
    {cloth ? <><S d={`M${-w} ${-h}Q${-w - 5} ${-h + cloth * 0.6} ${-w + 4} ${-h + cloth}Q${-w * 0.7} ${-h + cloth - 7} ${-w * 0.45} ${-h + cloth + 2}Q${-w * 0.2} ${-h + cloth - 6} 0 ${-h + cloth + 3}Q${w * 0.2} ${-h + cloth - 6} ${w * 0.45} ${-h + cloth + 2}Q${w * 0.7} ${-h + cloth - 7} ${w - 4} ${-h + cloth}Q${w + 5} ${-h + cloth * 0.6} ${w} ${-h}Z`} f={f} /><L d={`M${-w * 0.5} ${-h + 14}V${-h + cloth - 8}M${w * 0.5} ${-h + 14}V${-h + cloth - 8}M0 ${-h + 18}V${-h + cloth - 10}`} w={2} /></> : null}
    <S d={`M${-w} ${-h}A${w} ${w * 0.13} 0 0 1 ${w} ${-h}A${w} ${w * 0.13} 0 0 1 ${-w} ${-h}Z`} f={f} />
  </g>
);
/** A long table, from the front. */
export const Table = ({ w = 90, h = 60, f = 'm' }: { w?: number; h?: number; f?: string }) => <g><S d={`M${-w + 8} ${-h + 6}H${-w + 20}V0H${-w + 10}ZM${w - 20} ${-h + 6}H${w - 8}L${w - 10} 0H${w - 20}Z`} f={f} /><S d={`M${-w} ${-h}H${w}V${-h + 9}H${-w}Z`} f={f} /></g>;
export const Sofa = ({ w = 74, f = 'a' }: { w?: number; f?: string }) => (
  <g><L d={`M${-w + 8} -6V0M${w - 8} -6V0`} w={5} /><S d={`M${-w + 8} -30V-78Q${-w + 10} -90 ${-w + 24} -90H${w - 24}Q${w - 10} -90 ${w - 8} -78V-30Z`} f={f} /><L d={`M0 -88V-40`} w={2.4} /><S d={`M${-w + 10} -42H${w - 10}V-22H${-w + 10}Z`} f={f} /><S d={`M${-w} -46Q${-w} -58 ${-w + 9} -58Q${-w + 18} -58 ${-w + 18} -46V-6H${-w}ZM${w - 18} -46Q${w - 18} -58 ${w - 9} -58Q${w} -58 ${w} -46V-6H${w - 18}Z`} f={f} /><L d={`M${-w + 18} -20H${w - 18}V-6H${-w + 18}`} w={3} /></g>
);
/** A bed from the side, its head on the left. Whoever sleeps in it goes in `children`, before the cover. */
export const Bed = ({ w = 190, f = 'a', wood = 'm', children }: { w?: number; f?: string; wood?: string; children?: ReactNode }) => (
  <g transform={`translate(${-w / 2} 0)`}>
    <S d={`M6 -30H${w - 6}V-12H6Z`} f={wood} /><L d={`M10 -12V0M${w - 10} -12V0`} w={6} /><S d="M-4 -96Q4 -106 14 -96V-10H-4Z" f={wood} /><S d={`M${w - 8} -56Q${w} -64 ${w + 8} -56V-10H${w - 8}Z`} f={wood} />
    <S d={`M14 -48H${w - 8}V-28H14Z`} f="p" /><S d="M16 -48Q12 -72 30 -72H48Q62 -70 60 -48Z" f="p" />
    {children}
    <S d={`M66 -50Q72 -62 90 -60Q130 -66 ${w - 20} -58Q${w - 6} -56 ${w - 6} -26H62Q58 -40 66 -50Z`} f={f} /><S d="M62 -40Q66 -58 78 -61L88 -60Q78 -46 80 -26H62Z" f="p" />
  </g>
);

/* ── On the table ─────────────────────────────────────────────────────────── */

export const Glass = ({ f = 'a', full = true }: { f?: string; full?: boolean }) => <g><L d="M0 -12V-1M-8 0H8" w={3} /><S d="M-9 -36Q-13 -12 0 -12Q13 -12 9 -36Z" f="p" />{full && <F d="M-9.4 -27Q-10 -14 0 -14Q10 -14 9.4 -27Z" f={f} />}</g>;
export const Tumbler = ({ f = 'b', full = true }: { f?: string; full?: boolean }) => <g><S d="M-9 -26L-7 0H7L9 -26Z" f="p" />{full && <F d="M-7.2 -18L-5.6 -1.6H5.6L7.2 -18Z" f={f} />}</g>;
export const Bottle = ({ f = 'a', label = 'p' }: { f?: string; label?: string }) => <g><S d="M-5 -66H5V-50Q14 -44 14 -34V0H-14V-34Q-14 -44 -5 -50Z" f={f} /><S d="M-14 -28H14V-10H-14Z" f={label} w={2.2} /><S d="M-6 -72H6V-64H-6Z" f="k" o={0} /></g>;
/** A plate, seen a little from above; what is on it, in `children`. */
export const Plate = ({ r = 34, children }: { r?: number; children?: ReactNode }) => <g><S d={`M${-r} -5A${r} ${r * 0.2} 0 0 1 ${r} -5Q${r * 0.7} 3 ${r * 0.4} 3H${-r * 0.4}Q${-r * 0.7} 3 ${-r} -5Z`} f="p" /><L d={`M${-r} -5A${r} ${r * 0.2} 0 0 0 ${r} -5`} w={2} />{children}</g>;
export const Candle = ({ f = 'a', lit = true }: { f?: string; lit?: boolean }) => <g><S d="M-11 0Q0 -7 11 0Z" f="k" o={0} /><S d="M-4 -4V-32H4V-4Z" f={f} />{lit && <g className="xp-flame"><S d="M0 -36Q-8 -44 0 -58Q8 -44 0 -36Z" f="b" /></g>}</g>;
export const Fork = () => <g><S d="M-2.6 0V-34H2.6V0Z" f="p" w={2.4} /><S d="M-8 -54V-42Q-8 -34 0 -34Q8 -34 8 -42V-54L5 -54V-44H1.6V-54H-1.6V-44H-5V-54Z" f="p" w={2.2} /></g>;
export const Knife = () => <g><S d="M-3 0V-24H3V0Z" f="k" o={0} /><S d="M-3 -24V-56Q6 -48 5 -24Z" f="p" w={2.4} /></g>;
export const Spoon = () => <g><S d="M-2.4 0V-34H2.4V0Z" f="p" w={2.4} /><S d="M0 -58Q9 -56 8 -44Q6 -33 0 -33Q-6 -33 -8 -44Q-9 -56 0 -58Z" f="p" w={2.4} /></g>;
export const Cup = ({ f = 'a', steam }: { f?: string; steam?: boolean }) => <g><S d="M12 -22Q24 -24 22 -12Q20 -5 10 -6" f="none" /><S d="M-14 -26H14Q14 0 0 0Q-14 0 -14 -26Z" f={f} />{steam && <L d="M-5 -34q-5 -6 0 -12t0 -12M6 -34q-5 -6 0 -12t0 -12" w={2.4} />}</g>;
/** A cooking pot. */
export const Pot = ({ w = 34, h = 40, f = 'a', lid, children }: { w?: number; h?: number; f?: string; lid?: boolean; children?: ReactNode }) => (
  <g>{children}<S d={`M${-w} ${-h + 8}h-9v7h9M${w} ${-h + 8}h9v7h-9`} f="k" o={0} /><S d={`M${-w} ${-h}H${w}V-8Q${w} 0 ${w - 8} 0H${-w + 8}Q${-w} 0 ${-w} -8Z`} f={f} /><L d={`M${-w} ${-h + 7}H${w}`} w={2.2} />{lid && <><S d={`M${-w - 3} ${-h}Q0 ${-h - 20} ${w + 3} ${-h}Z`} f={f} /><Dot y={-h - 13} r={4.4} /></>}</g>
);

/* ── The room, the street ─────────────────────────────────────────────────── */

/** A window. 0 0: its top left corner. */
export const Pane = ({ w = 60, h = 70, sky = 'al', frame = 'p', children }: { w?: number; h?: number; sky?: string; frame?: string; children?: ReactNode }) => (
  <g><S d={`M-6 -6H${w + 6}V${h + 6}H-6Z`} f={frame} /><S d={`M0 0H${w}V${h}H0Z`} f={sky} o={0} w={2.4} />{children}<L d={`M${w / 2} 0V${h}M0 ${h / 2}H${w}`} w={2.6} /></g>
);
export const Door = ({ w = 56, h = 116, f = 'a' }: { w?: number; h?: number; f?: string }) => <g><S d={`M${-w / 2 - 6} 0V${-h - 6}H${w / 2 + 6}V0Z`} f="p" /><S d={`M${-w / 2} 0V${-h}H${w / 2}V0Z`} f={f} /><L d={`M${-w / 2 + 9} ${-h + 10}H${w / 2 - 9}V${-h * 0.56}H${-w / 2 + 9}ZM${-w / 2 + 9} ${-h * 0.46}H${w / 2 - 9}V-10H${-w / 2 + 9}Z`} w={2.2} /><Dot x={w / 2 - 7} y={-h * 0.5} r={3.4} /></g>;
/** A lamp hanging from the ceiling. 0 0: where its wire starts. */
export const Hanging = ({ h = 60, f = 'a', lit }: { h?: number; f?: string; lit?: boolean }) => <g>{lit && <Dots d={`M-20 ${h + 14}L-70 ${h + 150}H70L20 ${h + 14}Z`} f="b" r={1.5} />}<L d={`M0 -400V${h - 12}`} w={2.6} /><S d={`M-7 ${h - 14}H7L24 ${h + 12}H-24Z`} f={f} /><S d={`M-8 ${h + 12}Q0 ${h + 22} 8 ${h + 12}Z`} f="b" o={0} w={2.4} /></g>;
export const Plant = ({ f = 'a', pot = 'b' }: { f?: string; pot?: string }) => <g><S d="M0 -28Q-26 -34 -28 -62Q-6 -58 0 -28Q2 -66 22 -74Q26 -48 0 -28Q18 -46 34 -40Q26 -24 0 -28Z" f={f} /><S d="M-15 -28H15L11 0H-11Z" f={pot} /></g>;
export const Clock = ({ r = 24, h = 10, m = 10, f = 'p' }: { r?: number; h?: number; m?: number; f?: string }) => {
  const hand = (turn: number, l: number) => { const a = ((turn * 360 - 90) * Math.PI) / 180; return `M0 0L${(l * Math.cos(a)).toFixed(1)} ${(l * Math.sin(a)).toFixed(1)}`; };
  return <g><O r={r} f={f} /><L d={[0, 3, 6, 9].map(k => { const a = (k * Math.PI) / 6; return `M${(Math.sin(a) * r * 0.78).toFixed(1)} ${(-Math.cos(a) * r * 0.78).toFixed(1)}L${(Math.sin(a) * r * 0.62).toFixed(1)} ${(-Math.cos(a) * r * 0.62).toFixed(1)}`; }).join('')} w={2.4} /><L d={hand((h % 12) / 12 + m / 720, r * 0.46)} w={3.6} /><L d={hand(m / 60, r * 0.66)} w={2.6} /><Dot r={2.4} /></g>;
};
export const Cloud = ({ f = 'p', w = 1 }: { f?: string; w?: number }) => <g transform={w !== 1 ? `scale(${w} 1)` : undefined}><S d="M-38 10Q-54 8 -50 -6Q-46 -18 -32 -14Q-28 -34 -8 -32Q8 -40 20 -24Q38 -30 42 -14Q56 -12 52 2Q50 10 38 10Z" f={f} /></g>;
export const Umbrella = ({ f = 'a', r = 40 }: { f?: string; r?: number }) => <g><L d={`M0 -4V${r * 1.15}q0 8 7 8t7 -7`} w={3.6} /><S d={`M${-r} 0Q${-r * 0.95} ${-r * 0.85} 0 ${-r * 0.9}Q${r * 0.95} ${-r * 0.85} ${r} 0Q${r * 0.83} ${-r * 0.16} ${r * 0.66} 0Q${r * 0.5} ${-r * 0.16} ${r * 0.33} 0Q${r * 0.16} ${-r * 0.16} 0 0Q${-r * 0.16} ${-r * 0.16} ${-r * 0.33} 0Q${-r * 0.5} ${-r * 0.16} ${-r * 0.66} 0Q${-r * 0.83} ${-r * 0.16} ${-r} 0Z`} f={f} /><L d={`M0 ${-r * 0.9}Q${-r * 0.3} ${-r * 0.5} ${-r * 0.33} 0M0 ${-r * 0.9}Q${r * 0.3} ${-r * 0.5} ${r * 0.33} 0M0 ${-r * 0.9}v-7`} w={2.2} /></g>;
export const Case = ({ f = 'a' }: { f?: string }) => <g><L d="M-10 -40V-50H10V-40" w={4} /><S d="M-26 -40H26V0H-26Z" f={f} /><L d="M-16 -40V0M16 -40V0" w={2.4} /></g>;
export const Bag = ({ f = 'b' }: { f?: string }) => <g><L d="M-8 -34Q-8 -48 0 -48Q8 -48 8 -34" w={3} /><S d="M-16 -36H16L18 0H-18Z" f={f} /></g>;
/** A house, from the front. 0 0: the middle of its foot. */
export const House = ({ w = 60, h = 60, f = 'p', roof = 'a', door = 'k', lit }: { w?: number; h?: number; f?: string; roof?: string; door?: string; lit?: boolean }) => <g><S d={`M${-w / 2} 0V${-h}H${w / 2}V0Z`} f={f} /><S d={`M${-w / 2 - 7} ${-h}L0 ${-h - w * 0.5}L${w / 2 + 7} ${-h}Z`} f={roof} /><S d={`M-7 0V-24H7V0Z`} f={door} o={0} w={2.4} /><S d={`M${-w / 2 + 6} ${-h + 10}h12v13h-12ZM${w / 2 - 18} ${-h + 10}h12v13h-12Z`} f={lit ? 'b' : 'al'} o={0} w={2.4} /></g>;
export const Tree = ({ f = 'a', s = 1 }: { f?: string; s?: number }) => <At s={s}><T d="M0 0V-44" w={9} f="m" cap="butt" /><S d="M-6 -38Q-30 -36 -28 -56Q-34 -74 -16 -80Q-8 -98 10 -90Q28 -88 27 -70Q36 -52 20 -42Q10 -34 -6 -38Z" f={f} /></At>;
export const Hill = ({ x = 0, y = 205, w = 260, h = 60, f = 'al' }: { x?: number; y?: number; w?: number; h?: number; f?: string }) => <S d={`M${x - w / 2} ${y}Q${x - w * 0.2} ${y - h} ${x} ${y - h}Q${x + w * 0.24} ${y - h} ${x + w / 2} ${y}Z`} f={f} />;
export const Sun = ({ r = 24, f = 'b', rays = true }: { r?: number; f?: string; rays?: boolean }) => <g>{rays && <g className="xp-turn">{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M0 ${-r - 7}V${-r - 16}`} transform={`rotate(${i * 30})`} stroke={ink('k')} strokeWidth="3" />)}</g>}<O r={r} f={f} /></g>;

/* ── Hands, bigger than life ──────────────────────────────────────────────── */

/** An open hand, palm to the reader, fingers up. 0 0: the middle of the palm; about 120 high. */
export const Palm = ({ f = 's2', sleeve = 'a' }: { f?: string; sleeve?: string }) => (
  <g>
    <S d="M-17 40V130H19V40Z" f={f} /><S d="M-26 62H28V240H-26Z" f={sleeve} />
    <S d="M-24 12Q-26 -6 -25 -40Q-25 -48 -19 -48Q-13 -48 -12.6 -40L-11.5 -14L-10 -58Q-10 -66 -3.6 -66Q3 -66 3 -58L3.4 -14L8 -54Q9 -62 15 -61Q21 -60 20.4 -52L17.4 -10L25 -36Q28 -43 33.4 -41Q39 -39 37 -31L27 14Q24 40 6 44Q-10 47 -20 36Q-34 26 -46 6Q-50 -2 -44 -5Q-39 -7 -34 0L-24 12Z" f={f} />
    <L d="M-20 14Q-8 12 -4 26M-12 -2Q8 -6 22 6M-14 8Q4 2 16 14" w={2} />
  </g>
);
/** A hand held out flat, palm up, seen from the side: what is given stands at 0 0. It comes from the left. */
export const Tray = ({ f = 's2', sleeve = 'a' }: { f?: string; sleeve?: string }) => (
  <g>
    <S d="M-60 4H-300V40H-60Z" f={f} /><S d="M-78 -2H-400V48H-78Z" f={sleeve} />
    <S d="M-66 4Q-52 -2 -40 0Q-34 -14 -26 -18Q-18 -20 -17 -12Q-20 -4 -20 2H34Q46 2 46 9Q46 15 36 15H30Q40 16 39 22Q38 27 28 27H22Q28 28 27 33Q26 37 18 37L-20 40Q-44 44 -66 38Z" f={f} />
    <L d="M36 15H6M28 27H6" w={2.2} />
  </g>
);
/** A pointing hand; it comes from the left, its finger ends at 0 0. */
export const Pointing = ({ f = 's2', sleeve = 'a' }: { f?: string; sleeve?: string }) => (
  <g><S d="M-70 -12H-400V28H-70Z" f={sleeve} /><S d="M-74 -8Q-58 -16 -44 -16L-6 -8Q1 -6 1 -1Q1 4 -6 4L-36 3Q-26 4 -27 10Q-27 15 -34 15Q-28 17 -30 22Q-32 26 -40 26Q-52 28 -74 24Z" f={f} /><L d="M-34 15H-46M-36 3H-48" w={2.2} /></g>
);
