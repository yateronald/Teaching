// The clothes, seen from the front: each hangs from 0 0, and is about 100 wide. Used in the wardrobe, on the lines, in the shop.
import type { CSSProperties, ReactNode } from 'react';
import { C, INK } from './axo';
import { Clip } from './it';
import { G, line } from './solid';

export const f = (d: string, c: string, k = 'f') => <path d={d} className={k} fill={c} />;
export const dot = (x: number, y: number, r: number, c: string, q = r) => <ellipse cx={x} cy={y} rx={r} ry={q} className="f" fill={c} />;
/** Something at a place of the page: its size, its slope. */
export const At = ({ x, y, k = 1, r = 0, flip, children }: { x: number; y: number; k?: number; r?: number; flip?: boolean; children: ReactNode }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${flip ? -k : k} ${k})`} style={{ '--k': 1 / k } as CSSProperties}>{children}</g>;
/** A piece of cloth: its outline, its pattern, its shade, the lines on it. */
export const cloth = (d: string, c: string, { on, l = '', fold = 'M12 -30H120V230H16Q26 90 12 -30Z' }: { on?: ReactNode; l?: string; fold?: string } = {}) => G(<path d={d} className="f n" fill={c} />, <Clip d={d}>{on}{fold && <path d={fold} className="s" />}</Clip>, <path d={d} className="o" />, l && line(l));

/* ── Patterns ─────────────────────────────────────────────────────────────── */
const grid = (sx: number, sy: number, put: (x: number, y: number, k: string) => ReactNode, odd = true) => Array.from({ length: Math.ceil(190 / sy) }, (_, j) => Array.from({ length: Math.ceil(140 / sx) + 1 }, (_, i) => put(-70 + i * sx + (odd && j % 2 ? sx / 2 : 0), -8 + j * sy, `${i}-${j}`)));
export const PATTERN = {
  stripes: (c: string, w = 9, gap = 18) => <path d={Array.from({ length: 12 }, (_, i) => `M-70 ${i * gap + 4}H70V${i * gap + 4 + w}H-70Z`).join('')} className="f n" fill={c} />,
  checks: (c: string, c2: string) => G(<path d={Array.from({ length: 9 }, (_, i) => `M${i * 20 - 82} -10H${i * 20 - 72}V190H${i * 20 - 82}Z`).join('')} className="f n" fill={c} />, <path d={Array.from({ length: 11 }, (_, i) => `M-80 ${i * 20 + 2}H80V${i * 20 + 11}H-80Z`).join('')} className="f n" fill={c2} style={{ fillOpacity: 0.75 }} />),
  dots: (c: string, r = 4.4) => grid(17, 15, (x, y, k) => <circle key={k} cx={x} cy={y} r={r} className="f n" fill={c} />),
  flowers: (c: string, heart: string) => grid(25, 21, (x, y, k) => <g key={k}>{[0, 72, 144, 216, 288].map(a => <circle key={a} cx={x + 4.2 * Math.cos((a * Math.PI) / 180)} cy={y + 4.2 * Math.sin((a * Math.PI) / 180)} r="3" className="f n" fill={c} />)}<circle cx={x} cy={y} r="2.4" className="f n" fill={heart} /></g>),
};
const buttons = (x: number, from: number, to: number, n: number, c = '#ffffff') => Array.from({ length: n }, (_, i) => <circle key={i} cx={x} cy={from + ((to - from) * i) / (n - 1)} r="2.4" className="f" fill={c} />);
type Look = { on?: ReactNode };

/* ── What hangs ───────────────────────────────────────────────────────────── */
export const hanger = (w = 30, c: string = C.wood) => G(<path d="M0 0V-9Q0 -13 -4 -14Q-9 -16 -7 -21Q-4 -26 1 -24" className="o" />, <path d={`M0 -2L${w} 10Q${w + 4} 14 ${w} 16H${-w}Q${-w - 4} 14 ${-w} 10Z`} className="f" fill={c} />);
export const SHAPE = {
  shirt: 'M-15 0Q0 7 15 0L33 8L52 78L39 83L29 42L32 118H-32L-29 42L-39 83L-52 78L-33 8Z',
  tee: 'M-15 0Q0 13 15 0L34 8L51 38L36 46L29 36V100H-29V36L-36 46L-51 38L-34 8Z',
  pull: 'M-15 0Q0 9 15 0L35 8L56 88L42 93L31 46L33 108H-33L-31 46L-42 93L-56 88L-35 8Z',
  coat: 'M-16 0L16 0L36 9L54 98L40 102L31 52L42 168H-42L-31 52L-40 102L-54 98L-36 9Z',
  jacket: 'M-16 0L16 0L36 9L54 92L40 96L31 50L36 114H-36L-31 50L-40 96L-54 92L-36 9Z',
  dress: 'M-17 0L-12 16Q0 26 12 16L17 0L25 2L27 34L21 64L46 150Q0 163 -46 150L-21 64L-27 34L-25 2Z',
  skirt: 'M-24 0H24L43 82Q0 92 -43 82Z',
  trousers: 'M-25 0H25L31 128H7L0 42L-7 128H-31Z',
  shorts: 'M-27 0H27L34 54H5L0 32L-5 54H-34Z',
  swim: 'M-19 0L-15 0L-12 22Q0 32 12 22L15 0L19 0L24 34L19 58L26 82Q8 86 3 104H-3Q-8 86 -26 82L-19 58L-24 34Z',
};
export const shirt = (c: string, { on }: Look = {}) => G(cloth(SHAPE.shirt, c, { on, l: 'M0 8V117M-29 42L-27 30M29 42L27 30M-50 72L-37 77M50 72L37 77' }), f('M-15 0L0 10L-9 20L-20 4Z', '#ffffff'), f('M15 0L0 10L9 20L20 4Z', '#ffffff'), f('M9 38H22V52L15.5 56L9 52Z', c), buttons(0, 24, 106, 6));
export const tee = (c: string, { on }: Look = {}) => G(cloth(SHAPE.tee, c, { on, l: 'M-29 36L-27 26M29 36L27 26M-29 95H29M-49 34L-33 42M49 34L33 42' }), <path d="M-15 0Q0 13 15 0Q0 20 -15 0Z" className="f" fill={c} />);
export const pull = (c: string, { on }: Look = {}) => G(cloth(SHAPE.pull, c, { on, l: `M-33 98H33M-31 46L-29 32M31 46L29 32${Array.from({ length: 11 }, (_, i) => `M${i * 6 - 30} 98V108`).join('')}M-54 80L-41 85M54 80L41 85` }), f('M-16 -1Q0 9 16 -1L15 7Q0 17 -15 7Z', c), line('M-10 3V10M-4 5V12M2 5V12M8 4V11'));
export const cardigan = (c: string, { on }: Look = {}) => G(cloth(SHAPE.pull, c, { on, l: 'M-31 46L-29 32M31 46L29 32M-54 80L-41 85M54 80L41 85' }), f('M-15 0L0 42L15 0Q0 8 -15 0Z', '#ffffff'), <path d="M-15 0L0 42V108M15 0L0 42" className="o" />, buttons(5, 52, 98, 4), f('M12 72H26V88H12Z', c), f('M-26 72H-12V88H-26Z', c));
export const coat = (c: string, { on }: Look = {}) => G(cloth(SHAPE.coat, c, { on, l: 'M0 40V168M-31 52L-29 38M31 52L29 38M-52 90L-38 94M52 90L38 94M16 104H32M-32 104H-16' }), f('M-16 0L0 40L-20 34L-26 5Z', c, 't'), f('M16 0L0 40L20 34L26 5Z', c, 't'), f('M-32 74H34V83H-33Z', INK), f('M-5 72H7V85H-5Z', C.sun), buttons(-9, 54, 66, 2), buttons(9, 54, 66, 2), buttons(9, 96, 124, 2), buttons(-9, 96, 124, 2));
export const jacket = (c: string, { on }: Look = {}) => G(cloth(SHAPE.jacket, c, { on, l: 'M0 52V114M-31 50L-29 36M31 50L29 36M14 78H30M-30 78H-14' }), f('M-16 0L0 52L16 0Z', '#ffffff'), f('M-16 0L0 52L-21 40L-17 30L-25 27L-26 5Z', c, 't'), f('M16 0L0 52L21 40L17 30L25 27L26 5Z', c, 't'), buttons(-5, 62, 78, 2), f('M12 36L23 34L22 30L12 32Z', '#ffffff'));
export const dress = (c: string, { on }: Look = {}, belt: string = C.sun) => G(cloth(SHAPE.dress, c, { on, l: 'M-12 76L-24 152M2 76V156M14 76L26 152' }), belt && f('M-21.6 60H21.6L22.6 69H-22.6Z', belt));
export const skirt = (c: string, { on }: Look = {}) => G(cloth(SHAPE.skirt, c, { on, l: 'M-13 10L-24 86M0 10V89M13 10L24 86' }), f('M-24 0H24L26 9H-26Z', c));
export const trousers = (c: string, { on }: Look = {}) => G(cloth(SHAPE.trousers, c, { on, l: 'M-17 12L-20 126M17 12L20 126M0 9V42' }), f('M-25 0H25L25.6 9H-25.6Z', c));
export const jeans = (c: string = '#4f7fc0') => G(cloth(SHAPE.trousers, c, { l: 'M-23 12Q-12 14 -10 9M23 12Q12 14 10 9M0 9V42M0 26Q8 24 7 9' }), <path d="M-28.5 120H-9M9 120H28.5M-27 60L-28 118M27 60L28 118" className="l" style={{ stroke: '#ffd873' }} strokeDasharray="3 2.4" />, f('M-25 0H25L25.6 9H-25.6Z', c), buttons(0, 4.6, 4.6, 2, C.sun).slice(0, 1));
export const shorts = (c: string, { on }: Look = {}) => G(cloth(SHAPE.shorts, c, { on, l: 'M0 9V32M-33 48L-6 48M33 48L6 48' }), f('M-27 0H27L27.6 9H-27.6Z', c), <path d="M-3 9L-7 24M3 9L6 22" className="o" style={{ strokeWidth: 1.6 }} />);
export const swim = (c: string, { on }: Look = {}) => cloth(SHAPE.swim, c, { on });
export const tie = (c: string, { on }: Look = {}) => G(cloth('M-6 0H6L9 10L4 16L13 92L0 108L-13 92L-4 16L-9 10Z', c, { on, fold: 'M2 -4H20V120H4Q8 60 2 -4Z' }), line('M-4 16H4'));
export const belt = (c: string = C.brick) => G(<path d="M-8 6V132Q-8 142 0 142Q8 142 8 132V20" className="o" style={{ strokeWidth: 11 }} />, <path d="M-8 6V132Q-8 142 0 142Q8 142 8 132V20" className="rd" fill="none" style={{ strokeWidth: 8, stroke: c }} />, f('M-1 4H17V22H-1ZM4 9V17H12V9Z', C.sun), line('M8 40V40.6M8 52V52.6M8 64V64.6', 2));
export const scarf = (c: string, { on }: Look = {}) => G(cloth('M4 0L20 4L24 128L4 130Z', c, { on, fold: 'M16 -4H30V140H18Z' }), cloth('M-18 4L6 0L2 104L-22 100Z', c, { on, fold: 'M-6 -4H10V120H-8Z' }), f('M-19 -2Q0 -8 21 -1L21 11Q0 4 -19 11Z', c), line('M-20 101V110M-15 102V111M-10 103V112M-5 103V112M0 104V113M7 130V139M12 130V139M17 129V138M22 128V137'));
export const shawl = (c: string, { on }: Look = {}) => G(cloth('M-30 6Q0 -8 30 6L4 84Q0 90 -4 84Z', c, { on }), line('M-24 10L-2 74M24 10L2 74M0 4V78'));
export const glove = (c: string) => cloth('M-12 0H12L13 26Q22 24 25 36Q24 48 13 50L12 62Q12 72 7 70Q5 78 0 76Q-5 80 -8 71Q-14 71 -13 60Z', c, { fold: 'M4 -4H30V90H6Z', l: 'M-13 9H13M-4 71V56M4 71V56' });
export const gloves = (c: string) => G(<g transform="translate(-9 4) rotate(9)">{glove(c)}</g>, <g transform="translate(12 0) rotate(-6)">{glove(c)}</g>);

/* ── On the head, on the feet, in the drawer ──────────────────────────────── */
export const hat = (c: string, band: string = C.coral) => G(f('M-46 0Q0 14 46 0Q50 -9 25 -10Q0 -4 -25 -10Q-50 -9 -46 0Z', c), cloth('M-26 -9Q-28 -40 -14 -42Q0 -35 14 -42Q28 -40 26 -9Q0 -1 -26 -9Z', c, { fold: 'M8 -50H40V10H10Z' }), f('M-26.4 -18Q0 -9 26.4 -18L26 -9Q0 -1 -26 -9Z', band));
export const cap = (c: string, peak: string = c) => G(cloth('M-30 0C-34 -34 -14 -42 2 -42C22 -42 32 -26 30 0Q0 -8 -30 0Z', c, { fold: 'M8 -50H40V10H12Q18 -26 8 -50Z', l: 'M2 -42Q-8 -24 -6 -4M2 -42Q14 -24 14 -4' }), f('M10 -5Q30 -8 46 2Q56 10 50 12Q30 6 8 4Q-6 2 10 -5Z', peak), dot(2, -42, 3, c));
export const beanie = (c: string, c2 = '#ffffff') => G(cloth('M-28 -10C-28 -40 -14 -48 0 -48C14 -48 28 -40 28 -10Z', c, { on: PATTERN.stripes(c2, 6, 15).props.d && <g transform="translate(0 -56)">{PATTERN.stripes(c2, 6, 15)}</g>, fold: 'M8 -60H40V10H12Z' }), f('M-31 -13Q0 -7 31 -13V2Q0 8 -31 2Z', c), line('M-22 -10V4M-12 -9V5M-2 -8V6M8 -8V6M18 -9V5'), dot(0, -51, 9, c2));
export const bag = (c: string) => G(<path d="M-18 14C-18 -18 18 -18 18 14" className="o" style={{ strokeWidth: 6 }} />, <path d="M-18 14C-18 -18 18 -18 18 14" className="rd" fill="none" style={{ strokeWidth: 3.4, stroke: c }} />, cloth('M-32 12H32L38 60Q0 66 -38 60Z', c, { fold: 'M14 0H50V80H18Z' }), f('M-32 12H32L28 32Q0 40 -28 32Z', c, 't'), f('M-5 30H5V42H-5Z', C.sun));
export const sneaker = (c: string) => G(cloth('M-30 -26Q-22 -20 -12 -24L2 -26Q12 -12 30 -10Q38 -8 38 0H-32Q-34 -14 -30 -26Z', c, { fold: '' }), f('M-33 0H39Q40 7 34 7H-30Q-34 7 -33 0Z', '#ffffff'), f('M24 -11Q38 -9 38 0H22Q20 -6 24 -11Z', '#ffffff'), line('M-2 -22L6 -26M3 -17L11 -21M9 -13L17 -17', 1.6));
export const boot = (c: string) => G(cloth('M-18 -64H14L14 -20Q30 -16 34 -6L34 0H-18Z', c, { fold: 'M2 -70H40V-22H6Z', l: 'M-18 -56H14M-14 -20Q0 -14 14 -20' }), f('M-19 0H35V6H-6L-8 9H-19Z', INK));
export const sandal = (c: string) => G(f('M-34 -2Q-34 -8 -24 -8Q0 -2 34 -6Q42 -6 40 2Q38 6 30 6H-28Q-34 6 -34 -2Z', C.wood), f('M-32 -5L-33 -26H-26L-24 -14Q-10 -14 -2 -26L4 -22Q-4 -6 -10 -5Z', c), f('M6 -4Q10 -22 24 -20Q36 -16 38 -5Q30 -6 22 -5Q14 -3 6 -4Z', c), dot(-28, -20, 2.6, C.sun), line('M16 -18Q22 -12 22 -5'));
export const heel = (c: string) => G(f('M-28 -30Q-30 -20 -24 -14L-26 5H-20L-15 -8Q0 -6 10 2Q16 6 38 5Q38 -4 26 -8Q8 -14 -4 -28Q-16 -18 -28 -30Z', c), line('M-28 -30Q-14 -22 -4 -28'));
export const sock = (c: string, c2 = '#ffffff') => G(cloth('M-10 0H12V44Q14 52 28 54Q40 58 34 68Q14 74 -4 66Q-12 60 -10 46Z', c, { on: PATTERN.stripes(c2, 7, 16), fold: 'M4 -6H40V48H6Z' }), f('M-11 -2H13V8H-11Z', c), f('M24 53Q40 57 34 68Q28 70 20 70Q18 60 24 53Z', c2));
export const panties = (c: string, { on }: Look = {}) => cloth('M-30 0H30L31 12Q12 18 6 38H-6Q-12 18 -31 12Z', c, { on, l: 'M-30 5H30' });
export const briefs = (c: string) => G(cloth('M-28 0H28L30 28Q14 28 6 42H-6Q-14 28 -30 28Z', c, { l: 'M-28 8H28M-6 42V20M6 42V20M-6 20Q0 14 6 20' }), f('M-28 0H28L28.6 8H-28.6Z', '#ffffff'));
export const bra = (c: string) => G(line('M-24 6L-20 -18M24 6L20 -18', 1.8), cloth('M-38 8L-24 4Q-10 4 0 16Q10 4 24 4L38 8L36 18Q24 34 8 26L0 22L-8 26Q-24 34 -36 18Z', c, { l: 'M-24 4Q-18 14 -20 28M24 4Q18 14 20 28' }));
export const tights = (c: string) => cloth('M-20 0H20L23 40L16 116Q24 118 25 124Q14 128 4 124L4 52L0 36L-4 52L-8 124Q-18 128 -26 122Q-24 116 -18 114L-23 40Z', c, { fold: 'M6 -4H40V140H10Z', l: 'M-20 5H20' });

/* ── The jewels, and the like ─────────────────────────────────────────────── */
const thin = (d: string, w: number, c: string) => G(<path d={d} className="o" style={{ strokeWidth: w + 1.8 }} />, <path d={d} className="rd" fill="none" style={{ strokeWidth: w, stroke: c }} />);
export const ring = (c: string = C.sea) => G(thin('M-10 4A10 9 0 1 0 10 4A10 9 0 1 0 -10 4', 3, C.sun), f('M-7 -7L-4 -13H4L7 -7L0 0Z', c), line('M-7 -7H7M-2 -7L0 0L2 -7'));
export const necklace = (c: string = C.coral) => G(line('M-24 -14Q-24 20 0 22Q24 20 24 -14', 1.2), Array.from({ length: 13 }, (_, i) => { const a = Math.PI * (0.04 + (0.92 * i) / 12); return <circle key={i} cx={-24 * Math.cos(a)} cy={-12 + 34 * Math.sin(a)} r={i === 6 ? 6 : 4} className="f" fill={i % 2 ? C.sun : c} />; }));
export const bracelet = (c: string = C.leaf) => G(thin('M-15 0A15 8 0 1 0 15 0A15 8 0 1 0 -15 0', 5, c), dot(0, 8, 4, C.sun));
export const watch = (c: string = C.coral) => G(f('M-6 -24H6L7 -8H-7ZM-7 8H7L6 26H-6Z', c), dot(0, 0, 12, C.sun), dot(0, 0, 9, '#ffffff'), <path d="M0 0V-6M0 0L4 2" className="o" style={{ strokeWidth: 1.4 }} />, line('M0 12V13M-2 18H2M-2 -18H2'));
export const glasses = (c: string = INK) => G(<path d="M-22 -2Q-22 -10 -12 -10Q-3 -10 -3 -1Q-4 10 -12 10Q-22 10 -22 -2ZM22 -2Q22 -10 12 -10Q3 -10 3 -1Q4 10 12 10Q22 10 22 -2Z" className="t" fill="#cfe9f4" style={{ stroke: c, strokeWidth: 3 }} />, <path d="M-3 -4Q0 -7 3 -4M-22 -5L-30 -9M22 -5L30 -9" className="o" style={{ strokeWidth: 2.4 }} />, line('M-17 2L-12 -5M7 2L12 -5'));
