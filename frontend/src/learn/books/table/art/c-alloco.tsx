// Chapter 3, the alloco: plantains from green to black, the oil that sings, the red sauce, and Aya's
// open-air restaurant in Abidjan, at night, under its lamps.
import type { ReactNode } from 'react';
import { heap, Chair, RoundTable, Stool, Tiled, type Pictures } from './bits';
import { Gabin, Lou } from './crepes';
import { Chilli, Disc, LimeHalf, Onion, OnionHalf, Plantain, Rice, Tomato, TomatoCut } from './garden';
import { Hand, type HandProps } from './hand';
import { At, Bowl, Cast, Flat, Knife, NIGHT, Plate } from './kit';
import type { TableArt } from './large';
import { arc, blob, dots, flecks, inDisc, line, loop, moon, rnd, spots } from './pen';
import { COAT, Cap, Person, Wrap } from './people';
import { Board, Bottle, Bubbles, Saucepan, Skimmer, Steam, WoodSpoon } from './pots';
import { BottleF, Front, Guest, Rect, Screen, Wall } from './rooms';
import { Fork, Glass, SaltBowl, Tag } from './things';

/** Aya: a short sleeve with suns on it, two bracelets. */
export const Aya = (p: HandProps) => <Hand skin="dark" sleeve={['#1f7a8c', '#135663']} from={70} knit={<path d="M-9 92h0M6 104h0M-4 118h0" stroke="#f7c92f" strokeWidth="6" strokeLinecap="round" />} on={<><path d="M-9 30Q0 34 9 30" stroke="#f7c92f" strokeWidth="2.6" fill="none" /><path d="M-9 35Q0 39 9 35" stroke="#d9391f" strokeWidth="2.2" fill="none" /></>} {...p} />;

