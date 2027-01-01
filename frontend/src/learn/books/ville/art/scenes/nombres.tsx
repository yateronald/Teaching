// Chapter 7: the hill of the numbers: a house for each one up to twenty, a balloon for each ten. 500 x 700.
import { C, INK, view, type P2 } from '../axo';
import { f } from '../clothes';
import { Around, It } from '../it';
import { face, G, line, pushed, put, R, words } from '../solid';
import { bush, Pigeon } from '../town';

const NAMES = ['zero', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize', 'dixsept', 'dixhuit', 'dixneuf', 'vingt'];
const WALLS = ['#ffffff', C.sand, '#cfe9d3', C.rose, '#cfe6f8', C.cream, '#e2d8f5'], ROOFS = [C.brick, C.coral, C.sea, C.leaf, '#7f95b8'];
/** A house whose gable looks at us, with its number. */
function home(n: number) {
  const r = Math.floor(n / 7), i = n % 7, w = 2.42, h = 1.7 + ((n * 5) % 4) * 0.13, t = 1.05, x = 0.42 + i * 2.78, y = 0, at = view(10, 26, 25, 2, 312 + r * 92), wall = WALLS[(n * 3 + r) % 7], roof = ROOFS[(n * 2 + r) % 5], k = 0.18;

  return (
    <It key={n} id={NAMES[n]}>
      {pushed(at, 'y', [[x, 0], [x + w, 0], [x + w, h], [x + w / 2, h + t], [x, h]] as P2[], y - 2.2, y, wall)}
      {face(at.poly([[x + w / 2, y + k, h + t + 0.1], [x + w / 2, y - 2.3, h + t + 0.1], [x + w + k, y - 2.3, h - 0.12], [x + w + k, y + k, h - 0.12]]), 'r', roof)}
      {face(at.poly([[x - k, y + k, h - 0.12], [x + w / 2, y + k, h + t + 0.1], [x + w + k, y + k, h - 0.12], [x + w + k, y + k, h - 0.32], [x + w / 2, y + k, h + t - 0.1], [x - k, y + k, h - 0.32]]), 'f', roof)}
      {put(at, 'f', [x, y, h], `${R(26, h * 100 - 96, 58, 96)}`, ROOFS[(n + 3) % 5])}{put(at, 'f', [x + 1.26, y, 0.96], R(0, 0, 76, 52), '#7cc4e4')}
      {words(at, 'f', [x + w / 2, y, h - 0.42 + (n > 9 ? 0 : 0.02)], String(n), n > 9 ? 92 : 104, INK)}
    </It>
  );
}
const SKY: [string, string, number, number, number, string][] = [['trente', '30', 46, 142, 27, C.coral], ['quarante', '40', 128, 126, 27, C.sun], ['cinquante', '50', 212, 142, 27, C.leaf], ['soixante', '60', 296, 124, 27, C.lilac], ['soixantedix', '70', 86, 208, 26, C.sea], ['quatrevingts', '80', 172, 214, 26, C.rose], ['quatrevingtdix', '90', 258, 206, 26, '#ff9f5a'], ['cent', '100', 366, 176, 36, C.coral], ['mille', '1 000', 450, 140, 42, C.sun]];
const balloon = ([id, t, x, y, r, c]: (typeof SKY)[number]) => (
  <It key={id} id={id}>
    <path d={`M${x - r * 0.5} ${y + r * 0.9}L${x - r * 0.24} ${y + r * 1.62}M${x + r * 0.5} ${y + r * 0.9}L${x + r * 0.24} ${y + r * 1.62}`} className="o" />
    {f(`M${x} ${y + r * 1.16}C${x - r * 0.5} ${y + r * 0.96} ${x - r * 1.06} ${y + r * 0.44} ${x - r * 1.06} ${y - r * 0.1}A${r * 1.06} ${r} 0 0 1 ${x + r * 1.06} ${y - r * 0.1}C${x + r * 1.06} ${y + r * 0.44} ${x + r * 0.5} ${y + r * 0.96} ${x} ${y + r * 1.16}Z`, c)}
    <path d={`M${x} ${y + r * 1.16}C${x - r * 0.9} ${y + r * 0.4} ${x - r * 0.7} ${y - r * 0.9} ${x} ${y - r * 1.1}M${x} ${y + r * 1.16}C${x + r * 0.9} ${y + r * 0.4} ${x + r * 0.7} ${y - r * 0.9} ${x} ${y - r * 1.1}`} className="l" />
    {f(`M${x - r * 0.92} ${y - r * 0.36}H${x + r * 0.92}V${y + r * 0.42}H${x - r * 0.92}Z`, '#ffffff', 't')}<text x={x} y={y + r * 0.32} fontSize={t.length > 3 ? r * 0.7 : t.length > 2 ? r * 0.86 : r * 0.96} textAnchor="middle" className="mv-paint" fill={INK}>{t}</text>
    {f(`M${x - r * 0.3} ${y + r * 1.6}H${x + r * 0.3}V${y + r * 2}H${x - r * 0.3}Z`, C.wood)}
  </It>
);
export const Nombres = () => G(
  <Around from={2}><path d="M0 88H500V700H0Z" className="t n" fill="#c4e8f6" /><path d="M0 300C120 262 300 280 500 306V700H0Z" className="t" fill={C.meadow} /><path d="M0 396C160 372 340 390 500 420V700H0Z" className="t" fill="#97cf7c" /><path d="M0 488C160 466 340 482 500 512V700H0Z" className="t" fill={C.meadow} />{line('M20 350q4 -6 8 0M480 366q4 -6 8 0M250 356q4 -6 8 0')}</Around>,
  SKY.map(balloon),
  <Around from={4}>{[0, 1, 2].map(r => <g key={r}>{bush(view(10, 26, 25, 2, 312 + r * 92), 19.8, 0.2, 0, 0.42, C.leaf, r + 2)}</g>)}</Around>,
  NAMES.map((_, n) => home(n)),
  <Pigeon x={330} y={92} s={0.9} />,
);
