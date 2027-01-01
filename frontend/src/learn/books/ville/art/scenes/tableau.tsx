// Chapter 8: a blackboard, as big as the page. White chalk, then coloured chalk. 500 x 700.
import { C, seeded } from '../axo';
import { f } from '../clothes';
import { Around, It } from '../it';
import { line } from '../solid';

const ch = (d: string, c: string, w?: number) => <path d={d} className="ch" style={{ stroke: c, ...(w ? { strokeWidth: w } : {}) }} />;
const say = (x: number, y: number, t: string, size: number, c: string, anchor: 'start' | 'middle' = 'start') => <text x={x} y={y} fontSize={size} textAnchor={anchor} className="mv-paint is-hand" fill={c}>{t}</text>;
/** What one touches: the place of the thing. */
const zone = (x: number, y: number, w: number, h: number) => <path d={`M${x} ${y}h${w}v${h}h${-w}z`} className="s" style={{ fillOpacity: 0 }} />;
const Y = '#ffd95c', K = '#ff9c86', B = '#8fd3ff', V = '#a5e08a', P = '#d9b8ff', W = '#ffffff';
export const Tableau = () => { const r = seeded(4); return (
  <g className="is-chalk">
    <Around from={0}>{f('M0 88H500V700H0Z', C.wood)}<path d="M10 98H490V690H10Z" className="k" style={{ fill: '#1f5148' }} />{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${30 + r() * 330} ${130 + i * 58}q${40 + r() * 40} ${-10 - r() * 14} ${90 + r() * 40} ${r() * 10}`} className="ch" style={{ stroke: '#ffffff', strokeOpacity: 0.06, strokeWidth: 22 }} />)}{line('M0 88H500')}</Around>
    <It id="rond">{zone(24, 106, 84, 84)}{ch('M66 114C44 113 32 130 33 149C34 170 50 183 68 182C89 181 100 164 99 146C98 127 84 113 62 115', Y)}</It>
    <It id="carre">{zone(118, 106, 80, 84)}{ch('M124 116L190 114L191 181L125 182L124 112', K)}</It>
    <It id="triangle">{zone(208, 106, 84, 84)}{ch('M250 112L286 181L213 182L252 110', B)}</It>
    <It id="point">{zone(304, 126, 44, 46)}{ch('M326 149h.1', V, 17)}</It>
    <It id="fleche">{zone(362, 106, 112, 40)}{ch('M368 126Q418 118 466 126M448 112L467 126L449 142', P)}</It>
    <It id="ligne">{zone(362, 150, 112, 40)}{ch('M368 172L468 170', Y)}</It>
    <It id="question">{zone(24, 200, 204, 54)}{say(34, 240, 'Où est Léo ?', 44, K)}</It>
    <It id="reponse">{zone(236, 200, 240, 54)}{say(246, 240, '— À l’école.', 40, V)}</It>
    <It id="phrase">{zone(24, 262, 320, 56)}{say(34, 302, 'Léo mange une', 42, W)}{say(410, 302, '.', 42, W)}{ch('M36 316Q130 311 232 315', B, 2.4)}</It>
    <It id="mot">{zone(262, 262, 160, 58)}{say(274, 302, 'pomme', 42, Y)}{ch('M330 268C290 266 262 278 264 296C266 314 300 321 340 319C384 317 414 306 410 288C406 270 366 266 322 269', Y, 2.8)}</It>
    <It id="vrai">{zone(24, 330, 220, 56)}{say(34, 372, '2 + 2 = 4', 42, W)}{ch('M190 352L202 370L228 334', V, 5)}</It>
    <It id="faux">{zone(258, 330, 218, 56)}{say(268, 372, '2 + 2 = 5', 42, W)}{ch('M432 338L462 370M462 338L432 370', K, 5)}</It>
    <It id="facile">{zone(24, 398, 150, 76)}{say(32, 446, '1 + 1', 44, V)}{ch('M156 418A18 18 0 1 0 158 418M150 430h.1M164 430h.1M148 440Q157 450 167 440', V, 2.6)}</It>
    <It id="difficile">{zone(188, 398, 288, 76)}{say(214, 444, '√(3x² + 7) ÷ 9y³', 38, B)}{ch('M196 462Q330 456 466 463', B, 2.2)}</It>
    <It id="faute">{zone(24, 486, 250, 80)}{say(38, 532, 'la mèson', 46, W)}{ch('M92 544q5 -7 10 0t10 0t10 0t10 0t10 0', K, 3)}{say(182, 516, 'mai', 32, K)}{ch('M108 506L128 532', K, 3)}</It>
    <It id="note">{zone(296, 484, 180, 84)}{say(386, 540, '18/20', 54, K, 'middle')}{ch('M392 490C338 486 304 500 306 526C308 554 352 564 396 561C444 558 470 544 466 520C462 498 426 488 380 491', K, 3)}</It>
    <Around from={0}>{f('M0 690H500V700H0Z', C.oak)}</Around>
  </g>
); };
