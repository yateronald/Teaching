// Chapter 1. One slice of the town, cut from the garden to the neighbour's: the house where Zélie
// has just taken a room. 1000 x 700, the fold at 500: the left page and the right page share it.
import { C, INK, tone, view, type P2, type P3 } from '../axo';
import { Around, It } from '../it';
import { Person, WHO } from '../people';
import { box, disc, face, G, ink, line, mark, O, put, pushed, R, rod, RR, shade, words } from '../solid';
import * as T from '../things';
import { balcony, bricks, bush, fence, house, letterBox, pane, Pigeon, slope, streetLamp, tree } from '../town';
import { far, rowsOf } from '../far';

const V = view(24, 16, 48, 261, 418), D = 2.5, F1 = 2.9, F2 = 5.8, TOP = 8.35;
/** How much of a back wall the floor above hides. */
const LOST = (D * V.ca * V.se) / V.ce;
const cut = (pts: P2[]) => V.poly(pts.map(([x, z]): P3 => [x, D, z]));
const bar = (x: number, z: number, w: number, h: number) => cut([[x, z], [x + w, z], [x + w, z + h], [x, z + h]]);
const who = (x: number, y: number, z: number) => { const [a, b] = V.p(x, y, z); return { x: a, y: b }; };
type Half = 'l' | 'r' | undefined;

type Floor = 'boards' | 'tiles' | 'stone' | 'plain';
/** The three faces of a room that one sees: its floor, its back wall and its left wall. */
function shell(x: number, w: number, z: number, h: number, wall: string, floor: string, kind: Floor, paper = '') {
  const W = w * 100, H0 = (h - LOST) * 100; let d = '', q = '';
  if (kind === 'boards') for (let i = 1; i < 8; i++) { const y = (i * D * 100) / 8; d += `M0 ${y}L${W} ${y}`; for (let j = (i % 3) * 60 + 40; j < W; j += 170) q += `M${j} ${y}L${j} ${y + D * 12.5}`; }
  if (kind === 'stone') for (let i = 0; i < W - 50; i += 58) d += `M${i + 10} ${(i * 7) % 200 + 20}L${i + 40} ${(i * 7) % 200 + 20}`;
  const checks: string[] = [];
  if (kind === 'tiles') for (let i = 0; i * 41.6 < W; i++) for (let j = 0; j < 6; j++) if ((i + j) % 2) checks.push(R(i * 41.6, j * 41.6, Math.min(41.6, W - i * 41.6), 41.6));
  return G(
    face(V.poly([[x, 0, z], [x + w, 0, z], [x + w, 0, z + h - LOST], [x, 0, z + h - LOST]]), 'f', wall),
    paper && <path d={V.on('f', [x, 0, z + H0 / 100], paper)} className="l" />,
    face(V.poly([[x, 0, z], [x, D, z], [x, D, z + h], [x, 0, z + h - LOST]]), 'r', wall),
    face(V.poly([[x, 0, z], [x + w, 0, z], [x + w, D, z], [x, D, z]]), 't', floor),
    checks.length > 0 && <path d={V.on('g', [x, 0, z], checks.join(''))} className="r n" fill={tone(floor, 'r')} />,
    d && <path d={V.on('g', [x, 0, z], d + q)} className="l" />,
    put(V, 'f', [x, 0, z + 0.1], R(0, 0, W, 10), '#ffffff'), put(V, 'r', [x, D, z + 0.1], R(0, 0, D * 100, 10), '#ffffff'),
  );
}
const SEEN = (2.7 - LOST) * 100;
const rows = (W: number, H: number, a: number, b: number) => { let d = ''; for (let y = 0; y < H; y += b) { d += `M0 ${y}L${W} ${y}`; for (let x = Math.round(y / b) % 2 ? a / 2 : 0; x < W; x += a) d += `M${x} ${y}L${x} ${Math.min(H, y + b)}`; } return d; };
/** The same small sign, all over a wallpaper. */
const strewn = (W: number, one: P2[][], dx: number, dy: number) => { let d = ''; for (let j = 0; j * dy < SEEN - 22; j++) for (let i = 0; i * dx < W - 14; i++) d += one.map(p => p.map(([a, b], k) => `${k ? 'L' : 'M'}${a + i * dx + (j % 2 ? dx / 2 : 0) + 8} ${b + j * dy + 10}`).join('')).join(''); return d; };

/** Behind: the town, down to the sea; no house where ours would hide it. */
const TOWN = rowsOf({ w: 1000, from: 158, rows: 8, seed: 41, skip: (x, y) => x > 232 + (y - 158) * 0.18 && x < 690 && y > 205 - Math.abs(x - 480) * 0.18 });
const Back = ({ half }: { half?: Half }) => far({ w: 1000, town: TOWN, sun: [842, 70, 37], clouds: [[402, 34, 0.82], [700, 48, 0.7], [956, 34, 0.8]], boats: [[66, 116, 0.8, C.coral], [196, 128, 1, C.sun], [748, 117, 0.85, C.coral], [936, 124, 1, C.leaf]], near: x => (half === 'r' ? x > 440 : half === 'l' ? x < 560 : true) });

