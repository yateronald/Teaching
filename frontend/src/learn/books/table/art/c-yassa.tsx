// Chapter 4, the yassa: chicken and onions shining with lime, a night in the fridge, and one big dish
// that everybody shares, in Dakar, sitting around it on the mat.
import type { ReactNode } from 'react';
import { On, Tiled, type Pictures } from './bits';
import { Fish } from './c-alloco';
import { Mat } from './cloth';
import { Gabin, Lou } from './crepes';
import { Aubergine, Bay, Beads, Cabbage, Carrot, Chilli, Clove, Garlic, Lime, LimeHalf, OLIVE, Onion, Rice, Slivers } from './garden';
import { Hand, type HandProps } from './hand';
import { At, Bowl, CastRound, DARK, Knife, NIGHT, Plate } from './kit';
import type { TableArt } from './large';
import { arc, blob, flecks, inDisc, line, loop, rnd, spots } from './pen';
import { COAT, Person, Wrap } from './people';
import { Bubbles, Cocotte, Steam, TeaGlass, Teapot, Tray, WoodSpoon } from './pots';
import { Front, Guest, Rect, Screen, Sea, Wall } from './rooms';
import { Bag, Crumbs, Glass, Spoon, Tag, Timer } from './things';

/** Ousmane: the wide blue sleeve of a boubou, with its embroidery. */
export const Ousmane = (p: HandProps) => <Hand skin="dark" sleeve={['#2f6fc4', '#1d4f96']} knit={<path d="M-12 30q4 4 8 0t8 0t8 0M-12 36q4 4 8 0t8 0t8 0" stroke="#fbe7a0" strokeWidth="2" fill="none" strokeLinecap="round" />} {...p} />;

