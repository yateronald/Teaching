// Chapter 2, the onion soup: the pot at every moment, the soup itself, the counter of the café, and
// the old market of Paris at four in the morning, seen from the sky.
import type { ReactNode } from 'react';
import { Tiled } from './bits';
import { Gabin, Lou } from './crepes';
import { Onion, OnionHalf, Slivers, Threads } from './garden';
import { Hand, type HandProps } from './hand';
import { At, C, Cast, CastRound, DARK, Knife, NIGHT, Plate } from './kit';
import type { TableArt } from './large';
import { Full, One, Stamps } from './many';
import { arc, blob, circle, dots, flecks, inDisc, line, loop, moon, rnd, spots, type Pt } from './pen';
import { COAT, Cap, Person } from './people';
import { Baguette, Basket, Board, Bottle, Bubbles, Cocotte, Napkin, Peeler, Steam, Toast, Wedge, Wheel, Wine, WoodSpoon } from './pots';
import { BottleF, BowlF, Front, Guest, LampF, Rect, Wall, Window } from './rooms';
import { Bag, ButterSlab, Crumbs, Fork, Glass, Heap, Jug, SaltBowl, Scale, Spoon, Tag, Timer } from './things';

/** Lucien: a beige cardigan, a white cuff. */
export const Lucien = (p: HandProps) => <Hand skin="rosy" sleeve={['#a8743f', '#7a4f25']} knit={<path d="M-15 27H16L16 34H-15Z" fill="#fdfcf7" />} {...p} />;

const BROTH = '#7c3d12';
/** The soup, straight from the grill: a crust of cheese that has run over the edge, browned in places, and the onions under it. `bite`: a spoon has been there. */
export function Soup({ r = 60, x = 0, y = 0, turn = 0, bite, look = 'done' }: { r?: number; x?: number; y?: number; turn?: number; bite?: boolean; look?: 'broth' | 'bread' | 'raw' | 'melted' | 'done' | 'burnt' }) {
  const q = r * 0.8, big = r > 40, melted = look === 'melted' || look === 'done' || look === 'burnt', c = look === 'burnt' ? ['#7a4418', '#a8682a', '#c98a42', '#3b1d0c'] : look === 'melted' ? ['#e0a53f', '#f7d784', '#fdedb8', '#e6ad4c'] : ['#cf8a2e', '#f2c25f', '#fde7a8', '#b9641c'];
  const crust = loop(Array.from({ length: 22 }, (_, i): Pt => { const a = (i / 22) * 6.283, k = rnd(i + 5), run = i === 3 || i === 12 || i === 17 ? 1.2 : 1, m = q * run * (0.93 + k(-0.04, 0.05)); return [Math.cos(a) * m, Math.sin(a) * m]; }), 6);
  return (
    <At x={x} y={y} turn={turn}>
      <path d={`M${-r * 0.2} ${-r * 0.94}V${-r * 1.28}Q0 ${-r * 1.36} ${r * 0.2} ${-r * 1.28}V${-r * 0.94}ZM${-r * 0.2} ${r * 0.94}V${r * 1.28}Q0 ${r * 1.36} ${r * 0.2} ${r * 1.28}V${r * 0.94}Z`} transform={`translate(${r * 0.16} ${r * 0.16})`} fill={NIGHT} opacity={DARK} /><CastRound r={r} h={r * 0.3} />
      <path d={`M${-r * 0.2} ${-r * 0.94}V${-r * 1.28}Q0 ${-r * 1.36} ${r * 0.2} ${-r * 1.28}V${-r * 0.94}ZM${-r * 0.2} ${r * 0.94}V${r * 1.28}Q0 ${r * 1.36} ${r * 0.2} ${r * 1.28}V${r * 0.94}Z`} fill="#6a3417" /><path d={`M${-r * 0.13} ${-r * 1.22}Q0 ${-r * 1.28} ${r * 0.08} ${-r * 1.22}`} stroke="#b36a3a" strokeWidth={r * 0.05} strokeLinecap="round" fill="none" />
      <circle r={r} fill="#6a3417" /><circle cx={-r * 0.015} cy={-r * 0.015} r={r * 0.97} fill="#8f4c25" /><path d={arc(r * 0.92, 0.53, 0.74)} stroke="#cf8a58" strokeWidth={r * 0.05} strokeLinecap="round" fill="none" /><circle r={r * 0.85} fill="#4a210c" /><circle r={r * 0.82} fill={BROTH} /><path d={moon(r * 0.82, r * 0.09, 'light')} fill={NIGHT} opacity=".3" />
      {(look === 'broth' || look === 'bread' || look === 'raw') && <><path d={flecks(5, 26, inDisc(q * 0.9), [r * 0.02, r * 0.14])} stroke="#a85a1c" strokeWidth={r * 0.05} strokeLinecap="round" opacity=".7" /><Slivers r={q * 0.86} n={big ? 34 : 18} seed={6} done={0.9} w={r * 0.05} /></>}
      {(look === 'bread' || look === 'raw') && <><Toast x={-q * 0.32} y={-q * 0.24} r={q * 0.46} turn={-24} seed={4} h={2} /><Toast x={q * 0.28} y={q * 0.26} r={q * 0.46} turn={-16} seed={7} h={2} /></>}
      {look === 'raw' && <><path d={blob(7, q * 0.72, { wob: 0.1, n: 12 })} fill="#f3d27c" /><Threads r={q * 0.8} n={big ? 120 : 60} l={r * 0.2} /></>}
      {melted && <>
        <path d={crust} transform={`translate(${r * 0.03} ${r * 0.04})`} fill="#3b1a08" opacity=".55" /><path d={crust} fill={c[0]} /><path d={crust} transform={`translate(${-r * 0.012} ${-r * 0.018}) scale(.955)`} fill={c[1]} />
        <path d={blob(4, q * 0.42, { x: -q * 0.32, y: -q * 0.24, ry: q * 0.3, wob: 0.08, turn: -0.4 }) + blob(8, q * 0.42, { x: q * 0.3, y: q * 0.28, ry: q * 0.3, wob: 0.08, turn: -0.3 })} fill={c[2]} opacity=".55" />
        {look !== 'melted' && <><path d={spots(3, 13, inDisc(q * 0.84), [q * 0.06, q * 0.2], 0.62)} fill="#dc9237" opacity=".85" /><path d={spots(3, 13, inDisc(q * 0.84), [q * 0.035, q * 0.13], 0.6)} fill={c[3]} /><path d={spots(11, 9, inDisc(q * 0.8), [q * 0.015, q * 0.055], 0.7)} fill="#6e3410" /></>}
        <path d={Array.from({ length: big ? 16 : 7 }, (_, i) => { const [u, v] = inDisc(q * 0.82)(rnd(i * 7 + 2)); return circle(q * (0.025 + (i % 3) * 0.012), u, v); }).join('')} fill={c[2]} stroke={c[0]} strokeWidth={q * 0.012} />
        <path d={line([[-q * 0.62, -q * 0.3], [-q * 0.44, -q * 0.56], [-q * 0.12, -q * 0.66]]) + line([[q * 0.06, q * 0.6], [q * 0.34, q * 0.5]]) + line([[-q * 0.1, -q * 0.12], [q * 0.08, -q * 0.18]])} stroke="#fff6d6" strokeWidth={q * 0.055} strokeLinecap="round" fill="none" opacity=".85" />
      </>}
      {bite && <><path d={blob(6, q * 0.34, { x: q * 0.36, y: -q * 0.36, wob: 0.14, n: 9 })} fill="#4a210c" /><path d={blob(6, q * 0.31, { x: q * 0.38, y: -q * 0.34, wob: 0.14, n: 9 })} fill={BROTH} /><g transform={`translate(${q * 0.38} ${-q * 0.34})`}><Slivers r={q * 0.22} n={9} done={0.95} w={r * 0.05} /></g></>}
    </At>
  );
}

