// Chapter 2: a cooking class, on three steps. Twelve people, twelve verbs. 500 x 700.
import type { ReactNode } from 'react';
import { C, INK, view } from '../axo';
import { bowl, glass, jug, pan, plate, steam } from '../food';
import { Around, It } from '../it';
import { CAST, Person, WHO, type Look, type Mood, type Pose } from '../people';
import { box, face, G, mark, O, put, R, rod, turned } from '../solid';
import { Pigeon } from '../town';

const V = view(9, 24, 99, 26, 252);
const at = (x: number, y: number, z = 0) => { const [a, b] = V.p(x, y, z); return { x: a, y: b }; };
const S = (d: string, c: string) => <path d={d} className="f" fill={c} />;
const stick = (c: string, end: ReactNode = null) => <g><path d="M-.9 7L.9 7L.9 -9L-.9 -9Z" className="f" fill={c} />{end}</g>;
const knife = <g transform="rotate(118)"><path d="M-1 5L1 5L1 -3L-1 -3Z" className="f" fill={INK} /><path d="M-1.4 -3L1.2 -3L1.2 -12Q-1.4 -10 -1.4 -3Z" className="f" fill={C.stone} /></g>;
const spoon = (c: string) => <g transform="rotate(-42)">{stick(c, <ellipse cx="0" cy="-11" rx="2" ry="2.9" className="f" fill={c} />)}</g>;
type Stuff = (x: number, y: number, z: number) => ReactNode;
interface One { id: string; look: Look; pose: Pose; mood?: Mood; near?: ReactNode; far?: ReactNode; stuff: Stuff; flip?: true }
const apron = (l: Look, c: string): Look => ({ ...l, cut: 'apron', more: l.top, top: c, skirt: undefined, low: '#2f5fa8' });
const drop = (x: number, y: number, z: number, c: string) => { const [a, b] = V.p(x, y, z); return <path d={`M${a - 1.4} ${b}q-.6 10 0 22h2.8q.6 -12 0 -22z`} className="f" fill={c} />; };
const board: Stuff = (x, y, z) => box(V, x - 0.24, y - 0.13, z, 0.48, 0.26, 0.03, C.wood);
const ROWS: One[][] = [[
  { id: 'eplucher', look: apron(CAST.sam, C.sun), pose: { a: [[-13, -66], [-1, -62]], b: [[13, -68], [6, -64]], ha: 'fist', hb: 'fist', head: [1.4, -8.8], tilt: 12 }, near: S('M-1 -4Q6 -8 9 -3Q10 3 4 4Q-2 4 -1 -4Z', '#e6cfa6'), far: <path d="M2 -1q4 4 1 8t2 7" className="l" style={{ strokeWidth: 2, stroke: '#c98645' }} />, stuff: (x, y, z) => G(bowl(V, x + 0.4, y, z, 0.13, 0.11, C.sea), [0, 1, 2].map(i => <g key={i}>{turned(V, x - 0.36 + i * 0.11, y + (i % 2) * 0.07, z, [[0.03, 0], [0.06, 0.04], [0.03, 0.08], [0, 0.085]], '#e6cfa6', { soft: true })}</g>)) },
  { id: 'couper', look: apron(CAST.ana, '#ffffff'), pose: { a: [[-13, -67], [-3, -58]], b: [[14, -70], [9, -61]], ha: 'fist', hb: 'fist', head: [1.4, -8.8], tilt: 12 }, far: knife, stuff: (x, y, z) => G(board(x, y, z), put(V, 'g', [x - 0.16, y - 0.05, z + 0.035], 'M0 2L22 0L22 7L0 6Z', '#f58a2c'), [0, 1, 2].map(i => <g key={i}>{put(V, 'g', [x + 0.1 + i * 0.05, y, z + 0.035], O(0, 0, 2.6), '#f58a2c')}</g>), put(V, 'g', [x - 0.22, y - 0.05, z + 0.035], 'M6 2L-2 -2L1 3L-3 5L6 5Z', C.leaf)) },
  { id: 'casser', look: apron(CAST.tom, C.coral), pose: { a: [[-13, -72], [-3, -70]], b: [[13, -72], [4, -70]], ha: 'fist', hb: 'fist', head: [1.2, -9], tilt: 8 }, mood: 'oh', near: S('M0 -4Q7 -5 7 1L4 0L2 2L-1 0Z', '#f3d3ae'), stuff: (x, y, z) => G(drop(x + 0.02, y, z + 0.36, C.sun), bowl(V, x, y, z, 0.15, 0.13, C.leaf, '#ffffff', C.sun), [0, 1, 2].map(i => <g key={i}>{turned(V, x + 0.3 + i * 0.09, y, z, [[0.02, 0], [0.04, 0.03], [0, 0.08]], '#f3d3ae', { soft: true })}</g>)) },
  { id: 'melanger', look: apron(CAST.jade, C.sea), pose: { a: [[-14, -66], [-8, -56]], b: [[14, -74], [6, -68]], ha: 'fist', hb: 'fist', head: [1, -9] }, far: <g transform="rotate(196)">{stick(C.wood, <path d="M0 -20C4 -20 4 -11 0 -9C-4 -11 -4 -20 0 -20Z" className="f" fill={C.wood} />)}</g>, stuff: (x, y, z) => bowl(V, x, y, z, 0.18, 0.15, C.rose, '#ffffff', '#f2c879') },
], [
  { id: 'verser', look: apron(CAST.lin, C.lilac), pose: { a: [[-13, -67], [-8, -56]], b: [[15, -74], [22, -80]], ha: 'fist', hb: 'fist', head: [1.4, -8.8], tilt: 10 }, far: <g transform="translate(-3 1) rotate(-104)"><path d="M-5 -6L5 -6L6 8L-6 8Z" className="f" fill="#ffffff" /><path d="M-5 -2L-10 -1L-9 5L-6 5" className="l" style={{ strokeWidth: 1.6 }} /></g>, stuff: (x, y, z) => G(drop(x + 0.06, y, z + 0.44, '#8fd0e6'), glass(V, x + 0.06, y, z, '#8fd0e6', 0.2, 0.06), glass(V, x + 0.32, y, z, '#8fd0e6', 0.2, 0.06)) },
  { id: 'cuisiner', look: apron(WHO.karim, '#2f8fc4'), pose: { a: [[-14, -66], [-7, -57]], b: [[14, -68], [18, -58]], ha: 'fist', hb: 'fist', head: [1.2, -9] }, mood: 'laugh', stuff: (x, y, z) => G(box(V, x - 0.3, y - 0.18, z, 0.6, 0.36, 0.06, '#c8d3de'), pan(V, x + 0.02, y, z + 0.07, 0.17, '#5b6787', [[-6, -2], [4, 3], [2, -6]].map(([a, b], i) => <g key={i}>{put(V, 'g', [x + 0.02, y, z + 0.09], O(a, b, 3.6), [C.coral, C.leaf, C.sun][i])}</g>)), steam(V, x + 0.02, y, z + 0.2)) },
  { id: 'gouterv', look: apron(CAST.paul, C.leaf), pose: { a: [[-14, -67], [-8, -56]], b: [[14, -78], [10, -88]], ha: 'fist', hb: 'fist', head: [1, -9.2], tilt: 2 }, mood: 'sleep', far: spoon(C.wood), stuff: (x, y, z) => G(turned(V, x, y, z, [[0.17, 0], [0.18, 0.2]], C.coral, { open: '#ffb54a' }), steam(V, x - 0.02, y, z + 0.28)) },
  { id: 'servir', look: apron(CAST.awa, '#ffffff'), pose: { a: [[-12, -66], [-2, -62]], b: [[14, -68], [22, -66]], ha: 'flat', hb: 'flat', head: [0.8, -9.4] }, mood: 'laugh', far: <g transform="translate(3 -3)"><ellipse cx="0" cy="0" rx="11" ry="3" className="f" fill="#ffffff" /><path d="M-7 -.6Q-4 -7 0 -6Q5 -8 7 -.6Z" className="f" fill={C.coral} /></g>, stuff: (x, y, z) => G(plate(V, x - 0.32, y, z, 0.13), plate(V, x - 0.32, y, z + 0.02, 0.13)) },
], [
  { id: 'manger', look: { ...WHO.leo, bare: undefined }, pose: { b: [[13, -68], [12, -56]], a: [[-15, -74], [-6, -84]], ha: 'fist', hb: 'fist' }, mood: 'laugh', near: <g transform="rotate(26)"><path d="M-.8 6L.8 6L.8 -4L2.4 -6L2.4 -11L-2.4 -11L-2.4 -6L-.8 -4Z" className="f" fill={C.stone} /><path d="M-4.4 -9Q0 -16 4.4 -9L3.4 -6L-3.4 -6Z" className="f" fill="#e5a24f" /></g>, stuff: (x, y, z) => G(plate(V, x + 0.05, y, z, 0.2, C.sun), turned(V, x + 0.05, y, z + 0.03, [[0.12, 0], [0.1, 0.05], [0, 0.07]], '#e5a24f', { soft: true })) },
  { id: 'boire', look: WHO.zelie, pose: { b: [[13, -67], [10, -54]], a: [[-17, -78], [-5, -87]], ha: 'fist', hb: 'fist', head: [0, -9.4], tilt: -14 }, mood: 'sleep', near: <g transform="translate(3 -3) rotate(52)"><path d="M-4.6 -9L4.6 -9L3.8 6L-3.8 6Z" className="f" fill="#dff1f8" /><path d="M-4.4 -3L4.4 -3L3.8 6L-3.8 6Z" className="f" fill="#ff9f2e" /></g>, stuff: (x, y, z) => jug(V, x + 0.3, y, z, C.sea, '#ff9f2e', 0.32, 0.1) },
  { id: 'laver', look: apron(CAST.leon, C.sun), pose: { a: [[-12, -66], [-4, -56]], b: [[13, -68], [8, -57]], ha: 'fist', hb: 'fist', head: [1.4, -8.8], tilt: 12 }, far: <ellipse cx="2" cy="1" rx="6" ry="6.4" className="f" fill="#ffffff" />, stuff: (x, y, z) => G(turned(V, x, y, z, [[0.2, 0], [0.27, 0.18]], C.sea, { open: '#cfe6f0' }), [[-14, 2, 6], [-4, 5, 7], [6, 3, 6], [14, 0, 5], [0, -4, 5]].map(([a, b, r], i) => <g key={i}>{turned(V, x + a / 100, y + b / 100, z + 0.15, [[r / 160, 0], [r / 110, 0.03], [0, 0.07]], '#ffffff', { soft: true })}</g>)) },
  { id: 'essuyer', look: apron(CAST.rosa, C.sea), pose: { a: [[-13, -70], [-2, -66]], b: [[13, -72], [8, -72]], ha: 'fist', hb: 'fist', head: [1.4, -8.8], tilt: 10 }, near: <circle cx="5" cy="-3" r="8.6" className="f" fill="#ffffff" />, far: <g><path d="M-6 -4L4 -6L6 6L1 16L-7 13L-5 4Z" className="f" fill={C.coral} /><path d="M-3 -4L-2 12M1 -5L3 11" className="l" style={{ stroke: '#fff' }} /></g>, stuff: (x, y, z) => G([0, 1, 2, 3].map(i => <g key={i}>{plate(V, x + 0.32, y, z + i * 0.025, 0.15)}</g>)) },
]];
export function Cours() {
  const W = 5.6, K = ['#f3c9b8', '#bfe0ec', '#f7e2b8'];
  return G(
    <Around from={2}><path d="M0 0H500V300H0Z" className="t n" fill="#eaf4ee" />{G(rod(V, [2.9, -0.45, 1.95], [7, -0.45, 1.95], 0.03, C.wood), [[3.06, C.coral], [3.36, C.sun], [3.66, C.sea], [3.96, C.leaf], [4.26, C.rose], [4.56, C.sun]].map(([x, c], i) => <g key={i}>{put(V, 'f', [x as number, -0.45, 1.93], i % 2 ? 'M-1 0L1 0L1 16L-1 16ZM-6 16L6 16Q6 26 0 26Q-6 26 -6 16Z' : `M-1 0L1 0L1 12L-1 12Z${O(0, 21, 10)}`, c as string)}</g>))}</Around>,
    ...ROWS.map((row, r) => {
      const y = r * 2.35, z = -r * 0.92;
      return (
        <g key={r}>
          <Around from={2}>{face(V.poly([[-1, y - 0.5, z], [W + 1, y - 0.5, z], [W + 1, y + 1.4, z], [-1, y + 1.4, z]]), 't', '#fff6e2')}</Around>
          {row.map((p, i) => <It key={p.id} id={p.id}><Person look={p.look} {...at(0.5 + i * 1.22 + r * 0.36, y, z)} high={p.id === 'manger' ? 138 : 158} pose={p.pose} mood={p.mood ?? 'smile'} near={p.near} far={p.far} shadow={false} /></It>)}
          <Around from={3 + r * 2}>{box(V, -0.8, y + 0.28, z, W + 1.6, 0.62, 0.84, K[r])}{box(V, -0.8, y + 0.24, z + 0.84, W + 1.6, 0.7, 0.05, '#ffffff')}{mark(V, 'f', [-0.8, y + 0.9, z + 0.84], Array.from({ length: 11 }, (_, i) => R(i * 66 + 4, 8, 58, 62)).join(''))}</Around>
          {row.map((p, i) => <It key={p.id} id={p.id}>{p.stuff(0.5 + i * 1.22 + r * 0.36 + 0.08, y + 0.5, z + 0.9)}</It>)}
        </g>
      );
    }),
    <Pigeon {...at(-0.02, 0.5, 0.9)} s={1.2} />,
  );
}
