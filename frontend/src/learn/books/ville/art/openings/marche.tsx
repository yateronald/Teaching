// 7. Eleven o'clock: two crates too full, and everything that runs down the page.
import type { ReactNode } from 'react';
import { C, seeded } from '../axo';
import { man } from '../facade';
import { FRUIT } from '../fruit';
import { Around } from '../it';
import { CAST, WHO } from '../people';
import { G, line } from '../solid';
import { Pigeon } from '../town';

const heap = (list: string[], x: number, y: number, w: number, k: number, seed: number): ReactNode => { const r = seeded(seed); return list.map((id, i) => <g key={i} transform={`translate(${(x + (w * (i % 7)) / 6 + (r() - 0.5) * 16).toFixed(0)} ${(y - Math.floor(i / 7) * 34 + (r() - 0.5) * 12).toFixed(0)}) rotate(${((r() - 0.5) * 60).toFixed(0)}) scale(${k})`}>{FRUIT[id]()}</g>); };
const roll: [string, number, number, number][] = [['pomme', 40, 604, 10], ['citron', 104, 650, -20], ['tomate', 164, 596, 30], ['clementine', 330, 660, 40], ['pomme', 250, 664, -30], ['peche', 392, 588, 10], ['radis', 178, 664, 70], ['cerise', 450, 640, 0], ['champignon', 30, 672, 24]];
export const Marche = ({ on }: { on: boolean }) => G(
  <Around from={0}><path d="M0 0H500V700H0Z" className="t n" fill="#8fd0c4" /><path d="M0 548H500V700H0Z" className="t n" fill="#f7e2b8" />{line(Array.from({ length: 9 }, (_, i) => `M${i * 70 - 20} 548L${i * 96 - 120} 700`).join('') + 'M0 548H500M0 588H500M0 640H500')}</Around>,
  <Around from={0}><path d="M-10 -10H510V44H-10Z" className="t n" fill="#ffffff" />{Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${i * 100 - 40} -10h50v54q-25 28 -50 0z`} className="f" fill={C.coral} />)}{Array.from({ length: 6 }, (_, i) => <path key={`w${i}`} d={`M${i * 100 + 10} -10h50v54q-25 28 -50 0z`} className="t" fill="#ffffff" />)}</Around>,
  <Around>{man({ look: CAST.awa, x: 120, y: 420, high: 330, mood: 'laugh', pose: { a: [[-16, -80], [-26, -96]], b: [[16, -76], [24, -86]], ha: 'flat', hb: 'flat' } })}{man({ look: CAST.paul, x: 366, y: 420, high: 310, flip: true, mood: 'oh', pose: { a: [[-15, -80], [-8, -96]], b: [[16, -80], [12, -94]], ha: 'flat', hb: 'flat' } })}</Around>,
  <Around>{man({ look: WHO.leo, x: 244, y: 404, high: 214, mood: 'laugh', pose: { a: [[-14, -78], [-20, -90]], b: [[14, -78], [20, -90]], ha: 'flat', hb: 'flat' } })}</Around>,
  <Around>{heap(['poireau', 'salade', 'tomate', 'carotte', 'pomme', 'aubergine', 'chou', 'poivron', 'pomme', 'carotte', 'citron', 'poire', 'mais', 'poireau', 'tomate', 'clementine', 'ananas', 'oignon', 'peche'], 84, 290, 330, 1.9, 11)}</Around>,
  <g className={on ? 'mv-letters is-on' : 'mv-letters'}>
    <path d="M56 288H444V372H56Z" className="f" fill={C.wood} style={{ fill: C.wood }} /><path d="M444 288L462 274V358L444 372Z" className="r" fill="#b98a52" style={{ fill: '#b98a52' }} />{line('M56 316H444M56 344H444')}
    <text x="250" y="352" fontSize="66" textAnchor="middle" className="mv-paint is-done" fill="#ffffff" letterSpacing="-2">Le marché</text>
  </g>,
  <Around>{heap(['pomme', 'citron', 'pasteque', 'raisin', 'clementine', 'melon', 'fraise', 'cerise', 'banane', 'poire', 'pomme', 'fraise', 'kiwi', 'clementine'], 58, 432, 390, 1.9, 5)}</Around>,
  <g className={on ? 'mv-letters is-on' : 'mv-letters'}>
    <path d="M26 440H474V540H26Z" className="f" fill={C.wood} style={{ fill: C.wood }} /><path d="M474 440L494 424V524L474 540Z" className="r" fill="#b98a52" style={{ fill: '#b98a52' }} />{line('M26 473H474M26 506H474')}
    <text x="250" y="516" fontSize="80" textAnchor="middle" className="mv-paint" fill={C.coral} letterSpacing="-2">déborde</text>
  </g>,
  <Around>{roll.map(([id, x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(1.9)`}>{FRUIT[id]()}</g>)}</Around>,
  <Pigeon x={226} y={600} s={1.8} flip />,
);
