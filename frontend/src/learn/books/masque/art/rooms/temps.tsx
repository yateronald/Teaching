// 7. Le cabinet des temps: twelve clocks. On the dial, what the English word says; when it opens, what comes out is French.
// 100 by 100; the dial is round 50 56.
import type { ReactNode } from 'react';
import { FolkHead } from '../folk';
import { At, C, O, P, S, SKIN, star, Sym } from '../kit';
import { Tag } from '../letters';
import type { RoomArt } from './kit';

/* ── English, on the dial: ±15 ── */
const DIALS: Record<string, () => ReactNode> = {
  or: () => <path d="M0 14V2L-10 -8M0 2L10 -8M-11 -1V-9H-3M11 -1V-9H3" fill="none" stroke={C.r} strokeWidth="3.400" />,
  but: () => <><O x={-9} y={3} r={3} f="r" /><O x={0} y={3} r={3} f="r" /><O x={9} y={3} r={3} f="r" /></>,
  car: () => <><S d="M-15 6V0L-10 -2L-6 -9H6L10 -2L15 0V6Z" f="h" sh={1} /><P d="M-7 -3L-4 -7H-1V-3ZM1 -3V-7H4L7 -3Z" f="i" /><O x={-8} y={7} r={3.600} f="n" /><O x={8} y={7} r={3.600} f="n" /></>,
  on: () => <><path d="M-6 -7A10 10 0 1 0 6 -7" fill="none" stroke={C.r} strokeWidth="3.400" strokeLinecap="round" /><path d="M0 -12V0" stroke={C.r} strokeWidth="3.400" strokeLinecap="round" /></>,
  main: () => <><P d={star(0, 0, 14, 12, 0.82)} f="r" /><Tag t="1" x={0} y={-7} h={14} f={C.i} /></>,
  pain: () => <P d="M3 -15L-9 3H-1L-5 15L9 -4H1Z" f="r" />,
  four: () => <Tag t="4" x={0} y={-12} h={24} f={C.r} />,
  sale: () => <><S d="M-14 -3L-3 -14H13V2L2 13Z" f="r" sh={1} /><O x={8} y={-9} r={2} f="i" /><path d="M-5 5L5 -5" stroke={C.i} strokeWidth="2.400" /><O x={-4} y={-3} r={2} f="i" /><O x={4} y={4} r={2} f="i" /></>,
  dent: () => <><P d="M-15 -8H15V8H-15Z" f="z" /><P d="M-15 -8H15V-5H-15Z" f="i" o={0.5} /><P d="M-6 0L-2 -5L1 -1L6 -4L5 2L8 5L2 4L-2 7L-3 3L-8 3Z" f="p" /></>,
  lit: () => <><path d="M0 -14Q12 -2 6 6Q3 11 0 11Q-3 11 -6 6Q-10 -1 0 -14Z" fill={C.r} /><path d="M0 -4Q5 2 2 7Q0 9 -2 7Q-5 2 0 -4Z" fill={C.l} /><P d="M-3 11H3V16H-3Z" f="k" /></>,
  coin: () => <><O r={13} f="x" sh={1} /><O r={10} f="l" /><Tag t="1" x={0} y={-6} h={12} f={C.d} /></>,
  chat: () => <><path d="M-13 -5Q-13 -12 0 -12Q13 -12 13 -5L8 -2L5 -6H-5L-8 -2Z" fill={C.r} /><S d="M-10 8L-6 -2H6L10 8Z" f="r" sh={1} /><O y={3} r={3} f="i" /></>,
};
/* ── French, on its spring: ±28 ── */
const OUT: Record<string, () => ReactNode> = {
  or: () => <>{[[-13, 12], [13, 12], [0, -4]].map(([x, y]) => <g key={x} transform={`translate(${x} ${y})`}><S d="M-14 8L-9 -7H9L14 8Z" f="x" sh={1.500} /><P d="M-9 -7H9L6 -3H-6Z" f="#fff3c4" /><P d="M9 -7L14 8L8 8L6 -3Z" f="d" o={0.7} /></g>)}<P d={star(20, -20, 8, 4, 0.25) + star(-22, -14, 6, 4, 0.25)} f="#fff3c4" /></>,
  but: () => <><path d="M-26 20V-18H26V20" fill="none" stroke={C.i} strokeWidth="4" /><path d="M-24 -8H24M-24 2H24M-24 12H24M-16 -18V20M-6 -18V20M4 -18V20M14 -18V20" stroke={C.i} strokeWidth=".9" opacity=".7" /><O x={5} y={6} r={10} f="i" sh={2} /><P d={star(5, 6, 5, 5, 0.8)} f="n" /><path d="M5 1V-4M10 5L15 3M8 11L11 15M2 11L-1 15M0 5L-5 3" stroke={C.n} strokeWidth="1.500" /></>,
  car: () => <><S d="M-30 -14Q-30 -18 -26 -18H26Q31 -18 31 -12V12H-30Z" f="r" sh={2} /><P d="M-26 -13H-15V-1H-26ZM-12 -13H-1V-1H-12ZM2 -13H13V-1H2ZM16 -13H28V3H16Z" f="#bfe3ea" /><P d="M-30 5H16V8H-30Z" f="l" /><O x={-17} y={13} r={6} f="n" /><O x={18} y={13} r={6} f="n" /><O x={-17} y={13} r={2.400} f="k" /><O x={18} y={13} r={2.400} f="k" /><P d="M-28 -22H10V-18H-28Z" f="x" /></>,
  on: () => <><P d="M-28 26Q-28 10 -15 9Q-2 10 -2 26Z" f="l" /><P d="M2 26Q2 10 15 9Q28 10 28 26Z" f="m" /><At x={-15} y={-3} s={0.44}><FolkHead skin="d" hair="curly" look="smile" /></At><At x={15} y={-3} s={0.44}><FolkHead skin="a" hair="crop" hc="x" look="smile" /></At><P d="M-14 28Q-14 14 0 13Q14 14 14 28Z" f="h" /><At x={0} y={1} s={0.46}><FolkHead skin="b" hair="long" hc="w" look="smile" /></At></>,
  main: () => <><S d="M-10 28V10Q-20 4 -21 -4Q-19 -8 -14 -5L-9 1V-20Q-6 -25 -3 -20V-4H-1V-25Q2 -30 5 -25V-4H7V-21Q10 -26 13 -21V-2H15V-14Q18 -18 21 -14V8Q20 16 14 20V28Z" f={SKIN.b[0]} sh={2} /><P d="M5 -25V-4H7V-21Q10 -26 13 -21V-2H15V-14Q18 -18 21 -14V8Q20 16 14 20V28H4Z" f={SKIN.b[1]} o={0.7} /><path d="M-6 8Q4 4 12 8M-5 13Q2 11 6 14" fill="none" stroke={SKIN.b[2]} strokeWidth="1.500" /></>,
  pain: () => <><g transform="rotate(-32)"><S d="M-32 0Q-32 -8 -22 -8H22Q32 -8 32 0Q32 8 22 8H-22Q-32 8 -32 0Z" f="x" sh={2} /><path d="M-20 -5L-14 4M-9 -5L-3 4M2 -5L8 4M13 -5L19 4" stroke={C.i} strokeWidth="3" strokeLinecap="round" /></g><g transform="translate(9 16)"><S d="M-13 6Q-15 -10 0 -10Q15 -10 13 6Z" f="d" sh={1.500} /><path d="M-6 -4L-2 2M2 -5L6 1" stroke={C.l} strokeWidth="2.400" strokeLinecap="round" /></g></>,
  four: () => <><S d="M-24 -24H24V26H-24Z" f="i" sh={2} /><P d="M-24 -24H24V-14H-24Z" f="z" />{[-15, -5, 5, 15].map(x => <O key={x} x={x} y={-19} r={2.800} f="i" />)}<P d="M-18 -9H18V18H-18Z" f="n" /><P d="M-15 -6H15V15H-15Z" f="#ff9a3c" /><P d="M-15 8H15V10H-15Z" f="n" /><S d="M-9 8Q-10 -2 0 -3Q10 -2 9 8Z" f="d" sh={0} /><path d="M-4 -4q-3 -3 0 -6M4 -4q-3 -3 0 -6" fill="none" stroke={C.i} strokeWidth="1.500" /></>,
  sale: () => <><S d="M-10 -24L-28 -14L-22 0L-15 -4V26H15V-4L22 0L28 -14L10 -24Q0 -16 -10 -24Z" f="i" sh={2} /><P d="M-4 -4Q4 -12 10 -4Q14 6 4 6Q-8 8 -4 -4ZM-12 10Q-4 8 -4 16Q-8 22 -12 18ZM6 14Q12 12 12 20Q6 24 4 19ZM-20 -10Q-14 -12 -16 -5Q-20 -3 -20 -10Z" f="d" /><O x={14} y={-14} r={2.500} f="d" /></>,
  dent: () => <><S d="M-22 -14Q-22 -28 -10 -26Q0 -22 10 -26Q22 -28 22 -14Q22 -2 16 6Q14 26 9 27Q4 27 3 12Q0 7 -3 12Q-4 27 -9 27Q-14 26 -16 6Q-22 -2 -22 -14Z" f="#fff" sh={2} /><P d="M10 -26Q22 -28 22 -14Q22 -2 16 6Q14 26 9 27Q4 27 3 12Q14 0 10 -26Z" f="z" o={0.35} /><P d="M-16 -16Q-15 -21 -10 -21L-9 -18Q-12 -17 -13 -13Z" f="ml" /><P d={star(22, -22, 7, 4, 0.25)} f="l" /></>,
  lit: () => <><S d="M-30 22V-18H-25V4H30V22H25V16H-25V22Z" f="x" sh={2} /><S d="M-24 4V-6Q-24 -10 -20 -10H-8V4Z" f="i" sh={0} /><At x={-15} y={-7} s={0.36} r={-90}><FolkHead skin="c" hair="crop" look="shut" /></At><P d="M-8 6V-8Q10 -16 24 -10Q29 -8 29 -2V12H-24V6Z" f="h" /><P d="M-8 -8Q10 -16 24 -10Q29 -8 29 -2V2H-8Z" f="r" /><Tag t="Z" x={-6} y={-26} h={8} f={C.i} /><Tag t="Z" x={3} y={-30} h={6} f={C.i} /></>,
  coin: () => <><S d="M-28 26V-16L0 -24V26Z" f="i" sh={0} /><P d="M0 -24L28 -16V26H0Z" f="k" /><P d="M-28 -2L0 -8V-2L-28 3Z" f="r" /><P d="M0 -8L28 -2V3L0 -2Z" f="w" /><P d="M-22 6L-8 4V26H-22ZM8 4L22 6V26H8Z" f="n" /><P d="M-20 9L-10 7V18L-20 18Z" f="l" /><S d="M-17 -20H17V-11H-17Z" f="y" sh={1} /><P d="M-13 -17H13V-14H-13Z" f="i" /></>,
  chat: () => <><path d="M18 24Q36 16 26 -4Q24 -10 19 -8" fill="none" stroke={C.n} strokeWidth="6" strokeLinecap="round" /><S d="M-16 26Q-20 6 -8 0H8Q20 6 16 26Z" f="n" sh={1.500} /><S d="M-17 -26L-15 -8Q-16 6 0 7Q16 6 15 -8L17 -26L7 -18H-7Z" f="n" sh={1.500} /><Sym><P d="M4 -8Q9 -13 13 -8Q9 -4 4 -8Z" f="l" /><P d="M8 -11H9.500V-5H8Z" f="n" /><path d="M6 -1L20 -3M6 1L19 4" stroke={C.k} strokeWidth="1" /></Sym><P d="M-2.500 -3H2.500L0 0Z" f="h" /><P d="M-9 4Q0 9 9 4L8 9Q0 13 -8 9Z" f="h" /><O y={11} r={2.500} f="l" /></>,
  // Two that are in no clock: they come in the game only.
  ours: () => <><Sym><O x={17} y={-18} r={9} f="d" /><O x={17} y={-18} r={5} f="k" /></Sym><O r={24} f="d" sh={2} /><P d="M0 -24A24 24 0 0 1 0 24Z" f="n" o={0.15} /><O y={9} r={12} ry={10} f="k" /><O y={4} r={5} ry={3.600} f="n" /><path d="M0 8V13M-5 14Q0 18 5 14" fill="none" stroke={C.n} strokeWidth="2" strokeLinecap="round" /><Sym><O x={9} y={-6} r={2.600} f="n" /></Sym></>,
  roman: () => <><S d="M-28 18Q-14 8 0 16Q14 8 28 18V-14Q14 -24 0 -16Q-14 -24 -28 -14Z" f="i" sh={2} /><P d="M0 -16Q14 -24 28 -14V18Q14 8 0 16Z" f="n" o={0.12} /><P d="M-22 -10Q-13 -14 -5 -10V-7Q-13 -11 -22 -7ZM-22 -2Q-13 -6 -5 -2V1Q-13 -3 -22 1Z" f="k" /><P d="M14 0Q4 -7 6 -12Q9 -15 14 -10Q19 -15 22 -12Q24 -7 14 0Z" f="h" /><P d="M-3 -17H3V20L0 16L-3 20Z" f="r" /></>,
};
/* ── Six ways to build a clock ── */
const BODY: ((f: string, g: string, h: string) => ReactNode)[] = [
  (f, g, h) => <><S d="M20 34H80V86H20Z" f={f} /><P d="M50 34H80V86H50Z" f="n" o={0.18} /><S d="M8 40L50 6L92 40L87 46L50 17L13 46Z" f={g} /><P d="M16 86H84V91H16Z" f={h} /><O x={50} y={24} r={3.500} f={h} /><P d="M34 91L36 100H28L30 91ZM66 91L68 100H60L62 91Z" f={h} /></>,
  (f, g, h) => <><P d={star(50, 56, 47, 14, 0.72)} f="n" o={0.3} t="translate(0 3)" /><P d={star(50, 56, 47, 14, 0.72)} f={g} /><O x={50} y={56} r={33} f={f} /><circle cx="50" cy="56" r="33" fill="none" stroke={C[h as 'x']} strokeWidth="2" /></>,
  (f, g, h) => <><S d="M22 88V44A28 28 0 0 1 78 44V88Z" f={f} /><P d="M50 16A28 28 0 0 1 78 44V88H50Z" f="n" o={0.18} /><P d="M14 88H86V95H14Z" f={g} /><O x={50} y={13} r={5} f={h} sh={1.500} /><P d="M27 88V46A23 23 0 0 1 32 32V88ZM73 88V46A23 23 0 0 0 68 32V88Z" f={g} o={0.7} /></>,
  (f, g, h) => <><O x={26} y={16} r={11} f={h} sh={2} /><O x={74} y={16} r={11} f={h} sh={2} /><P d="M46 8H54V20H46Z" f={g} /><S d="M26 88L34 78L42 84L34 98ZM74 88L66 78L58 84L66 98Z" f={g} sh={1} /><O x={50} y={56} r={37} f={f} sh={3} /><P d="M50 19A37 37 0 0 1 50 93Z" f="n" o={0.18} /></>,
  (f, g, h) => <><S d="M18 88L26 30H74L82 88Z" f={f} /><P d="M50 30H74L82 88H50Z" f="n" o={0.18} /><S d="M22 30Q26 10 50 8Q74 10 78 30Z" f={g} /><P d="M12 88H88V94H12Z" f={h} /><P d={star(50, 20, 6, 5)} f={h} /></>,
  (f, g, h) => <><S d="M16 90V24L24 30L33 20L42 30L50 14L58 30L67 20L76 30L84 24V90Z" f={f} /><P d="M50 14L58 30L67 20L76 30L84 24V90H50Z" f="n" o={0.18} /><P d="M16 84H84V90H16Z" f={g} /><O x={50} y={12} r={4} f={h} /><O x={33} y={18} r={3} f={h} /><O x={67} y={18} r={3} f={h} /></>,
];
const LOOKS: [number, string, string, string][] = [[0, 'w', 'x', 'l'], [1, 'y', 'x', 'l'], [2, 'r', 'd', 'l'], [3, 'h', 'p', 'l'], [4, 'md', 'x', 'l'], [5, 'z', 'p', 'h'], [2, 'y', 'x', 'h'], [5, 'r', 'p', 'l'], [0, 'md', 'l', 'x'], [4, 'w', 'd', 'l'], [3, 'z', 'w', 'x'], [1, 'r', 'l', 'x']];
export const Clock = ({ k, children }: { k: number; children?: ReactNode }) => { const [b, f, g, h] = LOOKS[k]; return <>{BODY[b](f, g, h)}{children}</>; };
const Dial = ({ id, k }: { id: string; k: number }) => { const D = DIALS[id]; return <Clock k={k}><O x={50} y={56} r={25} f="x" sh={2} /><O x={50} y={56} r={22} f="i" />{Array.from({ length: 12 }, (_, i) => <path key={i} transform={`rotate(${i * 30} 50 56)`} d={`M50 35V${i % 3 ? 38 : 40}`} stroke={C.d} strokeWidth={i % 3 ? 1 : 2.2} />)}<At x={50} y={56} s={0.86}><D /></At></Clock>; };
const Open = ({ id, k }: { id: string; k: number }) => { const T = OUT[id]; return <Clock k={k}><O x={50} y={56} r={25} f="x" /><O x={50} y={56} r={22} f="n" /><S d="M27 34Q6 32 6 56Q6 80 27 78Q18 56 27 34Z" f="i" sh={1} /><path d="M50 74q-9 -3 0 -6q9 -3 0 -6q-9 -3 0 -6" fill="none" stroke={C.k} strokeWidth="3" /><O x={52} y={47} r={31} f="n" o={0.3} /><O x={52} y={44} r={31} f="ml" /><circle cx="52" cy="44" r="31" fill="none" stroke={C.md} strokeWidth="2" /><At x={52} y={44} s={0.84}><T /></At></Clock>; };
const TWINS = ['or', 'but', 'car', 'on', 'main', 'pain', 'four', 'sale', 'dent', 'lit', 'coin', 'chat'];
const spots: [number, number, number, number][] = [[22, 56, 158, 158], [221, 56, 158, 158], [420, 56, 158, 158], [22, 222, 158, 158], [221, 222, 158, 158], [420, 222, 158, 158]];
export const TEMPS: RoomArt = {
  box: [600, 398], view: '0 0 100 100', at: [spots, spots],
  back: side => (
    <>
      <P d="M-10 -10H610V410H-10Z" f="#5d62b4" /><P d={Array.from({ length: 13 }, (_, i) => `M${i * 50 - 20} -10h20v420h-20Z`).join('')} f="#565aa8" />
      {[[side ? 90 : 520, 200, 84], [side ? 520 : 70, 380, 70]].map(([x, y, r]) => <P key={x} d={star(x, y, r, 18, 0.86)} f="#4a4e9c" />)}<O x={side ? 90 : 520} y={200} r={26} f="#5d62b4" /><O x={side ? 520 : 70} y={380} r={20} f="#5d62b4" />
      <P d="M-10 214H610V220H-10Z" f="x" /><P d="M-10 220H610V223H-10Z" f="n" o={0.35} /><P d="M-10 382H610V410H-10Z" f="#1f2257" /><P d="M-10 382H610V385H-10Z" f="x" />
    </>
  ),
  things: Object.fromEntries(TWINS.map((id, k) => [id, { a: () => <Dial id={id} k={k} />, b: () => <Open id={id} k={k} /> }])),
};
export const Twin = ({ of: id }: { of: string }) => { const T = OUT[id]; return <T />; };
