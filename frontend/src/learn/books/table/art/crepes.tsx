// Chapter 1, the crêpes: the bowl and the pan at every moment of the recipe, the gestures, and
// everything that can be taken by mistake.
import type { ReactNode } from 'react';
import { Butter, Crepe, Egg, Folded, LemonHalf, Yolk } from './food';
import { Hand, type HandProps } from './hand';
import { Bowl, C, DARK, Flat, Ladle, NIGHT, Pan, Plate, FaienceRim, Spanell, Whisk } from './kit';
import { arc, blob, dots, flecks, inDisc, line, loop, moon, rnd, type Pt } from './pen';
import { ButterSlab, Eggs, FlourBag, Heap, Jug, SaltBowl, Scale, Spoon, SugarBowl, Tag, Timer } from './things';

const BATTER = '#f6e2ae', BATTER2 = '#e8c983', BATTER0 = '#fdf3d3';
/** Rings that a whisk or a ladle has left. */
const swirl = (r: number, seed = 1) => { const k = rnd(seed); return [0.86, 0.64, 0.4].map((q, i) => { const a = k(0, 1); return arc(r * q, a, a + 0.3 + i * 0.1) + arc(r * (q - 0.05), a + 0.48, a + 0.7); }).join(''); };

export type Mix = 'empty' | 'flour' | 'salt' | 'eggs' | 'milk' | 'batter' | 'butter' | 'rest';
/** The mixing bowl. */
export function Mixing({ state, r = 44, x = 0, y = 0, whisk }: { state: Mix; r?: number; x?: number; y?: number; whisk?: boolean }) {
  const i = r * 0.93, dry = state === 'flour' || state === 'salt' || state === 'eggs', wet = state === 'milk' || state === 'batter' || state === 'butter' || state === 'rest';
  return (
    <Bowl x={x} y={y} r={r} h={r * 0.34} fill="#9fd0e8" side="#5f9dbe" deep="#3f7c9e" rim={<circle r={r * 0.965} fill="none" stroke="#e8f6fc" strokeWidth={r * 0.03} />} level={wet ? 0.75 : 0.5} inside={wet ? BATTER : '#79b5d3'}>
      {dry && <>
        <path d={blob(4, i * 0.78, { wob: 0.05, n: 13 })} fill="#d5d4e2" /><path d={blob(4, i * 0.75, { wob: 0.05, n: 13, x: -r * 0.02, y: -r * 0.02 })} fill="#fffefb" />
        <path d={flecks(6, r * 2.2, inDisc(i * 0.7, 0, 0, i * 0.34), [0, r * 0.05])} stroke="#dddbe8" strokeWidth={r * 0.04} strokeLinecap="round" />
        <path d={blob(7, i * 0.37, { wob: 0.07, n: 9 })} fill="#dcdae6" /><path d={moon(i * 0.35, i * 0.16, 'light')} fill="#bdbad0" /><path d={blob(7, i * 0.24, { wob: 0.07, n: 9, x: r * 0.04, y: r * 0.04 })} fill="#eeedf4" />
      </>}
      {state === 'salt' && <><path d={dots(12, 34, inDisc(i * 0.46, r * 0.16, -r * 0.14))} transform="translate(.7 .7)" stroke={NIGHT} strokeWidth={r * 0.035} strokeLinecap="round" opacity=".28" /><path d={dots(12, 34, inDisc(i * 0.46, r * 0.16, -r * 0.14))} stroke="#fff" strokeWidth={r * 0.034} strokeLinecap="round" /></>}
      {state === 'eggs' && ([[-0.19, -0.15], [0.17, -0.2], [0.21, 0.16], [-0.15, 0.2]] as Pt[]).map(([u, v], n) => <Yolk key={n} x={u * r} y={v * r} r={r * 0.135} seed={n + 3} />)}
      {state === 'milk' && <><path d={blob(5, i * 0.5, { wob: 0.18, n: 8, x: r * 0.06, y: -r * 0.05 })} fill="#fffdf6" opacity=".85" /><path d={swirl(i * 0.84, 5)} stroke={BATTER2} strokeWidth={r * 0.055} strokeLinecap="round" fill="none" /><path d={swirl(i * 0.7, 9)} stroke="#fffdf6" strokeWidth={r * 0.05} strokeLinecap="round" fill="none" /><path d={flecks(8, 26, inDisc(i * 0.7), [0, r * 0.03])} stroke="#fffefa" strokeWidth={r * 0.08} strokeLinecap="round" /></>}
      {(state === 'batter' || state === 'butter') && <path d={swirl(i * 0.86, 3)} stroke={BATTER2} strokeWidth={r * 0.045} strokeLinecap="round" fill="none" />}
      {state === 'batter' && <path d={swirl(i * 0.78, 6)} stroke={BATTER0} strokeWidth={r * 0.05} strokeLinecap="round" fill="none" />}
      {state === 'butter' && <><path d={line([[-r * 0.42, -r * 0.2], [-r * 0.1, -r * 0.42], [r * 0.3, -r * 0.2], [r * 0.32, r * 0.2], [-r * 0.02, r * 0.4], [-r * 0.3, r * 0.16], [-r * 0.06, -r * 0.1], [r * 0.12, r * 0.08]])} stroke="#e8a51f" strokeWidth={r * 0.15} strokeLinecap="round" fill="none" /><path d={line([[-r * 0.43, -r * 0.22], [-r * 0.11, -r * 0.44], [r * 0.29, -r * 0.22], [r * 0.31, r * 0.18], [-r * 0.03, r * 0.38], [-r * 0.31, r * 0.14], [-r * 0.07, -r * 0.12]])} stroke="#fbd45c" strokeWidth={r * 0.085} strokeLinecap="round" fill="none" /></>}
      {state === 'rest' && <><path d={flecks(8, 22, inDisc(i * 0.72), [0, 0.2])} stroke={BATTER2} strokeWidth={r * 0.05} strokeLinecap="round" /><path d={flecks(8, 22, inDisc(i * 0.72), [0, 0.2])} transform="translate(-.5 -.5)" stroke={BATTER0} strokeWidth={r * 0.025} strokeLinecap="round" /><path d={arc(i * 0.72, 0.55, 0.7)} stroke="#fff" strokeWidth={r * 0.05} strokeLinecap="round" fill="none" opacity=".8" /></>}
      {whisk && <Whisk x={r * 0.12} y={r * 0.1} turn={-46} h={8} />}
    </Bowl>
  );
}

