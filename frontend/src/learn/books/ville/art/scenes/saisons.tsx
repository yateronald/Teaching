// Chapter 13: one corner of the square, four times: the same house, the same tree, the same lamp. 1000 x 700.
import { C, INK, n1, view, type P3, type View } from '../axo';
import { f } from '../clothes';
import { man } from '../facade';
import { scatter, tufts } from '../greens';
import { Around, Clip, It } from '../it';
import { CAST, POSES, WHO, type Look } from '../people';
import { bolt, brolly, cloud, flake, gust, leafOf, pool, rain, snow, snowman, sunny } from '../sky';
import { box, G, line, mark, put, R } from '../solid';
import { crown, house, Pigeon, streetLamp } from '../town';

const W = '#ffffff', warm = (l: Look, c: string, hat: string): Look => ({ ...l, cut: 'coat', top: c, hair: 'cap', hat, scarf: C.sun, low: C.deep });
const leo: Look = { ...WHO.leo, cut: 'coat', top: C.sun, low: C.sea, shoes: C.coral, bare: undefined };
const snowOn = (v: View, x: number, y: number, z: number, w: number, d: number, top: number) => { // a cover on the slope of the roof
  const a: P3 = [x - 0.2, y + d / 2, z + top + 0.16], b: P3 = [x + w + 0.2, y + d / 2, z + top + 0.16], s = (t: number, u: number): P3 => [x - 0.2 + (w + 0.4) * t, y + d / 2 + (d / 2 + 0.16) * u, z + top + 0.16 - (top + 0.1) * u], low = [0.62, 0.74, 0.6, 0.8, 0.66, 0.78, 0.6];
  const P = [a, b, ...low.map((u, i) => s(1 - i / 6, u))].map(q => v.p(...q)); let d2 = `M${P[0].map(n1).join(' ')}L${P[1].map(n1).join(' ')}L${P[2].map(n1).join(' ')}`; for (let i = 3; i < P.length; i++) { const [q, r] = [P[i - 1], P[i]]; d2 += `Q${n1((q[0] + r[0]) / 2)} ${n1((q[1] + r[1]) / 2 + 15)} ${r.map(n1).join(' ')}`; }
  return <path d={`${d2}Z`} className="t" fill={W} />;
};
const bare = (x: number, y: number, white?: boolean) => { const d = 'M0 0Q3 -60 0 -96M0 -70Q-16 -92 -40 -104M-20 -94Q-26 -112 -24 -124M0 -84Q20 -100 42 -108M22 -101Q24 -120 34 -132M0 -96Q-8 -124 -4 -148M-4 -124Q10 -134 14 -150M-40 -104L-54 -102M42 -108L56 -104'; return <g transform={`translate(${x} ${y})`}><path d={d} className="o" style={{ strokeWidth: 8 }} /><path d={d} className="o rd" style={{ strokeWidth: 5.2, stroke: C.oak }} />{white && <path d="M-40 -109L-22 -99M22 -106L42 -113M-10 -150Q-4 -156 2 -150M-58 -106L-46 -108M46 -112L58 -109" className="o rd" style={{ strokeWidth: 5, stroke: W }} />}</g>; };
const trunk = (x: number, y: number) => G(f(`M${x - 8} ${y}Q${x - 4} ${y - 34} ${x - 5} ${y - 80}H${x + 6}Q${x + 5} ${y - 34} ${x + 10} ${y}Z`, C.oak));
const LOOK = { h: { sky: '#d3e4f2', ground: '#f1f7fc', wall: '#fff3d9' }, p: { sky: '#d9f0f7', ground: '#c4e6a3', wall: '#fff3d9' }, e: { sky: '#9ddcf2', ground: '#f7e2b8', wall: '#fff3d9' }, a: { sky: '#d6cfe4', ground: '#eec79b', wall: '#fff3d9' } };
type S = keyof typeof LOOK;
function corner(k: S, X: number, season: string) {
  const v = view(28, 30, 56, X + 34, 348), c = LOOK[k];
  return G(
    <It id={season} box={`${X} 96 250 330`}><path d={`M${X} 0H${X + 250}V700H${X}Z`} className="t n" fill={c.sky} />{<path d={v.poly([[-2, 0, 0], [16, 0, 0], [16, 26, 0], [-2, 26, 0]])} className="t n" fill={c.ground} />}{line(`M${v.p(-1, 0, 0).map(n1).join(' ')}L${v.p(6, 0, 0).map(n1).join(' ')}`)}{put(v, 'g', [-1, 0.9, 0], R(0, 0, 800, 6), W)}</It>,
    <Around from={2}>{box(v, -1.2, -0.3, 0, 1.2, 0.18, 0.9, W)}{box(v, 4.1, -0.3, 0, 2, 0.18, 0.9, W)}
      {house(v, 0, -3.4, 0, 4.1, 3.4, 3.1, { wall: c.wall, roof: C.brick, top: 1.25, seed: 6, win: [2, 2], shut: C.sea, size: 30, chimney: false })}
      {put(v, 'f', [1.72, 0, 1.42], R(0, 0, 70, 142), C.coral)}{mark(v, 'f', [1.72, 0, 1.42], 'M10 12L60 12L60 62L10 62ZM10 74L60 74L60 130L10 130Z')}</Around>,
  );
}
const lamp = (X: number) => <Around from={4}>{streetLamp(view(28, 30, 56, X + 34, 348), 1.9, 3.2, 0, 2.5, false)}</Around>;
export const Saisons = ({ half }: { half?: 'l' | 'r' }) => {
  const L = half !== 'r', A = half !== 'l', vw = view(28, 30, 56, 34, 348);
  return G(
    L && <Clip d="M0 0H250V700H0Z">
      {corner('h', 0, 'hiver')}
      <It id="neige">{snowOn(vw, 0, -3.4, 3.1, 4.1, 3.4, 1.25)}{f('M-9 404Q20 388 54 400Q96 404 110 424Q60 440 -9 428Z', W, 't')}{f('M176 452Q206 432 262 444V470Q210 478 176 452Z', W, 't')}</It>
      <It id="flocon">{flake(196, 122, 17, 8, 2.6)}{flake(232, 176, 12, 20)}{flake(150, 104, 10, 0)}{flake(18, 150, 12, 14)}{flake(24, 262, 10, 4)}{flake(226, 250, 9, 10, 1.8)}</It>
      <Around from={3}>{snow(4, 96, 240, 460, 26, 4)}{bare(176, 452, true)}</Around>{lamp(0)}
      <It id="bonhomme">{snowman(72, 566, 1.02)}</It>
      <It id="luge"><path d="M140 566H214Q230 566 232 550M140 566L146 552M176 566V552M206 566V552" className="o" style={{ strokeWidth: 4 }} />{f('M134 544H220V553H134Z', C.coral)}<path d="M220 548Q244 540 252 520" className="l" style={{ strokeWidth: 2 }} /></It>
      <Around from={4}>{man({ look: warm(CAST.noe, C.leaf, C.coral), x: 176, y: 562, high: 98, mood: 'laugh', pose: { ...POSES.sit, l: [[17, -28], [26, -14]], m: [[20, -29], [31, -14]], a: [[-9, -46], [10, -42]], b: [[12, -46], [22, -42]], ha: 'fist', hb: 'fist' } })}</Around>
    </Clip>,
    L && <Clip d="M250 0H500V700H250Z">
      {corner('p', 250, 'printemps')}
      <Around from={2}>{house(view(28, 30, 56, 284, 348), 0, -3.4, 0, 4.1, 3.4, 3.1, { wall: '#fff3d9', roof: C.brick, top: 1.25, seed: 6, win: [2, 2], shut: C.sea, size: 30, chimney: false })}{put(view(28, 30, 56, 284, 348), 'f', [1.72, 0, 1.42], R(0, 0, 70, 142), C.coral)}</Around>
      <It id="arcenciel"><g className="mv-bow">{[[C.coral, 0], ['#f7913d', 9], [C.sun, 18], [C.leaf, 27], [C.sea, 36], [C.lilac, 45]].map(([c, d]) => <g key={c as string}><path d={`M336 ${166 + +d}A${170 - +d} ${178 - +d} 0 0 1 ${506 - +d} 344`} className="o" style={{ strokeWidth: 11 }} /><path d={`M336 ${166 + +d}A${170 - +d} ${178 - +d} 0 0 1 ${506 - +d} 344`} className="o rd" style={{ strokeWidth: 8.4, stroke: c as string }} /></g>)}</g></It>
      <It id="nuage">{cloud(330, 140, 1.5)}</It>
      <It id="pluie">{rain(276, 176, 128, 300, 34, 4, 1.25)}</It>
      <Around from={3}>{trunk(426, 452)}{crown(400, 368, 38, '#f6b3c0', 3)}{crown(452, 366, 38, '#f6b3c0', 5)}{crown(426, 338, 48, '#f6b3c0', 7)}</Around>{lamp(250)}
      <It id="flaque">{pool(424, 556, 56, 13)}</It>
      <Around from={4}>{man({ look: leo, x: 424, y: 540, high: 104, mood: 'laugh', pose: { a: [[-15, -84], [-22, -98]], b: [[15, -84], [22, -98]], ha: 'flat', hb: 'flat', l: [[-10, -32], [-15, -14]], m: [[11, -32], [18, -14]] } })}{line('M372 540q-6 -10 -14 -12M378 530q-2 -12 -10 -18M476 540q6 -10 14 -12M470 530q2 -12 10 -18', 2)}{man({ look: { ...WHO.ines, cut: 'coat', top: C.sea, low: C.deep, shoes: C.coral }, x: 306, y: 562, high: 150, mood: 'smile', pose: { b: [[13, -70], [14, -84]], hb: 'fist' } })}</Around>
      <It id="parapluie">{brolly(326, 412, 1.1, C.coral, 6)}</It>
      <Around from={5}>{tufts([...scatter(8, 262, 585, 230, 90, 6)])}</Around>
    </Clip>,
    A && <Clip d="M500 0H750V700H500Z">
      {corner('e', 500, 'ete')}
      <It id="soleil">{sunny(566, 128, 32)}</It>
      <It id="ombre"><ellipse cx="690" cy="462" rx="74" ry="24" className="f" fill="#c9ac78" /></It>
      <Around from={3}>{trunk(676, 452)}{crown(648, 364, 44, C.leaf, 3)}{crown(706, 362, 44, C.leaf, 5)}{crown(676, 330, 54, C.leaf, 7)}</Around>{lamp(500)}
      <Around from={4}><g transform="translate(712 470) scale(.5)">{f('M-40 0Q-46 -24 -20 -26H24Q40 -24 44 -8L60 -4Q64 4 52 6H-40Z', C.oak)}{line('M30 -6h8M-40 -4q-16 2 -18 -10')}</g></Around>
      <It id="hamac"><path d="M545 446L572 458M672 438L652 456" className="o" style={{ strokeWidth: 3 }} />{f('M566 452Q612 512 658 450Q650 486 612 490Q574 488 566 452Z', C.coral)}{line('M584 472L592 484M606 482L608 490M632 478L626 488M646 466L640 480', 1.6)}</It>
      <Around from={3}><g transform="translate(588 470) rotate(-78)">{man({ look: WHO.lucien, x: 0, y: 66, high: 96, mood: 'sleep', pose: { a: [[-10, -66], [2, -58]], b: [[10, -66], [6, -58]] } })}</g>{f('M566 452Q612 512 658 450Q650 486 612 490Q574 488 566 452Z', C.coral)}</Around>
      <It id="ventilateur"><path d="M548 566V520" className="o" style={{ strokeWidth: 6 }} />{f('M528 570Q530 560 548 560Q566 560 568 570Z', C.stone)}<circle cx="548" cy="504" r="25" className="f" fill={W} />{[0, 120, 240].map(a => <path key={a} transform={`translate(548 504) rotate(${a})`} d="M0 0Q-13 -8 -7 -20Q8 -22 8 -8Q6 -2 0 0Z" className="f" fill={C.sea} />)}<circle cx="548" cy="504" r="4.4" className="k" /></It>
      <Around from={4}>{line('M580 494q8 -5 16 0t16 0M580 508q8 -5 16 0t16 0M582 522q8 -5 16 0', 1.8)}{man({ look: { ...WHO.karim, top: W, sleeve: 1 }, x: 634, y: 570, high: 104, flip: true, mood: 'smile', pose: { ...POSES.sit } })}{f('M618 542H654V550H618Z', C.sun)}{line('M622 550V570M650 550V570', 3)}</Around>
      <It id="arrosoir">{f('M690 524H732V566H690Z', C.leaf)}{f('M692 552L664 522L658 527L690 564Z', C.leaf)}{f('M652 520L668 510L672 522L658 532Z', C.leaf)}<path d="M694 524Q712 496 730 524M732 530Q752 536 732 558" className="o" style={{ strokeWidth: 4 }} /></It>
    </Clip>,
    A && <Clip d="M750 0H1000V700H750Z">
      {corner('a', 750, 'automne')}
      <It id="orage">{cloud(916, 142, 1.62, '#6d7794')}{cloud(866, 156, 0.9, '#8c95ad')}</It>
      <It id="eclair">{bolt(936, 164, 1.25)}</It>
      <Around from={3}>{trunk(926, 452)}{crown(900, 368, 38, '#ee8a35', 3)}{crown(954, 366, 38, '#e0663a', 5)}{crown(926, 340, 46, '#f2a53c', 7)}</Around>{lamp(750)}
      <It id="vent">{gust(764, 274, 1, 3)}{gust(764, 420, 0.7, 3)}</It>
      <Around from={2}>{[[872, 300, 20], [786, 320, 60], [846, 404, -30], [812, 462, 130], [968, 430, 40], [884, 486, 80], [984, 500, 10], [772, 500, -50]].map(([x, y, r], i) => leafOf(x, y, 0.9, ['#ee8a35', '#f2c94c', '#e0663a'][i % 3], r))}</Around>
      <Around from={4}>{man({ look: { ...CAST.paul, scarf: C.coral }, x: 806, y: 566, high: 146, mood: 'calm', pose: { a: [[-11, -66], [6, -58]], b: [[13, -68], [20, -54]], ha: 'fist', hb: 'fist' } })}</Around>
      <It id="rateau"><path d="M812 448L858 560" className="o" style={{ strokeWidth: 5 }} /><path d="M812 448L858 560" className="o rd" style={{ strokeWidth: 2.8, stroke: C.wood }} /><path d="M842 566L876 552M842 566L846 576M850 563L854 573M859 559L863 569M867 556L871 566M876 552L880 562" className="o" style={{ strokeWidth: 3 }} /></It>
      <It id="brouette">{[[906, 514, 0], [924, 506, 30], [944, 508, -20], [962, 514, 50], [934, 498, 80], [916, 502, -40]].map(([x, y, r], i) => leafOf(x, y, 1.25, ['#ee8a35', '#f2c94c', '#e0663a'][i % 3], r))}{f('M888 518H982L968 550H904Z', C.leaf)}<path d="M984 520L1012 512M970 548L978 568M956 550L978 530" className="o" style={{ strokeWidth: 4 }} /><circle cx="902" cy="558" r="13" className="f" fill={INK} /><circle cx="902" cy="558" r="5" className="f" fill={C.sun} /></It>
      <Around from={5}>{[[792, 578, 0], [872, 584, 60], [830, 590, 120], [960, 590, 30], [776, 610, 200], [900, 626, 90], [980, 640, 10], [840, 650, 50], [800, 676, 20], [930, 674, 70]].map(([x, y, r], i) => leafOf(x, y, 1, ['#ee8a35', '#f2c94c', '#e0663a'][i % 3], r))}</Around>
    </Clip>,
    L && line('M250 88V700', 2), A && line('M750 0V700', 2),
    A && !L && <Pigeon x={842} y={232} s={1.15} />, L && <Pigeon x={118} y={104} s={1.15} />,
  );
};