/** Slices of plantain in a heap. */
export const Slices = ({ n = 14, r = 30, x = 0, y = 0, z = 12, done = 1 }: { n?: number; r?: number; x?: number; y?: number; z?: number; done?: number }) => <g transform={`translate(${x} ${y})`}>{heap(n, r).reverse().map(([a, b], i) => <Disc key={i} x={a} y={b} r={z} turn={i * 47} seed={(i % 4) + 1} done={done} />)}</g>;
/** Tomato sauce: thick, shining, with bits of onion and chilli. */
export const Red = ({ r = 20, x = 0, y = 0 }: { r?: number; x?: number; y?: number }) => <g transform={`translate(${x} ${y})`}><path d={blob(4, r, { wob: 0.05, n: 12 })} fill="#a81c0c" /><path d={blob(6, r * 0.93, { wob: 0.05, n: 12, x: -r * 0.03, y: -r * 0.03 })} fill="#d63a1c" /><path d={spots(5, 12, inDisc(r * 0.8), [r * 0.05, r * 0.15], 0.7)} fill="#e85a2c" /><path d={flecks(3, 16, inDisc(r * 0.78), [r * 0.03, r * 0.16])} stroke="#ffb27a" strokeWidth={r * 0.06} strokeLinecap="round" /><path d={flecks(8, 9, inDisc(r * 0.76), [0, r * 0.06])} stroke="#4f7d2c" strokeWidth={r * 0.08} strokeLinecap="round" /><path d={arc(r * 0.72, 0.55, 0.72)} stroke="#ff9d7a" strokeWidth={r * 0.09} strokeLinecap="round" fill="none" /></g>;
/** The dish: the slices, golden, and the sauce in its bowl. */
export const Alloco = ({ r = 46, x = 0, y = 0, sauce = true }: { r?: number; x?: number; y?: number; sauce?: boolean }) => (
  <g transform={`translate(${x} ${y})`}><Plate r={r} fill="#fdfcf7" rim={<><circle r={r * 0.93} fill="none" stroke="#1f7a8c" strokeWidth={r * 0.05} /><path d={dots(3, 0, inDisc(1))} /></>} />
    {r > 60 ? <Slices n={36} r={r * 0.7} z={r * 0.2} /> : <Slices n={15} r={r * 0.62} z={r * 0.27} />}
    {sauce && <><Bowl x={r * 0.3} y={-r * 0.28} r={r * 0.34} h={r * 0.1} fill="#1f7a8c" side="#135663" deep="#0d3f49" inside="#a81c0c" /><Red x={r * 0.3} y={-r * 0.28} r={r * 0.27} /></>}
  </g>
);
/** A pan of oil. `hot`: 0 asleep, 1 a few bubbles, 2 it sings, 3 it smokes. */
const Oil = ({ hot = 0, r = 38, level = 0.33, children, turn = 40, x = 0, y = 0 }: { hot?: number; r?: number; level?: number; children?: ReactNode; turn?: number; x?: number; y?: number }) => (
  <Saucepan r={r} turn={turn} x={x} y={y} inside={level > 0.8 ? '#f6d24e' : level > 0.45 ? '#ebbd36' : '#d9a62a'}>
    {level < 0.9 && <path d={moon(r * 0.86, r * (level > 0.45 ? 0.14 : 0.24), 'light')} fill={NIGHT} opacity=".28" />}
    <path d={arc(r * 0.62, 0.02, 0.2) + arc(r * 0.45, 0.06, 0.16)} stroke="#fff0ae" strokeWidth={r * 0.06} strokeLinecap="round" fill="none" />{children}
    {hot > 0 && <Bubbles r={r * 0.66} n={hot === 1 ? 7 : 30} seed={hot + 3} c="#fffbe0" o={0.95} />}{hot === 3 && <Steam s={r / 36} o={0.6} />}
  </Saucepan>
);
const Pieces = ({ n = 6, done = 1, z = 11, r = 20 }: { n?: number; done?: number; z?: number; r?: number }) => <Slices n={n} r={r} z={z} done={done} />;
const Paper = ({ r = 40, children }: { r?: number; children?: ReactNode }) => <><Flat d={loop([[-r, -r * 0.9], [0, -r * 0.94], [r, -r * 0.88], [r * 0.95, 0], [r, r * 0.9], [0, r * 0.95], [-r, r * 0.9], [-r * 0.96, 0]], 9)} turn={-8} h={3} fill="#fdfcf7" side="#cfcddb" lift={0.8}><path d={spots(4, 9, inDisc(r * 0.75), [r * 0.06, r * 0.16], 0.8)} fill="#f3e3a8" /></Flat>{children}</>;
/** A fish on the grill: whole, marked by the bars, shining. */
export const Fish = ({ x = 0, y = 0, turn = 0, s = 1 }: { x?: number; y?: number; turn?: number; s?: number }) => { const d = 'M-46 0Q-34 -17 -8 -17Q18 -16 32 -4L48 -15Q45 0 48 15L32 4Q18 16 -8 17Q-34 17 -46 0Z'; return <At x={x} y={y} turn={turn} s={s}><path d={d} transform="translate(4 6)" fill={NIGHT} opacity=".4" /><path d={d} fill="#6b3a18" /><path d="M-44 -1Q-33 -15.5 -8 -15.500Q17 -14.5 31 -4L46 -13Q43.5 0 45 11L31 3Q17 13 -8 14Q-32 14 -44 -1Z" fill="#b06a2c" /><path d="M-40 -3Q-30 -13 -8 -13Q12 -12 26 -4Q8 -7 -10 -6Q-28 -6 -40 -3Z" fill="#dca052" /><path d="M-24 -14L-14 13M-9 -15L1 14M6 -14L15 11" stroke="#43200c" strokeWidth="3.6" strokeLinecap="round" /><path d={flecks(6, 22, k => [k(-26, 24), k(-9, 9)], [1, 3])} stroke="#6b3a18" strokeWidth="1.4" strokeLinecap="round" /><path d="M-31 -11Q-26 0 -31 11" stroke="#6b3a18" strokeWidth="1.8" fill="none" /><circle cx="-36.5" cy="-3.5" r="2.6" fill="#fdfcf7" /><circle cx="-36.5" cy="-3.5" r="1.3" fill="#241a4d" /></At>; };
const Attieke = ({ r = 24, x = 0, y = 0 }: { r?: number; x?: number; y?: number }) => <g transform={`translate(${x} ${y})`}><Rice r={r} c={['#fbf0c8', '#dcc384', '#f1dd9f']} /></g>;
const Bissap = ({ x = 0, y = 0, r = 26 }: { x?: number; y?: number; r?: number }) => <g transform={`translate(${x} ${y})`}><Glass r={r} inside="#8f1238" /><path d={`M${-r * 0.35} ${-r * 0.1}l${r * 0.34} ${-r * 0.12}l${r * 0.12} ${r * 0.34}l${-r * 0.34} ${r * 0.12}ZM${r * 0.1} ${r * 0.16}l${r * 0.3} ${r * 0.05}l${-r * 0.05} ${r * 0.3}l${-r * 0.3} ${-r * 0.05}Z`} fill="#e58aa8" opacity=".8" /></g>;
const Bill = () => <At turn={-6}><Cast d="M-22 -36H22V36H-22Z" h={3} /><path d="M-22 -36H22V36l-5.5 -4l-5.5 4l-5.5 -4l-5.5 4l-5.5 -4l-5.5 4l-5.5 -4l-5.5 4Z" fill="#fffef8" /><path d="M-15 -26H6M-15 -14H4M-15 -4H8M-15 6H0" stroke="#7a7690" strokeWidth="2.6" strokeLinecap="round" /><path d="M12 -14h4M12 -4h4M12 6h4" stroke="#241a4d" strokeWidth="2.6" strokeLinecap="round" /><path d="M-16 14H16" stroke="#241a4d" strokeWidth="1.4" /><path d="M-15 22H-4M6 22H16" stroke="#d9391f" strokeWidth="4" strokeLinecap="round" /></At>;

