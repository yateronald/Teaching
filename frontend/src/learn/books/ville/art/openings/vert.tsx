// 12. Half past four: the crown of the tree is the title, and a swing hangs from it.
import { Beast } from '../beasts';
import { C } from '../axo';
import { f } from '../clothes';
import { man } from '../facade';
import { daisy, scatter, tufts, tulip } from '../greens';
import { Around } from '../it';
import { POSES, WHO } from '../people';
import { G, line } from '../solid';
import { crown, Pigeon } from '../town';

export const Vert = ({ on }: { on: boolean }) => G(
  <Around from={0}><path d="M0 0H500V700H0Z" className="t n" fill="#ffe7bd" /><circle cx="436" cy="330" r="46" className="f" fill={C.sun} style={{ fill: C.sun }} /><path d="M0 402Q140 342 270 380T500 360V700H0Z" className="f" fill="#cdeab0" style={{ fill: '#cdeab0' }} /><path d="M0 470Q180 424 320 452T500 446V700H0Z" className="f" fill={C.meadow} style={{ fill: C.meadow }} /></Around>,
  <Around from={0}>{f('M196 560Q232 470 216 330L170 262L190 252L230 300L240 220H266L268 300L306 246L326 256L286 330Q270 470 316 560Z', C.oak)}<g className="is-crown">{crown(96, 178, 96, '#3d9460', 5)}{crown(404, 178, 96, '#3d9460', 8)}{crown(250, 126, 146, C.leaf, 3)}</g></Around>,
  <g className={on ? 'mv-letters is-on' : 'mv-letters'}>
    <text x="250" y="126" fontSize="66" textAnchor="middle" className="mv-paint" fill={C.sun} letterSpacing="-2">Un après-</text>
    <text x="250" y="200" fontSize="66" textAnchor="middle" className="mv-paint" fill="#ffffff" letterSpacing="-2">midi au vert</text>
  </g>,
  <Around>
    {line('M362 250L394 440M420 246L452 432', 3)}{f('M384 436L462 428L463 438L385 446Z', C.coral)}
    {man({ look: { ...WHO.leo, cut: 'stripes', top: '#ffffff', more: C.coral, low: C.sea, bare: undefined }, x: 420, y: 470, high: 150, mood: 'laugh', pose: { ...POSES.sit, a: [[-13, -58], [-18, -74]], b: [[14, -58], [12, -74]], ha: 'fist', hb: 'fist' } })}
    {man({ look: WHO.zelie, x: 116, y: 580, high: 196, mood: 'smile', pose: { ...POSES.sit, l: [[17, -14], [34, -6]], m: [[20, -14], [40, -5]], h: [0, -14], n: [-1, -48], a: [[-9, -32], [4, -28]], b: [[11, -32], [18, -34]], ha: 'fist', hb: 'fist' } })}
    {f('M136 500L166 492L170 516L140 522Z', '#ffffff')}{line('M142 506l20 -5M144 512l20 -5')}
    <Beast id="ecureuil" x={300} y={566} k={0.86} /><Beast id="papillon" x={58} y={392} k={0.5} r={-16} /><Beast id="papillon" x={330} y={424} k={0.34} r={20} />
    {daisy(420, 588, 76, 25)}{daisy(462, 592, 52, 20)}{tulip(380, 590, 40, 0.7, C.coral)}{tulip(30, 588, 56, 0.8, C.coral)}{daisy(66, 592, 36, 16)}
    {tufts([...scatter(14, 20, 520, 460, 60, 3), ...scatter(14, 10, 600, 480, 90, 5)])}
  </Around>,
  <Pigeon x={196} y={266} s={1.5} />,
);