type Done = 'raw' | 'pale' | 'gold' | 'burnt';
const SKINS: Record<Done, string[]> = { raw: ['#f4bda9', '#d98d78', '#ffe3d6', '#e8a591'], pale: ['#eab778', '#b97a3a', '#ffe0a8', '#d8994f'], gold: ['#cf7f2c', '#8a4312', '#f8c06a', '#a9581a'], burnt: ['#5b3118', '#2a130a', '#8f5a30', '#3d1f0f'] };
interface Bit { x?: number; y?: number; turn?: number; s?: number; done?: Done; sauced?: boolean }
/** A leg of chicken: the plump part, the bone. */
export const Leg = ({ x = 0, y = 0, turn = 0, s = 1, done = 'gold', sauced }: Bit) => {
  const c = SKINS[done], body = loop([[-27, -2], [-22, -15], [-7, -19], [9, -13], [21, -5.5], [28, -4], [28, 4.5], [20, 6], [8, 13], [-8, 18], [-22, 13]]), k = turn * Math.PI / 180, cast = `translate(${(5 * Math.cos(k) + 6 * Math.sin(k)).toFixed(1)} ${(-5 * Math.sin(k) + 6 * Math.cos(k)).toFixed(1)})`;
  const bone = 'M22 -3.500L36 -3.500Q38 -9 43 -7.500Q47 -5 44 -.5Q48 3 44.5 7Q39 9 36.5 4L22 4.500Z';
  return <At x={x} y={y} turn={turn} s={s}><path d={body + bone} transform={cast} fill={NIGHT} opacity={DARK} /><path d={bone} fill="#e6d6b0" /><path d="M23 -2.500L37 -2.500Q39 -7.5 42.5 -6.500Q45 -4.5 42.5 -1Z" fill="#fbf4de" /><path d={body} fill={c[1]} /><path d={loop([[-26, -3], [-21, -14.5], [-7, -18], [9, -12.5], [21, -5.5], [27, -4], [26, 2], [18, 3.5], [6, 9], [-8, 13], [-21, 9]])} fill={c[0]} /><path d={spots(4, 11, inDisc(14, -6, -2), [1.5, 4], 0.7)} fill={c[3]} opacity=".7" /><path d={flecks(7, 30, inDisc(17, -4, 0), [0.5, 3])} stroke={c[1]} strokeWidth="1.2" strokeLinecap="round" opacity=".8" /><path d={line([[-20, -9], [-10, -14.5], [4, -11.5]])} stroke={c[2]} strokeWidth="3.6" strokeLinecap="round" fill="none" />{sauced && <><path d="M-24 4q6 -9 14 -4t16 -5t14 2" stroke="#e9c266" strokeWidth="3" strokeLinecap="round" fill="none" /><path d="M-6 -16q2 8 -4 14t0 14" stroke="#f2d78a" strokeWidth="2.6" strokeLinecap="round" fill="none" /></>}</At>;
};
/** A thigh, or a breast: rounder. */
export const Thigh = ({ x = 0, y = 0, turn = 0, s = 1, done = 'gold', sauced }: Bit) => { const c = SKINS[done], d = loop([[-22, -7], [-9, -18], [10, -17], [23, -6], [22, 9], [8, 18], [-11, 17], [-23, 7]]), k = turn * Math.PI / 180; return <At x={x} y={y} turn={turn} s={s}><path d={d} transform={`translate(${(5 * Math.cos(k) + 6 * Math.sin(k)).toFixed(1)} ${(-5 * Math.sin(k) + 6 * Math.cos(k)).toFixed(1)})`} fill={NIGHT} opacity={DARK} /><path d={d} fill={c[1]} /><path d={d} transform="translate(-1.3 -2) scale(.94)" fill={c[0]} /><path d={spots(9, 12, inDisc(15), [1.5, 4.5], 0.7)} fill={c[3]} opacity=".7" /><path d={flecks(5, 32, inDisc(18), [0.5, 3])} stroke={c[1]} strokeWidth="1.2" strokeLinecap="round" opacity=".8" /><path d="M-14 -8Q-6 -14 6 -13" stroke={c[2]} strokeWidth="3.6" strokeLinecap="round" fill="none" />{sauced && <path d="M-16 6q8 -9 16 -3t14 -7M-2 -14q6 8 0 16" stroke="#efd07a" strokeWidth="2.8" strokeLinecap="round" fill="none" />}</At>; };
const Pieces = ({ done, s = 1, sauced }: { done?: Done; s?: number; sauced?: boolean }) => <g transform={`scale(${s})`}><Thigh x={-20} y={16} turn={30} done={done} sauced={sauced} /><Leg x={-12} y={-18} turn={-24} done={done} sauced={sauced} /><Leg x={12} y={22} turn={150} done={done} sauced={sauced} /><Thigh x={26} y={-6} turn={-50} done={done} sauced={sauced} s={0.9} /></g>;
/** The onions: soft, golden, shining with lime. */
const Onions = ({ r, n, x = 0, y = 0, seed = 3, done = 0.42, w }: { r: number; n: number; x?: number; y?: number; seed?: number; done?: number; w?: number }) => <g transform={`translate(${x} ${y})`}><path d={blob(seed, r, { wob: 0.08, n: 14 })} fill="#c98a24" opacity=".85" /><path d={blob(seed + 2, r * 0.92, { wob: 0.08, n: 14 })} fill="#e4b044" /><Slivers r={r * 0.92} n={n} seed={seed} done={done} w={w ?? r * 0.09} /><path d={flecks(seed + 4, Math.round(n * 0.7), inDisc(r * 0.8), [0, r * 0.05])} stroke="#fffbe0" strokeWidth={r * 0.045} strokeLinecap="round" /></g>;
/** The big dish: rice to the edge, onions, chicken, lime, olives. `eaten`: how much of the edge in front of each guest has gone. */
export const Dish = ({ r = 100, x = 0, y = 0, eaten = 0 }: { r?: number; x?: number; y?: number; eaten?: number }) => {
  const z = r / 100, k = rnd(5);
  return <g transform={`translate(${x} ${y})`}><Plate r={r} h={r * 0.08} well={0.9} fill="#fdfcf7" deep="#ece9df" rim={<><circle r={r * 0.965} fill="none" stroke="#1f8a5a" strokeWidth={r * 0.035} /><circle r={r * 0.925} fill="none" stroke="#c9305a" strokeWidth={r * 0.014} /></>} />
    <path d={blob(6, r * 0.84, { wob: 0.025, n: 18 })} fill="#d9c790" /><Rice r={r * 0.82} dens={r > 60 ? 1.1 : 0.8} c={['#fffaea', '#dccb9a', '#f2e4bd']} />
    {eaten > 0 && [0.62, 1.55, 2.6, 3.7, 5.2].slice(0, eaten).map((a, i) => <path key={i} d={blob(i + 3, r * 0.15, { x: Math.cos(a) * r * 0.76, y: Math.sin(a) * r * 0.76, wob: 0.16, n: 9 })} fill="#ece9df" stroke="#dccb9a" strokeWidth={r * 0.02} />)}
    <Onions r={r * 0.52} n={r > 60 ? 110 : 44} w={r * 0.036} />
    <g transform={`scale(${z})`}><Leg x={-24} y={-22} turn={-150} s={0.92} sauced /><Leg x={26} y={-20} turn={-34} s={0.92} sauced /><Thigh x={0} y={24} turn={10} sauced /><Leg x={-30} y={20} turn={140} s={0.84} sauced /><Thigh x={33} y={18} turn={70} s={0.86} sauced /></g>
    <Slivers r={r * 0.4} n={r > 60 ? 34 : 14} seed={8} done={0.36} w={r * 0.034} />
    {[[-0.62, -0.32], [0.62, 0.34], [0.1, -0.64]].map(([a, b], i) => <LimeHalf key={i} x={a * r} y={b * r} r={r * 0.095} turn={i * 40} />)}<Beads n={9} r={r * 0.034} c={OLIVE} at={inDisc(r * 0.56)} seed={9} />
    <path d={Array.from({ length: 10 }, () => { const [a, b] = inDisc(r * 0.5)(k); return `M${a.toFixed(1)} ${b.toFixed(1)}h${(r * 0.03).toFixed(1)}`; }).join('')} stroke="#d9391f" strokeWidth={r * 0.025} strokeLinecap="round" />
  </g>;
};
const JUICE = '#e8d98a';
const Marinade = ({ r = 40, full = true }: { r?: number; full?: boolean }) => <Bowl r={r} h={r * 0.34} fill="#2f6fc4" side="#1d4f96" deep="#153a70" inside={JUICE}><Slivers r={r * 0.66} n={26} seed={5} w={r * 0.08} />{full && <Pieces done="raw" s={r / 66} />}<path d={flecks(4, 22, inDisc(r * 0.7), [0, 1])} stroke="#c9971c" strokeWidth={r * 0.05} strokeLinecap="round" /><Bay x={r * 0.34} y={-r * 0.36} turn={30} s={r / 70} /></Bowl>;
const Pot = ({ r = 38, x = 0, y = 0, what, children }: { r?: number; x?: number; y?: number; what?: 'chicken' | 'pale' | 'burnt' | 'raw' | 'onions' | 'stew'; children?: ReactNode }) => <Cocotte r={r} x={x} y={y} turn={90} c={['#d9391f', '#9c2210', '#f28a74']} inside={what === 'stew' ? '#d9a23a' : undefined}>{what === 'onions' && <Onions r={r * 0.68} n={44} done={0.42} />}{what === 'stew' && <><Onions r={r * 0.66} n={40} done={0.46} /><Pieces done="gold" s={r / 74} sauced /><Bubbles r={r * 0.6} n={12} c="#fff3c0" o={0.8} /></>}{what && what !== 'onions' && what !== 'stew' && <Pieces done={what === 'chicken' ? 'gold' : what} s={r / 66} />}{children}</Cocotte>;
/** The pot with its lid on. */
const Lid = ({ r = 38, x = 0, y = 0 }: { r?: number; x?: number; y?: number }) => <><Cocotte r={r} x={x} y={y} turn={90} c={['#d9391f', '#9c2210', '#f28a74']} /><g transform={`translate(${x} ${y})`}><circle r={r * 0.95} fill="#9c2210" /><circle cx={-r * 0.02} cy={-r * 0.02} r={r * 0.92} fill="#d9391f" /><path d={arc(r * 0.76, 0.53, 0.76)} stroke="#f28a74" strokeWidth={r * 0.08} strokeLinecap="round" fill="none" /><circle r={r * 0.6} fill="none" stroke="#9c2210" strokeWidth={r * 0.03} /><circle cx="3" cy="3.5" r={r * 0.19} fill={NIGHT} opacity=".4" /><circle r={r * 0.19} fill="#2b2a35" /><path d={arc(r * 0.12, 0.55, 0.75)} stroke="#8c8a99" strokeWidth={r * 0.05} strokeLinecap="round" fill="none" /></g></>;
const Mustard = () => <><CastRound r={30} h={13} /><circle r="30" fill="#9fc0cf" /><circle r="28.5" fill="#e8f1f5" /><circle r="25" fill="#a8740f" /><circle r="24" fill="#e0a72a" /><path d={blob(4, 17, { wob: 0.1 })} fill="#efc04c" /><path d={flecks(5, 46, inDisc(21), [0, 1])} stroke="#8f5c0c" strokeWidth="1.8" strokeLinecap="round" /><path d={arc(19, 0.54, 0.74)} stroke="#fff0bd" strokeWidth="2.6" strokeLinecap="round" fill="none" /></>;
const Cut = ({ juice }: { juice: string }) => <><Plate r={44} rim={<circle r="41" fill="none" stroke="#1f8a5a" strokeWidth="2.4" />} /><path d={blob(5, 23, { y: 9, ry: 16, wob: 0.12 })} fill={juice} opacity=".9" /><path d={arc(15, 0.05, 0.3, 0, 9)} stroke="#fff" strokeWidth="1.8" strokeLinecap="round" fill="none" opacity=".8" /><Leg y={-4} turn={-12} /><path d="M-10 -14L-4 6" stroke={juice === '#f0dc9a' ? '#fff3d8' : '#e2788a'} strokeWidth="6" strokeLinecap="round" /><Knife x={26} y={30} turn={-64} s={0.5} /></>;
const Sandals = ({ x = 0, y = 0, turn = 0, s = 1, c = ['#c98f4a', '#8f5926'] }: { x?: number; y?: number; turn?: number; s?: number; c?: string[] }) => <At x={x} y={y} turn={turn} s={s}>{[-9, 9].map((a, i) => <g key={a} transform={`translate(${a} ${i * 5}) rotate(${a / 2})`}><path d="M-6 -17Q0 -23 6.5 -16Q8 -4 5.5 14Q0 20 -5.5 14Q-8 -4 -6 -17Z" transform="translate(3 4)" fill={NIGHT} opacity={DARK} /><path d="M-6 -17Q0 -23 6.5 -16Q8 -4 5.5 14Q0 20 -5.5 14Q-8 -4 -6 -17Z" fill={c[1]} /><path d="M-5 -16Q0 -21 5.5 -15Q7 -4 4.5 13Q0 18 -4.5 13Q-7 -4 -5 -16Z" fill={c[0]} /><path d="M-6 -4Q0 -12 6 -4M0 -14V-8" stroke="#2b2a35" strokeWidth="2.8" fill="none" strokeLinecap="round" /></g>)}</At>;
const Tea = ({ x = 0, y = 0, s = 1 }: { x?: number; y?: number; s?: number }) => <At x={x} y={y} s={s}><Tray r={42} /><Teapot x={-6} y={-6} s={0.66} turn={30} c={['#4f8fc4', '#2b5f8f', '#a8d0ee']} /><TeaGlass x={20} y={14} r={8.5} /><TeaGlass x={2} y={26} r={8.5} /><TeaGlass x={24} y={-8} r={8.5} /></At>;