/* ── The left page: the garden, the bedroom, the living room, the cellar ──── */

function tele() {
  const x = 0.02, y = 0.86, z = 0;
  return G(shade(V, x, y, z, 0.4, 1.4, 0.4), box(V, x, y, z, 0.4, 1.4, 0.42, C.oak), mark(V, 'r', [x + 0.4, y + 1.4, z + 0.42], `${R(6, 5, 60, 30)}${R(74, 5, 60, 30)}M32 20L40 20M100 20L108 20`),
    box(V, x + 0.12, y + 0.1, z + 0.46, 0.06, 1.16, 0.72, '#3a4568'), put(V, 'r', [x + 0.18, y + 1.26, z + 1.18], R(5, 5, 106, 62), '#7cc4e4'), put(V, 'r', [x + 0.18, y + 1.26, z + 1.18], 'M5 67L5 48L34 26L58 50L80 36L111 58L111 67Z', C.leaf), put(V, 'r', [x + 0.18, y + 1.26, z + 1.18], O(86, 20, 9), C.sun));
}
const Case = <g transform="translate(-2 0)"><path d="M-3 6L-3 2Q-3 0 -1 0L3 0Q5 0 5 2L5 6" className="l" style={{ strokeWidth: 1.6 }} /><path d="M-15 6L17 6Q19 6 19 8L19 48L-17 48L-17 8Q-17 6 -15 6Z" className="f" fill={C.coral} /><path d="M-9 6L-9 48M11 6L11 48" className="l" /><circle cx="-10" cy="51" r="2.6" className="k n" /><circle cx="12" cy="51" r="2.6" className="k n" /></g>;
export function Left() {
  return G(
    <It id="jardin">{face(V.poly([[-9, -0.9, 0], [-0.22, -0.9, 0], [-0.22, D, 0], [-9, D, 0]]), 't', C.meadow)}{line(V.on('g', [-6.6, 0, 0], Array.from({ length: 40 }, (_, i) => { const a = (i * 97) % 600, b = (i * 61) % 235 + 6; return `M${a} ${b}L${a + 2} ${b - 9}M${a + 5} ${b}L${a + 9} ${b - 8}`; }).join('')))}{fence(V, -7.6, -0.6, 0, 7.4, '#ffffff', 0.8)}{put(V, 'g', [-3.4, -0.56, 0.01], 'M0 0L90 0L140 306L34 306Z', C.sand)}{bush(V, -0.8, 0.4, 0, 0.44, C.leaf, 4, C.coral)}{bush(V, -1.6, 0.2, 0, 0.32, C.leaf, 7, C.sun)}{tree(V, -4.9, 0.3, 0, 2.45, 1.05, C.leaf, 2)}</It>,
    <It id="boite">{letterBox(V, -1.1, 1.9, 0, C.sun)}</It>,
    <Around from={3}><Person look={WHO.zelie} {...who(-2.65, 1.7, 0)} high={84} pose="drag" mood="oh" near={Case} /></Around>,

    /* The cellar */
    <It id="cave">{shell(0.6, 4.9, -2.3, 2.1, '#c9d2de', '#b7bfcc', 'stone', rows(490, (2.1 - LOST) * 100, 46, 23))}{T.bottles(V, 0.8, 0.05, -2.3, 7, 7)}</It>,
    <It id="panier">{(() => { const x = 2.25, y = 0.9, z = -2.3; return G(shade(V, x, y, z, 0.75, 0.55, 0.35), pushed(V, 'y', [[x + 0.06, z], [x + 0.7, z], [x + 0.78, z + 0.36], [x - 0.02, z + 0.36]], y, y + 0.52, C.wood), mark(V, 'f', [x, y + 0.52, z + 0.36], 'M2 9L74 9M4 18L73 18M6 27L71 27M14 0L16 36M28 0L29 36M42 0L42 36M56 0L54 36M68 0L65 36'), put(V, 'f', [x + 0.08, y + 0.36, z + 0.36], 'M0 2Q8 -20 22 -12Q34 -24 46 -10Q60 -14 62 2Z', C.coral), rod(V, [x + 0.02, y + 0.26, z + 0.36], [x + 0.18, y + 0.26, z + 0.72], 0.03, C.wood, [x + 0.6, y + 0.26, z + 0.72], [x + 0.76, y + 0.26, z + 0.36])); })()}</It>,
    <It id="velo">{velo(3.35, 1.5, -2.3)}</It>,

    /* The living room */
    <It id="salon">{shell(0, 4.9, 0, 2.7, C.sand, C.wood, 'boards', Array.from({ length: 24 }, (_, i) => `M${i * 20 + 10} 0L${i * 20 + 10} ${SEEN - 10}`).join(''))}</It>,
    <It id="etagere">{T.bookcase(V, 0.2, 0, 0, 0.94, 1.72, 4, C.oak)}</It>,
    <Pigeon {...who(0.68, 0.16, 1.72)} s={0.62} />,
    <It id="tableau">{T.frame(V, 1.8, 0, 1.24, 1.0, 0.56, T.sea(V, 1.8, 0, 1.24, 1.0, 0.56), C.coral)}</It>,
    <It id="canape">{T.sofa(V, 1.3, 0.08, 0, 2.0, C.sea)}{T.squab(V, 1.57, 0.43, 0.46, 0.4, 0.36, C.sun, 'M8 -9L32 -27M8 -27L32 -9')}{T.squab(V, 2.57, 0.43, 0.46, 0.4, 0.36, C.rose, 'M6 -12L34 -12M6 -24L34 -24')}</It>,
    <It id="plante">{T.plant(V, 3.56, 0.3, 0, 1.36, C.leaf, C.brick)}</It>,
    <It id="tele">{tele()}</It>,
    <It id="tapis">{T.rug(V, 1.0, 1.14, 0, 2.0, 1.16, C.coral, C.cream)}</It>,
    <It id="tablebasse">{T.tableLow(V, 1.46, 1.4, 0, C.wood)}{put(V, 'g', [1.8, 1.58, 0.42], 'M0 0L16 -3L18 16L2 19ZM16 -3L34 0L34 19L18 16Z', '#ffffff')}</It>,
    <It id="fauteuil">{T.armchair(V, 3.5, 1.52, 0, C.leaf)}</It>,

    /* The bedroom */
    <It id="chambre">{shell(0, 4.9, F1, 2.7, '#d6cbea', C.wood, 'boards', strewn(480, [[[0, 0], [3, -5], [6, 0], [3, 5], [0, 0]]], 28, 24))}</It>,
    <It id="fenetre">{T.windowIn(V, 1.15, 0, F1 + 0.74, 1.0, 1.06, { sky: '#e4f5fb', view: G(put(V, 'f', [1.15, 0, F1 + 1.8], 'M0 70Q26 48 54 66T100 60L100 106L0 106Z', C.meadow), put(V, 'f', [1.15, 0, F1 + 1.8], O(74, 24, 9), C.sun)) })}</It>,
    <It id="rideau">{T.curtains(V, 1.15, 0, F1 + 0.58, 1.0, 1.36, C.coral, 0.74)}</It>,
    <It id="commode">{T.chest(V, 2.6, 0, F1, C.leaf)}</It>,
    <Around from={10}>{T.radio(V, 2.8, 0.12, F1 + 0.86, C.sun)}</Around>,
    <Around from={6}>{T.nightTable(V, 0.12, 0.1, F1, C.oak)}</Around>,
    <It id="lampe">{T.lampSmall(V, 0.36, 0.26, F1 + 0.52, C.sun)}</It>,
    <It id="lit">{T.bedFrame(V, 0.06, 0.72, F1, { frame: C.oak })}{T.mattress(V, 0.06, 0.72, F1)}{T.pillow(V, 0.22, 0.82, F1 + 0.5)}{T.pillow(V, 0.22, 1.45, F1 + 0.5)}{T.duvet(V, 0.06, 0.72, F1, { c: C.sea, made: false })}</It>,
    <Around from={5}><Person look={WHO.ines} {...who(4.12, 1.7, F1)} high={80} pose="stretch" mood="sleep" flip /></Around>,
  );
}
/** A bicycle against the wall of the cellar. */
function velo(x: number, y: number, z: number) {
  const r = 0.33, w = (u: number): P3 => [x + u, y, z + r], ring = (u: number) => { const pts = Array.from({ length: 26 }, (_, i): P3 => { const a = (i / 13) * Math.PI; return [x + u + r * Math.cos(a), y, z + r + r * Math.sin(a)]; }); return rod(V, pts[0], pts[1], 0.05, '#5b6787', ...pts.slice(2), pts[0]); };
  const spokes = (u: number) => mark(V, 'f', w(u), Array.from({ length: 6 }, (_, i) => { const a = (i / 6) * Math.PI + 0.1, p = Math.round(Math.cos(a) * 30), q = Math.round(Math.sin(a) * 30); return `M${p} ${q}L${-p} ${-q}`; }).join(''));
  const a = w(0.35), b = w(1.38), ped: P3 = [x + 0.8, y, z + 0.3], sad: P3 = [x + 0.66, y, z + 0.86], hb: P3 = [x + 1.24, y, z + 0.84];
  return G(<path className="s" d={V.poly([[x, y - 0.03, z], [x + 1.75, y - 0.03, z], [x + 2, y - 0.1, z], [x + 0.2, y - 0.1, z]])} />, ring(0.35), spokes(0.35), ring(1.38), spokes(1.38), rod(V, a, ped, 0.04, C.coral, [x + 1.26, y, z + 0.76], [x + 0.68, y, z + 0.74], a), rod(V, ped, sad, 0.04, C.coral), rod(V, b, hb, 0.04, C.coral, [x + 1.22, y, z + 0.98]), rod(V, [x + 1.1, y + 0.14, z + 0.98], [x + 1.26, y, z + 1.0], 0.04, INK, [x + 1.3, y - 0.12, z + 1.02]), put(V, 'f', [sad[0], y, sad[2]], 'M-15 -6Q-14 1 0 1Q14 0 15 -3Q10 -6 0 -5Q-10 -8 -15 -6Z', '#5b6787'), disc(V, ped[0], y, ped[2], 0.08, 0.02, C.stone), rod(V, ped, [ped[0] + 0.08, y, ped[2] - 0.14], 0.025, INK, [ped[0] + 0.17, y, ped[2] - 0.14]));
}

