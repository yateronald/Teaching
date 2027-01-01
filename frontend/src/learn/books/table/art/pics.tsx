// All the small pictures of the book, by name: a box of 100 by 100, around 0,0. A chapter adds its own.
import type { ReactNode } from 'react';
import { CLOTHS, Lemons, Pale } from './cloth';
import * as soupe from './c-soupe';
import * as alloco from './c-alloco';
import * as yassa from './c-yassa';
import * as couscous from './c-couscous';
import * as ratatouille from './c-ratatouille';
import * as colombo from './c-colombo';
import * as gratin from './c-gratin';
import * as gaufres from './c-gaufres';
import * as tourtiere from './c-tourtiere';
import * as fondue from './c-fondue';
import * as tatin from './c-tatin';
import * as office from './c-office';
import { CREPES, STAGES as FIRST } from './crepes';
import { Butter, LemonHalf } from './food';
import { C, CastRound, DARK, Flat, NIGHT, Pan, Plate } from './kit';
import { blob, flecks, inDisc, loop, moon } from './pen';
import { Crumbs, Cheese, Glass, Heap, Jug, Lemon, Loaf, Scale, Slice, SugarBowl, Tag } from './things';
import { Crepe } from './food';
import { Gabin } from './crepes';

/** Thin slices of apple, one over the other, in a ring. */
const Apples = ({ r, n, z, from = 0, to = 2 * Math.PI }: { r: number; n: number; z: number; from?: number; to?: number }) => <>{Array.from({ length: n }, (_, i) => <g key={i} transform={`rotate(${(((from + ((to - from) * i) / (to - from > 6 ? n : n - 1)) * 180) / Math.PI).toFixed(1)}) translate(${r} 0) rotate(14) scale(${z})`}><path d="M-9.5 -1.5Q0 -9 9.5 -1.5Q0 3.6 -9.5 -1.5Z" fill="#c07a26" /><path d="M-8.6 -1.3Q0 -7.2 8.6 -1.3Q0 3 -8.6 -1.3Z" fill={i % 3 ? '#f9dc8c' : '#f5cf74'} /><path d="M-6 -2.6Q0 -5.8 5.5 -2.9" stroke="#fff3c4" strokeWidth="1" strokeLinecap="round" fill="none" /></g>)}</>;
/** An apple tart; `part`: one slice of it. */
const Tart = ({ part }: { part?: boolean }) => {
  const whole = <><circle r="40" fill="#a65a1c" /><circle cx="-1" cy="-1" r="38.5" fill="#e2a350" /><circle r="33.5" fill="#b86f22" /><circle cx=".6" cy=".6" r="32.5" fill="#e9b352" /><Apples r={23.5} n={20} z={1} /><Apples r={9.5} n={10} z={0.82} /><circle r="2.6" fill="#c9822c" /><path d={flecks(3, 40, k => { const t = k(0, 6.3), q = k(35, 39); return [Math.cos(t) * q, Math.sin(t) * q, t + 1.57]; }, [0.5, 3])} stroke="#b86f22" strokeWidth="1.5" strokeLinecap="round" /></>;
  if (!part) return <><CastRound r={40} h={5} />{whole}</>;
  const at = (r: number, a: number) => `${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)}`, H = 0.5;
  const band = (r: number, q: number, h = H) => `M${at(q, -h)}L${at(r, -h)}A${r} ${r} 0 0 1 ${at(r, h)}L${at(q, h)}A${q} ${q} 0 0 0 ${at(q, -h)}Z`;
  return <g transform="translate(-37 -2)"><path d={`${band(74, 1)}M${at(74, H)}l-2 9L1 6Z`} transform="translate(9 9)" fill={NIGHT} opacity={DARK} /><path d={`M0 0L${at(74, H)}l-1 8L0 7Z`} fill="#8d4a14" /><path d={`M0 0L${at(74, H)}l-.5 4L0 3.5Z`} fill="#e0a24c" /><path d={band(74, 1)} fill="#a65a1c" /><path d={band(72.5, 1, 0.488)} fill="#e2a350" /><path d={band(63, 1, 0.485)} fill="#b86f22" /><path d={band(61.5, 1, 0.478)} fill="#f6d27a" />
    <Apples r={44} n={5} z={1.72} from={-0.35} to={0.4} /><Apples r={20} n={4} z={1.15} from={-0.26} to={0.34} /><path d={flecks(3, 14, k => { const t = k(-0.42, 0.42), q = k(65, 71); return [Math.cos(t) * q, Math.sin(t) * q, t + 1.57]; }, [0.5, 3])} stroke="#b86f22" strokeWidth="1.5" strokeLinecap="round" /></g>;
};
/** The savoury one: buckwheat, folded in a square over ham, cheese and an egg. */
const Galette = () => <><Plate r={46} rim={<circle r={43} fill="none" stroke={C.blue} strokeWidth="2.2" />} /><Flat d={loop([[-27, -26], [0, -28], [27, -26], [28, 0], [26, 27], [0, 28], [-27, 26], [-28, 0]], 9)} turn={-9} h={4} fill="#8a6040" side="#5a3a22" lift={1.2}><path d={flecks(5, 120, inDisc(31), [0, 1.6])} stroke="#5a3a22" strokeWidth="1.5" strokeLinecap="round" /><path d={flecks(9, 60, inDisc(30), [0, 1.6])} stroke="#b58a64" strokeWidth="1.5" strokeLinecap="round" /><path d={loop([[-14, -14], [0, -17], [15, -14], [17, 0], [14, 15], [0, 17], [-15, 14], [-17, 0]], 8)} fill="#f29a8f" /><path d={loop([[-12, -13], [2, -14], [13, -11], [14, 3], [10, 13], [-3, 14], [-13, 11], [-14, -2]], 8)} fill="#fbe08a" /><path d={blob(5, 11.5, { wob: 0.12, n: 9 })} fill="#fffdf4" /><circle r="5.6" fill="#e98a10" /><circle cx="-.5" cy="-.5" r="4.9" fill="#f8ab1f" /><path d="M-3 -1.5Q-2.6 -3.4 -.5 -3.6" stroke="#fff1bd" strokeWidth="1.3" strokeLinecap="round" fill="none" /><path d="M-25 -24L-13 -13M25 -24L14 -13M-25 24L-13 13M24 25L13 13" stroke="#5a3a22" strokeWidth="1.4" /></Flat></>;
const Froment = () => <><Plate r={46} rim={<circle r={43} fill="none" stroke={C.lemon} strokeWidth="2.2" />} /><g transform="translate(-2 0)"><Crepe r={33} seed={7} /><path d={flecks(4, 60, inDisc(20), [0, 0.3])} stroke="#fff" strokeWidth="2" strokeLinecap="round" /><Butter x={2} y={-2} s={0.62} /></g></>;
/** The first one: torn, too dark, and folded over itself. */
const Failed = () => <><Plate r={46} rim={<circle r={43} fill="none" stroke={C.tomato} strokeWidth="2.2" />} /><g transform="translate(-5 2)"><path d={loop([[-25, -14], [-8, -27], [8, -20], [14, -24], [27, -10], [21, 0], [29, 13], [10, 27], [2, 18], [-12, 26], [-27, 12], [-19, 0]], 5)} transform="translate(4 5)" fill={NIGHT} opacity={DARK} /><path d={loop([[-25, -14], [-8, -27], [8, -20], [14, -24], [27, -10], [21, 0], [29, 13], [10, 27], [2, 18], [-12, 26], [-27, 12], [-19, 0]], 5)} fill="#a65a1c" /><path d={loop([[-23, -13], [-8, -25], [8, -18], [14, -22], [25, -10], [19, 0], [27, 13], [10, 25], [2, 16], [-12, 24], [-25, 11], [-17, 0]], 5)} fill="#e0a13f" /><path d={blob(4, 8, { x: -7, y: -9, ry: 6, wob: 0.16 }) + blob(6, 7, { x: 15, y: 11, ry: 5, wob: 0.16 }) + blob(8, 4, { x: 13, y: -13, wob: 0.16 })} fill="#7a3d12" /><path d={blob(3, 4, { x: 3, y: 4, ry: 2.6, wob: 0.2 })} fill="#fdfcf7" /><path d={flecks(7, 50, inDisc(20), [0.3, 3])} stroke="#a65a1c" strokeWidth="1.7" strokeLinecap="round" /></g><path d={blob(12, 9, { x: 28, y: -16, ry: 6, wob: 0.16 })} transform="translate(2 2.5)" fill={NIGHT} opacity={DARK} /><path d={blob(12, 9, { x: 28, y: -16, ry: 6, wob: 0.16 })} fill="#c67a27" /><path d={blob(12, 7.5, { x: 28, y: -16.5, ry: 4.8, wob: 0.16 })} fill="#e9b352" /></>;
/** The second of February: a coin in one hand, the pan in the other. */
const Coin = () => <><Pan r={36} x={-14} y={-12} turn={64} long={48}><g transform="translate(3 -4)"><path d={blob(5, 28, { wob: 0.03 })} transform="translate(8 9)" fill="#000" opacity=".45" /><Crepe r={29} seed={3} /></g></Pan><Gabin x={6} y={66} turn={-14} s={0.42} pose="grip" /></>;
const Mint = ({ x = 0, y = 0, r = 10 }: { x?: number; y?: number; r?: number }) => <g transform={`translate(${x} ${y})`}><circle cx="2" cy="2" r={r} fill={NIGHT} opacity=".3" /><circle r={r} fill="#b98608" /><circle cx="-.5" cy="-.5" r={r * 0.93} fill="#f3c84a" /><circle r={r * 0.72} fill="#d5dbe4" /><path d={moon(r * 0.72, r * 0.2)} fill="#a9b2c0" /></g>;

