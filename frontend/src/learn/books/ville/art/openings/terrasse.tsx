// 10. Half past twelve: a parasol from above the clouds of steam, and the bill of the title.
import { C, INK } from '../axo';
import { f } from '../clothes';
import { DISH } from '../dishes';
import { man } from '../facade';
import { Around } from '../it';
import { CAST, WHO } from '../people';
import { G, line } from '../solid';
import { Pigeon } from '../town';

const T = Array.from({ length: 12 }, (_, i) => i);
const ray = (i: number, r: number) => { const a = (i * 30 - 90) * Math.PI / 180; return `${(250 + r * Math.cos(a)).toFixed(1)} ${(236 + r * 0.92 * Math.sin(a)).toFixed(1)}`; };
const on = (id: string, x: number, y: number, k: number, r = 0) => <g key={`${id}${x}`} transform={`translate(${x} ${y}) rotate(${r}) scale(${k})`}>{DISH[id]()}</g>;
export const Terrasse = ({ on: lit }: { on: boolean }) => G(
  <Around from={0}><path d="M0 0H500V700H0Z" className="t n" fill="#f6dfb4" />{line(Array.from({ length: 15 }, (_, j) => `M0 ${j * 48 + 14}H500${Array.from({ length: 9 }, (_, i) => `M${i * 64 + (j % 2) * 32} ${j * 48 + 14}v48`).join('')}`).join(''))}<path className="s" d="M60 330Q160 520 330 500T520 260V120Z" /></Around>,
  /* The parasol from above */
  <Around from={0}>{T.map(i => <path key={i} d={`M250 236L${ray(i, 262)}Q${ray(i + 0.5, 246)} ${ray(i + 1, 262)}Z`} className="f" fill={i % 2 ? '#ffffff' : C.coral} style={{ fill: i % 2 ? '#ffffff' : C.coral }} />)}</Around>,
  <g className={lit ? 'mv-letters is-on' : 'mv-letters'}>
    <path d="M34 150H466V322H34Z" className="f" fill="#fffdf6" style={{ fill: '#fffdf6' }} /><path d="M34 150H466V322H34Z" className="o" style={{ strokeWidth: 2.4 }} />{line('M44 160H456V312H44Z')}
    <text x="250" y="224" fontSize="70" textAnchor="middle" className="mv-paint" fill={C.leaf} letterSpacing="-2">Une table</text>
    <text x="250" y="296" fontSize="62" textAnchor="middle" className="mv-paint" fill={INK} letterSpacing="-2">en terrasse</text>
  </g>,
  /* The tray that comes, bigger than who carries it */
  <Around>{man({ look: { ...CAST.leon, top: '#ffffff', cut: 'shirt', low: '#3a4568' }, x: 246, y: 690, high: 206, mood: 'oh', pose: { a: [[-13, -92], [-16, -106]], b: [[13, -92], [16, -106]], ha: 'flat', hb: 'flat' } })}{f('M40 462H460Q466 476 440 480H60Q34 476 40 462Z', C.stone)}<ellipse cx="250" cy="462" rx="212" ry="13" className="t" fill="#eef2f7" />{on('hamburger', 116, 462, 1.24)}{on('glace', 196, 462, 1.16)}{on('soupe', 286, 462, 1.12)}{on('limonade', 364, 462, 1.1)}</Around>,
  <Around>{man({ look: WHO.zelie, x: 70, y: 640, high: 150, mood: 'laugh', pose: { b: [[13, -86], [16, -100]], hb: 'flat' } })}{man({ look: WHO.lucien, x: 420, y: 640, high: 156, flip: true, mood: 'smile', pose: { b: [[14, -80], [22, -90]], hb: 'point' } })}</Around>,
  <Pigeon x={420} y={456} s={1.9} flip />,
);