type Moment = 'vide' | 'beurre' | 'crus' | 'blonds' | 'dores' | 'bruns' | 'brules' | 'farine' | 'vin' | 'soupe' | 'fort';
const DONE: Partial<Record<Moment, number>> = { crus: 0.04, blonds: 0.28, dores: 0.55, bruns: 0.86, brules: 1.25, farine: 0.86, vin: 0.9 };
/** The pot of the soup, at each moment. */
export function Pot({ at, r = 44, x = 0, y = 0, turn = 0, spoon }: { at: Moment; r?: number; x?: number; y?: number; turn?: number; spoon?: boolean }) {
  const d = DONE[at], w = r * 0.066, liquid = at === 'soupe' || at === 'fort';
  return (
    <Cocotte x={x} y={y} r={r} turn={turn} inside={liquid ? '#8a4715' : at === 'vin' ? '#b57a34' : undefined}>
      {at === 'beurre' && <><path d={blob(5, r * 0.5, { wob: 0.16, n: 9 })} fill="#f0c04a" opacity=".55" /><path d={flecks(4, 36, inDisc(r * 0.5), [0, 0.3])} stroke="#fff2bd" strokeWidth={r * 0.05} strokeLinecap="round" /><ButterSlab left={0.45} s={r / 90} x={-r * 0.06} y={-r * 0.04} /></>}
      {d !== undefined && <><circle r={r * 0.7} fill={['#f3e7bd', '#edd48c', '#d99a3c', '#a35c1c', '#2f170c'][Math.min(4, Math.round(d * 3.6))]} opacity=".75" /><Slivers r={r * 0.68} n={Math.round(38 + r * 0.6)} seed={3} done={d} w={w} /></>}
      {at === 'farine' && <path d={dots(8, 90, inDisc(r * 0.6))} stroke="#fffdf4" strokeWidth={r * 0.07} strokeLinecap="round" opacity=".9" />}
      {liquid && <><path d={flecks(9, 24, inDisc(r * 0.66), [r * 0.03, r * 0.16])} stroke="#b8672a" strokeWidth={r * 0.06} strokeLinecap="round" opacity=".55" /><Slivers r={r * 0.64} n={26} seed={8} done={0.9} w={w} /><Bubbles r={r * 0.66} n={at === 'fort' ? 40 : 14} seed={at === 'fort' ? 9 : 4} c="#f4d6a0" o={0.8} />{at === 'fort' && <path d={spots(6, 12, inDisc(r * 0.6), [r * 0.05, r * 0.12], 0.8)} fill="#e6b673" opacity=".7" />}</>}
      {at === 'brules' && <Steam s={r / 40} o={0.55} />}
      {spoon && <WoodSpoon x={r * 0.12} y={r * 0.06} turn={-44} s={r / 62} h={7} />}
    </Cocotte>
  );
}
/** Two rows of red bars: the grill of the oven, and what is under it. */
const Grill = ({ children, r = 50 }: { children?: ReactNode; r?: number }) => { const bars = Array.from({ length: 6 }, (_, i) => `M${-r * 0.9} ${(-r * 0.78 + i * r * 0.31).toFixed(1)}H${r * 0.9}`).join(''); return <><path d={`M${-r} ${-r}H${r}V${r}H${-r}Z`} fill="#2a2433" /><path d={`M${-r} ${-r}H${r}V${r * -0.88}H${-r}Z`} fill="#17131f" />{children}<path d={bars} stroke="#ff7a3d" strokeWidth={r * 0.12} strokeLinecap="round" opacity=".28" /><path d={bars} stroke="#ff9b4d" strokeWidth={r * 0.035} strokeLinecap="round" opacity=".9" /></>; };
const Board1 = ({ children }: { children?: ReactNode }) => <Board w={88} hgt={64}>{children}</Board>;
const Slices = ({ n = 5, x = 0, y = 0, step = 8, r = 14, turn = 0 }: { n?: number; x?: number; y?: number; step?: number; r?: number; turn?: number }) => <At x={x} y={y} turn={turn}>{Array.from({ length: n }, (_, i) => <OnionHalf key={i} x={i * step} y={(i % 2) * 1.5} r={r - Math.abs(i - n / 2)} />)}</At>;
const Dice = ({ r = 18, n = 44 }: { r?: number; n?: number }) => { const k = rnd(4), at = Array.from({ length: n }, () => [...inDisc(r)(k), k(0, 1.5)] as [number, number, number]), sq = (o: number) => at.map(([x, y, t]) => { const c = Math.cos(t) * 2.4, s = Math.sin(t) * 2.4; return `M${(x + o + c).toFixed(1)} ${(y + o + s).toFixed(1)}L${(x + o - s).toFixed(1)} ${(y + o + c).toFixed(1)}L${(x + o - c).toFixed(1)} ${(y + o - s).toFixed(1)}L${(x + o + s).toFixed(1)} ${(y + o - c).toFixed(1)}Z`; }).join(''); return <><path d={sq(0.9)} fill="#c9bf8a" /><path d={sq(0)} fill="#fffdf0" /></>; };
const Peel = ({ x, y, turn = 0, s = 1 }: { x: number; y: number; turn?: number; s?: number }) => <At x={x} y={y} turn={turn} s={s}><path d="M-9 -4Q-2 -10 8 -6Q3 -1 7 5Q-3 8 -9 4Q-5 0 -9 -4Z" transform="translate(2 2.4)" fill={NIGHT} opacity={DARK} /><path d="M-9 -4Q-2 -10 8 -6Q3 -1 7 5Q-3 8 -9 4Q-5 0 -9 -4Z" fill="#c4762a" /><path d="M-6 -3Q0 -6 5 -4M-6 2Q0 4 4 3" stroke="#eeb264" strokeWidth="1.2" fill="none" strokeLinecap="round" /></At>;