export type Heat = 'hot' | 'butter' | 'pour' | 'raw' | 'set' | 'gold' | 'burnt' | 'turned';
/** The pan. `turned`: the crêpe is on its other side. */
export const Cooking = ({ state, r = 44, x = 0, y = 0, turn = 28, long = 60, children }: { state: Heat; r?: number; x?: number; y?: number; turn?: number; long?: number; children?: ReactNode }) => (
  <Pan x={x} y={y} r={r} turn={turn} long={long}>
    {state === 'butter' && <><path d={blob(11, r * 0.52, { wob: 0.18, n: 9 })} fill="#e7b53c" opacity=".5" /><path d={flecks(4, 40, inDisc(r * 0.46), [0, 0.3])} stroke="#ffeeb0" strokeWidth={r * 0.04} strokeLinecap="round" opacity=".9" /><Butter s={r / 48} melt={false} turn={20} /></>}
    {state === 'pour' && <><path d={loop([[-0.62, -0.1], [-0.4, -0.52], [0.05, -0.62], [0.36, -0.36], [0.28, 0.02], [0.44, 0.3], [0.12, 0.42], [-0.12, 0.28], [-0.38, 0.4], [-0.66, 0.24]].map(([a, b]): Pt => [a * r, b * r]))} fill={BATTER2} /><path d={loop([[-0.6, -0.1], [-0.38, -0.5], [0.04, -0.59], [0.33, -0.35], [0.25, 0.02], [0.4, 0.29], [0.12, 0.38], [-0.12, 0.25], [-0.37, 0.36], [-0.63, 0.22]].map(([a, b]): Pt => [a * r, b * r]))} fill={BATTER} /><path d={swirl(r * 0.44, 4)} stroke={BATTER0} strokeWidth={r * 0.05} strokeLinecap="round" fill="none" /></>}
    {state === 'raw' && <Crepe r={r * 0.82} done={0} seed={4} />}{state === 'set' && <Crepe r={r * 0.82} done={1} seed={4} />}{state === 'gold' && <><path d={blob(4, r * 0.83, { wob: 0.02, n: 14 })} transform="translate(1.5 1.5)" fill="#000" opacity=".4" /><Crepe r={r * 0.8} done={2} seed={4} /></>}{state === 'burnt' && <Crepe r={r * 0.78} done={3} seed={4} />}{state === 'turned' && <><path d={blob(9, r * 0.82, { wob: 0.02, n: 14 })} transform="translate(1.5 1.5)" fill="#000" opacity=".4" /><Crepe r={r * 0.8} done={2} seed={9} /></>}
    {children}
  </Pan>
);
/** Smoke, for what is burnt: three lines that rise… seen from above, they turn. */
const Smoke = () => <path d={['M-20 -22q8 -10 0 -18t2 -14', 'M2 -26q8 -10 0 -18t2 -12', 'M22 -18q8 -10 0 -18t2 -14'].join('')} stroke="#cfd0dc" strokeWidth="4.5" strokeLinecap="round" fill="none" opacity=".75" />;