export const pics: Pictures = {
  'ya-poulet': () => <Pieces done="raw" s={0.98} />, 'ya-oignons': () => <g transform="scale(.8)"><Onion x={-26} y={-20} turn={-20} /><Onion x={22} y={-24} turn={16} /><Onion x={0} y={4} turn={150} s={0.9} /><Onion x={-28} y={26} turn={60} s={0.9} /><Onion x={28} y={26} turn={-70} s={0.9} /></g>, 'ya-citrons': () => <><Lime x={-20} y={-16} turn={-20} /><Lime x={20} y={-14} turn={30} /><Lime x={-14} y={20} turn={60} /><LimeHalf x={22} y={20} r={17} /></>,
  'ya-moutarde': () => <Mustard />, 'ya-riz': () => <Bag><g><Rice r={24} /></g></Bag>, 'ya-piment': () => <><Chilli x={0} y={0} turn={-24} s={1.15} /></>,
  'ya-1': () => <><Bowl r={36} x={-6} y={8} fill="#2f6fc4" side="#1d4f96" deep="#153a70" inside={JUICE}><path d={flecks(4, 26, inDisc(24), [0, 2])} stroke="#c9971c" strokeWidth="2" strokeLinecap="round" /></Bowl><LimeHalf x={24} y={-26} r={13} /><Ousmane x={56} y={-40} turn={-120} s={0.44} pose="grip" /><Clove x={-38} y={-34} s={0.7} /></>,
  'ya-2': () => <><Marinade r={39} /><Tag text="une nuit" x={14} y={37} turn={-5} /></>, 'ya-3': () => <><Pot what="chicken" r={37} /></>, 'ya-4': () => <><Pot what="onions" r={37}><WoodSpoon x={5} y={2} turn={-44} s={0.6} h={7} /></Pot></>, 'ya-5': () => <><Lid r={37} x={-4} /><Tag text="40 min" x={16} y={38} turn={-6} /></>, 'ya-6': () => <Dish r={45} />,
  'k-1': () => <On text="1 kg" s={0.34}><g>{[[-30, -20], [4, -34], [32, -10], [-28, 18], [4, 4], [26, 28], [-6, 34]].map(([x, y], i) => <Onion key={i} x={x} y={y} turn={i * 50} />)}</g></On>, 'k-100': () => <On text="100 g"><Onion /></On>, 'k-500': () => <On text="500 g" s={0.4}><Onion x={-22} y={-16} turn={-20} /><Onion x={24} y={-14} turn={20} /><Onion x={0} y={24} turn={160} /></On>,
  'ya-citron': () => <Lime s={1.4} />, 'ya-cuiller': () => <Spoon x={-10} y={-12} turn={-44} s={1.15} full="#e0a72a" />, 'ya-nuit': () => <Timer text="12 h" of={1} s={1.3} />, 'ya-minutes': () => <Timer text="12 min" of={0.2} s={1.3} />, 'ya-heure': () => <Timer text="1 h" of={0.5} s={1.3} />,
  'ya-couvert': () => <><Lid r={36} x={-4} y={-2} /><Tag text="40 min" x={16} y={38} turn={-6} /></>, 'ya-ouvert': () => <><Pot what="stew" r={36} x={-4} y={-2} /><Tag text="40 min" x={16} y={38} turn={-6} /></>, 'ya-court': () => <><Lid r={36} x={-4} y={-2} /><Tag text="4 min" x={16} y={38} turn={-6} /></>,
  'jus-clair': () => <Cut juice="#f0dc9a" />, 'jus-rose': () => <Cut juice="#ee9aa6" />, 'jus-rouge': () => <Cut juice="#c22a35" />,
  'ya-plat': () => <Dish r={45} />, 'ya-plat-fini': () => <><Plate r={45} well={0.9} deep="#ece9df" rim={<><circle r="43.4" fill="none" stroke="#1f8a5a" strokeWidth="2.2" /></>} /><path d={flecks(6, 26, inDisc(34), [0, 2.5])} stroke="#dccb9a" strokeWidth="2" strokeLinecap="round" /><Beads n={2} r={2} c={OLIVE} at={inDisc(20)} seed={4} /><Spoon x={6} y={0} turn={-40} s={0.8} /></>,
  'ya-thieb': () => <><Plate r={46} well={0.9} deep="#ece9df" rim={<circle r="44.4" fill="none" stroke="#1f8a5a" strokeWidth="2.2" />} /><path d={blob(6, 38, { wob: 0.03, n: 16 })} fill="#b4441c" /><Rice r={37} c={['#ef8a4c', '#b4441c', '#d9652c']} /><Fish x={0} y={-4} s={0.62} turn={-10} /><Carrot x={-20} y={16} s={0.42} turn={70} leaves={false} /><Aubergine x={20} y={18} s={0.36} turn={-50} /><Cabbage x={4} y={-24} r={9} /><LimeHalf x={26} y={-16} r={6} /></>,
  'ya-the': () => <Tea s={1.06} />, 'ya-sandales': () => <Sandals s={1.7} />, 'ya-ail': () => <Garlic s={1.1} />, 'ya-pilon': () => <Leg s={1.05} turn={-24} />, 'ya-saladier': () => <Marinade r={40} />,
};
export const stages: Pictures = {
  'ya-bol0': () => <><Bowl r={64} fill="#2f6fc4" side="#1d4f96" deep="#153a70" /><LimeHalf x={76} y={-52} r={16} /></>, 'ya-bol1': () => <Bowl r={64} fill="#2f6fc4" side="#1d4f96" deep="#153a70" inside={JUICE}><path d={arc(40, 0.04, 0.2)} stroke="#fffbe0" strokeWidth="4" strokeLinecap="round" fill="none" /></Bowl>, 'ya-bol2': () => <Marinade r={64} full={false} />, 'ya-bol3': () => <><Marinade r={64} full={false} /><Chilli x={8} y={-10} turn={60} s={0.7} /></>, 'ya-bol4': () => <Marinade r={64} />,
  'ya-frigo': () => <><path d="M-92 -84H92V84H-92Z" fill="#1d2c55" /><path d="M-92 -84H92V84H-92Z" transform="scale(.94)" fill="#27396b" /><path d="M58 -66a13 13 0 1 0 12 18a11 11 0 0 1 -12 -18Z" fill="#fdf4d2" /><path d="M-70 -58h0M-52 60h0M74 40h0M20 -72h0M-78 8h0" stroke="#fdf4d2" strokeWidth="4" strokeLinecap="round" /><Marinade r={58} /></>,
  ...Object.fromEntries((['raw', 'pale', 'chicken', 'burnt', 'onions', 'stew'] as const).map(w => [`ya-p-${w}`, () => <Pot what={w} r={64}>{w === 'burnt' ? <Steam s={1.6} o={0.6} /> : null}</Pot>])), 'ya-p-lid': () => <Lid r={64} />,
  'ya-servi': () => <><Dish r={80} /></>,
};

