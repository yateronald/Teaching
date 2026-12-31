// The openings of the chapters 5 to 7: above the valley, the level crossing, the pass.
import { CarBack } from './car';
import { C, dark, n } from './ink';
import { Cloud, Cypress, Rail, Sun, Tree } from './kit';
import { Marmot, Peak, Poteau, Sheep } from './mount';
import { dashes, front, pt, strip, type Lay } from './road';
import { Posted } from './signs';
import { CaravanBack } from './tow';
import { Barrier, Cross, Train } from './train';

/** 5. On the great bridge, ten to eleven: everything holds by its cables. */
export function Bridge() {
  const l: Lay = { x: 150, y: 206, w: 150, h: 214 }, U = -1.28;
  const mast = (z: number, i: number) => { const top = 690, [x0, y0] = pt(l, z, U, 0), s = 1 / z, [, y1] = pt(l, z, U, top); return <g key={i}><path d={`M${n(x0 - 34 * s)} ${n(y0)}L${n(x0 - 9 * s)} ${n(y1)}H${n(x0 + 9 * s)}L${n(x0 + 34 * s)} ${n(y0)}H${n(x0 + 15 * s)}L${n(x0)} ${n(y0 - 330 * s)}L${n(x0 - 15 * s)} ${n(y0)}Z`} fill="#f4f1e8" /><path d={`M${n(x0)} ${n(y1)}H${n(x0 + 9 * s)}L${n(x0 + 34 * s)} ${n(y0)}H${n(x0 + 15 * s)}L${n(x0)} ${n(y0 - 330 * s)}Z`} fill="#cfc9b8" /></g>; };
  const cables = (z: number, near: number[], far: number[]) => [...near, ...far].map((q, i) => { const list = i < near.length ? near : far, k = i % near.length, [a, b] = pt(l, z, U, 660 - (list.length - 1 - k) * 62), [c, d] = pt(l, q, U, 22); return `M${n(a)} ${n(b)}L${n(c)} ${n(d)}`; }).join('');
  return (
    <>
      <path d="M0 0H300V420H0Z" fill="#58afe0" /><path d="M0 108H300V214H0Z" fill="#83c6ea" /><path d="M0 160H300V214H0Z" fill="#b4dff2" />
      <Cloud x={226} y={126} s={0.62} /><Cloud x={286} y={160} s={0.4} flip /><Cloud x={36} y={150} s={0.44} fill="#e6f4fb" />
      <path d="M0 196L34 178L66 192L104 172L150 192L196 176L236 190L272 170L300 184V240H0Z" fill="#7fb0c6" /><path d="M0 208L50 192L110 206L168 194L230 208L300 190V260H0Z" fill="#6aa58d" />
      <path d="M0 206H300V420H0Z" fill="#8fbd63" /><path d="M190 208L300 204V240L214 226Z" fill="#c8d873" /><path d="M200 230L300 244V300L232 262Z" fill="#6ea450" /><path d="M0 210L78 208L40 232L0 238Z" fill="#c8d873" /><path d="M0 240L36 234L0 276Z" fill="#6ea450" />
      <path d="M300 214Q262 212 252 222T222 236Q206 244 232 254T300 288V276Q258 254 250 248T266 234Q280 224 300 224Z" fill="#5aa9d6" />
      <g>{[[266, 214], [274, 217], [282, 213], [258, 217]].map(([x, y]) => <path key={x} d={`M${x} ${y}v-4l3.500 -3l3.500 3v4Z`} fill={x % 4 ? '#fff' : C.cream} />)}<path d="M264 211l3.500 -3l3.500 3ZM273 214l3.500 -3l3.500 3Z" fill={C.brick} /></g><Tree x={288} y={262} s={0.16} /><Tree x={278} y={268} s={0.2} /><Tree x={246} y={270} s={0.14} />
      {/* the other side of the motorway, then ours */}
      <path d={strip(l, -3.6, -1.6, 1, 60)} fill={dark(C.tar, 0.1)} /><path d={dashes(l, -2.6, { from: 1, to: 14, gap: 1, len: 0.5, half: 0.026 })} fill="#fff" /><path d={strip(l, -1.6, 1.16, 1, 60)} fill="#c3c9ce" /><path d={strip(l, -0.98, 1.02, 1, 60)} fill={C.tar} />
      <path d={strip(l, -0.94, -0.9, 1, 30) + strip(l, 0.82, 0.86, 1, 30)} fill="#fff" /><path d={dashes(l, -0.04, { from: 1.2, to: 16, gap: 1.05, len: 0.5, half: 0.024 })} fill="#fff" />
      <Rail l={l} u={-3.6} from={1.2} to={12} c="#e9ecee" h={44} />
      {mast(15, 3)}<path d={cables(15, [13.6, 12.2, 11.2, 10.4], [16.6, 18.6, 21, 24])} stroke="#fff" strokeWidth=".5" fill="none" />{mast(8, 2)}<path d={cables(8, [7.2, 6.3, 5.6, 5.1], [9, 10.2, 11.6, 13])} stroke="#fff" strokeWidth=".8" fill="none" />
      <path d={cables(3.6, [3.2, 2.5, 2, 1.6, 1.32, 1.1], [4, 4.6, 5.2, 5.8, 6.4, 7])} stroke="#fff" strokeWidth="1.300" fill="none" />{mast(3.6, 1)}
      <Rail l={l} u={-1.12} from={1.05} to={14} c="#e9ecee" h={40} /><Rail l={l} u={1.14} from={1.05} to={14} c="#e9ecee" h={44} />
      <CarBack x={pt(l, 4.1, 0.4)[0]} y={pt(l, 4.1, 0.4)[1]} s={0.19} /><CaravanBack x={pt(l, 3.1, 0.4)[0]} y={pt(l, 3.1, 0.4)[1]} s={0.33} /><path d={front(l, 9, -0.72, -0.34, 0, 62)} fill={C.red} /><path d={front(l, 9, -0.67, -0.39, 34, 56)} fill="#a9cfe2" />
      <Posted id="relatifs" x={254} y={330} s={0.6} h={66} />
    </>
  );
}

