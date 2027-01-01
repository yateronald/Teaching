// The pictures of the dialogues: a strip of street, 500 x 236, all white but for the thing they speak of.
import { C, view, type P3 } from './axo';
import { Around } from './it';
import { Person, WHO } from './people';
import { box, face, G, line, mark, put, R, RR, words } from './solid';
import { BRUSH, CASE, POT } from './marks';
import * as T from './things';
import { bush, pane, Pigeon, streetLamp } from './town';

const V = view(17, 15, 92, 96, 196);
const who = (x: number, y: number, z = 0) => { const [a, b] = V.p(x, y, z); return { x: a, y: b }; };

const step = (x: number, y: number): [number, number, number, number, P3] => [x, y, 0.62, 0.42, [x, y, 0]];
const stool = (x: number, y: number) => { const [a, b, w, d, p] = step(x, y); return G(<path className="s" d={V.on('g', p, R(0, 0, 90, 42))} />, box(V, a, b, 0, 0.07, d, 0.44, C.wood), box(V, a + w - 0.07, b, 0, 0.07, d, 0.44, C.wood), box(V, a - 0.03, b, 0.44, w + 0.06, d, 0.06, C.wood)); };
const street = G(
  <Around>{face(V.poly([[-3, -0.1, 0], [8, -0.1, 0], [8, 3, 0], [-3, 3, 0]]), 't', '#e6e9f0')}{line(V.on('g', [-3, 0, 0], [70, 118, 166].map(y => `M0 ${y}L1100 ${y}`).join('') + Array.from({ length: 30 }, (_, i) => { const r = i % 2, u = Math.floor(i / 2) * 78 + r * 39; return `M${u} ${70 + r * 48}L${u} ${118 + r * 48}`; }).join('')))}
    {face(V.poly([[-3, 0, 0], [8, 0, 0], [8, 0, 4], [-3, 0, 4]]), 'f', C.cream)}{put(V, 'f', [-3, 0, 0.36], R(0, 0, 1100, 36), C.sand)}{line(V.on('f', [-3, 0, 0.36], Array.from({ length: 14 }, (_, i) => `M${i * 80 + 30} 0L${i * 80 + 30} 36`).join('')))}
    {pane(V, 'f', [-0.75, 0, 2.02], 78, 118, { shut: C.leaf })}{pane(V, 'f', [3.55, 0, 2.02], 78, 118, { shut: C.leaf })}{pane(V, 'f', [5.3, 0, 2.02], 78, 118, { shut: C.leaf })}
    {bush(V, -1.1, 0.28, 0, 0.26, C.leaf, 3, C.coral)}</Around>,
  streetLampWhite(),
);
function streetLampWhite() { return <Around>{streetLamp(V, 4.55, 1.25, 0, 1.9)}</Around>; }
export const Rue = () => (
  <svg viewBox="0 -12 500 250" preserveAspectRatio="xMidYMax slice" className="mv-ax" aria-hidden="true">
    {street}
    {/* The only colour of the town */}
    <g className="is-lit">{box(V, 1.42, 0, 0, 1.24, 0.3, 0.12, '#ffffff')}{T.door(V, 1.6, 0, 0.12, C.coral, { w: 0.9, h: 1.86, glass: true, beyond: '#ffffff' })}{put(V, 'f', [2.66, 0, 1.5], RR(0, 0, 13, 20, 2), '#ffffff')}{mark(V, 'f', [2.66, 0, 1.5], 'M3 14L10 14M6.5 5L6.7 5.2')}{words(V, 'f', [2.05, 0, 2.13], 'la porte', 29, C.coral)}</g>
    <g className="is-lit">
      {stool(2.95, 0.62)}
      <Person look={WHO.lucien} {...who(3.28, 0.86, 0.5)} high={150} flip mood="smile" pose={{ a: [[-12, -68], [-9, -55]], ha: 'fist', b: [[14, -80], [23, -92]], hb: 'fist', head: [0.6, -9.4], tilt: 4 }} far={BRUSH} near={POT} shadow={false} />
      <Person look={WHO.zelie} {...who(0.75, 1.3)} high={148} mood="oh" pose={{ n: [1, -83], h: [0, -49], a: [[-12, -68], [-17, -54]], ha: 'fist', b: [[13, -78], [25, -86]], hb: 'point', head: [1.2, -9.3], tilt: -4 }} near={CASE} />
    </g>
    <Pigeon {...who(4.55, 1.25, 2.47)} s={1.25} flip />
  </svg>
);