export const PICS: Record<string, () => ReactNode> = {
  ...CREPES, ...soupe.pics, ...alloco.pics, ...yassa.pics, ...couscous.pics, ...ratatouille.pics, ...colombo.pics, ...gratin.pics, ...gaufres.pics, ...tourtiere.pics, ...fondue.pics, ...tatin.pics, ...office.pics,
  citron: () => <Lemon r={25} x={1} y={0} />, 'du-citron': () => <><LemonHalf x={-13} y={-12} r={22} /><LemonHalf x={8} y={17} r={15} turn={30} /><LemonHalf x={27} y={6} r={15} turn={64} /></>,
  fromage: () => <Cheese r={37} />, 'du-fromage': () => <Cheese part r={35} />,
  tarte: () => <Tart />, 'de-la-tarte': () => <Tart part />,
  pain: () => <Loaf r={37} />, 'du-pain': () => <><Slice x={-10} y={-8} turn={-16} s={1.05} /><Slice x={12} y={16} turn={12} s={1.05} /></>,
  'm-kilo': () => <Scale text="1 kg"><Heap r={24} seed={8} /></Scale>, 'm-litre': () => <><Jug r={33} x={-3} y={-5} band={C.blue} /><Tag text="1 l" x={16} y={36} turn={-8} /></>, 'm-verre': () => <Glass r={32} />, 'm-tranche': () => <Slice s={1.75} turn={-8} />, 'm-morceau': () => <Cheese part r={35} />,
  galette: () => <Galette />, ratee: () => <Failed />, passer: () => <><SugarBowl x={14} y={-14} r={25} /><Gabin x={-14} y={30} turn={38} s={0.44} /></>, froment: () => <Froment />, piece: () => <Coin />, sou: () => <Mint r={24} />,
  miettes: () => <><Plate r={44} rim={<circle r={41} fill="none" stroke={C.blue} strokeWidth="2.2" />} /><Crumbs r={20} n={9} /></>,
};
PICS['chaude-p'] = () => <Pan r={33} x={-8} y={-10} turn={52} long={44} />;
export const STAGES: Record<string, () => ReactNode> = { ...FIRST, ...soupe.stages, ...alloco.stages, ...yassa.stages, ...couscous.stages, ...ratatouille.stages, ...colombo.stages, ...gratin.stages, ...gaufres.stages, ...tourtiere.stages, ...fondue.stages, ...tatin.stages, ...office.stages };
/** A picture on its cloth; without one, it lies on the page. */
export function Pic({ name, cloth, className, box = 50 }: { name: string; cloth?: number; className?: string; /** Half of what is seen: less than 50 is closer. */ box?: number }) {
  const One = PICS[name], K = cloth === undefined ? null : CLOTHS[cloth] === Lemons ? Pale : CLOTHS[cloth];
  return <svg viewBox={`${-box} ${-box} ${box * 2} ${box * 2}`} className={className ?? 'rc-pic'} aria-hidden="true">{K && <g transform="translate(-90 -90)"><K w={180} h={180} s={0.62} /></g>}{One && <One />}</svg>;
}