export const pics: Pictures = {
  'al-bananes': () => <><Plantain ripe={4} x={23} y={0} turn={4} s={0.98} /><Plantain ripe={3} x={1} y={2} turn={-4} s={0.98} /><Plantain ripe={4} x={-22} y={4} turn={-10} s={0.98} /></>, 'al-huile': () => <Bottle c={['#e3b02c', '#a87a10', '#fbe79a']} label="#fdfcf7" turn={18} />,
  'al-tomates': () => <><Tomato x={-17} y={-13} r={19} /><Tomato x={18} y={-15} r={19} turn={50} /><Tomato x={-14} y={21} r={19} turn={100} /><Tomato x={21} y={18} r={19} turn={160} /></>, 'al-piment': () => <><Chilli x={-6} y={-8} turn={-30} /><Chilli x={8} y={14} turn={12} s={0.9} /></>, 'al-oignon': () => <><Onion kind="red" x={-12} y={-8} /><OnionHalf red x={20} y={18} r={18} /></>,
  'al-vert': () => <Plantain ripe={0} turn={-14} />, 'al-jaune': () => <Plantain ripe={2} turn={-14} />, 'al-taches': () => <Plantain ripe={3} turn={-14} />, 'al-noir': () => <Plantain ripe={4} turn={-14} />,
  'al-1': () => <><Saucepan r={36} turn={128} x={-4} y={-4} inside="#a81c0c"><Red r={29} /></Saucepan><WoodSpoon x={0} y={2} turn={-40} s={0.62} /></>, 'al-2': () => <><Board w={90} hgt={64}><Slices n={7} r={20} x={16} y={-2} z={11} done={0} /><Plantain ripe={3} x={-30} y={4} turn={78} s={0.46} /></Board><Knife x={-4} y={22} turn={-20} s={0.62} /><Aya x={56} y={58} turn={-40} s={0.42} pose="grip" /></>,
  'al-3': () => <Oil r={37} x={-6} y={-6} />, 'al-4': () => <Oil r={37} x={-6} y={-6} hot={2}><Disc r={9} done={0.4} /></Oil>, 'al-5': () => <><Oil r={37} x={-6} y={-6} hot={2}><Pieces done={1} r={19} /></Oil><Skimmer x={14} y={14} turn={-42} s={0.6} /></>, 'al-6': () => <Paper r={41}><Slices n={13} r={27} z={12} /></Paper>,
  'al-minces': () => <Board w={88} hgt={62}><g>{Array.from({ length: 9 }, (_, i) => <Disc key={i} x={-28 + i * 7} y={(i % 2) * 3 - 2} r={8} done={0} />)}</g></Board>, 'al-biais': () => <Board w={88} hgt={62}><Slices n={7} r={21} z={13} done={0} /></Board>, 'al-long': () => <Board w={88} hgt={62}><Flat d="M-32 -4Q0 -20 32 -6Q30 2 24 3Q0 -8 -26 5Q-33 3 -32 -4Z" y={-8} fill="#f8dd86" side="#d7a93f" /><Flat d="M-32 -4Q0 -20 32 -6Q30 2 24 3Q0 -8 -26 5Q-33 3 -32 -4Z" y={14} fill="#f8dd86" side="#d7a93f" /></Board>,
  'al-tiers': () => <><Oil r={35} level={0.33} x={-6} y={-8} /><Tag text="1/3" x={16} y={36} turn={-6} /></>, 'al-moitie': () => <><Oil r={35} level={0.6} x={-6} y={-8} /><Tag text="1/2" x={16} y={36} turn={-6} /></>, 'al-plein': () => <><Oil r={35} level={0.95} x={-6} y={-8} /><Tag text="3/3" x={16} y={36} turn={-6} /></>,
  'al-disque': () => <Disc r={34} done={0} />, 'al-papier': () => <Paper r={40} />, 'al-eau': () => <Bowl r={41} inside="#a9d3ea" />, 'al-casserole': () => <Oil r={36} hot={2} x={-6} y={-6} />,
  'al-sauce': () => <><Bowl r={38} h={11} fill="#1f7a8c" side="#135663" deep="#0d3f49" inside="#a81c0c" /><Red r={30} /></>, 'al-vide': () => <Bowl r={38} h={11} fill="#1f7a8c" side="#135663" deep="#0d3f49" />, 'al-sel': () => <SaltBowl r={30} />, 'al-attieke': () => <><Plate r={42} rim={<circle r={39} fill="none" stroke="#1f7a8c" strokeWidth="2.2" />} /><Attieke r={27} /></>, 'al-bissap': () => <Bissap r={32} />, 'al-verre': () => <Glass r={34} inside="#fdfcf700" />, 'al-addition': () => <Bill />, 'al-poisson': () => <><Plate r={46} rim={<circle r={43} fill="none" stroke="#1f7a8c" strokeWidth="2.2" />} /><Fish s={0.72} turn={-12} /><LimeHalf x={12} y={26} r={8} /></>,
  'al-carte': () => <At turn={5}><Cast d="M-26 -36H26V36H-26Z" h={4} /><path d="M-26 -36H26V36H-26Z" fill="#1f7a8c" /><path d="M-21 -31H21V31H-21Z" fill="#fff8e2" /><path d="M-12 -22H12" stroke="#d9391f" strokeWidth="4.5" strokeLinecap="round" /><path d="M-15 -9H15M-15 0H9M-15 9H15M-15 18H5" stroke="#7a7690" strokeWidth="2.4" strokeLinecap="round" /></At>,
  alloco: () => <Alloco r={44} />, 'alloco-fini': () => <><Plate r={44} rim={<circle r={41} fill="none" stroke="#1f7a8c" strokeWidth="2.2" />} /><Red r={9} x={8} y={-6} /><path d={flecks(4, 12, inDisc(22), [1, 4])} stroke="#dc9438" strokeWidth="2" strokeLinecap="round" /></>, 'al-morceau': () => <Disc r={24} />,
};
export const stages: Pictures = {
  'al-planche': () => <Board w={176} hgt={128} turn={-4}><Plantain ripe={4} x={18} turn={14} s={1.25} /><Plantain ripe={3} x={-28} turn={8} s={1.25} /></Board>, 'al-coupees': () => <Board w={176} hgt={128} turn={-4}><Slices n={16} r={44} x={24} z={15} done={0} /><Knife x={-58} y={30} turn={-8} s={0.95} /></Board>,
  'al-poele': () => <Saucepan r={62} turn={42} x={-12} y={-12} />, 'al-froide': () => <Oil r={62} turn={42} x={-12} y={-12}><Disc r={13} done={0} /></Oil>, 'al-tiede': () => <Oil r={62} turn={42} x={-12} y={-12} hot={1}><Disc r={13} done={0} /></Oil>, 'al-chante': () => <Oil r={62} turn={42} x={-12} y={-12} hot={2}><Disc r={13} done={0.5} /></Oil>, 'al-huilee': () => <Oil r={62} turn={42} x={-12} y={-12} />,
  ...Object.fromEntries([['pales', 0], ['blondes', 0.5], ['dorees', 1]].map(([k, d]) => [`al-${k}`, () => <Oil r={62} turn={42} x={-12} y={-12} hot={2}><Pieces z={16} r={33} done={d as number} /></Oil>])), 'al-brulees': () => <Oil r={62} turn={42} x={-12} y={-12} hot={3}><Pieces z={16} r={33} done={2} /></Oil>,
  'al-egoutte': () => <Paper r={74}><Slices n={16} r={48} z={18} /></Paper>, 'al-servi': () => <><Alloco r={76} /><Chilli x={64} y={58} turn={-20} s={0.8} /></>,
};