/** The sleeve of who is cooking: Gabin has a green jumper; Lou, a yellow one and a plaster. */
const RIB = 'M-15 30Q0 24 16 30M-8 32L-10 128M0 32V128M8 32L10 128';
export const Gabin = (p: HandProps) => <Hand skin="rosy" sleeve={['#4f8f6a', '#2f5f45']} knit={<path d={RIB} stroke="#2f5f45" strokeWidth="1.6" opacity=".6" fill="none" />} {...p} />;
export const Lou = (p: HandProps) => <Hand skin="olive" pose="pinch" sleeve={['#f7c22f', '#c48c10']} knit={<path d={RIB} stroke="#c48c10" strokeWidth="2" opacity=".8" fill="none" />} on={<g transform="translate(-20 -66) rotate(-7)"><rect x="-7.5" y="-5.5" width="15" height="11" rx="1.5" fill="#4f93cf" /><rect x="-7.5" y="-5.5" width="14" height="10" rx="1.5" fill="#8ec5f0" /><path d="M-2 -2.5h0M2 -2.5h0M-2 1.5h0M2 1.5h0" stroke="#fff" strokeWidth="1.7" strokeLinecap="round" /></g>} {...p} />;
/** Annick bakes with bare arms and a ring. */
export const Annick = (p: HandProps) => <Hand skin="rosy" sleeve={['#f6f4ec', '#c8c5b6']} from={46} knit={<path d="M-21 54H21M-21 60H22M-22 74H23M-22 80H23M-22 94H24M-23 100H24" stroke="#2b5fc0" strokeWidth="3" />} {...p} />;

/** A thin stream of milk. */
const Stream = ({ d, w = 4 }: { d: string; w?: number }) => <><path d={d} transform="translate(2 2)" stroke={NIGHT} strokeWidth={w} strokeLinecap="round" fill="none" opacity=".22" /><path d={d} stroke="#fffdf6" strokeWidth={w} strokeLinecap="round" fill="none" /></>;
const Shell = ({ x, y, turn }: { x: number; y: number; turn: number }) => <g transform={`translate(${x} ${y}) rotate(${turn})`}><path d="M-10 0L-6 4L-3 -1L1 4L4 0L7 4L10 0A10 11 0 0 1 -10 0Z" transform="translate(2.5 3)" fill={NIGHT} opacity={DARK} /><path d="M-10 0L-6 4L-3 -1L1 4L4 0L7 4L10 0A10 11 0 0 1 -10 0Z" fill="#e9b48c" /><path d="M-7 6Q-4 9.5 1 9.5" stroke="#f8d5b8" strokeWidth="2" strokeLinecap="round" fill="none" /></g>;
const Water = '#d2e6f4';