export const pics: Record<string, () => ReactNode> = {
  'so-chou': () => <><Stamps list={['chou']} /><Full x={-2} y={0} turn={-6} what="chou" s={0.94} /></>,
  'so-oignons': () => <g transform="scale(.9)"><Onion x={-20} y={-14} turn={-24} /><Onion x={20} y={-18} turn={20} s={0.9} /><Onion x={0} y={20} turn={160} s={0.95} /></g>, 'so-vin': () => <><Bottle turn={28} x={-10} s={0.92} c={['#8a9a3c', '#5f6b1e', '#d6de93']} /><Wine x={26} y={24} r={15} red={false} /></>,
  'so-bouillon': () => <Jug r={31} inside="#b06a24" band={C.tomato} />, 'so-pain': () => <><Toast x={-18} y={-16} r={18} turn={-20} /><Toast x={16} y={-10} r={18} turn={12} seed={4} /><Toast x={-2} y={18} r={18} turn={-8} seed={7} /></>, 'so-comte': () => <><Wedge x={-6} y={-10} s={1.08} /><g transform="translate(24 26)"><Threads r={13} n={34} l={8} /></g></>,

  'so-1': () => <><Board1><Slices x={-32} y={-6} n={4} /><g transform="translate(20 6)"><Slivers r={15} n={22} /></g></Board1><Knife x={2} y={22} turn={-40} s={0.62} /><Lucien x={52} y={62} turn={-34} s={0.44} pose="grip" /></>,
  'so-2': () => <><Pot at="crus" r={39} x={-2} /><ButterSlab left={0.3} s={0.46} x={-34} y={-36} /></>, 'so-3': () => <><Pot at="bruns" r={39} x={-3} y={3} turn={90} spoon /><Timer text="45 min" of={0.75} s={0.46} x={34} y={-32} /></>,
  'so-4': () => <><Pot at="soupe" r={37} x={-8} y={8} turn={90} /><path d="M22 -22Q12 -12 4 0" transform="translate(2 2)" stroke={NIGHT} strokeWidth="4" strokeLinecap="round" fill="none" opacity=".22" /><path d="M22 -22Q12 -12 4 0" stroke="#d39a4e" strokeWidth="4" strokeLinecap="round" fill="none" /><Jug r={17} h={15} turn={-134} x={33} y={-32} inside="#b06a24" band={C.tomato} /></>,
  'so-5': () => <><Soup r={34} x={-6} y={-2} look="raw" turn={90} /><Lucien x={54} y={52} turn={-46} s={0.42} pose="pinch" held={<g transform="translate(-10 -74)"><Threads r={7} n={16} l={8} /></g>} /></>, 'so-6': () => <Grill><Soup r={32} turn={90} /></Grill>,

  eplucher: () => <><Onion x={-8} y={0} s={1.15} turn={-12} /><Peel x={24} y={26} turn={30} /><Peel x={-34} y={30} turn={-40} /><Lucien x={52} y={-44} turn={-128} s={0.42} pose="pinch" /></>, emincer: () => <><Board1><OnionHalf x={-22} y={2} r={17} /><Slices x={-2} y={0} n={4} step={9} r={15} /></Board1><Knife x={10} y={34} turn={-10} s={0.72} /></>,
  hacher: () => <><Board1><g transform="translate(-10 2)"><Dice r={22} n={70} /></g></Board1><Knife x={24} y={26} turn={-36} s={0.72} /></>, revenir: () => <Pot at="dores" r={38} turn={90} spoon />, remuer: () => <><Pot at="soupe" r={36} x={-8} y={-6} turn={90} /><WoodSpoon x={2} y={0} turn={-42} s={0.62} /><Lucien x={44} y={52} turn={-42} s={0.44} pose="grip" /></>,
  mijoter: () => <><Pot at="soupe" r={38} turn={90} /><Steam s={0.9} /></>, gratiner: () => <Grill><Soup r={33} turn={90} /></Grill>, gouter: () => <><Pot at="soupe" r={33} x={-14} y={-10} turn={90} /><Spoon x={14} y={8} turn={-48} s={1.1} full="#a85a1c" /><Lou x={50} y={56} turn={-42} s={0.4} pose="grip" /></>,

  's-800': () => <Scale text="800 g"><g transform="scale(.42)"><Onion x={-24} y={-16} turn={-24} /><Onion x={24} y={-18} turn={20} /><Onion x={0} y={24} turn={160} /></g></Scale>, 's-80': () => <Scale text="80 g"><Onion s={0.42} /></Scale>, 's-1800': () => <Scale text="1,8 kg"><g transform="scale(.36)">{([[-30, -24], [6, -36], [36, -10], [-36, 14], [0, 2], [24, 28], [-10, 38]] as Pt[]).map(([x, y], i) => <Onion key={i} x={x} y={y} turn={i * 50} />)}</g></Scale>,
  tranches: () => <Board1><Slices x={-30} y={-8} n={4} /><g transform="translate(18 8)"><Slivers r={17} n={30} /></g></Board1>, des: () => <Board1><Dice r={26} n={80} /></Board1>, moities: () => <Board1><OnionHalf x={-20} r={20} /><OnionHalf x={20} y={2} r={20} /></Board1>,
  'f-cuiller': () => <Spoon x={-10} y={-12} turn={-44} s={1.15} full="#fdfdff" />, 'f-tasse': () => <><Glass r={32} inside="#fdfdff" /><path d={flecks(4, 40, inDisc(20), [0, 1])} stroke="#dddbe8" strokeWidth="1.6" strokeLinecap="round" /></>, 'f-paquet': () => <Bag><Heap r={22} seed={3} /></Bag>,
  'v-blanc': () => <Wine r={30} red={false} />, 'v-rouge': () => <Wine r={30} />, 'v-lait': () => <Glass r={30} inside="#fffdf4" />,
  'feu-petit': () => <><Pot at="soupe" r={37} turn={90} /><Tag text="20 min" x={18} y={36} turn={-6} /></>, 'feu-fort': () => <><Pot at="fort" r={37} turn={90} /><Tag text="20 min" x={18} y={36} turn={-6} /></>, 'feu-court': () => <><Pot at="soupe" r={37} turn={90} /><Tag text="2 min" x={18} y={36} turn={-6} /></>,
  'c-pincee': () => <Threads r={6} n={9} l={10} />, 'c-tas': () => <Threads r={27} n={130} l={10} />, 'c-meule': () => <Wheel r={38} />, toast: () => <Toast r={34} />,
  bol: () => <Soup r={36} turn={90} />, 'bol-fini': () => <At turn={90}><CastRound r={36} h={9} /><circle r="36" fill="#6a3417" /><circle cx="-.6" cy="-.6" r="35" fill="#8f4c25" /><circle r="30" fill="#4a210c" /><circle r="29" fill="#a5663c" /><path d={moon(29, 7, 'light')} fill="#5a2a10" opacity=".7" /><path d={flecks(5, 14, inDisc(22), [1, 6])} stroke="#e9b85c" strokeWidth="2.6" strokeLinecap="round" /><Spoon x={6} y={0} turn={-130} s={0.8} /></At>,
  'oignon-1': () => <Onion s={1.2} />, pelures: () => <><Peel x={-14} y={-8} s={1.5} /><Peel x={14} y={4} turn={80} s={1.4} /><Peel x={-6} y={22} turn={160} s={1.2} /></>, peleur: () => <Peeler turn={28} />,
};