export const Opening = () => (
  <>
    <Dish x={300} y={268} r={150} />
    <Ousmane x={612} y={232} turn={-78} s={1.04} pose="grip" held={<g transform="translate(-4 -64) rotate(18)"><Spoon s={1.1} full="#f3e4b4" /></g>} /><Gabin x={-8} y={262} turn={74} s={0.92} left pose="pinch" />
    <Lime x={86} y={382} turn={20} s={1.4} /><LimeHalf x={44} y={352} r={24} turn={20} /><Garlic x={520} y={382} s={1.25} turn={14} /><Chilli x={566} y={344} turn={30} s={1.3} /><Onion x={492} y={424} s={1.25} turn={-60} /><Bay x={134} y={408} turn={-30} s={1.4} />
    <g transform="translate(260 150)"><Steam s={2} o={0.55} /></g>
    <Lou x={434} y={392} turn={-32} s={0.72} />
  </>
);

/* ── One dish for everybody ────────────────────────────────────────────────── */

const Floor = () => <Tiled id="sand" w={600} h={420} tw={60} th={60} fill="#b9552f"><path d="M1.5 1.500H58.500V58.500H1.500Z" fill="#cf6f43" /><path d="M8 14h9M30 40h14M40 9h6M12 48h5M22 26h4" stroke="#e08a5c" strokeWidth="2" strokeLinecap="round" /><path d="M34 22h8M9 33h10M47 50h5" stroke="#b9552f" strokeWidth="2" strokeLinecap="round" /></Tiled>;
export const Scene = () => (
  <>
    <Floor /><path d="M34 22H578V408H34Z" fill={NIGHT} opacity=".25" /><g transform="translate(26 14)"><Mat w={544} h={386} s={1.1} /></g>{[26, 570].map(x => <path key={x} d={Array.from({ length: 48 }, (_, i) => `M${x} ${18 + i * 8}h${x < 100 ? -9 : 9}`).join('')} stroke="#d5a853" strokeWidth="2.6" strokeLinecap="round" />)}
    <Dish x={300} y={210} r={104} eaten={5} />
    <Person x={196} y={38} turn={-32} s={1.75} hair="black" skin="dark" wear={['#2f6fc4', '#1d4f96', '#8ab4ea']} hat={<><circle r="16" fill="#cfc6ae" /><circle cx="-.6" cy="-.6" r="15" fill="#fbf6e6" /><circle r="10.5" fill="none" stroke="#2f6fc4" strokeWidth="2" strokeDasharray="3 2.4" /><circle r="4.5" fill="none" stroke="#2f6fc4" strokeWidth="1.6" /></>} left={[-14, 34]} right={[6, 62]} />
    <Person x={404} y={36} turn={33} s={1.7} skin="dark" wear={COAT.yellow} hat={<Wrap c={['#d9391f', '#9c2210', '#f7c22f']} />} left={[-4, 62]} right={[18, 32]} />
    <Person x={86} y={222} turn={-92} s={1.62} hair="black" style="braids" skin="dark" wear={COAT.pink} left={[-14, 34]} right={[8, 62]} />
    <Person x={514} y={214} turn={88} s={1.72} hair="brown" style="curly" skin="rosy" wear={COAT.green} left={[-6, 58]} right={[16, 34]} />
    <Person x={204} y={392} turn={-150} s={1.6} hair="black" style="short" skin="dark" wear={COAT.teal} left={[-14, 36]} right={[4, 60]} />
    <g transform="translate(402 376)"><path d={blob(4, 38, { wob: 0.05, n: 12 })} transform="translate(6 7)" fill={NIGHT} opacity={DARK} /><path d={blob(4, 38, { wob: 0.05, n: 12 })} fill="#7a3b66" /><path d={blob(4, 36, { wob: 0.05, n: 12, x: -1, y: -1 })} fill="#a2558a" /><path d={arc(25, 0.02, 0.98) + arc(14, 0.02, 0.98)} stroke="#f2c25f" strokeWidth="2.4" fill="none" strokeDasharray="5 4" /></g><Spoon x={372} y={324} turn={146} s={0.95} />
    <Tea x={540} y={352} s={0.92} /><Sandals x={16} y={96} turn={24} s={0.9} /><Sandals x={14} y={352} turn={-14} s={0.86} c={['#d9391f', '#9c2210']} /><Sandals x={586} y={64} turn={-20} s={0.86} c={['#2f6a4c', '#1d4a33']} /><Glass x={134} y={102} r={13} /><Glass x={474} y={118} r={13} inside="#8f1238" /><Glass x={122} y={318} r={13} inside="#f0c96a" /><Crumbs x={300} y={334} r={20} n={8} c="#fffaea" />
  </>
);

