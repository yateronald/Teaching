// Chapter 9: the old cabinet of the chemist's, and what it holds. 500 x 700.
import { C, INK } from '../axo';
import { f } from '../clothes';
import { man } from '../facade';
import { Around, It } from '../it';
import { CAST } from '../people';
import { G, line, RR } from '../solid';
import { Pigeon } from '../town';

const cross = (x: number, y: number, k: number, c: string) => f(`M${x - k / 3} ${y - k}h${(2 * k) / 3}v${(2 * k) / 3}h${(2 * k) / 3}v${(2 * k) / 3}h${(-2 * k) / 3}v${(2 * k) / 3}h${(-2 * k) / 3}v${(-2 * k) / 3}h${(-2 * k) / 3}v${(-2 * k) / 3}h${(2 * k) / 3}z`, c);
const plank = (x: number, y: number, w: number) => G(f(`M${x} ${y}h${w}v8h${-w}z`, '#e3b06e'), line(`M${x + 10} ${y + 4}h${w - 20}`));
const plaster = (x: number, y: number, r: number, c = '#f3c79a') => <g transform={`translate(${x} ${y}) rotate(${r})`}>{f(RR(-30, -10, 60, 20, 10), c)}{f('M-11 -10H11V10H-11Z', '#fbe3cc')}{line('M-24 -3h.1M-24 3h.1M-18 0h.1M24 -3h.1M24 3h.1M18 0h.1', 2)}</g>;
export const Remedes = () => G(
  <Around from={2}><path d="M0 88H500V700H0Z" className="t n" fill="#7a4a2c" />{f('M0 88H500V98H0Z', '#e3b06e')}{line('M0 88H500')}{f('M168 210H332V450H168Z', '#cfe9d3')}</Around>,
  <Around from={3}>{plank(0, 202, 500)}{plank(0, 320, 168)}{plank(332, 320, 168)}{f('M160 210h8v240h-8zM332 210h8v240h-8z', '#e3b06e')}</Around>,
  /* The top shelf */
  <It id="sirop">{f('M34 202V146Q34 134 46 130V118H66V130Q78 134 78 146V202Z', '#b5562f')}{f('M42 106H70V118H42Z', '#ffffff')}{f('M34 152H78V188H34Z', '#ffffff')}<text x="56" y="175" fontSize="13.5" textAnchor="middle" className="mv-paint" fill={C.coral}>SIROP</text>{f('M88 200Q84 186 92 184Q104 186 100 200Z', C.stone)}<path d="M94 184L100 142" className="o" style={{ strokeWidth: 3.4 }} /></It>,
  <It id="gouttes">{f('M136 202V164Q136 156 144 154H166Q174 156 174 164V202Z', '#8fc7e0')}{f('M147 140H163V154H147Z', INK)}{f('M150 140Q147 118 155 114Q163 118 160 140Z', C.coral)}{f('M136 168H174V192H136Z', '#ffffff')}{[[196, 150], [210, 170], [196, 188]].map(([x, y]) => <g key={y}>{f(`M${x} ${y - 9}Q${x + 7} ${y} ${x} ${y + 6}Q${x - 7} ${y} ${x} ${y - 9}Z`, '#6cc3e6')}</g>)}</It>,
  <It id="medicament">{f('M236 132H318V202H236Z', '#ffffff')}{f('M318 132L332 124V194L318 202Z', C.stone, 'r')}{f('M236 132L250 124H332L318 132Z', '#ffffff', 't')}{f('M236 150H318V166H236Z', C.leaf)}{cross(304, 142, 6, C.leaf)}{line('M244 176H290M244 184H280M244 192H296')}</It>,
  <It id="vitamine">{f('M362 202V122H390V202Z', C.sun)}{f('M360 112H392V124H360Z', C.coral)}<text x="376" y="172" fontSize="26" textAnchor="middle" className="mv-paint" fill={C.coral}>C</text>{f('M410 202L406 146H452L448 202Z', '#eaf6fb')}{f('M411 202L408.6 164H449.4L447 202Z', '#ffb765', 't')}<ellipse cx="429" cy="184" rx="12" ry="5" className="f" fill="#ff9a3c" />{line('M420 176v-6M430 174v-9M438 178v-7')}</It>,
  /* The middle shelves */
  <It id="pommade">{f('M16 302L104 288L108 312L20 320Z', '#ffffff')}{f('M104 290L118 292L120 306L108 310Z', C.sea)}{f('M10 300L20 298L24 321L14 322Z', C.stone)}{f('M34 299L82 292L85 308L38 314Z', C.sea)}{f('M120 312q8 -10 18 -4q10 8 0 11h-16q-6 -2 -2 -7z', '#ffffff')}</It>,
  <It id="comprime">{f('M34 230L122 222L128 276L40 284Z', '#d5dde8')}{[0, 1].flatMap(j => [0, 1, 2, 3].map(i => <g key={`${i}${j}`}><ellipse cx={48 + i * 22 + j * 2.6} cy={241 - i * 2 + j * 25} rx="8" ry="7" className="f" fill={i + j === 4 ? '#aebccd' : '#ffffff'} />{i + j !== 4 && line(`M${42 + i * 22 + j * 2.6} ${241 - i * 2 + j * 25}h12`)}</g>))}</It>,
  <It id="masque">{f('M356 244Q396 226 436 244V286Q396 312 356 286Z', '#a9dcf0')}{line('M356 256Q396 242 436 256M356 268Q396 260 436 268M356 279Q396 280 436 279')}<path d="M356 246Q328 252 334 276Q340 292 356 284M436 246Q466 252 460 276Q454 292 436 284" className="o" /></It>,
  <It id="pansement">{f('M430 312H488V320H430Z', C.coral, 'r')}{plaster(388, 306, -8)}{plaster(452, 304, 12, '#e0a878')}</It>,
  /* She who knows */
  <It id="pharmacienne">{man({ look: { ...CAST.jade, top: '#ffffff', cut: 'coat', hair: 'bun', glasses: true, low: C.leaf }, x: 248, y: 556, high: 330, mood: 'smile', pose: { b: [[15, -70], [22, -76]], hb: 'flat', a: [[-15, -68], [-13, -54]] } })}{cross(232, 344, 8, C.leaf)}</It>,
  /* The counter */
  <Around from={3}>{f('M0 448H500V462H0Z', '#ffffff')}{f('M0 462H500V700H0Z', '#c98d52')}{[0, 1, 2, 3, 4].flatMap(i => [0, 1, 2].map(j => <g key={`${i}${j}`}>{f(RR(8 + i * 98, 472 + j * 74, 92, 64, 2), '#dfa566')}{f(RR(28 + i * 98, 484 + j * 74, 52, 18, 2), '#ffffff')}<circle cx={54 + i * 98} cy={520 + j * 74} r="4.6" className="f" fill={C.sun} />{line(`M${36 + i * 98} ${493 + j * 74}h36`)}</g>))}</Around>,
  <It id="mouchoir">{f('M14 408H100V448H14Z', C.lilac)}{f('M14 408L28 398H112L100 408Z', '#e2d8f5', 't')}{f('M100 408L112 398V438L100 448Z', C.lilac, 'r')}{f('M40 404Q34 384 48 380Q56 364 68 378Q84 378 78 392Q84 400 76 404Z', '#ffffff')}{line('M50 400Q52 388 48 382M64 402Q62 388 68 380')}</It>,
  <It id="thermometre"><g transform="translate(122 440) rotate(-9)">{f(RR(0, -9, 92, 15, 7), '#ffffff')}{f(RR(38, -6, 30, 9, 2), '#cfe9d3')}<text x="53" y="1.4" fontSize="8.4" textAnchor="middle" className="mv-paint" fill={INK}>38,5</text>{f('M-14 -4Q-18 -1.5 -14 1H0V-4Z', C.stone)}</g></It>,
  <It id="ordonnance">{f('M306 392L370 384L378 442L314 448Z', '#ffffff')}{line('M314 402L346 398M316 412L364 406M317 420L365 414M318 428L352 424')}<path d="M344 436q6 -8 10 -2t12 -4" className="o" /></It>,
  <It id="piqure"><g transform="translate(392 440) rotate(-14)">{f('M0 -9H54V7H0Z', '#eaf6fb')}{f('M20 -9H54V7H20Z', '#8fd3ec', 't')}{f('M-24 -3H12V1H-24Z', C.stone)}{f('M-28 -9H-23V7H-28Z', C.stone)}{f('M54 -4H62V2H54Z', C.sea)}<path d="M62 -1H86" className="o" />{line('M28 -9v5M36 -9v5M44 -9v5')}</g></It>,
  <It id="tisane">{f('M432 402H474Q474 446 453 446Q432 446 432 402Z', C.leaf)}<ellipse cx="453" cy="402" rx="21" ry="5" className="r" fill="#c98f55" /><path d="M474 410q14 0 10 14q-3 8 -14 8" className="o" style={{ strokeWidth: 3 }} />{line('M444 392q-4 -8 1 -14M456 390q-4 -9 1 -16')}{f('M462 412h12v14h-12z', '#ffffff')}<path d="M456 402q6 2 10 10" className="l" /></It>,
  <Pigeon x={470} y={88} s={1.1} flip />,
);