export const stages: Record<string, () => ReactNode> = {
  'so-planche': () => <Board w={176} hgt={128} turn={-4}><Onion x={-44} y={-20} turn={-20} s={1.1} /><Onion x={14} y={-28} turn={30} /><Onion x={-8} y={30} turn={160} s={1.05} /><Knife x={48} y={36} turn={-60} s={0.9} /></Board>,
  'so-pele': () => <Board w={176} hgt={128} turn={-4}><Onion x={-44} y={-20} turn={-20} s={1.1} kind="white" /><Onion x={14} y={-28} turn={30} kind="white" /><Onion x={-8} y={30} turn={160} s={1.05} kind="white" /><Peel x={52} y={-30} s={1.3} /><Peel x={62} y={2} turn={70} /><Peel x={-62} y={38} turn={20} /></Board>,
  'so-coupe': () => <Board w={176} hgt={128} turn={-4}><Slices x={-66} y={-20} n={5} r={19} step={12} /><g transform="translate(34 14)"><Slivers r={34} n={64} w={3.6} /></g><Knife x={-30} y={52} turn={74} s={0.9} /></Board>,
  ...Object.fromEntries((['crus', 'blonds', 'dores', 'bruns', 'brules', 'farine', 'vin', 'soupe'] as Moment[]).map(m => [`so-${m}`, () => <Pot at={m} r={66} turn={90} spoon={m !== 'brules' && m !== 'soupe'} />])),
  'so-mijote': () => <><Pot at="soupe" r={66} turn={90} /><Steam s={1.5} /></>, 'so-bols': () => <><Soup r={52} x={-34} y={-20} look="bread" turn={90} /><Soup r={52} x={44} y={34} look="bread" turn={90} /></>, 'so-bols0': () => <><Soup r={52} x={-34} y={-20} look="broth" turn={90} /><Soup r={52} x={44} y={34} look="broth" turn={90} /></>,
  'so-gril0': () => <Grill r={88}><Soup r={60} look="raw" turn={90} /></Grill>, 'so-gril1': () => <Grill r={88}><Soup r={60} look="melted" turn={90} /></Grill>, 'so-gril2': () => <Grill r={88}><Soup r={60} turn={90} /></Grill>, 'so-gril3': () => <Grill r={88}><Soup r={60} look="burnt" turn={90} /><Steam s={2} /></Grill>,
  'so-servie': () => <><Plate r={78} rim={<circle r="74" fill="none" stroke={C.tomato} strokeWidth="3" />} /><Soup r={54} bite turn={90} /><Spoon x={76} y={14} turn={8} s={1.1} /></>,
};

