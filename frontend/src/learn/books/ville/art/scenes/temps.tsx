// Chapter 13: the little words of time, in four strips. 500 x 700.
import { C, INK } from '../axo';
import { Beast } from '../beasts';
import { f } from '../clothes';
import { man } from '../facade';
import { Clip, It } from '../it';
import { WHO, type Look } from '../people';
import { cloud, pool, rain, snow, snowman, sunny } from '../sky';
import { G, line } from '../solid';
import type { ReactNode } from 'react';

const W = '#ffffff', leo: Look = { ...WHO.leo, cut: 'coat', top: C.sun, low: C.sea, shoes: C.coral, bare: undefined }, mud: Look = { ...leo, top: '#a0764a', low: '#8a5f3a', skin: '#a0764a', shoes: '#6b4a2e' };
const box = (id: string, x: number, y: number, w: number, h: number, sky: string, art: ReactNode) => { const d = `M${x} ${y}H${x + w}V${y + h}H${x}Z`; return <It key={id} id={id} box={`${x} ${y} ${w} ${h}`}><path d={d} className="t n" fill={sky} /><Clip d={d}>{art}</Clip><path d={d} className="o" /></It>; };
const ground = (x: number, y: number, w: number, c: string) => <path d={`M${x} ${y}H${x + w}V${y + 90}H${x}Z`} className="t" fill={c} />;
export const Temps = () => G(
  box('hier', 0, 94, 166, 116, '#d3e4f2', G(ground(0, 184, 166, '#f4f9fd'), snow(4, 98, 158, 80, 16, 8), snowman(84, 198, 0.66))),
  box('aujourdhui', 166, 94, 168, 116, '#cdeaf6', G(ground(166, 184, 168, '#dcefcf'), sunny(302, 122, 13), snowman(250, 198, 0.86, 0.5))),
  box('demain', 334, 94, 166, 116, '#bfe4f2', G(ground(334, 184, 166, C.meadow), sunny(434, 132, 20), snowman(392, 202, 0.96, 1))),
  box('jamais', 0, 216, 125, 116, '#ffe7bd', G(ground(0, 302, 125, '#f0cf8c'), sunny(28, 246, 12), <path d="M76 320V250M76 292H56V272M76 282H96V262" className="o" style={{ strokeWidth: 15 }} />, <path d="M76 320V250M76 292H56V272M76 282H96V262" className="o rd" style={{ strokeWidth: 11, stroke: C.leaf }} />, line('M72 262v5M80 274v5M74 290v5M80 304v5'), f('M14 322l8 -6l12 2l4 6z', W))),
  box('parfois', 125, 216, 125, 116, '#d9f0f7', G(ground(125, 302, 125, C.meadow), sunny(150, 246, 10), cloud(206, 246, 0.72), rain(184, 262, 46, 28, 6, 3), f('M146 322V290H188V322Z', W), f('M140 292L167 272L194 292Z', C.coral), f('M160 322V302H174V322Z', C.sea))),
  box('souvent', 250, 216, 125, 116, '#c3cfdf', G(ground(250, 302, 125, '#8fb98a'), cloud(286, 242, 0.7, '#dfe6ef'), cloud(340, 246, 0.78, '#aeb9cc'), rain(256, 262, 112, 40, 20, 5), f('M292 322V290H334V322Z', W), f('M286 292L313 272L340 292Z', C.coral), f('M306 322V302H320V322Z', C.sea), pool(352, 320, 20, 5))),
  box('toujours', 375, 216, 125, 116, '#8d9bb5', G(cloud(406, 236, 0.74, '#6d7794'), cloud(466, 234, 0.8, '#6d7794'), rain(378, 252, 118, 40, 34, 9), f('M400 310L427 288L454 310Z', C.coral), <path d="M370 306q10 -7 20 0t20 0t20 0t20 0t20 0t20 0t20 0V340H370Z" className="f" fill="#4aa5d6" />, <Beast id="canard" x={470} y={312} k={0.42} flip />)),
  box('avant', 0, 338, 166, 116, '#d9f0f7', G(ground(0, 428, 166, C.meadow), man({ look: leo, x: 46, y: 444, high: 84, mood: 'smile' }), pool(118, 440, 34, 8, '#a0764a'))),
  box('maintenant', 166, 338, 168, 116, '#d9f0f7', G(ground(166, 428, 168, C.meadow), pool(250, 440, 50, 10, '#a0764a'), man({ look: leo, x: 250, y: 434, high: 82, mood: 'laugh', pose: { a: [[-15, -84], [-22, -98]], b: [[15, -84], [22, -98]], ha: 'flat', hb: 'flat', l: [[-10, -32], [-15, -14]], m: [[11, -32], [18, -14]] } }), ...[[204, 404], [214, 388], [190, 418], [296, 404], [286, 386], [310, 416], [222, 418], [280, 420]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={4 + (i % 3)} className="f" fill="#a0764a" />))),
  box('apres', 334, 338, 166, 116, '#d9f0f7', G(ground(334, 428, 166, C.meadow), man({ look: mud, x: 384, y: 444, high: 84, mood: 'laugh' }), man({ look: WHO.ines, x: 462, y: 450, high: 100, flip: true, mood: 'oh', pose: { a: [[-15, -68], [-6, -56]], b: [[14, -72], [20, -88]], ha: 'fist', hb: 'flat' } }), line('M364 380l-5 -6M360 392l-8 -2M404 380l5 -6', 2))),
  box('tot', 0, 460, 166, 120, '#ffd9a8', G(<circle cx="120" cy="540" r="26" className="f" fill={C.sun} />, <path d="M0 540Q60 520 166 542V590H0Z" className="t" fill="#9cc98a" />, line('M88 522l-7 -7M104 508l-3 -9M124 505v-9M142 512l5 -8'), <Beast id="coq" x={46} y={566} k={0.8} />, line('M76 500q6 -4 12 -2M78 510h12', 2))),
  box('bientot', 166, 460, 168, 120, '#fff3d9', G(ground(166, 560, 168, C.wood), f('M196 484H306V560H196Z', C.stone), f('M206 506H278V548H206Z', INK, 'k'), f('M212 512H272V542H212Z', '#f7b45c'), f('M222 540Q222 520 242 520Q262 520 262 540Z', '#c98645'), line('M222 530Q242 522 262 530'), <circle cx="292" cy="496" r="8" className="f" fill={W} />, line('M292 496V490M292 496L296 498', 1.8), <circle cx="292" cy="520" r="4" className="f" fill={C.coral} />, <circle cx="292" cy="536" r="4" className="f" fill={C.sea} />, line('M214 492h30', 2), line('M232 480q-5 -5 0 -10t0 -10M250 480q-5 -5 0 -10t0 -10', 2))),
  box('tard', 334, 460, 166, 120, '#2b3a75', G(ground(334, 560, 166, '#4a4f86'), <path d="M466 478a20 20 0 1 0 12 32a16 16 0 0 1 -12 -32z" className="f" fill="#fff3c4" />, ...[[352, 480], [380, 498], [420, 474], [438, 520]].map(([x, y], i) => <path key={i} d={`M${x} ${y - 5}l1.4 3.6l3.6 1.4l-3.6 1.4l-1.4 3.6l-1.4 -3.6l-3.6 -1.4l3.6 -1.4z`} className="f n" fill="#fff3c4" />), man({ look: WHO.leo, x: 392, y: 572, high: 88, mood: 'sleep', pose: { a: [[-15, -74], [-3, -88]], b: [[12, -66], [12, -50]], ha: 'flat' } }))),
);