/* ── The attic and the hall: on both pages ────────────────────────────────── */

export function Middle() {
  const n = 10, run = 0.185, rise = 0.2417;
  return G(
    <It id="entree">{shell(4.9, 2.7, 0, 2.7, C.rose, '#f3e6d4', 'tiles')}{T.mat(V, 5.35, 1.86, 0, C.brick)}</It>,
    <It id="escalier">{T.stairs(V, 4.92, 0.04, 0, n, run, rise, 0.85, C.wood)}{put(V, 'f', [4.92, 0.89, 1.5], 'M18 34L18 146L92 146L92 95Z', C.sand)}{put(V, 'f', [4.92, 0.89, 1.5], O(81, 118, 3), C.sun)}{T.rail(V, 4.92, 0.86, 0, n, run, rise, C.oak)}</It>,
    <It id="cle">{(() => { const at: P3 = [4.9, 2.1, 1.72]; return G(put(V, 'r', at, RR(0, 0, 92, 13, 3), C.oak), ...[16, 46, 76].map((u, i) => G(rod(V, [4.93, 2.1 - u / 100, 1.61], [4.98, 2.1 - u / 100, 1.58], 0.02, C.stone), i === 1 && put(V, 'r', [4.96, 2.1, 1.6], `${O(u, 9, 11)}${O(u, 7, 4.5)}M${u - 3} 20L${u + 3} 20L${u + 3} 50L${u + 14} 50L${u + 14} 57L${u + 3} 57L${u + 3} 62L${u - 3} 62Z`, C.sun)))); })()}</It>,
    <It id="telephone">{(() => { const x = 6.45, y = 1.28; return G(shade(V, x, y, 0, 0.44, 0.36, 0.7), ...([[0.05, 0.05], [0.39, 0.05], [0.05, 0.31], [0.39, 0.31]] as P2[]).map(([i, j]) => rod(V, [x + i, y + j, 0], [x + i, y + j, 0.72], 0.03, C.oak)), box(V, x, y, 0.7, 0.44, 0.36, 0.05, C.oak), T.phone(V, x + 0.22, y + 0.2, 0.75, C.coral)); })()}</It>,

    /* The landing */
    <It id="couloir">{shell(4.9, 2.3, F1, 2.7, C.cream, C.wood, 'boards')}{face(V.poly([[5.0, 0.1, F1 + 0.005], [5.75, 0.1, F1 + 0.005], [5.75, 0.95, F1 + 0.005], [5.0, 0.95, F1 + 0.005]]), 'r', '#8d5f38')}{rod(V, [5.0, 0.98, F1 + 0.75], [5.8, 0.98, F1 + 0.75], 0.045, C.oak, [5.8, 0.12, F1 + 0.75])}{[5.0, 5.2, 5.4, 5.6, 5.8].map(x => <g key={x}>{rod(V, [x, 0.98, F1], [x, 0.98, F1 + 0.75], 0.02, '#ffffff')}</g>)}</It>,
    <It id="photo">{[[5.68, 1.62, 0.26, 0.26], [5.68, 1.26, 0.26, 0.24], [5.68, 0.9, 0.26, 0.24]].map(([x, z, w, h], i) => <g key={i}>{T.frame(V, x, 0, F1 + z, w, h, put(V, 'f', [x, 0, F1 + z + h], `${O(w * 50, h * 42, h * 20)}M${w * 16} ${h * 100}Q${w * 50} ${h * 40} ${w * 84} ${h * 100}Z`, [C.sun, C.sea, C.coral][i]), C.oak)}</g>)}</It>,

    /* The attic */
    <It id="grenier">{face(V.poly([[0, 0, F2], [12, 0, F2], [12, 0, F2 + 0.1], [6, 0, TOP], [0, 0, F2 + 0.1]]), 'f', '#e8c08a')}{line(V.on('f', [0, 0, F2 + 2.55], Array.from({ length: 12 }, (_, i) => { const z = 20 + i * 20, a = Math.max(0, 600 - (z * 600) / 245); return `M${a} ${z}L${1200 - a} ${z}`; }).join('')))}{face(V.poly([[0, 0, F2], [12, 0, F2], [12, D, F2], [0, D, F2]]), 't', C.wood)}{line(V.on('g', [0, 0, F2], [40, 80, 120, 160, 200].map(y => `M0 ${y}L1200 ${y}`).join('')))}{disc(V, 4.6, 0, F2 + 1.12, 0.3, 0.04, C.oak)}{put(V, 'f', [4.6, 0.04, F2 + 1.12], O(0, 0, 24), '#e4f5fb')}{mark(V, 'f', [4.6, 0.04, F2 + 1.12], 'M-24 0L24 0M0 -24L0 24', 1.2)}{rod(V, [3.5, 0.05, F2], [3.5, 0.05, F2 + 1.4], 0.12, C.oak)}{face(V.poly([[5.45, 1.5, F2 + 0.005], [6.2, 1.5, F2 + 0.005], [6.2, 2.2, F2 + 0.005], [5.45, 2.2, F2 + 0.005]]), 'r', '#8d5f38')}</It>,
    <It id="carton">{T.carton(V, 1.95, 0.35, F2, 0.7, 0.6, 0.45)}{T.carton(V, 2.75, 0.35, F2, 0.48, 0.42, 0.6)}{T.carton(V, 2.35, 1.2, F2, 0.62, 0.5, 0.42, true)}</It>,
    <Around from={10}>{T.trunk(V, 4.12, 0.72, F2, C.sea)}<Person look={WHO.mamie} {...who(3.92, 1.62, F2)} high={74} pose="bend" /></Around>,
    <It id="echelle">{T.ladder(V, 5.3, 2.0, F1, 3.5, 0.42, 0.44, C.sun)}</It>,
    <Around from={7}><Person look={WHO.leo} {...who(5.78, 2.05, F1 + 0.86)} high={56} pose="climb" mood="laugh" shadow={false} /></Around>,
  );
}