export const Opening = () => (
  <>
    <Plate x={300} y={262} r={142} h={9} rim={<><circle r="134" fill="none" stroke={C.blue} strokeWidth="4" /><circle r="127" fill="none" stroke={C.blue} strokeWidth="1.4" /></>} /><Soup x={300} y={262} r={104} turn={72} />
    <Spoon x={462} y={252} turn={8} s={1.7} h={6} /><Napkin x={500} y={330} turn={6} s={1.35} />
    <Baguette x={66} y={318} turn={-62} l={210} s={1.15} /><Toast x={146} y={398} r={24} turn={20} /><Crumbs x={120} y={352} r={36} n={14} />
    <g transform="translate(556 372)"><Onion turn={-30} s={1.35} /></g><OnionHalf x={478} y={398} r={27} /><Wine x={426} y={148} r={27} red={false} />
    <Lucien x={608} y={248} turn={-80} s={1} pose="grip" /><Gabin x={-14} y={236} turn={66} s={0.9} left />
    <g transform="translate(222 166)"><Steam s={2.2} o={0.5} /></g>
    <Lou x={208} y={398} turn={-68} s={0.7} />
  </>
);

/* ── Les Halles, about 1965, four in the morning ──────────────────────────── */

/** Paving stones, at night: one tile of them, repeated. */
const Cobbles = () => { const k = rnd(3), out = ['', '', '']; for (let r = 0; r < 8; r++) for (let i = 0; i < 8; i++) out[Math.floor(k(0, 2.99))] += `M${i * 18 - (r % 2) * 9 + 1} ${r * 13 + 1.4}h15.6v10.4h-15.6Z`; return <Tiled id="cobbles" w={600} h={420} tw={144} th={104} fill="#1d2142"><path d={out[0]} fill="#2f3560" /><path d={out[1]} fill="#363d6b" /><path d={out[2]} fill="#2a2f57" /></Tiled>; };
/** A street lamp: what it lights, and its hat of iron. */
const Lamp = ({ x, y, r = 74 }: { x: number; y: number; r?: number }) => <g transform={`translate(${x} ${y})`}><circle r={r} fill="#ffcf6b" opacity=".16" /><circle r={r * 0.66} fill="#ffd97f" opacity=".2" /><circle r={r * 0.34} fill="#ffe9ad" opacity=".34" /></g>;
const LampHead = ({ x, y }: { x: number; y: number }) => <g transform={`translate(${x} ${y})`}><circle cx="6" cy="8" r="9" fill={NIGHT} opacity=".4" /><circle r="9" fill="#12142b" /><circle r="6" fill="#fff0b8" /><path d="M-9 0H9M0 -9V9" stroke="#12142b" strokeWidth="1.6" /><circle r="2.4" fill="#12142b" /></g>;
/** A lorry of the time, seen from above: the cab, the load under its cloth. */
const Lorry = ({ x, y, turn = 0 }: { x: number; y: number; turn?: number }) => <At x={x} y={y} turn={turn}><Cast d="M-44 -96H44V78H-44Z" h={16} /><path d="M-44 -92H-36V-60H-44ZM36 -92H44V-60H36ZM-46 40H-38V70H-46ZM38 40H46V70H38Z" fill="#12142b" /><path d="M-36 -98Q-36 -104 -28 -104H28Q36 -104 36 -98V-58H-36Z" fill="#2f6a4c" /><path d="M-30 -88H30L26 -74H-26Z" fill="#9fc4d8" /><path d="M-30 -88H-6L-10 -74H-26Z" fill="#d7ebf4" /><path d="M-30 -72H30V-60H-30Z" fill="#3f8562" /><path d="M-42 -54H42V80H-42Z" fill="#8f7a4c" /><path d="M-40 -52H38V76H-40Z" fill="#b59b63" /><path d="M-40 -26H38M-40 0H38M-40 26H38M-40 52H38" stroke="#8f7a4c" strokeWidth="2" /><path d="M-36 -48V72" stroke="#dcc792" strokeWidth="2.4" strokeLinecap="round" /><circle cx="-26" cy="-105" r="4" fill="#fff0b8" /><circle cx="26" cy="-105" r="4" fill="#fff0b8" /><path d="M-26 -108L-44 -156H-4ZM26 -108L6 -156H48Z" fill="#fff0b8" opacity=".2" /></At>;
const Cart = ({ x, y, turn = 0, children }: { x: number; y: number; turn?: number; children?: ReactNode }) => <At x={x} y={y} turn={turn}><Cast d="M-34 -26H34V26H-34Z" h={12} /><path d="M-30 -22L-86 -14M-30 22L-86 14" stroke="#8a5a2a" strokeWidth="5" strokeLinecap="round" /><path d="M-10 -34H22V-28H-10ZM-10 28H22V34H-10Z" fill="#12142b" /><path d="M-34 -26H34V26H-34Z" fill="#8a5a2a" /><path d="M-31 -23H31V23H-31Z" fill="#b57d42" /><path d="M-31 -8H31M-31 8H31" stroke="#8a5a2a" strokeWidth="1.6" />{children}</At>;
const Cat = ({ x, y, turn = 0 }: { x: number; y: number; turn?: number }) => <At x={x} y={y} turn={turn}><path d={loop([[-8, -14], [0, -18], [8, -14], [11, 4], [7, 18], [0, 21], [-7, 18], [-11, 4]])} transform="translate(4 5)" fill={NIGHT} opacity=".4" /><path d="M0 19Q3 34 -8 40" stroke="#d98a3c" strokeWidth="4.6" strokeLinecap="round" fill="none" /><path d={loop([[-7, -8], [0, -10], [7, -8], [10, 5], [7, 18], [0, 21], [-7, 18], [-10, 5]])} fill="#d98a3c" /><path d="M-7 2H7M-8 8H8M-6 14H6" stroke="#a85f1c" strokeWidth="2" strokeLinecap="round" /><path d="M-8 -20L-6 -11L-1 -13ZM8 -20L6 -11L1 -13Z" fill="#d98a3c" /><circle cy="-13" r="7.5" fill="#e5a058" /></At>;
export const Scene = () => (
  <>
    <Stamps list={['chou', 'carotte', 'oignon', 'tomate', 'navet']} /><Cobbles />
    <Lamp x={150} y={150} r={150} /><Lamp x={345} y={206} r={150} /><Lamp x={470} y={330} r={110} /><Lamp x={575} y={60} r={90} />
    <Cast d="M318 -10H610V96H318Z" h={22} /><Rect x={318} y={-10} w={300} h={106} fill="#3b4a7a" /><path d={Array.from({ length: 15 }, (_, i) => `M${318 + i * 20} -10V96`).join('') + 'M318 26H610M318 62H610'} stroke="#12142b" strokeWidth="2" /><path d={[[319, 27], [379, 27], [439, 27], [499, 27], [339, 63], [399, 63], [459, 63], [539, 63], [579, 27]].map(([x, y]) => `M${x + 1} ${y + 1}h17v33h-17Z`).join('')} fill="#ffdf8f" opacity=".85" /><path d={[[359, 63], [419, 27], [479, 27], [519, 63]].map(([x, y]) => `M${x + 1} ${y + 1}h17v33h-17Z`).join('')} fill="#ffc861" opacity=".6" /><path d="M318 96H610" stroke="#5d6fa8" strokeWidth="5" />
    <Lorry x={86} y={150} turn={-12} />
    <Full x={196} y={64} turn={6} what="chou" /><Full x={208} y={130} turn={-3} what="carotte" /><Full x={292} y={150} turn={8} what="oignon" /><Full x={212} y={196} turn={3} s={0.96} what="tomate" />
    <Full x={362} y={146} turn={-4} what="navet" /><Full x={452} y={146} turn={3} what="chou" /><Full x={456} y={212} turn={-6} what="carotte" /><Full x={544} y={150} turn={5} what="tomate" />
    <Cart x={378} y={262} turn={-16}>{([[-16, -10], [2, -12], [18, -8], [-14, 9], [4, 8], [20, 10]] as Pt[]).map(([a, b], i) => <One key={i} n="chou" x={a} y={b} s={0.75} />)}</Cart>
    <Person x={286} y={292} turn={74} wear={COAT.night} hat={<Cap c={COAT.brown} />} left={[-13, 40]} right={[14, 40]} s={1.16} />
    <Person x={146} y={256} turn={200} wear={COAT.sky} hat={<Cap c={['#a8743f', '#7a4f25', '#e0b27c']} />} left={[-20, 34]} right={[20, 34]} s={1.12} /><At x={134} y={222} turn={18} s={0.62}><Full x={0} y={0} what="oignon" /></At>
    <Person x={530} y={232} turn={-40} wear={COAT.red} hair="grey" style="bun" left={[-18, 36]} right={[24, 30]} s={1.08} /><Person x={582} y={262} turn={64} wear={COAT.green} hat={<Cap />} left={[-14, 34]} s={1.06} />
    <Cat x={254} y={236} turn={-54} />
    <LampHead x={150} y={150} /><LampHead x={345} y={206} /><LampHead x={575} y={60} />
    <Cast d="M352 344H612V430H352Z" h={18} /><path d="M352 344H612V400H352Z" fill="#d9391f" />{Array.from({ length: 7 }, (_, i) => <Rect key={i} x={352 + i * 40} y={344} w={20} h={56} fill="#fff6e0" />)}<path d="M352 400H612V430H352Z" fill="#7d4a22" /><path d="M362 404H602V430H362Z" fill="#ffdf8f" /><path d="M430 404V430M520 404V430" stroke="#7d4a22" strokeWidth="6" />
    <path d="M362 344Q470 316 602 344Z" fill="#ffdf8f" opacity=".3" />
    <Basket x={322} y={372} r={25}>{([[-8, -6], [8, -7], [0, 7]] as Pt[]).map(([a, b], i) => <One key={i} n="oignon" x={a} y={b} s={0.72} turn={i * 60} />)}</Basket><Person x={62} y={344} turn={132} wear={COAT.grey} hat={<Cap c={COAT.night} />} left={[-16, 38]} right={[18, 40]} s={1.1} /><At x={24} y={384} turn={30} s={0.9}><Bag><path d={blob(4, 22, { wob: 0.08 })} fill="#7a4a1c" /><g>{([[-10, -8], [9, -9], [0, 8]] as Pt[]).map(([a, b], i) => <One key={i} n="oignon" x={a} y={b} s={0.88} turn={i * 60} />)}</g></Bag></At>
  </>
);