export const Opening = () => (
  <>
    <Alloco x={300} y={266} r={146} />
    <Plantain ripe={4} x={54} y={340} turn={16} s={1.9} /><Plantain ripe={3} x={112} y={362} turn={30} s={1.8} />
    <Chilli x={474} y={360} turn={24} s={1.5} /><Tomato x={548} y={390} r={34} /><TomatoCut x={492} y={404} r={24} /><LimeHalf x={562} y={326} r={20} /><Bissap x={454} y={150} r={30} />
    <Aya x={606} y={262} turn={-84} s={1} pose="pinch" /><Gabin x={-10} y={246} turn={70} s={0.9} left pose="pinch" held={<g transform="translate(-6 -82)"><Disc r={17} /></g>} />
    <Fork x={472} y={258} turn={6} s={1.6} />
    <Lou x={436} y={392} turn={-34} s={0.72} />
  </>
);

/* ── The open-air restaurant, at night ────────────────────────────────────── */

const Earth = () => { const k = rnd(7), at = (n: number) => Array.from({ length: n }, () => `M${k(3, 147).toFixed(0)} ${k(3, 102).toFixed(0)}h${k(0, 3).toFixed(1)}`).join(''); return <Tiled id="earth" w={600} h={420} tw={150} th={105} fill="#8f4528"><path d={at(26)} stroke="#a65835" strokeWidth="4" strokeLinecap="round" /><path d={at(22)} stroke="#783620" strokeWidth="3" strokeLinecap="round" /><path d={at(6)} stroke="#cf8a5c" strokeWidth="2.4" strokeLinecap="round" /></Tiled>; };
const Glow = ({ x, y, r }: { x: number; y: number; r: number }) => <g transform={`translate(${x} ${y})`}><circle r={r} fill="#ffc35a" opacity=".17" /><circle r={r * 0.62} fill="#ffd67c" opacity=".2" /></g>;
const Bulbs = ({ pts, seed = 1 }: { pts: [number, number][]; seed?: number }) => <><path d={line(pts)} transform="translate(9 12)" stroke={NIGHT} strokeWidth="1.6" fill="none" opacity=".35" /><path d={line(pts)} stroke="#2b1a3a" strokeWidth="1.8" fill="none" />{pts.map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><circle r="10" fill="#ffe08a" opacity=".32" /><circle r="4.8" fill={['#fff3b8', '#ffd24a', '#ff9d6b', '#9fe0d0'][(i + seed) % 4]} /><circle cx="-1.3" cy="-1.3" r="1.5" fill="#fff" /></g>)}</>;
const Palm = ({ x, y, turn = 0, s = 1 }: { x: number; y: number; turn?: number; s?: number }) => <At x={x} y={y} turn={turn} s={s}>{Array.from({ length: 7 }, (_, i) => <g key={i} transform={`rotate(${i * 27 - 80})`}><path d="M0 0Q42 -20 96 6Q44 8 0 0Z" transform="translate(12 18)" fill={NIGHT} opacity=".28" /><path d="M0 0Q42 -20 96 6Q44 10 0 0Z" fill={i % 2 ? '#2f6b3a' : '#3f8248'} /><path d={Array.from({ length: 9 }, (_, k) => `M${12 + k * 9} ${-3.5 - Math.sin((k + 2) / 3.5) * 5}l5 ${8 + (k % 2)}M${12 + k * 9} ${-3.5 - Math.sin((k + 2) / 3.5) * 5}l8 -5`).join('')} stroke="#1f4a28" strokeWidth="1.6" strokeLinecap="round" /><path d="M2 0Q44 -10 92 5" stroke="#8fc07a" strokeWidth="1.8" fill="none" /></g>)}</At>;
/** The grill: charcoal under the bars, and three fish. */
const Embers = ({ x, y }: { x: number; y: number }) => <At x={x} y={y} turn={-6}><Cast d="M-72 -34H72V34H-72Z" h={14} /><path d="M-72 -34H72V34H-72Z" fill="#2b2a35" /><path d="M-66 -28H66V28H-66Z" fill="#17131f" /><path d={spots(4, 46, k => [k(-60, 60), k(-23, 23)], [3, 7], 0.8)} fill="#4a2018" /><path d={spots(9, 34, k => [k(-60, 60), k(-23, 23)], [2, 5], 0.8)} fill="#e0451c" /><path d={spots(12, 26, k => [k(-58, 58), k(-21, 21)], [1, 2.6], 0.8)} fill="#ffb13d" /><path d={Array.from({ length: 15 }, (_, i) => `M${-63 + i * 9} -30V30`).join('')} stroke="#8f96a8" strokeWidth="1.7" /><path d="M-72 0H72" stroke="#8f96a8" strokeWidth="2" /><Fish x={-40} y={-2} turn={82} s={0.56} /><Fish x={0} y={2} turn={96} s={0.56} /><Fish x={40} y={-1} turn={84} s={0.56} /></At>;
const TWO: [string, string, string] = ['#1f7a8c', '#135663', '#f7c92f'], RED: [string, string, string] = ['#d9391f', '#9c2210', '#f7c92f'];
export const Scene = () => (
  <>
    <Earth /><Glow x={150} y={250} r={150} /><Glow x={452} y={150} r={165} /><Glow x={384} y={350} r={104} />
    <Chair x={78} y={222} turn={-62} /><Chair x={222} y={200} turn={62} c={['#e8483c', '#a82a20', '#c93a2f']} /><Chair x={150} y={326} turn={180} />
    <RoundTable x={150} y={246} r={54} c={TWO}><Alloco r={21} x={-16} y={-12} /><g transform="translate(17 13)"><Plate r={18} /><Fish s={0.32} turn={-20} /></g><Bissap x={22} y={-26} r={8} /><Bissap x={-26} y={26} r={8} /><Bissap x={-6} y={33} r={8} /></RoundTable>
    <Person x={82} y={220} turn={-72} hair="black" style="braids" skin="dark" wear={COAT.yellow} left={[-12, 40]} right={[14, 34]} s={1.06} /><Person x={222} y={206} turn={68} hair="black" style="short" skin="brown" wear={COAT.cream} left={[-14, 34]} right={[12, 40]} s={1.06} /><Person x={150} y={322} turn={180} hair="black" style="afro" skin="dark" wear={COAT.red} left={[-16, 36]} right={[16, 34]} s={1.06} />
    <Embers x={136} y={78} /><Person x={232} y={62} turn={74} hair="black" skin="dark" wear={COAT.sky} hat={<Cap c={['#fdfcf7', '#c9c6d6', '#ffffff']} />} left={[-16, 38]} right={[16, 44]} s={1.08} />
    <g opacity=".55"><Steam x={150} y={44} s={1.7} /></g>
    <Cast d="M372 58H596V122H372Z" h={16} /><Rect x={372} y={58} w={230} h={64} fill="#8a5a2a" /><Rect x={372} y={58} w={230} h={58} fill="#b57d42" /><path d="M372 76H602M372 96H602" stroke="#8a5a2a" strokeWidth="1.6" />
    <Oil r={25} hot={2} x={414} y={88} turn={-120}><Pieces n={7} r={13} z={7} /></Oil><g transform="translate(470 88)"><Paper r={21}><Slices n={9} r={13} z={7} /></Paper></g><Plantain ripe={3} x={516} y={88} turn={-6} s={0.5} /><Plantain ripe={4} x={530} y={88} turn={2} s={0.5} /><Plantain ripe={3} x={545} y={88} turn={8} s={0.5} /><Tomato x={574} y={76} r={9} /><Tomato x={584} y={96} r={9} />
    <Person x={440} y={36} hair="black" skin="dark" wear={COAT.teal} hat={<Wrap />} left={[-24, 40]} right={[28, 44]} s={1.16} />
    <Chair x={378} y={236} turn={-88} c={['#e8483c', '#a82a20', '#c93a2f']} /><Chair x={528} y={246} turn={92} /><RoundTable x={452} y={244} r={48} c={RED}><g transform="translate(-14 -8)"><Plate r={19} /><Attieke r={12} /></g><Alloco r={18} x={18} y={13} /><Bissap x={20} y={-22} r={8} /><Bissap x={-20} y={24} r={8} /></RoundTable>
    <Person x={384} y={238} turn={-88} hair="black" style="bun" skin="brown" wear={COAT.violet} left={[-12, 40]} right={[16, 32]} s={1.06} /><Person x={524} y={248} turn={92} hair="grey" style="bald" skin="dark" wear={COAT.green} left={[-16, 32]} right={[12, 40]} s={1.06} />
    <Person x={350} y={368} turn={-122} hair="black" style="curly" skin="dark" wear={COAT.orange} left={[-30, 12]} right={[30, 16]} s={1.08} /><Person x={398} y={336} turn={58} hair="black" style="long" skin="dark" wear={COAT.pink} left={[-30, 16]} right={[30, 12]} s={1.08} />
    <Stool x={318} y={284} r={14} c={['#f7c92f', '#c48c10', '#ffe99a']} /><Stool x={330} y={176} r={14} c={['#f7c92f', '#c48c10', '#ffe99a']} />
    <Palm x={602} y={420} turn={-108} s={1.15} /><Palm x={-6} y={424} turn={-22} s={1} />
    <Bulbs pts={[[4, 142], [58, 158], [116, 164], [176, 160], [236, 148], [296, 136], [352, 144], [410, 158], [470, 164], [532, 156], [596, 138]]} /><Bulbs seed={2} pts={[[196, 416], [240, 398], [296, 388], [352, 392], [404, 408]]} />
  </>
);