/** Ousmane on his terrace, in front of the sea; Gabin cries over his onions, on the telephone. */
export const Talk = () => (
  <>
    <Wall c="#f4e3c0" d="#e6cf9f" low={128} c2="#2f6fc4" /><g transform="translate(14 14)"><Rect x={-3} y={-3} w={134} h={98} fill="#1d4f96" /><Sea w={128} h={92} sky="#ffe0a3" sea="#3f8fb8" boat="#d9391f" at={0.46} /><circle cx="96" cy="26" r="11" fill="#fff6d8" /><Rect x={62} y={0} w={4} h={92} fill="#1d4f96" /></g>
    <Guest x={156} y={64} s={0.98} who="ousmane" mood="laugh" lean={3} />
    <Front y={152} c={['#e8c57b', '#c49645', '#f6e0a8']} />
    <path d="M40 140Q42 118 72 116Q102 118 104 140Z" fill="#9c2210" /><path d="M36 138H108V146Q108 152 102 160H42Q36 152 36 146Z" fill="#d9391f" /><path d="M42 144H60" stroke="#f28a74" strokeWidth="4" strokeLinecap="round" /><circle cx="72" cy="113" r="5" fill="#2b2a35" /><path d="M58 106q-5 -6 0 -11t0 -9M84 106q-5 -6 0 -11t0 -9" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" fill="none" opacity=".75" />
    <circle cx="186" cy="149" r="8" fill="#7fae3a" /><circle cx="184" cy="147" r="7" fill="#9cc852" /><circle cx="202" cy="151" r="7" fill="#7fae3a" /><circle cx="200.5" cy="149.5" r="6" fill="#9cc852" />
    <Screen who="gabin" x={250} y={74} /><path d="M241 78q-3 5 0 7q3 -2 0 -7M262 79q-3 5 0 7q3 -2 0 -7" fill="#5aa9dc" />
  </>
);