/** At the counter, in the café that never closed. */
export const Talk = () => (
  <>
    <Wall c="#6d3a2c" d="#5a2d20" low={104} c2="#8a4b34" /><path d="M-40 104H340" stroke="#4a2418" strokeWidth="5" /><path d="M-40 118H340M-40 160H340" stroke="#74402c" strokeWidth="2" />
    <Window x={18} y={16} w={72} h={66} frame={['#d9a15c', '#8a5a2a']}><Rect x={0} y={0} w={72} h={66} fill="#1d2142" /><path d="M0 66V40L18 30V14L34 8L50 14V30L72 40V66Z" fill="#33407a" /><path d="M22 36H28V44H22ZM34 36H40V44H34ZM46 36H52V44H46ZM34 20H40V28H34Z" fill="#ffdf8f" /><circle cx="60" cy="13" r="5.5" fill="#fdf4d2" /></Window>
    <Rect x={196} y={14} w={90} h={66} fill="#4a2418" /><Rect x={200} y={18} w={82} h={58} fill="#c9d6de" /><path d="M200 18H230L204 76H200Z" fill="#e6eef2" /><Rect x={196} y={74} w={94} h={6} fill="#d9a15c" /><BottleF x={210} y={74} s={0.9} /><BottleF x={228} y={74} s={0.9} c={['#7d1230', '#d98aa6']} /><BottleF x={264} y={74} s={0.9} c={['#8a9a3c', '#dfe6a0']} /><BowlF x={246} y={74} s={0.7} band="#d9391f" />
    <Guest x={104} y={76} s={1.06} who="lucien" mood="laugh" lean={5} /><Guest x={206} y={82} s={1.04} who="gabin" mood="oh" lean={-4} />
    <LampF x={155} y={16} s={0.9} len={40} c={['#2f6a4c', '#1d4a33']} />
    <Front y={150} c={['#c7ced9', '#8c96a8', '#f0f4f8']} /><path d="M-40 168H340M-40 184H340" stroke="#a3adbd" strokeWidth="2" />
    <BowlF x={122} y={154} s={1.5} c="#8f4c25" band="#5a2d14" /><path d="M103 134Q108 128 122 129T141 134Q136 138 122 138T103 134Z" fill="#f2c25f" /><path d="M112 134h0M126 132h0M133 135h0" stroke="#b9641c" strokeWidth="4" strokeLinecap="round" /><path d="M114 122q-5 -5 0 -10t0 -9M128 121q-5 -5 0 -10t0 -9" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" fill="none" opacity=".7" />
    <BowlF x={188} y={154} s={1.5} c="#8f4c25" band="#5a2d14" /><path d="M169 134Q174 128 188 129T207 134Q202 138 188 138T169 134Z" fill="#f2c25f" /><path d="M180 132h0M192 135h0" stroke="#b9641c" strokeWidth="4" strokeLinecap="round" />
  </>
);

/** Two places at the counter; `state`: how many things are already laid. */
export const Table: TableArt = ({ state }) => {
  const n = Number(state) || 0;
  return <>
    <Plate x={150} y={112} r={50} rim={<circle r="47" fill="none" stroke={C.blue} strokeWidth="2.4" />}>{n > 5 && <Soup r={32} turn={90} />}</Plate><Plate x={150} y={-12} r={44} rim={<circle r="41" fill="none" stroke={C.blue} strokeWidth="2.2" />} />
    {n > 0 && <Fork x={82} y={92} s={0.92} />}{n > 1 && <Knife x={216} y={72} s={0.72} turn={180} />}{n > 2 && <Spoon x={254} y={92} s={0.92} />}{n > 3 && <Glass x={226} y={36} r={15} />}{n > 4 && <SaltBowl x={150} y={47} r={11} />}
    <g transform="translate(34 34)"><Baguette turn={-58} l={92} s={0.8} /></g><Crumbs x={52} y={70} r={14} n={7} /><Lucien x={300} y={2} turn={-108} s={0.54} />
  </>;
};