/** 6. Ten past twelve: the barrier is down, the train goes by, the wheat does not move. */
export function Crossing() {
  const l: Lay = { x: 150, y: 190, w: 128, h: 230 }, poppies = [[18, 300], [36, 282], [12, 330], [60, 306], [44, 338], [278, 300], [290, 324], [262, 284], [284, 352], [30, 372], [74, 286]];
  return (
    <>
      <path d="M0 0H300V420H0Z" fill="#8fd0ee" /><path d="M0 104H300V214H0Z" fill="#b7e0f2" /><Sun x={226} y={112} r={[40, 27, 17]} inks={['#c9e8f4', '#fbf3cf', '#ffe08a']} /><Cloud x={64} y={130} s={0.7} />
      <path d="M0 178Q70 156 150 168T300 154V230H0Z" fill="#8fbd63" />{[20, 34, 48, 62, 262, 276, 290].map((x, i) => <Cypress key={x} x={x} y={188} s={0.4 + (i % 3) * 0.07} c="#3f7a4d" />)}
      <path d="M0 190H300V420H0Z" fill="#f0c65a" /><path d={strip(l, -4.6, -4.2) + strip(l, -3.7, -3.4) + strip(l, -2.9, -2.65) + strip(l, -2.2, -2.02) + strip(l, 2.02, 2.2) + strip(l, 2.65, 2.9) + strip(l, 3.4, 3.7) + strip(l, 4.2, 4.6)} fill="#dcae3c" />
      <path d={strip(l, -1.45, 1.45)} fill="#a8c84c" /><path d={strip(l, -1, 1)} fill={C.tar} /><path d={dashes(l, 0, { from: 1, to: 3.3, gap: 0.5, len: 0.26, half: 0.024 })} fill="#fff" /><path d={strip(l, -0.95, -0.91, 1, 3.4) + strip(l, 0.91, 0.95, 1, 3.4)} fill="#fff" />
      <path d="M0 238H300V258H0Z" fill="#b5aa92" /><path d="M0 243H300V246H0ZM0 252H300V255.500H0Z" fill="#6b7078" /><path d="M108 238H192L196 258H104Z" fill={C.tar2} /><path d="M0 243H300V246H0ZM0 252H300V255.500H0Z" fill="#8a919a" />
      <Train x={262} y={247} s={1.02} n={3} />
      <path d={front(l, 3.05, -0.98, 0.98, 0, 9)} fill="#fff" /><Cross x={54} y={284} s={0.98} /><Barrier x={78} y={284} s={0.94} len={176} />
      {poppies.map(([x, y]) => <g key={`${x}${y}`}><path d={`M${x} ${y}V${y + 11}`} stroke="#5a8b40" strokeWidth="1.500" /><circle cx={x} cy={y} r="4.400" fill={C.red} /><circle cx={x} cy={y} r="1.500" fill={C.ink} /></g>)}
      <Posted id="temps" x={246} y={332} s={0.62} h={62} />
    </>
  );
}