/* ── The right page: the kitchen, the child's room, the bathroom ──────────── */

function sideboard() {
  const x = 7.72, z = 0, c = '#8fc7b0', w = 2.9;
  return G(shade(V, x, 0, z, w, 0.6, 0.9), box(V, x, 0, z, w, 0.6, 0.86, c), box(V, x - 0.02, 0, z + 0.86, w + 0.04, 0.63, 0.05, '#ffffff'), mark(V, 'f', [x, 0.6, z + 0.86], `${R(5, 8, 50, 68)}${R(62, 8, 58, 68)}${R(127, 8, 50, 30)}${R(127, 42, 50, 34)}${R(184, 8, 50, 68)}M48 34L48 44M68 30L112 30`), put(V, 'f', [x + 0.68, 0.6, z + 0.5], R(0, 0, 46, 24), '#5b6787'),
    put(V, 'g', [x + 1.35, 0.12, z + 0.915], RR(0, 0, 56, 36, 6), '#c8d3de'), rod(V, [x + 1.62, 0.06, z + 0.92], [x + 1.62, 0.06, z + 1.2], 0.03, C.stone, [x + 1.62, 0.22, z + 1.2]),
    T.cushion(V, x + 0.72, 0.16, z + 0.92, 0.34, 0.3, 0.16, C.coral), rod(V, [x + 1.04, 0.3, z + 1.02], [x + 1.3, 0.36, z + 1.05], 0.035, C.oak),
    box(V, x + 0.02, 0, z + 1.42, 1.1, 0.34, 0.56, c), mark(V, 'f', [x + 0.02, 0.34, z + 1.98], `${R(4, 4, 49, 48)}${R(57, 4, 49, 48)}M46 28L46 36M64 28L64 36`), box(V, x + 1.3, 0, z + 1.62, 0.9, 0.24, 0.04, C.oak), ...[0, 1, 2].map(i => put(V, 'f', [x + 1.38 + i * 0.28, 0.2, z + 1.66], 'M0 0L0 -16L14 -16L14 0Z', [C.sun, C.coral, C.sea][i])));
}
const chair = (x: number, y: number, z: number, c: string) => G(shade(V, x, y, z, 0.42, 0.42, 0.45), ...([[0.03, 0.03], [0.39, 0.03]] as P2[]).map(([i, j]) => rod(V, [x + i, y + j, z], [x + i, y + j, z + 0.94], 0.035, c)), box(V, x + 0.03, y, z + 0.62, 0.36, 0.03, 0.26, c), ...([[0.03, 0.39], [0.39, 0.39]] as P2[]).map(([i, j]) => rod(V, [x + i, y + j, z], [x + i, y + j, z + 0.44], 0.035, c)), box(V, x, y, z + 0.44, 0.42, 0.42, 0.05, c));
const table = (x: number, y: number, z: number, w: number, d: number, c: string) => G(shade(V, x, y, z, w, d, 0.7), ...([[0.06, 0.06], [w - 0.06, 0.06], [0.06, d - 0.06], [w - 0.06, d - 0.06]] as P2[]).map(([i, j]) => rod(V, [x + i, y + j, z], [x + i, y + j, z + 0.72], 0.055, c)), box(V, x, y, z + 0.7, w, d, 0.06, c));
const ring = (x: number, y: number, r: number): P2[] => Array.from({ length: 18 }, (_, i): P2 => [x + r * Math.cos((i / 9) * Math.PI), y + r * Math.sin((i / 9) * Math.PI)]);
function bath() {
  const x = 10.02, y = 1.3, z = F1, w = 1.42, d = 0.78, el = (k: number): P2[] => Array.from({ length: 26 }, (_, i): P2 => { const a = (i / 13) * Math.PI, e = (t: number) => Math.sign(t) * Math.abs(t) ** 0.6; return [x + w / 2 + (w / 2 - k) * e(Math.cos(a)), y + d / 2 + (d / 2 - k) * e(Math.sin(a))]; });
  return G(shade(V, x, y, z, w, d, 0.5), pushed(V, 'z', el(0.08), z + 0.06, z + 0.55, '#ffffff', { soft: true }), pushed(V, 'z', el(0), z + 0.55, z + 0.62, '#ffffff', { soft: true }), <path d={V.poly(el(0.08).map(([i, j]): P3 => [i, j, z + 0.62]))} className="f" fill="#8fd0e6" />, ...[[0.4, 0.3, 0.13], [0.62, 0.42, 0.1], [0.8, 0.28, 0.12], [0.52, 0.22, 0.09]].map(([i, j, r]) => { const [a, b] = V.p(x + i, y + j, z + 0.68); return <circle cx={a} cy={b} r={r * 48} className="t" fill="#ffffff" />; }), rod(V, [x + 1.24, y + 0.2, z + 0.62], [x + 1.24, y + 0.2, z + 0.86], 0.035, C.sun, [x + 1.08, y + 0.26, z + 0.86]));
}
export function Right() {
  return G(
    <It id="cuisine">{shell(7.6, 4.4, 0, 2.7, '#fbeec4', '#ffffff', 'tiles', rows(440, SEEN - 10, 22, 22))}{sideboard()}</It>,
    <It id="horloge">{T.clockWall(V, 10.3, 0, 1.58, C.coral)}</It>,
    <It id="chaise" one>{chair(9.3, 0.98, 0, C.coral)}{chair(10.5, 1.02, 0, C.coral)}</It>,
    <It id="table">{table(9.15, 1.35, 0, 1.75, 0.8, C.wood)}</It>,
    <Around from={12}>{put(V, 'g', [9.5, 1.55, 0.765], O(0, 10, 15), '#ffffff')}{T.cushion(V, 9.42, 1.6, 0.77, 0.16, 0.12, 0.12, C.sun)}{put(V, 'f', [10.1, 1.85, 0.76], 'M0 0L0 -26Q0 -30 6 -30L10 -30Q16 -30 16 -26L16 0Z', C.sea)}{T.cushion(V, 10.42, 1.62, 0.77, 0.3, 0.16, 0.12, C.wood)}</Around>,
    <It id="poubelle">{pushed(V, 'z', ring(8.02, 1.95, 0.17), 0, 0.5, C.stone, { soft: true })}{pushed(V, 'z', ring(8.02, 1.95, 0.19), 0.5, 0.58, C.leaf, { soft: true })}</It>,
    <Around from={9}><Person look={WHO.karim} {...who(8.72, 1.75, 0)} high={84} pose={{ b: [[13, -72], [20, -64]], a: [[-12, -67], [-10.5, -51]], hb: 'fist' }} far={<g><path d="M-1 -6L9 -6L8 5L0 5Z" className="f" fill="#fff" /><path d="M9 -4Q13 -3 9 2" className="l" style={{ strokeWidth: 1.2 }} /><path d="M2 -9Q0 -12 3 -14M6 -9Q4 -12 7 -14" className="l" /></g>} /></Around>,

    /* The child's room */
    <Around from={11}>{shell(7.2, 2.7, F1, 2.7, '#cfe8f3', C.wood, 'boards', strewn(265, [[[0, -4], [0, 4]], [[-4, 0], [4, 0]]], 30, 26))}{T.frame(V, 7.9, 0, F1 + 1.28, 0.6, 0.5, G(put(V, 'f', [7.9, 0, F1 + 1.78], R(0, 0, 60, 50), C.leaf), put(V, 'f', [7.9, 0, F1 + 1.78], O(30, 25, 13), C.sun)), '#ffffff')}{T.bedFrame(V, 7.26, 0.08, F1, { w: 1.5, d: 0.8, frame: C.coral })}{T.mattress(V, 7.26, 0.08, F1, { w: 1.5, d: 0.8 })}{T.duvet(V, 7.26, 0.08, F1, { w: 1.5, d: 0.8, c: C.sun, made: false })}</Around>,
    <It id="oreiller">{T.cushion(V, 7.42, 0.2, F1 + 0.52, 0.42, 0.52, 0.18, C.leaf)}</It>,
    <Around from={13}>{T.rugRound(V, 8.55, 1.72, F1, C.lilac)}{T.teddy(V, 8.3, 1.9, F1, C.oak)}{box(V, 8.75, 1.55, F1 + 0.01, 0.17, 0.17, 0.17, C.coral)}{box(V, 8.96, 1.72, F1 + 0.01, 0.17, 0.17, 0.17, C.sea)}{box(V, 8.84, 1.62, F1 + 0.18, 0.17, 0.17, 0.17, C.sun)}</Around>,

    /* The bathroom */
    <It id="bains">{shell(9.9, 2.1, F1, 2.7, '#a9d9e8', '#ffffff', 'tiles', rows(210, SEEN - 10, 20, 20))}{box(V, 10.24, 0.02, F1, 0.16, 0.16, 0.72, '#ffffff')}{T.cushion(V, 10.04, 0, F1 + 0.74, 0.56, 0.44, 0.17, '#ffffff')}{rod(V, [10.31, 0.06, F1 + 0.88], [10.31, 0.06, F1 + 1.04], 0.03, C.stone, [10.31, 0.18, F1 + 1.04])}{bath()}</It>,
    <It id="miroir">{T.mirrorOval(V, 10.36, 0, F1 + 1.5, C.sun)}</It>,
  );
}

