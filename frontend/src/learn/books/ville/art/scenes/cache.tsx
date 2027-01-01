// The room where Léo hides: 500 x 640. Eight places, and what one sees when he is there; or all
// the places at once, with those who look for him.
import type { ReactNode } from 'react';
import { C, view } from '../axo';
import { It } from '../it';
import { Person, WHO, type Pose } from '../people';
import { box, G, line, mark, put, R, rod } from '../solid';
import * as T from '../things';

const V = view(20, 37, 79, 141, 290), W = 4.85, D = 5.05, H = 3.15;
const at = (x: number, y: number, z = 0) => { const [a, b] = V.p(x, y, z); return { x: a, y: b }; };
const cheer: Pose = { a: [[-15, -84], [-19, -96]], b: [[14, -84], [19, -96]], ha: 'flat', hb: 'flat' };
const Boy = ({ x, y, z = 0, high = 84, pose = cheer, flip }: { x: number; y: number; z?: number; high?: number; pose?: Pose | string; flip?: boolean }) => <Person look={WHO.leo} {...at(x, y, z)} high={high} pose={pose} flip={flip} mood="laugh" shadow={z === 0} />;
const carton = { x: 0.35, y: 3.55, w: 0.9, d: 0.7, h: 0.58 };
const front = () => { const { x, y, w, d, h } = carton; return G(put(V, 'f', [x, y + d, h], R(0, 0, w * 100, h * 100), '#e3b77f'), put(V, 'f', [x, y + d, h], R(62, 10, 16, 18), '#ffffff'), put(V, [[1, 0, 0], [0, 0.4, 0.5]], [x, y + d, h], R(3, 0, w * 100 - 6, 26), '#e3b77f'), put(V, [[0, -1, 0], [0.5, 0, 0.3]], [x + w, y + d, h], R(3, 0, d * 100 - 6, 26), '#caa06a')); };
const legs = (x: number, y: number, w: number, d: number, h: number) => G(...[[0.06, 0.06], [w - 0.06, 0.06], [0.06, d - 0.06], [w - 0.06, d - 0.06]].map(([a, b]) => rod(V, [x + a, y + b, 0], [x + a, y + b, h], 0.055, C.wood)));
const flags = () => { let s = ''; const cols = [C.coral, C.sun, C.leaf, C.sea, C.lilac]; const out: ReactNode[] = []; for (let i = 0; i < 12; i++) { const u = i * 39 + 12, dip = (k: number) => 14 + 60 * (1 - ((k - 242) / 242) ** 2); s += `${i ? 'L' : 'M'}${u} ${dip(u)}`; out.push(<g key={i}>{put(V, 'f', [0, 0.05, H], `M${u} ${dip(u)}L${u + 26} ${dip(u + 26)}L${u + 13} ${dip(u + 13) + 28}Z`, cols[i % 5])}</g>); } return G(...out, mark(V, 'f', [0, 0.05, H], s, 1)); };
/** Painted from the back to the front; Léo is slipped in where he is. `all`: he is everywhere. */
export function Cache({ who, all }: { who?: string; all?: true }) {
  const here = (id: string, word: string, leo: ReactNode) => (all ? word && <It id={word}>{leo}</It> : who === id && leo), open = who === 'rideau' || all;
  return (
    <>
      {put(V, 'f', [0, 0, H], R(0, 0, W * 100, H * 100), '#d8eef8')}{line(V.on('f', [0, 0, H], Array.from({ length: 23 }, (_, i) => `M${(i + 1) * 20} 0L${(i + 1) * 20} ${H * 100 - 12}`).join('')))}{put(V, 'f', [0, 0, 0.12], R(0, 0, W * 100, 12), '#ffffff')}
      {put(V, 'r', [0, D, H], R(0, 0, D * 100, H * 100), '#c3dfee')}{put(V, 'r', [0, D, 0.12], R(0, 0, D * 100, 12), '#ffffff')}
      {put(V, 'r', [0, 4.1, 2.55], R(0, 0, 210, 118), '#ffffff')}{put(V, 'r', [0, 4.1, 2.55], R(8, 8, 194, 102), '#8fcbe6')}{put(V, 'r', [0, 4.1, 2.55], 'M22 30Q40 14 66 24Q76 38 60 48Q58 62 46 56Q26 48 22 30ZM56 66Q74 66 72 84Q64 104 58 98Q50 80 56 66ZM96 26Q124 12 160 22Q190 26 184 46Q168 58 150 52Q136 62 122 50Q100 50 96 26ZM102 58Q124 56 124 74Q116 98 108 94Q98 76 102 58ZM160 74Q180 70 184 84Q174 96 160 90Z', C.leaf)}
      {T.frame(V, 0.4, 0, 2.1, 0.5, 0.62, put(V, 'f', [0.4, 0, 2.72], 'M0 62L0 40Q25 20 50 40L50 62Z', C.leaf), C.oak)}
      {put(V, 'g', [0, 0, 0], R(0, 0, W * 100, D * 100), '#f3d9b1')}{line(V.on('g', [0, 0, 0], Array.from({ length: 20 }, (_, i) => `M0 ${(i + 1) * 24}L${W * 100} ${(i + 1) * 24}`).join('')), 0.7)}
      {T.rug(V, 1.75, 1.85, 0, 2.3, 1.45, C.coral, C.cream)}
      {/* The window and its curtain */}
      {put(V, 'f', [0.42, 0, 1.78], R(-6, -6, 92, 122), '#ffffff')}{put(V, 'f', [0.42, 0, 1.78], R(0, 0, 80, 110), '#7cc4e4')}
      {here('rideau', 'derriere', <Boy x={0.82} y={0.14} high={80} pose="stand" />)}
      {open ? <>{put(V, 'f', [0.14, 0.2, 1.92], 'M0 0L42 0Q30 90 38 178Q18 184 -2 178Z', C.sun)}{put(V, 'f', [0.98, 0.2, 1.92], 'M0 0L42 0L44 178Q24 184 4 178Q12 90 0 0Z', C.sun)}</> : T.curtains(V, 0.14, 0.16, 0.12, 1.28, 1.8, C.sun, 0.02)}
      {rod(V, [0.02, 0.2, 1.94], [1.52, 0.2, 1.94], 0.035, C.wood)}
      {flags()}
      {/* The door */}
      {T.door(V, 2.0, 0, 0, C.leaf, { w: 0.9, h: 1.86, glass: false })}
      {here('porte', 'devant', <Boy x={2.46} y={0.55} />)}
      {/* The picture, the lamp */}
      {T.frame(V, 3.2, 0, 1.15, 0.9, 0.6, T.sea(V, 3.2, 0, 1.15, 0.9, 0.6), C.coral)}
      {T.lampFloor(V, 4.5, 0.55, 0, C.coral)}
      {here('lampe', 'cote', <Boy x={3.92} y={0.7} flip />)}
      {/* The table */}
      {legs(0.45, 1.5, 1.4, 0.9, 0.86)}
      {(who === 'soustable' || all) && (all ? <It id="sous"><Boy x={1.28} y={2.25} high={56} pose="sit" flip /></It> : <Boy x={1.28} y={2.25} high={56} pose="sit" flip />)}
      {box(V, 0.41, 1.46, 0.86, 1.48, 0.98, 0.07, C.wood)}
      {here('table', 'sur', <Boy x={all ? 0.8 : 1.15} y={1.95} z={0.93} high={78} />)}
      {all && G(<It id="terre"><Person look={WHO.leo} {...at(3.35, 2.55, 0.02)} high={86} pose="sit" mood="laugh" />{(() => { const p = at(3.05, 2.95, 0.02); return <g transform={`translate(${p.x} ${p.y})`}><path d="M-11 -11L0 -13L0 0L-11 2Z" className="f" fill={C.sea} /><path d="M0 -13L9 -10L9 4L0 0Z" className="r" fill={C.sea} /></g>; })()}</It>)}
      {/* The box */}
      {box(V, carton.x, carton.y, 0, carton.w, carton.d, carton.h, '#e3b77f', { t: '#a8743f' })}
      {here('carton', 'dans', <Boy x={0.8} y={3.9} z={0.1} high={86} />)}
      {front()}
      {/* The two armchairs, in front of the rug */}
      {here('derriere', '', <Boy x={2.4} y={3.1} high={96} pose="stand" />)}
      {T.armchair(V, 1.9, 3.35, 0, C.sea)}
      {here('entre', 'entre', <Boy x={3.17} y={3.85} high={82} />)}
      {T.armchair(V, 3.55, 3.35, 0, C.leaf)}
      {/* Those who look for him */}
      {all && G(
        <It id="la"><Person look={{ ...WHO.karim, cut: 'shirt', top: '#cfe0f5' }} {...at(4.62, 2.35)} high={128} flip pose={{ a: [[-14, -68], [-7, -57]], ha: 'fist', b: [[14, -78], [27, -82]], hb: 'point' }} mood="laugh" /></It>,
        <It id="ou"><Person look={{ ...WHO.ines, cut: 'shirt', low: '#2f5fa8' }} {...at(1.72, 4.55)} high={126} pose={{ a: [[-14, -66], [-22, -74]], b: [[13, -66], [22, -74]], ha: 'flat', hb: 'flat', head: [0.8, -9.3], tilt: 6 }} mood="oh" /></It>,
        <It id="ici"><Person look={WHO.mamie} {...at(4.35, 4.75)} high={118} flip pose={{ a: [[-14, -70], [-6, -60]], ha: 'fist', b: [[14, -64], [15, -47]], hb: 'point' }} mood="smile" /></It>)}
      {mark(V, 'f', [0, 0, H], `M0 0L${W * 100} 0`, 2.2)}
    </>
  );
}
/** Where one touches: the middle of each place. */
export const PLACES: Record<string, { x: number; y: number }> = { rideau: at(0.82, 0.2, 0.9), porte: at(2.46, 0.55), lampe: at(3.92, 0.7), soustable: at(1.2, 2.3, 0.05), table: at(1.15, 1.95, 0.94), carton: at(0.8, 3.9, 0.58), derriere: at(2.4, 3.1, 1.0), entre: at(3.17, 3.85) };
/** All the places at once. */
export const Leo = () => <Cache all />;
