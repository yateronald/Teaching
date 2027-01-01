// 6. La salle des verbes: ten skirts, seen from the ceiling. In the middle of each, what the English eye expects;
// the skirt turns, and shows what the verb does. 120 by 120.
import type { ReactNode } from 'react';
import { pleats, wheel } from '../above';
import { Folk, FolkHead, type FolkProps } from '../folk';
import { At, C, checks, Clip, O, P, S, star } from '../kit';
import { Tag } from '../letters';
import type { RoomArt } from './kit';

/** Somebody down to the waist, the head at `y`. */
const Bust = ({ x = 60, y = 46, s = 0.44, flip, ...f }: { x?: number; y?: number; s?: number; flip?: boolean } & FolkProps) => <At x={x} y={y + 272 * s} s={s} flip={flip}><Folk legs={false} {...f} /></At>;
const ICONS: Record<string, () => ReactNode> = {
  pretendre: () => <><S d="M-18 12L-22 -12L-10 -2L0 -18L10 -2L22 -12L18 12Z" f="l" sh={1.500} /><P d="M-18 12H18V16H-18Z" f="x" /><O x={0} y={-19} r={3} f="h" /><O x={-22} y={-13} r={2.600} f="m" /><O x={22} y={-13} r={2.600} f="m" /></>,
  supporter: () => <><S d="M0 14Q-22 0 -20 -12Q-16 -22 -6 -18Q-1 -16 0 -11Q1 -16 6 -18Q16 -22 20 -12Q22 0 0 14Z" f="h" sh={1.500} /><path d="M-24 6Q-14 20 0 20Q14 20 24 6" fill="none" stroke={C.i} strokeWidth="5" strokeLinecap="round" /></>,
  achever: () => <><P d="M-9 -22H-2L4 0H-4ZM9 -22H2L-4 0H4Z" f="r" /><O y={8} r={13} f="l" sh={2} /><O y={8} r={9.500} f="x" /><P d={star(0, 8, 7, 5)} f="i" /></>,
  introduire: () => <><S d="M-26 -8L-14 -10L0 -2L8 6L2 10L-10 6H-26Z" f="#d79a6b" sh={1.500} /><S d="M26 -8L14 -10L-2 0Q-4 6 4 4L10 2L14 8H26Z" f="#f7c9a6" sh={1.500} /><P d="M-30 -11H-22V10H-30Z" f="m" /><P d="M22 -11H30V11H22Z" f="l" /></>,
  realiser: () => <><S d="M-8 10Q-8 4 -13 -2A15 15 0 1 1 13 -2Q8 4 8 10Z" f="l" sh={1.500} /><P d="M-7 12H7V15H-7ZM-5 17H5V20H-5Z" f="k" /><path d="M-4 8V-2L0 2L4 -2V8" fill="none" stroke={C.x} strokeWidth="2" /></>,
  ignorer: () => <><At x={-6} y={2} s={0.78}><FolkHead skin="b" hair="bun" hc="x" back /></At><path d="M16 -8q5 8 0 16M22 -12q8 12 0 24" fill="none" stroke={C.i} strokeWidth="2.600" strokeLinecap="round" /></>,
  crier: () => <><P d="M-22 -4Q0 -22 22 -4Q0 12 -22 -4Z" f="i" /><O y={-4} r={8} f="z" /><O y={-4} r={3.600} f="n" /><P d="M-10 8Q-16 17 -10 20Q-4 17 -10 8ZM8 9Q2 18 8 21Q14 18 8 9Z" f="#8cc6d6" /></>,
  quitter: () => <><P d="M-18 -2H8V5H-18Z" f="i" /><P d="M8 -2H15V5H8Z" f="x" /><path d="M14 -6q6 -5 0 -10" fill="none" stroke={C.k} strokeWidth="2" /><circle r="21" fill="none" stroke={C.h} strokeWidth="4.500" /><path d="M-15 -15L15 15" stroke={C.h} strokeWidth="4.500" /></>,
  user: () => <><g transform="rotate(-40)"><S d="M-3 -10H3V22H-3Z" f="x" sh={1} /><S d="M-12 -18H10L14 -14L10 -8H-12Z" f="k" sh={1} /></g><g transform="rotate(42)"><P d="M-1.500 -22H1.500V0H-1.500Z" f="k" /><S d="M-4 0H4V20H-4Z" f="h" sh={1} /></g></>,
  travailler: () => <><S d="M-22 -8H22V18H-22Z" f="r" sh={1.500} /><path d="M-7 -8V-15H7V-8" fill="none" stroke={C.l} strokeWidth="3" /><P d="M-15 -8H-11V18H-15ZM11 -8H15V18H11Z" f="w" /><P d={star(0, 5, 7, 6, 0.5)} f="l" /></>,
};
const Skirt = ({ f, g, h, r = 56, turn = 0.4 }: { f: string; g: string; h: string; r?: number; turn?: number }) => <g transform="translate(60 60)"><P d={wheel(r, 20, turn)} f="n" o={0.3} t="translate(4 6)" /><P d={wheel(r, 20, turn)} f={h} /><P d={wheel(r - 3, 20, turn)} f={f} /><P d={pleats(r - 3, 20, turn)} f={g} /></g>;
const FRONTS: [string, string, string][] = [['h', 'r', 'b'], ['r', 'w', 'h']];
const Front = ({ id, k }: { id: string; k: number }) => { const I = ICONS[id], [f, g, h] = FRONTS[k % 2]; return <><Skirt f={f} g={g} h={h} /><O x={60} y={62} r={33} f="n" o={0.35} /><O x={60} y={60} r={33} f="n" /><circle cx="60" cy="60" r="30.500" fill="none" stroke={C.b} strokeWidth="1.200" /><At x={60} y={60}><I /></At></>; };

