// Chapter 7: how much, and what it is like: two shelves and three people who carry. 500 x 700.
import { C } from '../axo';
import { f } from '../clothes';
import { man } from '../facade';
import { FRUIT } from '../fruit';
import { Around, It } from '../it';
import { CAST, WHO } from '../people';
import { G, line } from '../solid';
import { Pigeon } from '../town';

const at = (id: string, x: number, y: number, k = 1, r = 0) => <g key={`${id}${x}${y}`} transform={`translate(${x} ${y}) rotate(${r}) scale(${k})`}>{FRUIT[id]()}</g>;
const plate = (x: number, y: number, w = 40) => f(`M${x - w} ${y - 8}H${x + w}Q${x + w - 6} ${y} ${x + w - 16} ${y}H${x - w + 16}Q${x - w + 6} ${y} ${x - w} ${y - 8}Z`, '#ffffff');
const tag = (x: number, y: number, t: string, c: string, w = 52) => G(f(`M${x - w / 2} ${y - 15}H${x + w / 2}V${y + 11}H${x - w / 2}Z`, '#ffffff'), <text x={x} y={y + 5} fontSize="19" textAnchor="middle" className="mv-paint" fill={c}>{t}</text>);
const shelf = (y: number) => G(f(`M0 ${y}H500V${y + 9}H0Z`, C.wood, 't'), f(`M0 ${y + 9}H500V${y + 17}H0Z`, C.wood), line(`M60 ${y + 17}V${y + 30}M440 ${y + 17}V${y + 30}`, 3));
export const Poids = () => G(
  <Around from={2}><path d="M0 90H500V700H0Z" className="t n" fill="#d8ecd2" />{line(Array.from({ length: 12 }, (_, i) => `M${i * 44 + 8} 92V572`).join(''))}<path d="M0 572H500V700H0Z" className="t" fill="#e9d9bb" /></Around>,
  <Around from={3}>{shelf(214)}{shelf(344)}</Around>,
  <It id="kilo">{at('pomme', 42, 146, 1.05)}{at('pomme', 66, 142, 1.05, 12)}{at('pomme', 88, 147, 1.05, -8)}{f('M22 154Q64 170 108 154L98 164H32Z', C.stone)}{f('M34 214V178Q34 166 46 166H84Q96 166 96 178V214Z', C.sea)}<circle cx="65" cy="190" r="17" className="f" fill="#ffffff" />{line('M65 190L74 180M65 176v3M65 201v3M51 190h3M76 190h3', 1.3)}{tag(65, 224, '1 kg', C.coral, 54)}</It>,
  <It id="litre">{f('M136 214V160Q136 148 144 142V126H164V142Q172 148 172 160V214Z', '#ffffff')}{f('M136 214V168H172V214Z', '#eaf4fb')}{f('M142 116H166V128H142Z', C.sea)}{f('M136 176H172V200H136Z', C.sea)}<text x="154" y="194" fontSize="16" textAnchor="middle" className="mv-paint" fill="#ffffff">1 L</text></It>,
  <It id="douzaine">{f('M196 170H300L292 142H204Z', '#c9c2b4')}{[0, 1, 2, 3, 4, 5].map(i => <ellipse key={`a${i}`} cx={208 + i * 16} cy={180} rx="7.4" ry="9.6" className="f" fill="#f3d3ae" />)}{[0, 1, 2, 3, 4, 5].map(i => <ellipse key={i} cx={206 + i * 17} cy={192} rx="8" ry="10.4" className="f" fill="#e9bd8d" />)}{f('M192 190Q200 200 208 190Q216 200 224 190Q232 200 240 190Q248 200 256 190Q264 200 272 190Q280 200 288 190Q296 200 304 190L298 214H198Z', '#c9c2b4')}</It>,
  <It id="tranche">{plate(356, 214, 42)}{at('pasteque', 356, 186, 1.75)}</It>,
  <It id="morceau">{plate(446, 214, 44)}{f('M412 206V178L466 164L482 180V206Z', C.sun)}{f('M412 178L466 164L482 180Z', '#ffe9a8', 't')}{[[430, 192, 6], [456, 184, 7], [470, 197, 5]].map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} className="f" fill="#ffffff" />)}</It>,
  <It id="beaucoup">{[[20, 328], [44, 330], [68, 330], [92, 328], [32, 310], [56, 311], [80, 310], [44, 292], [68, 292], [56, 274]].map(([x, y]) => at('cerise', x, y, 0.95))}{plate(56, 344, 54)}</It>,
  <It id="peu">{at('cerise', 142, 326, 0.95)}{at('cerise', 164, 326, 0.95)}{plate(154, 344, 40)}</It>,
  <It id="cher">{f('M212 344V336H276V344Z', C.oak)}<path d="M216 336V304Q216 280 244 280Q272 280 272 304V336Z" className="t" fill="#eaf6fb" /><circle cx="244" cy="276" r="4.4" className="f" fill={C.sun} />{f('M228 336C222 322 232 312 244 313C258 312 266 324 260 336Z', '#3f332f')}{line('M234 326l4 -3M246 320l4 3M250 330l4 -2')}{tag(244, 354, '90 €', C.coral, 56)}</It>,
  <It id="gratuit">{plate(330, 344, 44)}{[[302, 324], [320, 320], [338, 324], [356, 322], [311, 308], [330, 304], [347, 308]].map(([x, y], i) => <g key={i}>{f(`M${x - 7} ${y - 6}h14v14h-14z`, [C.sun, '#ffe9a8', C.sun][i % 3])}<path d={`M${x} ${y - 4}l3 -14`} className="o" /></g>)}{tag(330, 354, '0 €', C.leaf, 48)}</It>,
  <It id="mur">{at('banane', 402, 314, 1.35)}{at('banane', 424, 326, 1.35)}<path d="M396 318l2 3M408 326l2 2M424 334l2 3M432 340l3 0" className="o" style={{ strokeWidth: 2.6, stroke: '#6b4a2c' }} /></It>,
  <Around from={6}>{at('poire', 474, 326, 1.4)}</Around>,
  /* On the floor */
  <It id="lourd">{man({ look: WHO.karim, x: 88, y: 572, high: 178, mood: 'oh', pose: { n: [-3, -78], h: [2, -47], a: [[-15, -62], [2, -46]], b: [[14, -62], [20, -46]], ha: 'flat', hb: 'flat', l: [[-9, -28], [-10, -4]], m: [[12, -28], [12, -4]], head: [0.6, -9.4], tilt: -6 } })}{at('citrouille', 104, 478, 2.7)}{line('M150 440l7 -8M156 456l10 -4M34 442l-7 -7', 1.8)}</It>,
  <It id="leger">{man({ look: CAST.lola, x: 214, y: 572, high: 126, mood: 'laugh', pose: { b: [[14, -84], [20, -98]], hb: 'fist', a: [[-13, -67], [-14, -52]] } })}<path d="M238 450Q250 424 246 404" className="o" />{f('M246 404C222 392 222 366 248 364C274 366 272 394 246 404Z', C.coral)}{f('M242 404H250L252 410H240Z', C.coral)}</It>,
  <It id="trop">{man({ look: { ...CAST.emil }, x: 326, y: 572, high: 178, mood: 'oh', pose: { a: [[-17, -66], [-8, -52]], b: [[17, -66], [10, -52]], ha: 'flat', hb: 'flat' } })}{f('M292 446H360V498H292Z', '#e3b77f')}{f('M298 414H352V446H298Z', C.rose)}{at('poireau', 300, 404, 1.3, -14)}{at('salade', 334, 404, 1.2)}{at('ananas', 352, 420, 1, 24)}{at('pomme', 384, 566, 1)}{at('citron', 280, 566, 1)}<ellipse cx="290" cy="478" rx="7" ry="8" className="f" fill={CAST.emil.skin} /><ellipse cx="362" cy="478" rx="7" ry="8" className="f" fill={CAST.emil.skin} />{line('M288 474l5 1M287 479l6 0M364 474l-5 1M365 479l-6 0')}</It>,
  <It id="assez">{man({ look: WHO.zelie, x: 444, y: 572, high: 172, mood: 'smile', flip: true, pose: { b: [[16, -76], [26, -80]], hb: 'flat', a: [[-13, -67], [-15, -52]], ha: 'fist' }, near: f('M-11 4H11L9 26H-9Z', C.coral) })}</It>,
  <Pigeon x={166} y={566} s={1.3} />,
);