/** In front of her pan, at night; Gabin is on her telephone. */
export const Talk = () => (
  <>
    <Wall c="#2b2560" d="#201b49" low={118} c2="#1f7a8c" /><path d="M-40 118H340" stroke="#0f4a56" strokeWidth="4" /><path d="M-40 132H340M-40 150H340" stroke="#135663" strokeWidth="2" /><path d="M24 34l1.5 4l4 1.500l-4 1.500l-1.5 4l-1.5 -4l-4 -1.500l4 -1.500ZM70 70l1.2 3l3 1.200l-3 1.200l-1.2 3l-1.2 -3l-3 -1.200l3 -1.200Z" fill="#fdf4d2" /><circle cx="42" cy="66" r="13" fill="#fdf4d2" /><circle cx="47" cy="62" r="11" fill="#2b2560" />
    <path d="M206 -10Q220 40 262 38Q226 48 208 30Q214 60 240 74Q208 66 200 34Q194 62 172 72Q186 50 190 30Q172 44 146 36Q184 30 194 -10Z" fill="#2f6b3a" transform="translate(-130 -34) scale(1.1)" />
    <Guest x={136} y={78} s={1.12} who="aya" mood="laugh" lean={-4} />
    <path d="M-10 14Q60 38 130 22T320 20" stroke="#120e30" strokeWidth="2" fill="none" />{[[14, 21], [56, 28], [98, 27], [172, 17], [214, 14], [262, 17]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><circle cy="6" r="15" fill="#ffd67c" opacity=".2" /><path d="M-2.5 -2H2.500V2H-2.500Z" fill="#120e30" /><circle cy="7" r="5.5" fill={['#fff3b8', '#ffd24a', '#ff9d6b', '#9fe0d0'][i % 4]} /></g>)}
    <Front y={150} c={['#c8743a', '#8f4a1c', '#f0a97a']} />
    <path d="M52 134H118L112 158H58Z" fill="#2b2a35" /><path d="M48 132H122" stroke="#5a5866" strokeWidth="4.5" strokeLinecap="round" /><path d="M120 134l34 -6" stroke="#2b2a35" strokeWidth="6" strokeLinecap="round" /><path d="M60 131Q66 122 74 128Q80 118 88 127Q96 119 102 128Q110 123 112 131Z" fill="#dc9438" /><path d="M66 128q5 -3 8 0M82 126q5 -3 8 0M98 128q4 -3 7 0" stroke="#fbe08a" strokeWidth="2" fill="none" strokeLinecap="round" /><path d="M72 114q-5 -6 0 -11t0 -10M94 114q-5 -6 0 -11t0 -10" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" fill="none" opacity=".6" />
    <path d="M170 146Q182 132 204 134Q214 135 216 141Q198 140 186 150Q174 154 170 146Z" fill="#f0c22c" /><path d="M178 143Q188 136 202 137M190 145q3 -2 6 -3" stroke="#3a2412" strokeWidth="2.6" strokeLinecap="round" fill="none" /><BottleF x={24} y={150} s={0.95} c={['#8f1238', '#e58aa8']} />
    <Screen who="gabin" x={250} y={96} />
  </>
);