/** Every small picture of the chapter, by its name: in a box of 100 by 100, around 0,0. */
export const CREPES: Record<string, () => ReactNode> = {
  // The ingredients
  farine: () => <><FlourBag /><g transform="translate(33 24)"><Heap r={9} seed={3} /></g></>,
  oeufs: () => <Eggs n={4} r={15} />,
  lait: () => <Jug r={30} band={C.blue} />,
  sel: () => <SaltBowl r={27} />,
  sucre: () => <SugarBowl r={30} />,
  beurre: () => <ButterSlab s={1.08} />,

  // The recipe, in six pictures
  'pas-1': () => <><Mixing state="salt" r={41} x={-4} y={4} /><Lou x={56} y={-46} turn={-128} s={0.3} /></>,
  'pas-2': () => <><Mixing state="eggs" r={41} x={-3} y={4} /><Shell x={34} y={-33} turn={28} /><Shell x={38} y={-14} turn={-60} /><Gabin x={-54} y={-34} turn={112} s={0.34} pose="pinch" /></>,
  'pas-3': () => <><Mixing state="milk" r={41} x={-6} y={6} whisk /><Stream d="M20 -22Q12 -10 6 0" /><Jug r={17} h={15} turn={-130} x={33} y={-31} band={C.blue} /></>,
  'pas-4': () => <><Mixing state="butter" r={41} x={-6} y={5} /><Timer text="1 h" s={0.46} x={34} y={-30} /></>,
  'pas-5': () => <><Cooking state="pour" r={38} x={-8} y={4} turn={38} long={40} /><Ladle x={9} y={-10} turn={-128} r={12} long={48} inside={BATTER} /></>,
  'pas-6': () => <><Cooking state="gold" r={38} x={-8} y={-2} turn={140} long={40} /><Spanell x={14} y={4} turn={32} len={70} /></>,

  // What one does with one’s hands
  casser: () => <><Bowl r={33} x={-8} y={12} h={11} inside={Water} rim={<circle r={31} fill="none" stroke={C.blue} strokeWidth="2" />}><path d={blob(6, 20, { wob: 0.1, n: 9 })} fill="#f7e6b4" /><Yolk x={-4} y={3} r={7.5} /><Yolk x={8} y={-6} r={7.5} seed={9} /></Bowl><Gabin x={58} y={-50} turn={-118} s={0.44} pose="pinch" held={<g transform="translate(0 -92) rotate(100)"><Egg r={20} high={8} /></g>} /></>,
  verser: () => <><Mixing state="batter" r={33} x={-12} y={14} /><Stream d="M10 -14Q4 -4 -2 6" w={5} /><Jug r={18} h={16} turn={-140} x={24} y={-26} band={C.lemon} /><Gabin x={63} y={-37} turn={-98} s={0.46} pose="grip" /></>,
  melanger: () => <><Mixing state="batter" r={41} x={-6} y={-4} /><Whisk x={6} y={8} turn={-40} h={8} /><Gabin x={51} y={57} turn={-44} s={0.5} pose="grip" /></>,
  beurrer: () => <><Cooking state="butter" r={37} x={-10} y={-4} turn={148} long={44} /><Gabin x={48} y={52} turn={-46} s={0.48} pose="pinch" held={<g transform="translate(-3 -80)"><path d={blob(5, 12, { wob: 0.14, n: 8 })} fill="#d8d5c8" /><path d={blob(5, 11, { wob: 0.14, n: 8, x: -1, y: -1 })} fill="#fbf9f0" /></g>} /></>,
  retourner: () => <><Pan r={38} x={-10} y={-4} turn={150} long={44}><Crepe r={31} done={2} seed={5} /><path d="M-6 -30A31 31 0 0 1 14 27Q-4 0 -6 -30Z" transform="translate(-2 3)" fill="#000" opacity=".3" /><path d="M-6 -30.5A31 31 0 0 1 14 27.5Q-14 4 -6 -30.5Z" fill="#fbe9bb" /><path d="M-6 -30.5Q-14 4 14 27.5" stroke="#dba951" strokeWidth="2" fill="none" /></Pan><Spanell x={-12} y={-3} turn={36} len={78} /><Gabin x={64} y={51} turn={-52} s={0.46} pose="grip" /></>,
  plier: () => <><Plate r={41} x={-6} y={-2} rim={<circle r={38} fill="none" stroke={C.blue} strokeWidth="2.2" />} /><Folded r={42} x={-28} y={4} turn={-6} seed={4} /><Gabin x={46} y={56} turn={-44} s={0.46} pose="pinch" /></>,

  // In the game: what can be taken
  'g-250': () => <Scale text="250 g"><Heap r={18} seed={8} /></Scale>, 'g-25': () => <Scale text="25 g"><Heap r={8} seed={8} /></Scale>, 'g-520': () => <Scale text="520 g"><Heap r={23} seed={8} /></Scale>,
  pincee: () => <><SaltBowl r={24} x={-14} y={14} /><Gabin x={40} y={-46} turn={-132} s={0.44} pose="pinch" held={<path d={flecks(3, 14, inDisc(4, -10, -80), [0, 0.3])} stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />} /></>,
  cuilleree: () => <><SaltBowl r={24} x={-12} y={-12} /><Spoon x={2} y={2} turn={-44} s={1.05} full="#fdfdff" /></>,
  poignee: () => <><SaltBowl r={22} x={-20} y={-18} /><g transform="translate(26 44) rotate(-28)"><Gabin s={0.6} pose="flat" /><g transform="translate(-1 -20) scale(.6)"><Heap r={26} seed={11} /></g></g></>,
  'oeufs-4': () => <Eggs n={4} r={15} />, 'oeufs-14': () => <Eggs n={14} r={8.6} box />, 'oeufs-3': () => <Eggs n={3} r={16} />,
  'l-50': () => <><Jug r={26} x={-6} y={-4} band={C.blue} /><Tag text="50 cl" x={14} y={32} turn={-8} /></>, 'l-100': () => <><Jug r={34} x={-4} y={-6} band={C.tomato} /><Tag text="1 l" x={16} y={36} turn={-8} /></>, 'l-15': () => <><Jug r={17} x={-6} y={-6} h={13} band={C.lemon} /><Tag text="15 cl" x={10} y={24} turn={-8} /></>,
  filet: () => <><Mixing state="milk" r={34} x={-10} y={12} whisk /><Stream d="M16 -18Q10 -8 4 0" w={3.2} /><Jug r={17} h={15} turn={-138} x={29} y={-29} band={C.blue} /></>,
  'd-un-coup': () => <><Mixing state="flour" r={34} x={-10} y={12} /><path d={loop([[-24, 2], [-8, -12], [10, -10], [22, -22], [30, -14], [16, 4], [10, 22], [-6, 30], [-20, 22]])} fill="#e2e0ea" /><path d={loop([[-23, 1], [-8, -13], [9, -11], [22, -23], [28, -15], [14, 2], [8, 20], [-7, 27], [-20, 20]])} fill="#fffefa" /><Jug r={20} h={15} turn={-138} x={31} y={-30} band={C.blue} /><path d="M-40 30q-5 4 -3 8M-46 12q-6 1 -8 5M20 42q3 5 9 4" stroke="#fffefa" strokeWidth="5" strokeLinecap="round" fill="none" /></>,
  'sans-lait': () => <><Mixing state="flour" r={34} x={-10} y={12} /><Jug r={17} h={15} turn={40} x={29} y={-29} band={C.blue} /><Whisk x={30} y={14} turn={-12} /></>,
  't-1': () => <Timer text="1 h" of={1} />, 't-1mn': () => <Timer text="1 min" of={1 / 60} />, 't-10mn': () => <Timer text="10 min" of={1 / 6} />,
  noisette: () => <g><Flat d="M-34 -30H34V30H-34Z" turn={-6} h={2} fill="#f3efe2" side="#cfc9b6" lift={0.6} /><g transform="translate(-13 1)"><path d="M-14 0Q-13 -13 0 -16Q13 -13 14 0Q12 13 0 15Q-12 13 -14 0Z" transform="translate(5 5)" fill={NIGHT} opacity={DARK} /><path d="M-14 0Q-13 -13 0 -16Q13 -13 14 0Q12 13 0 15Q-12 13 -14 0Z" fill="#a9672a" /><path d="M-13 -1Q-10 -13 1 -14Q9 -12 10 0Q6 11 -2 12Q-12 9 -13 -1Z" fill="#c98645" /><path d="M-8 -4Q-6 -9 0 -10" stroke="#f0c28a" strokeWidth="2.6" strokeLinecap="round" fill="none" /></g><Butter x={17} y={2} s={1.05} melt={false} /></g>,
  'plaquette': () => <ButterSlab s={1.12} />, 'demi': () => <ButterSlab left={0.55} s={1.12} />,
  louche: () => <Ladle x={-14} y={-14} turn={-42} r={22} long={56} inside={BATTER} />, cuillere: () => <Spoon x={-8} y={-10} turn={-42} s={1.1} full={BATTER} />, saladier: () => <><Mixing state="batter" r={38} x={-5} y={-5} /></>,
  'plie-4': () => <><Plate r={42} rim={<circle r={39} fill="none" stroke={C.blue} strokeWidth="2.2" />} /><Folded r={46} x={-24} y={2} turn={-4} seed={4} /></>,
  'plie-2': () => <><Plate r={42} rim={<circle r={39} fill="none" stroke={C.blue} strokeWidth="2.2" />} /><g transform="translate(-10 0)"><path d="M0 -31A31 31 0 0 1 0 31Q-3 0 0 -31Z" transform="translate(4 4)" fill={NIGHT} opacity=".28" /><path d="M0 -31A31 31 0 0 1 0 31Q-3 0 0 -31Z" fill="#c67a27" /><path d="M-.5 -29A29 29 0 0 1 -.5 28Q-3 0 -.5 -29Z" fill="#f4c466" /><path d={flecks(4, 34, k => { const t = k(-1.35, 1.35), q = 28 * k(0.3, 0.92); return [Math.cos(t) * q, Math.sin(t) * q, t + 1.57]; }, [0.2, 3])} stroke="#dc9438" strokeWidth="2.2" strokeLinecap="round" /></g></>,
  roulee: () => <><Plate r={42} rim={<circle r={39} fill="none" stroke={C.blue} strokeWidth="2.2" />} /><Flat d="M-30 -8Q-32 0 -30 8Q0 11 30 8Q33 0 30 -8Q0 -11 -30 -8Z" turn={-24} h={6} fill="#f4c466" side="#c67a27" lift={1.4}><path d={flecks(6, 40, k => [k(-27, 27), k(-6, 6), k(-0.3, 0.3)], [0.2, 3])} stroke="#dc9438" strokeWidth="2.2" strokeLinecap="round" /><path d="M-26 -5H18" stroke="#fde6a8" strokeWidth="2.4" strokeLinecap="round" /><path d="M29 -5q-4 5 0 10M25 -3q-2 3 0 6" stroke="#a85c1b" strokeWidth="1.5" fill="none" /></Flat></>,
};