/** Around the dish. `state`: which places are taken, and what has been eaten. */
export const Table: TableArt = ({ state }) => {
  const n = Number(state) || 0;
  return <>
    <Dish x={150} y={97} r={58} eaten={n > 1 ? 2 : 0} />
    <Person x={150} y={-4} s={1.02} skin="dark" wear={['#2f6fc4', '#1d4f96', '#8ab4ea']} hat={<><circle r="16" fill="#cfc6ae" /><circle cx="-.6" cy="-.6" r="15" fill="#fbf6e6" /><circle r="10.5" fill="none" stroke="#2f6fc4" strokeWidth="2" strokeDasharray="3 2.4" /></>} left={[-16, 38]} right={[10, 44]} />
    <Person x={40} y={92} turn={-90} s={1.02} skin="dark" wear={COAT.yellow} hat={<Wrap c={['#d9391f', '#9c2210', '#f7c22f']} />} left={[-16, 38]} right={[10, 50]} />
    {n > 0 && <Person x={150} y={196} turn={180} s={1.02} hair="brown" style="curly" skin="rosy" wear={COAT.green} left={[-16, 36]} right={[8, 44]} />}{n > 3 && <Person x={68} y={176} turn={-138} s={0.96} hair="black" skin="dark" wear={COAT.teal} left={[-14, 34]} right={[8, 46]} />}
    {n > 2 ? <LimeHalf x={186} y={150} r={8} /> : <Lime x={228} y={52} s={0.62} />}<Sandals x={284} y={164} s={0.62} turn={-12} />{n > 4 ? <Tea x={258} y={104} s={0.72} /> : <Glass x={226} y={136} r={10} />}
  </>;
};