/** 7. Five to two, at the pass: eight arms, and the sheep that never answer. */
export function Pass() {
  const l: Lay = { x: 118, y: 236, w: 120, h: 184, bend: z => 26 * Math.sin(Math.min(z, 6) * 1.1) };
  return (
    <>
      <path d="M0 0H300V420H0Z" fill="#5fb6e2" /><path d="M0 116H300V250H0Z" fill="#93d1ef" /><Cloud x={52} y={118} s={0.56} /><Cloud x={282} y={140} s={0.4} flip />
      <Peak x={40} y={250} w={230} h={136} /><Peak x={262} y={250} w={250} h={158} lean={-0.05} /><Peak x={150} y={252} w={170} h={92} c="#9db0c2" />
      <path d="M0 226Q70 206 140 230T300 214V420H0Z" fill="#a3cc6e" /><path d="M0 246Q90 232 190 250T300 240V420H0Z" fill="#8fbd63" /><path d="M0 300Q60 276 100 300T300 290V420H0Z" fill="#7aa94f" />
      <path d={strip(l, -1.1, 1.1, 1, 9, 40)} fill="#dfe6c8" /><path d={strip(l, -1, 1, 1, 9, 40)} fill={C.tar} /><path d={dashes(l, 0, { from: 1, to: 7, gap: 0.42, len: 0.22, half: 0.026 })} fill="#fff" />
      <Sheep x={30} y={262} s={0.6} /><Sheep x={52} y={256} s={0.46} flip /><Sheep x={270} y={262} s={0.5} flip /><Marmot x={54} y={326} s={0.78} />
      <path d="M196 336Q222 316 252 324T300 334V420H264Z" fill="#6d9a45" />
      <Poteau x={236} y={346} s={1.02} h={244} arms={[{ t: 'à', to: 1, c: C.red, w: 46 }, { t: 'en', to: -1, w: 54 }, { t: 'au', to: 1, w: 52 }, { t: 'chez', to: -1, c: C.yellow, w: 64 }, { t: 'aux', to: 1, w: 58 }, { t: 'du', to: -1, c: C.green, w: 50 }, { t: 'des', to: 1, c: C.green, w: 56 }]} />
      <g><path d="M252 348l8 -12l12 -2l10 10l2 6ZM214 350l5 -8l9 -1l6 9Z" fill="#a9b2ba" /><path d="M272 334l10 10l2 6h-10ZM228 341l6 9h-7Z" fill="#7d8790" /></g>
      <Posted id="lieux" x={82} y={336} s={0.52} h={50} />
    </>
  );
}