/** On the stove, at each moment of the game: a box of 200 by 200, around 0,0. */
export const STAGES: Record<string, () => ReactNode> = {
  vide: () => <Mixing state="empty" r={72} />, farine: () => <Mixing state="flour" r={72} />, sel: () => <Mixing state="salt" r={72} />, oeufs: () => <Mixing state="eggs" r={72} />, lait: () => <Mixing state="milk" r={72} />, pate: () => <Mixing state="batter" r={72} whisk />, repos: () => <Mixing state="rest" r={72} />,
  chaude: () => <Cooking state="hot" r={66} x={-10} y={-8} long={70} />, beurre: () => <Cooking state="butter" r={66} x={-10} y={-8} long={70} />, crue: () => <Cooking state="raw" r={66} x={-10} y={-8} long={70} />, prise: () => <Cooking state="set" r={66} x={-10} y={-8} long={70} />, doree: () => <Cooking state="gold" r={66} x={-10} y={-8} long={70} />, brulee: () => <Cooking state="burnt" r={66} x={-10} y={-8} long={70}><g transform="translate(0 26) scale(1.2)"><Smoke /></g></Cooking>, retournee: () => <Cooking state="turned" r={66} x={-10} y={-8} long={70} />,
  servie: () => <Served r={74} />,
};
/** What is served at the end. */
export const Served = ({ r = 70 }: { r?: number }) => <g><Plate r={r} rim={<FaienceRim r={r} n={28} />} /><Folded r={r * 0.86} x={-r * 0.46} y={-r * 0.12} turn={-14} seed={4} /><Folded r={r * 0.86} x={-r * 0.4} y={r * 0.12} turn={34} seed={9} /><path d={flecks(5, 60, inDisc(r * 0.42, r * 0.02, 0), [0, 0.4])} stroke="#fff" strokeWidth={r * 0.028} strokeLinecap="round" /><LemonHalf x={-r * 0.36} y={-r * 0.52} r={r * 0.17} /></g>;