/** The table of the guests. `state`: what they have been given, letter by letter. */
export const Table: TableArt = ({ state }) => {
  const has = (k: string) => state.includes(k);
  return <>
    <g transform="translate(150 92)"><Alloco r={42} /></g><g transform="translate(66 70)"><Plate r={30} rim={<circle r="28" fill="none" stroke="#1f7a8c" strokeWidth="1.6" />} /><Fish s={0.46} turn={-18} /></g><g transform="translate(236 72)"><Plate r={30} rim={<circle r="28" fill="none" stroke="#1f7a8c" strokeWidth="1.6" />} />{has('a') && <Attieke r={18} />}</g>
    {has('s') && <SaltBowl x={106} y={40} r={12} />}{has('r') && <g transform="translate(196 38)"><Bowl r={14} h={6} fill="#1f7a8c" side="#135663" inside="#a81c0c" /><Red r={11} /></g>}{has('b') && <Bissap x={204} y={132} r={13} />}{has('v') && [[92, 138], [112, 154], [134, 160]].map(([x, y]) => <Glass key={x} x={x} y={y} r={10} inside="#bfe0f2" />)}{has('l') && <g transform="translate(264 136) scale(.62)"><Bill /></g>}
    <Hand skin="dark" sleeve={COAT.yellow.slice(0, 2) as [string, string]} x={-2} y={60} turn={84} s={0.5} pose="pinch" /><Hand skin="brown" sleeve={COAT.violet.slice(0, 2) as [string, string]} x={304} y={74} turn={-86} s={0.5} left /><Hand skin="dark" sleeve={COAT.orange.slice(0, 2) as [string, string]} x={150} y={-4} turn={178} s={0.5} pose="pinch" />
  </>;
};