const SCENES: Record<string, [string, () => ReactNode]> = {
  pretendre: ['#ffd9a0', () => <><Tag t="HOLA" x={33} y={33} h={9} f={C.w} /><Tag t="CIAO" x={88} y={28} h={9} f={C.md} /><Tag t="HALLO" x={91} y={46} h={7} f={C.y} /><Tag t="OLÁ" x={29} y={52} h={8} f={C.d} /><Bust y={52} skin="b" hair="short" hc="n" top="y" look="shut" l={[[-46, -200], [-6, -200]]} lh="flat" r={[[48, -208], [54, -262]]} rh="point" /></>],
  supporter: ['#d9d3f2', () => <><S d="M20 78H48V104H20Z" f="r" sh={1} /><P d="M20 78H48V82H20Z" f="i" /><path d="M24 72L36 78M46 66L38 78" stroke={C.d} strokeWidth="2.500" /><path d="M24 62q-5 -5 0 -10M34 58q-5 -6 0 -12M46 56q5 -6 0 -12" fill="none" stroke={C.r} strokeWidth="2.200" strokeLinecap="round" /><Bust x={74} y={48} skin="a" hair="tail" hc="x" top="m" look="sad" l={[[-50, -238], [-22, -268]]} r={[[50, -238], [22, -268]]} /></>],
  achever: ['#bfe3ea', () => <><S d="M22 104V76L60 50L98 76V104Z" f="i" sh={1} /><S d="M14 80L60 46L106 80L101 86L60 56L19 86Z" f="r" sh={2} /><P d="M60 46L78 59L73 65L60 56Z" f="#bfe3ea" /><S d="M52 78H68V104H52Z" f="md" sh={0} /><g transform="translate(66 34) rotate(20)"><S d="M-7 4L6 -6L18 3L5 13Z" f="h" sh={1} /></g><Bust x={46} y={24} s={0.34} skin="c" hair="crop" top="l" look="smile" r={[[34, -214], [50, -238]]} rh="hold" l={[[-38, -190], [-10, -170]]} /></>],
  introduire: ['#ecd9b8', () => <><S d="M56 14H108V110H56Z" f="y" sh={0} /><P d="M56 14H61V110H56Z" f="z" /><S d="M68 44H98V66H68Z" f="i" sh={1} /><P d="M81 49H85V61H81Z" f="n" /><Tag t="1" x={83} y={74} h={10} f={C.l} /><path d="M12 92Q34 84 46 66" fill="none" stroke={C.h} strokeWidth="13" strokeLinecap="round" /><O x={52} y={60} r={8} f="#d79a6b" /><P d="M50 53L70 52Q74 55 70 58L54 60Z" f="#d79a6b" /><O x={75} y={55} r={8} f="x" sh={1} /><O x={75} y={55} r={5} f="l" /></>],
  realiser: ['#ffc9cf', () => <><Bust x={50} y={48} skin="d" hair="curly" top="n" scarf="l" look="smile" l={[[-42, -190], [-20, -160]]} r={[[44, -208], [66, -196]]} rh="hold" /><g transform="translate(86 64)"><S d="M-18 -8H18V20H-18Z" f="n" sh={1.500} /><g transform="rotate(-16 -18 -9)"><S d="M-18 -17H18V-9H-18Z" f="i" sh={1} /><P d="M-12 -17H-5L-9 -9H-16ZM2 -17H9L5 -9H-2ZM14 -17H18V-13L16 -9H12Z" f="n" /></g><Tag t="PRISE 3" x={0} y={1} h={8} f={C.i} /></g></>],
  ignorer: ['#f6e3b0', () => <><Tag t="?" x={28} y={28} h={20} f={C.x} /><Tag t="?" x={94} y={24} h={15} f={C.x} /><Tag t="?" x={102} y={48} h={10} f={C.x} /><Bust y={48} skin="a" hair="bald" hc="d" top="r" look="oh" l={[[-48, -196], [-78, -218]]} lh="open" r={[[48, -196], [78, -218]]} rh="open" /></>],
  crier: ['#ffd9a0', () => <><path d="M86 46q8 12 0 24M95 40q12 18 0 36M104 34q15 24 0 48" fill="none" stroke={C.r} strokeWidth="3" strokeLinecap="round" /><At x={46} y={62} s={1.15}><FolkHead skin="c" hair="tail" hc="n" look="calm" /><O x={2} y={13} r={9} ry={10} f="w" /><P d="M-5 7H9V10H-5Z" f="#fff" /><path d="M-13 -13L-5 -9M13 -13L5 -9" stroke={C.n} strokeWidth="2.600" strokeLinecap="round" /></At><path d="M72 88Q82 80 78 66" fill="none" stroke={C.m} strokeWidth="13" strokeLinecap="round" /><O x={75} y={62} r={8} f="#9a5f3d" /></>],
  quitter: ['#bfe3ea', () => <><S d="M20 18H56V104H20Z" f="i" sh={0} /><P d="M24 22H52V104H24Z" f="n" /><P d="M52 22L38 28V108L52 104Z" f="md" /><O x={42} y={66} r={1.800} f="l" /><P d="M10 100H110V112H10Z" f="k" /><At x={76} y={103} s={0.265}><Folk skin="b" hair="long" hc="w" top="r" coat low="n" low2="n" look="smile" r={[[42, -188], [40, -140]]} rh="hold" l={[[-46, -212], [-74, -238]]} lh="open"><S d="M22 -140H64V-92H22Z" f="x" /><P d="M22 -122H64V-117H22Z" f="d" /></Folk></At></>],
  user: ['#ecd9b8', () => <><path d="M14 92H106" stroke={C.k} strokeWidth="3" /><S d="M24 42H52Q54 58 72 62Q98 66 100 80V84H24Z" f="y" sh={2} /><P d="M24 84H100V91H66L62 87L56 91H24Z" f="d" /><P d="M76 91L100 89L98 99L80 101Z" f="d" /><P d="M82 68Q92 66 94 74Q88 80 80 76Z" f="n" /><O x={87} y={74} r={4} f="#f7c9a6" /><path d="M54 56L64 50M58 62L69 56M64 66L75 60" stroke={C.i} strokeWidth="2.200" strokeLinecap="round" /><P d="M30 50L38 47L41 56L33 59Z" f="h" /><path d="M30 50L38 47L41 56L33 59Z" fill="none" stroke={C.i} strokeWidth="1" strokeDasharray="2 1.500" /></>],
  travailler: ['#d9d3f2', () => <><P d="M12 86H108V112H12Z" f="d" /><P d="M12 84H108V89H12Z" f="x" /><Bust x={46} y={44} skin="b" hair="crop" hc="n" top="m" look="calm" l={[[-40, -186], [6, -160]]} r={[[42, -186], [58, -166]]} /><S d="M62 58H96L100 84H66Z" f="k" sh={1} /><P d="M66 62H93L96 80H69Z" f="n" /><S d="M18 84V74H34V84Z" f="i" sh={0} /><P d="M20 77H32V79H20Z" f="k" /><S d="M22 74V68H36V74Z" f="h" sh={0} /></>],
};
const Back = ({ id }: { id: string }) => { const [bg, Pic] = SCENES[id], d = 'M60 14A46 46 0 1 1 59.900 14Z'; return <><Skirt f="m" g="md" h="ml" turn={-0.4} /><P d={d} f={bg} /><Clip d={d}><Pic /></Clip><circle cx="60" cy="60" r="46" fill="none" stroke={C.md} strokeWidth="2.500" /></>; };
const spots: [number, number, number, number][][] = [
  [[14, 52, 150, 150], [214, 60, 150, 150], [414, 52, 150, 150], [114, 194, 150, 150], [318, 194, 150, 150]],
  [[36, 52, 150, 150], [236, 60, 150, 150], [436, 52, 150, 150], [132, 194, 150, 150], [336, 194, 150, 150]],
];
const IDS = ['pretendre', 'supporter', 'achever', 'introduire', 'realiser', 'ignorer', 'crier', 'quitter', 'user', 'travailler'];
export const BAL: RoomArt = {
  box: [600, 364], view: '0 0 120 120', at: spots,
  back: () => <><P d="M-10 -10H610V374H-10Z" f="#f3dfe4" /><g transform="rotate(45 300 180)"><P d={checks(-40, -160, 700, 700, 50)} f="#241031" /></g><circle cx="300" cy="190" r="170" fill={C.b} opacity=".22" /></>,
  things: Object.fromEntries(IDS.map((id, k) => [id, { a: () => <Front id={id} k={k} />, b: () => <Back id={id} /> }])),
};
/** The picture of a verb alone. */
export const Verb = ({ id }: { id: string }) => <Back id={id} />;
