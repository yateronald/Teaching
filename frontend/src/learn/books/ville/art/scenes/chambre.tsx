// Chapter 1, closer: the room of Zélie, without its roof. One page, 500 x 700.
import { C, INK, tone, view, type P2, type P3 } from '../axo';
import { Around, It } from '../it';
import { Person, WHO } from '../people';
import { blot, box, disc, face, G, ink, line, mark, O, put, pushed, R, rod, RR, shade, turned, words } from '../solid';
import * as T from '../things';
import { bush, Pigeon } from '../town';

const V = view(33, 34, 85, 192, 262), W = 4.05, D = 3.7, H = 2.35;
const at = (x: number, y: number, z: number) => { const [a, b] = V.p(x, y, z); return { x: a, y: b }; };

/** The room itself: two walls, their thickness cut in ink, and the boards. */
function room() {
  let boards = ''; for (let i = 1; i < 16; i++) { const y = i * 23.4; boards += `M0 ${y}L${W * 100} ${y}`; for (let j = (i % 4) * 52 + 24; j < W * 100; j += 208) boards += `M${j} ${y}L${j} ${y + 23.4}`; }
  let stripes = ''; for (let i = 1; i < 21; i++) stripes += `M${i * 20} 0L${i * 20} ${H * 100 - 12}`;
  let side = ''; for (let i = 1; i < 19; i++) side += `M${i * 20} 0L${i * 20} ${H * 100 - 12}`;
  return G(
    <It id="sol">{face(V.poly([[0, 0, 0], [W, 0, 0], [W, D, 0], [0, D, 0]]), 't', C.wood)}{line(V.on('g', [0, 0, 0], boards))}</It>,
    <Around from={3}>
      {face(V.poly([[0, 0, 0], [W, 0, 0], [W, 0, H], [0, 0, H]]), 'f', '#cfe8f3')}{line(V.on('f', [0, 0, H], stripes))}
      {face(V.poly([[0, 0, 0], [0, D, 0], [0, D, H], [0, 0, H]]), 'r', '#cfe8f3')}{line(V.on('r', [0, D, H], side.replace(/M(\d+) 0L(\d+)/g, 'M$1 0L$2').split('M').filter(s => parseFloat(s) < D * 100).map(s => (s ? `M${s}` : '')).join('')))}
      {put(V, 'f', [0, 0, 0.12], R(0, 0, W * 100, 12), '#ffffff')}{put(V, 'r', [0, D, 0.12], R(0, 0, D * 100, 12), '#ffffff')}
    </Around>,
    ink(V.poly([[-0.16, -0.16, H], [W, -0.16, H], [W, 0, H], [0, 0, H], [0, D, H], [-0.16, D, H]])), ink(V.poly([[W, -0.16, H], [W, 0, H], [W, 0, 0], [W, -0.16, 0]])), ink(V.poly([[-0.16, D, H], [0, D, H], [0, D, 0], [-0.16, D, 0]])),
    ink(V.poly([[0, D, 0], [W, D, 0], [W, D, -0.16], [-0.16, D, -0.16], [-0.16, D, 0]])), ink(V.poly([[W, D, 0], [W, -0.16, 0], [W, -0.16, -0.16], [W, D, -0.16]])),
  );
}
/** The window on the sea. */
function win() {
  const x = 1.62, z = 0.98, w = 1.12, h = 1.06, p: P3 = [x, 0, z + h];
  return G(<Around from={5}>{T.windowIn(V, x, 0, z, w, h, { sky: '#e4f5fb', view: G(put(V, 'f', p, R(0, 52, 112, 54), '#62b3da'), put(V, 'f', p, O(82, 46, 15), C.sun), put(V, 'f', p, 'M0 70L16 56L30 70L30 60L44 50L58 60L58 78L76 66L94 78L112 70L112 106L0 106Z', C.coral), mark(V, 'f', p, 'M30 70L30 106M58 78L58 106M8 80L20 80M40 74L50 74M70 88L84 88')) })}{T.curtains(V, x, 0, z - 0.22, w, h + 0.36, C.sun, 0.86)}</Around>);
}
function tableNight() {
  const x = 0.08, y = 1.74, w = 0.6, d = 0.5;
  return G(shade(V, x, y, 0, w, d, 0.5), ...([[0.05, d - 0.05], [w - 0.05, d - 0.05], [w - 0.05, 0.05]] as P2[]).map(([i, j]) => rod(V, [x + i, y + j, 0], [x + i, y + j, 0.16], 0.04, C.oak)), box(V, x, y, 0.14, w, d, 0.44, C.oak));
}
/** The switch, the socket, and the bulb that hangs without a shade. */
const plug = () => G(put(V, 'f', [3.28, 0, 0.46], RR(0, 0, 15, 15, 3), '#ffffff'), put(V, 'f', [3.28, 0, 0.46], O(7.5, 7.5, 5), C.stone), put(V, 'f', [3.28, 0, 0.46], `${O(5.6, 7.5, 0.9)}${O(9.4, 7.5, 0.9)}`, INK));
const toggle = () => G(put(V, 'f', [3.26, 0, 1.4], RR(0, 0, 17, 17, 3), '#ffffff'), put(V, 'f', [3.26, 0, 1.4], R(5, 4, 7, 9), C.coral), mark(V, 'f', [3.26, 0, 1.4], 'M5 8L12 8'));
function bulb() {
  const [x, y] = V.p(2.1, 1.6, 2.42);
  return <g><path d={`M${x} ${y}L${x} ${y - 74}`} className="o" /><path d={`M${x - 5} ${y}h10v11h-10z`} className="f" fill={C.stone} /><path d={`M${x - 5} ${y + 3.5}h10M${x - 5} ${y + 7}h10`} className="l" /><path d={`M${x - 5} ${y + 11}C${x - 5} ${y + 17} ${x - 13} ${y + 19} ${x - 13} ${y + 29}A13 13 0 0 0 ${x + 13} ${y + 29}C${x + 13} ${y + 19} ${x + 5} ${y + 17} ${x + 5} ${y + 11}Z`} className="f" fill={C.sun} /><path d={`M${x - 3} ${y + 12}l-2 13l3 -3l2 3l2 -3l3 3l-2 -13`} className="l" /></g>;
}
/** Pyjamas thrown on the bed: a jacket and its trousers. */
const nightwear = () => { const p: P3 = [1.42, 0.5, 0.665]; return G(put(V, 'g', [1.72, 0.84, 0.66], 'M0 0L36 6L74 -4L78 12L42 20L76 32L72 48L34 38L-2 30Z', C.rose), mark(V, 'g', [1.72, 0.84, 0.66], 'M34 20L42 20M8 4L6 30M16 5L14 32'), put(V, 'g', p, 'M10 4L22 -10L36 -14L42 -4L56 -2L62 16L48 20L50 48L8 52L8 24L-8 26L-12 10Z', C.rose), mark(V, 'g', p, 'M28 -12L30 50M36 -14L30 0L22 -10M14 2L14 50M44 0L44 48M34 12L34.2 12.2M34 24L34.2 24.2M34 36L34.2 36.2')); };
function duvet() {
  // Pushed to the foot of the bed.
  const x = 1.0, y = 0.06, z = 0.66, L = 128, d = 146;
  return G(put(V, 'r', [x + 1.28, y + 1.5, z], `M0 0L${d} 0L${d} 40Q${d * 0.8} 46 ${d * 0.6} 41T${d * 0.3} 42T0 41Z`, C.coral), put(V, 'f', [x, y + 1.5, z], `M0 0L${L} 0L${L} 41Q${L * 0.9} 47 ${L * 0.78} 42T${L * 0.52} 43T${L * 0.26} 42T0 44Z`, C.coral), face(V.on('g', [x, y, z], `M0 4L${L} 0L${L} 150L0 150Q-9 118 -2 92T-4 40Q-8 20 0 4Z`), 't', C.coral), mark(V, 'g', [x, y, z], [0.25, 0.5, 0.75].map(t => `M${L * t} 1Q${L * t + 4} 74 ${L * t} 150`).join('') + [0.33, 0.66].map(t => `M-3 ${150 * t}Q${L / 2} ${150 * t + 6} ${L} ${150 * t}`).join('')), mark(V, 'f', [x, y + 1.5, z], `M${L * 0.18} 8Q${L * 0.16} 24 ${L * 0.2} 38M${L * 0.5} 6Q${L * 0.53} 22 ${L * 0.49} 38M${L * 0.8} 9Q${L * 0.78} 26 ${L * 0.81} 37`));
}
export function Chambre() {
  const bx = 0.1, by = 0.1, bed = { w: 2.2, d: 1.44, frame: C.oak };
  return G(
    room(),
    win(),
    <It id="affiche">{put(V, 'r', [0, 2.72, 2.02], R(0, 0, 74, 98), '#ffffff')}{put(V, 'r', [0, 2.72, 2.02], R(5, 5, 64, 88), '#62b3da')}{put(V, 'r', [0, 2.72, 2.02], 'M5 93L5 66Q22 56 38 66T69 62L69 93Z', C.leaf)}{put(V, 'r', [0, 2.72, 2.02], 'M20 64L20 34L26 28L32 34L32 62ZM34 63L34 44L50 44L50 63Z', '#ffffff')}{put(V, 'r', [0, 2.72, 2.02], O(52, 22, 8), C.sun)}</It>,
    <It id="interrupteur">{toggle()}</It>, <It id="prise">{plug()}</It>,
    <It id="radiateur">{T.radiator(V, 1.78, 0.02, 0.04, 0.98, '#ffffff')}</It>,
    <Around from={7}>{T.bedFrame(V, bx, by, 0, bed)}</Around>,
    <It id="matelas">{box(V, bx + 0.1, by + 0.03, 0.32, 2.06, 1.38, 0.24, '#e9eef6')}{mark(V, 'f', [bx + 0.1, by + 1.41, 0.45], `M0 0L206 0${Array.from({ length: 10 }, (_, i) => `M${i * 20 + 10} -9L${i * 20 + 14} -5M${i * 20 + 10} 6L${i * 20 + 14} 10`).join('')}`)}</It>,
    <It id="drap">{put(V, 'g', [bx + 0.1, by + 0.03, 0.565], 'M0 0L104 0L104 138L0 138Z', '#d8ecfa')}{put(V, 'f', [bx + 0.1, by + 1.41, 0.565], 'M0 0L104 0L104 18Q80 24 60 19T20 20T0 18Z', '#d8ecfa')}{mark(V, 'g', [bx + 0.1, by + 0.03, 0.565], 'M54 8Q70 40 60 70T70 128M80 14Q90 60 82 96M46 100Q58 110 52 128')}</It>,
    <Around from={7}>{T.cushion(V, bx + 0.16, by + 0.1, 0.57, 0.42, 0.6, 0.17, '#ffffff')}{T.cushion(V, bx + 0.16, by + 0.74, 0.57, 0.42, 0.6, 0.17, '#ffffff')}</Around>,
    <It id="couette">{duvet()}</It>,
    <It id="pyjama">{nightwear()}</It>,
    <It id="tabledenuit">{tableNight()}</It>,
    <It id="tiroir">{(() => { const x = 0.13, y = 2.24, z = 0.36; return G(box(V, x, y, z, 0.5, 0.24, 0.16, C.wood, { t: '#ffffff' }), put(V, 'f', [x + 0.24, y + 0.24, z + 0.08], O(0, 0, 3), C.sun), mark(V, 'f', [x - 0.02, y, z], 'M0 2L54 2L54 14L0 14Z'), put(V, 'g', [x + 0.05, y + 0.03, z + 0.16], 'M2 3L20 0L22 15L4 17ZM24 4L38 2L37 16L25 17Z', C.lilac)); })()}</It>,
    <It id="reveil">{T.clockAlarm(V, 0.24, 2.06, 0.58, C.coral)}</It>,
    <It id="bougie">{blot(V, 0.52, 1.94, 0.58, 0.07, 0.2)}{turned(V, 0.52, 1.94, 0.58, [[0.09, 0], [0.09, 0.025]], C.sea)}{turned(V, 0.52, 1.94, 0.605, [[0.035, 0], [0.035, 0.2]], '#ffffff')}{(() => { const { x, y } = at(0.52, 1.94, 0.8); return <><path d={`M${x} ${y}v-4`} className="l" /><path d={`M${x} ${y - 3}c-5 -4 -3 -9 0 -14c3 5 5 10 0 14z`} className="f" fill={C.sun} /></>; })()}</It>,
    <Around from={9}>{T.rug(V, 1.1, 2.42, 0, 2.0, 1.02, C.sea, C.cream)}</Around>,
    <It id="chaussons">{T.slippers(V, 1.05, 1.82, 0, C.leaf)}</It>,
    <It id="coussin">{T.cushion(V, 1.42, 2.98, 0.02, 0.56, 0.52, 0.2, C.sun)}{(() => { const { x, y } = at(1.7, 3.24, 0.21); return <circle cx={x} cy={y} r="2.4" className="k n" />; })()}</It>,
    <It id="livre">{(() => { const p: P3 = [2.38, 2.78, 0.02]; return G(put(V, 'g', p, 'M-2 -2L62 -2L62 46L-2 46Z', C.brick), put(V, 'g', [2.38, 2.78, 0.05], 'M0 2Q14 -5 30 2L30 44Q14 37 0 44ZM30 2Q46 -5 60 2L60 44Q46 37 30 44Z', '#ffffff'), mark(V, 'g', [2.38, 2.78, 0.05], 'M5 10Q14 5 25 10M5 17Q14 12 25 17M5 24Q14 19 25 24M5 31Q14 26 20 29M35 10Q46 5 55 10M35 17Q46 12 55 17M35 24Q46 19 55 24')); })()}</It>,
    // The chair, its radio
    <Around from={6}>{(() => { const x = 3.34, y = 0.5, c = C.leaf; return G(shade(V, x, y, 0, 0.5, 0.5, 0.45), ...([[0.03, 0.03], [0.47, 0.03]] as P2[]).map(([i, j]) => rod(V, [x + i, y + j, 0], [x + i, y + j, 1.0], 0.04, c)), box(V, x + 0.03, y, 0.64, 0.44, 0.03, 0.3, c), ...([[0.03, 0.47], [0.47, 0.47]] as P2[]).map(([i, j]) => rod(V, [x + i, y + j, 0], [x + i, y + j, 0.46], 0.04, c)), box(V, x, y, 0.46, 0.5, 0.5, 0.05, c)); })()}</Around>,
    <It id="radio">{T.radio(V, 3.42, 0.62, 0.51, C.sea)}</It>,
    // Her things: the suitcase that is still open, the plant
    <Around from={8}>{(() => { const x = 2.95, y = 1.62; return G(shade(V, x, y, 0, 0.92, 0.62, 0.2), box(V, x, y, 0, 0.92, 0.62, 0.22, C.coral, { t: '#ffffff' }), put(V, [[1, 0, 0], [0, 0.34, -0.94]], [x, y - 0.22, 0.8], R(0, 0, 92, 60), C.coral), put(V, [[1, 0, 0], [0, 0.34, -0.94]], [x, y - 0.21, 0.79], R(6, 6, 80, 50), '#ffffff'), put(V, 'g', [x + 0.05, y + 0.05, 0.225], 'M2 4L36 0L40 26L4 30Z', C.sea), put(V, 'g', [x + 0.05, y + 0.05, 0.23], 'M44 6L78 2L80 22L46 28Z', C.sun), put(V, 'g', [x + 0.05, y + 0.05, 0.23], 'M6 34L38 30L42 50L8 52Z', C.leaf), put(V, 'g', [x + 0.05, y + 0.05, 0.23], 'M48 34L80 30L78 50L50 52Z', C.lilac)); })()}{T.plant(V, 0.4, 3.28, 0, 0.8, C.leaf, C.brick)}</Around>,
    <Around from={4}><Person look={WHO.zelieNight} {...at(3.76, 3.3, 0)} high={146} pose="yawn" mood="sleep" flip /></Around>,
    <It id="ampoule">{bulb()}</It>,
    <Pigeon {...at(2.36, 0.05, 0.98)} s={1.05} flip />,
  );
}
export { bush, disc, pushed, tone, words };