/* ── What is cut, the roof, the ground, the neighbour ─────────────────────── */

const Neighbour = () => {
  const x = 13.15, y = 1.35;
  return G(
    <It id="mur">{face(V.poly([[12.22, 0, 0], [12.22, D, 0], [12.22, D, 6], [12.22, 0, 6]]), 'r', C.cream)}{bricks(V, 'r', [12.22, D, 6], 235, 590, 4, 12)}{pane(V, 'r', [12.22, 1.75, 4.6], 70, 105, { sill: true })}</It>,
    <It id="cheminee">{box(V, 8.3, 0.7, 7.3, 0.62, 0.62, 1.55, C.coral)}{bricks(V, 'f', [8.3, 1.32, 8.75], 62, 105, 2, 4)}{box(V, 8.23, 0.63, 8.85, 0.76, 0.76, 0.12, '#ffffff')}{pushed(V, 'z', ring(8.61, 1.01, 0.15), 8.97, 9.25, C.brick, { soft: true })}</It>,
    <Around from={4}>{face(V.poly([[12.22, 0, 0], [22, 0, 0], [22, D, 0], [12.22, D, 0]]), 't', '#e6e9f0')}{line(V.on('g', [12.22, 0, 0], `${Array.from({ length: 14 }, (_, i) => `M${i * 60 + 20} 140L${i * 60 + 20} 250`).join('')}M0 196L900 196`))}</Around>,
    <It id="maison">{house(V, x, -2.2, 0, 4.4, y + 2.2, 5.5, { wall: C.sun, roof: C.sea, win: [1, 0], top: 1.7, seed: 5, size: 28, chimney: false })}{put(V, 'f', [x, y, 0.42], R(0, 0, 440, 42), '#ffffff')}{words(V, 'f', [x + 1.2, y, 2.64], 'la porte', 46, C.coral)}{put(V, 'f', [x + 2.0, y, 2.15], RR(0, 0, 25, 20, 2), C.deep)}{words(V, 'f', [x + 2.125, y, 2.0], '12', 15, '#ffffff')}</It>,
    <It id="volet">{[3.05, 0.95].map(k => <g key={k}>{pane(V, 'f', [x + k, y, 5.05], 72, 128, { shut: C.leaf, sill: false })}</g>)}</It>,
    <It id="balcon">{balcony(V, x + 0.45, y, 3.55, 1.65, 0.42, C.deep)}{bush(V, x + 0.72, y + 0.24, 3.56, 0.17, C.leaf, 3, C.coral)}{bush(V, x + 1.12, y + 0.24, 3.56, 0.17, C.leaf, 5, C.rose)}</It>,
    <It id="porte">{box(V, x + 0.62, y, 0, 1.3, 0.34, 0.14, '#ffffff')}{T.door(V, x + 0.8, y, 0.14, C.coral, { w: 0.92, h: 2.1, glass: true })}</It>,
    <It id="sonnette">{put(V, 'f', [x + 2.03, y, 1.52], RR(0, 0, 17, 26, 3), '#ffffff')}{put(V, 'f', [x + 2.03, y, 1.52], O(8.5, 9, 4.6), C.coral)}{mark(V, 'f', [x + 2.03, y, 1.52], 'M3.5 19L13.5 19M3.5 22L13.5 22')}</It>,
  );
};
/** Things that sleep in the ground: a shell of long ago, a bone, an old boot, stones, roots. */
const EARTH: [number, number, string][] = [
  [-4.7, -0.02, 'M0 0Q8 30 -6 56M3 22Q20 32 22 56M2 14Q-22 26 -28 48M8 0Q18 18 38 26M-2 40Q10 50 6 70M20 40Q30 44 34 58'], [-3, -0.75, 'M0 0Q6 -10 16 -8Q26 -4 22 6Q10 12 0 0Z'], [-1.2, -0.45, 'M0 0Q4 -7 11 -5Q18 -2 14 5Q6 8 0 0Z'],
  [-2.2, -1.5, 'M0 0C-14 -4 -12 -26 6 -26C24 -26 28 0 10 10C-12 20 -32 4 -28 -18M0 0C4 4 12 0 11 -7C10 -13 1 -13 1 -8M-8 -18L-14 -24M-10 -6L-20 -6M2 -22L2 -31M16 -20L23 -26M20 -6L28 -4M10 4L14 12M-4 8L-8 15'], [6.4, -0.72, 'M0 0Q6 -10 16 -8Q26 -4 22 6Q10 12 0 0Z'],
  [8.2, -0.85, 'M0 0C-6 -8 -16 -2 -10 6C-18 10 -10 20 -2 14L30 4C38 12 48 4 42 -2C50 -8 40 -18 32 -12Z'], [10.6, -0.55, 'M0 0Q4 -7 11 -5Q18 -2 14 5Q6 8 0 0Z'], [12.2, -1.1, 'M0 0L0 24C0 30 6 30 14 30L34 30C38 24 32 20 24 18C18 16 16 10 16 0ZM0 6L16 6M18 18L22 14M22 20L26 16'], [14.4, -0.6, 'M0 0Q6 -10 16 -8Q26 -4 22 6Q10 12 0 0Z'],
];
export function Front({ half }: { half?: Half }) {
  const e = 0.24, x = 13.15, y = 1.35;
  return G(
    <It id="toit">{slope(V, [6, D, TOP + 0.12], [6, -0.12, TOP + 0.12], [6.55, 0, -2.74], 'r', C.brick, 3, 30, true)}{face(V.poly([[6, D, TOP + 0.12], [6, -0.12, TOP + 0.12], [-0.55, -0.12, 5.73], [-0.55, D, 5.73]]), 't', C.brick)}{line(V.on([[-6.55 / 7.1, 0, -2.74 / 7.1], [0, -1, 0]], [6, D, TOP + 0.12], [40, 90, 140, 190, 240].map(k => `M0 ${k}L710 ${k}`).join('') + Array.from({ length: 23 }, (_, i) => `M${i * 30 + 20} 0L${i * 30 + 20} 262`).join('')))}</It>,
    half !== 'l' && Neighbour(),
    <path d={`${cut([[-30, 0], [40, 0], [40, -12], [-30, -12]])}${cut([[0.6, -0.2], [5.5, -0.2], [5.5, -2.3], [0.6, -2.3]])}`} className="k" fillRule="evenodd" />,
    <path className="mv-earth" d={EARTH.map(([a, b, d]) => V.on('f', [a, D, b], d)).join('')} />,
    ink(bar(-0.22, -0.2, 0.22, 6.1)), ink(bar(12, -0.2, 0.22, 6.1)), ink(bar(0, F1 - 0.2, 12, 0.2)), ink(bar(0, F2 - 0.2, 12, 0.2)), ink(bar(4.84, 0, 0.12, 2.7)), ink(bar(7.54, 0, 0.12, 2.7)), ink(bar(4.84, F1, 0.12, 2.7)), ink(bar(7.14, F1, 0.12, 2.7)), ink(bar(9.84, F1, 0.12, 2.7)),
    ink(cut([[-0.55, F2 - 0.07], [6, TOP + 0.12], [12.55, F2 - 0.07], [12.55, F2 - 0.07 - e], [6, TOP + 0.12 - e], [-0.55, F2 - 0.07 - e]])),
    half !== 'l' && <Around from={6}>{streetLamp(V, 12.75, 2.2, 0, 2.7)}</Around>,
    half !== 'l' && <Around from={3}>{T.ladder(V, x + 2.62, y + 0.62, 0, 3.1, 0.34, 0.46, C.wood)}<Person look={WHO.lucien} {...who(x + 2.86, y + 0.72, 1.3)} high={84} pose={{ n: [0, -83], h: [1, -50], head: [-0.6, -9.4], tilt: -6, a: [[-10, -72], [-3, -60]], b: [[14, -84], [22, -96]], ha: 'fist', hb: 'fist', l: [[-2, -28], [-4, -4]], m: [[9, -36], [6, -15]] }} shadow={false} flip far={<g transform="rotate(38)"><path d="M-1 6L1 6L1.6 -12L-1.6 -12Z" className="f" fill={C.wood} /><path d="M-3 -12L3 -12L3 -17L-3 -17Z" className="f" fill={C.stone} /><path d="M-3 -17L3 -17L2 -24L-2.4 -23Z" className="f" fill={C.coral} /></g>} near={<g><path d="M-6 6Q0 -4 6 6" className="l" style={{ strokeWidth: 1.2 }} /><path d="M-7 6L7 6L6 19L-6 19Z" className="f" fill={C.stone} /><path d="M-7 6L7 6L6.6 9L3 9L2 13L-1 9L-6.6 9Z" className="f" fill={C.coral} /></g>} /></Around>,
  );
}
/** The whole picture, or what one page shows of it. */
export const Maison = ({ half }: { half?: Half }) => G(Back({ half }), half !== 'r' && Left(), Middle(), half !== 'l' && Right(), Front({ half }));
