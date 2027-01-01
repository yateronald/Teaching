// 11. L'entretien annuel: January, snow on the sheds, and what everybody would like to ask for.
import type { ReactNode } from 'react';
import { Figure, type PoseName } from './figures';
import { Cell, niche, plate, scene, strip, type Art } from './frames';
import { inHand, Small, Steam } from './hands';
import type { Mood, Who } from './heads';
import { HOUR, type Hour } from './hours';
import { C, mix, n1, seeded } from './ink';
import { L, P, T } from './kit';
import { Outside } from './outside';
import type { Stage } from './stage';

const H = HOUR.bilan, DAY: Hour = { ...H, night: undefined, half: undefined, sky: ['#7f9fca', '#b3cbe4', '#e6eff7'], far: '#93acce', town: '#b9cbe1', lit: undefined }, IN = 'priyaIn';
const snow = (st: Stage, x: number, y: number, w: number, h: number, n = 3) => st.window(x, y, w, h, n, 2, C.ink2, { x: 30, y: 6, w: 190 });
const Flakes = ({ x, y, w, h, n, seed = 4 }: { x: number; y: number; w: number; h: number; n: number; seed?: number }) => { const q = seeded(seed); return <P d={Array.from({ length: n }, () => { const r = n1(0.8 + q() * 1.5); return `M${n1(x + q() * w)} ${n1(y + q() * h)}a${r} ${r} 0 1 0 .1 0Z`; }).join('')} f="#fff" o={0.95} />; };

export const P11 = plate(H, { bulbs: [{ x: 172, y: 252, z: 100, r: 36, a: 44, f: C.coral }], front: st => st.balloon(268, 232, 262, 0.75, 34) }, st => <>
  {snow(st, 40, 122, 270, 150, 4)}{st.shelf(326, 210, 60, 180, 4, C.woodD, 5, 30)}
  {st.plant(-4, 190, 8, 0, C.coral, 1.25)}{st.chair(62, 72, 1, C.coral)}{st.who('priya', 'sit', 60, 72, { wear: IN, mood: 'calm', k: 1.12 })}{st.chair(286, 72, -1, C.deep)}{st.who('helene', 'note', 288, 72, { flip: true, mood: 'stern', k: 1.12, has: 'pen' })}
  {st.round(174, 66, 46, 74, C.woodL)}{st.sheets(180, 58, 74, 2)}{st.thing('cup', 148, 80, 60)}
</>);

/* ── The scenes ───────────────────────────────────────────────────────────── */
/** Two armchairs, one pot of tea, and the snow. */
const Lille = scene(H, { bulbs: [{ x: 258, y: 192, z: 90, r: 34, a: 56, f: C.coral }] }, st => <>
  {snow(st, 116, 82, 290, 118, 5)}{st.shelf(430, 180, 84, 150, 4, C.woodD, 6, 34)}{st.plant(66, 150, 8, 0, C.coral, 1.2)}
  {st.chair(154, 56, 1, C.coral)}{st.who('priya', 'chin', 152, 56, { wear: IN, mood: 'worry' })}{st.chair(362, 56, -1, C.deep)}{st.who('helene', 'listen', 364, 56, { flip: true, mood: 'calm' })}
  {st.round(258, 56, 44, 66, C.woodL)}{st.g(246, 66, 56, <><path d="M-13 0C-18 -14 -10 -20 0 -20S18 -14 13 0Z" fill="#fff" /><path d="M13 -14C22 -18 20 -4 14 -4M-14 -8L-23 -17" fill="none" stroke="#fff" strokeWidth="3" /><P d="M-6 -21H6V-24H-6Z" f={C.coral} /></>, 1.1)}{st.g(246, 88, 56, <Steam x={0} y={0} s={1.2} />)}{st.thing('cup', 286, 70, 50)}{st.thing('cup', 222, 70, 44)}
</>);
/** An idea on a board: lamps that come back. */
const Idee = scene(H, { bulbs: [{ x: 150, y: 190, z: 96, r: 30, f: C.dusk }, { x: 380, y: 190, z: 96, r: 30, f: C.coral }] }, st => <>
  {snow(st, 16, 84, 110, 116, 2)}{st.on(158, 196, <><P d="M-4 -4H214V120H-4Z" f={C.woodD} /><P d="M0 0H210V116H0Z" f="#fff" /><T x={105} y={24} size={20} f={C.coralD}>Louer la lumière</T><g transform="translate(34 94)"><Small f={C.lamp} on={false} s={0.9} /></g><g transform="translate(174 94)"><Small f={C.coral} on s={0.9} /></g><path d="M58 60C82 36 124 36 148 60M150 84C126 106 84 106 58 86" fill="none" stroke={C.deep} strokeWidth="4" /><path d="M140 46L150 62L132 62M66 98L56 84L74 84" fill="none" stroke={C.deep} strokeWidth="4" /></>)}
  {st.shelf(440, 176, 84, 150, 4, C.woodD, 9, 34)}{st.who('priya', 'point', 132, 50, { wear: IN, mood: 'talk' })}{st.who('helene', 'think', 410, 50, { flip: true, mood: 'smirk' })}{st.box(262, 60, 80, 50, 40, C.woodD)}{st.g(302, 50, 66, <><path d="M-13 0C-18 -14 -10 -20 0 -20S18 -14 13 0Z" fill="#fff" /><P d="M-6 -21H6V-24H-6Z" f={C.coral} /></>)}
</>);

/* ── Across the lessons ───────────────────────────────────────────────────── */
/** Her year, in five frames. */
const Annee = strip(DAY, { day: true }, st => <>
  {([['#cfe0ea', <g key="a"><P d="M0 58H84V72H0Z" f="#7d8fb0" /><P d="M22 14H62V58H22Z" f={C.lampL} /><P d="M38 30H50V58H38Z" f={C.coral} /><L d="M8 8L4 22M74 6L70 20M16 34L12 46M72 36L68 50" s="#5b7796" w={2} /></g>], ['#fbe0d6', <g key="b"><P d="M20 24H64V62H20Z" f="#fff" /><P d="M20 24H64V35H20Z" f={C.coral} /><path d="M30 24Q42 2 54 24" fill="none" stroke={C.deep} strokeWidth="3" /></g>], ['#dfeee6', <g key="c"><path d="M22 58C16 20 34 14 42 14S68 20 62 58" fill="none" stroke={C.dusk} strokeWidth="7" /><P d="M14 40H28V62H14ZM56 40H70V62H56Z" f={C.coral} /></g>], ['#40437a', <g key="d"><Small f={C.lamp} on s={0.9} /></g>], ['#b9cbe1', <g key="e"><circle cx="42" cy="50" r="16" fill="#fff" /><circle cx="42" cy="28" r="11" fill="#fff" /><P d="M34 18H50V20H34ZM37 8H47V18H37Z" /></g>]] as [string, ReactNode][]).map(([f, node], i) => <g key={i}>{st.frame(186 + i * 106, 92, 84, 72, f, i === 3 ? <g transform="translate(42 62)">{node}</g> : node)}</g>)}
  {st.who('priya', 'point', 118, 56, { wear: IN, mood: 'smile' })}{st.box(300, 90, 330, 50, 40, C.woodD)}{st.lamp(360, 100, 50, C.coral, true, 0.9)}{st.lamp(560, 100, 50, C.cel, true, 0.9)}
</>);
/** Three flags in the snow. */
const Drapeaux: Art = strip(DAY, { day: true, bare: () => <><svg x="4" y="5" width="292" height="76" viewBox="0 20 300 78" preserveAspectRatio="xMidYMid slice"><Outside h={DAY} trees={false} near={false} /></svg><path d="M4 60C60 48 110 62 160 54S260 44 296 52V81H4Z" fill="#fff" /><path d="M4 70C70 62 130 74 200 66S270 62 296 66V81H4Z" fill="#dce8f3" /></> }, st => <>
  {([[250, 'mars', C.coral], [446, 'juin', C.lamp], [646, 'déc.', C.deep]] as [number, string, string][]).map(([x, t, f]) => <g key={t}>{st.on(x, 172, <><P d="M-3 0H2V150H-3Z" f={C.woodD} /><path d="M2 4H88L74 24L88 44H2Z" fill={f} /><T x={38} y={35} size={29} f={f === C.lamp ? C.ink : '#fff'}>{t}</T></>, 40)}</g>)}
  <P d={Array.from({ length: 13 }, (_, i) => { const [a, b] = st.at(130 + i * 40, 0, 26 + (i % 2) * 12); return `M${n1(a)} ${n1(b)}h4.500v1.300h-4.500Z`; }).join('')} f="#8fa8c9" />{st.who('priya', 'walk', 92, 34, { wear: 'priya', mood: 'calm' })}
</>);
/** Arguments on one side, a purse on the other. */
export const Scales = ({ tilt, left, right, s = 1 }: { tilt: number; left: ReactNode; right: ReactNode; s?: number }) => { const a = tilt * Math.PI / 180, x = 88 * Math.cos(a), y = 88 * Math.sin(a); return <g transform={`scale(${s})`}><P d="M-4 0H4V-118H-4ZM-34 0H34V-7H-34Z" f={C.ink2} /><g className="bu-beam" style={{ transform: `rotate(${tilt}deg)`, transformOrigin: '0 -116px' }}><P d="M-92 -119H92V-113H-92Z" f={C.woodD} /></g><circle cy="-116" r="7" fill={C.lamp} />{([[-1, left], [1, right]] as [number, ReactNode][]).map(([d, node]) => <g key={d} className="bu-pan" style={{ transform: `translate(${n1(d * x)}px, ${n1(-116 + d * y)}px)` }}><L d="M0 0L-30 58M0 0L30 58" s={C.ink} w={1.4} /><path d="M-36 58H36Q30 70 0 70T-36 58Z" fill={C.deep} /><g transform="translate(0 58)">{node}</g></g>)}</g>; };
const Coins = ({ n = 5 }: { n?: number }) => <>{Array.from({ length: n }, (_, i) => <g key={i}><path d={`M-14 ${-i * 6}V${-6 - i * 6}H14V${-i * 6}Q0 ${3 - i * 6} -14 ${-i * 6}Z`} fill="#d9a441" /><ellipse cy={-6 - i * 6} rx="14" ry="3" fill={C.lamp} /></g>)}</>;
const Balance = strip(DAY, { day: true }, st => <>
  {snow(st, 60, 82, 160, 92, 3)}{st.who('priya', 'point', 226, 50, { wear: IN, mood: 'talk' })}{st.g(390, 0, 50, <Scales tilt={-11} left={<><P d="M-24 0H22V-13H-24Z" f={C.coral} /><P d="M-20 -13H24V-26H-20Z" f={C.lamp} /><P d="M-22 -26H18V-39H-22Z" f="#fff" /></>} right={<Coins />} />, 1.24)}{st.who('helene', 'think', 590, 50, { flip: true, mood: 'stern' })}{st.plant(690, 100, 8, 0, C.coral, 1)}
</>);
/** A snowball, or a cup of something hot: two ways of telling somebody the truth. */
const Neige: Art = strip(DAY, { day: true, bare: () => <><svg x="4" y="5" width="292" height="76" viewBox="0 20 300 78" preserveAspectRatio="xMidYMid slice"><Outside h={DAY} trees={false} /></svg><path d="M4 62C80 56 220 66 296 58V81H4Z" fill="#fff" /></> }, st => <>
  {st.who('solene', 'wave', 112, 40, { wear: 'c', mood: 'stern', has: 'snow' })}{st.g(232, 150, 60, <circle r="9" fill="#fff" stroke="#b9cbe1" strokeWidth="1.500" />)}<L d={st.line([160, 146, 60], [190, 154, 60]) + st.line([198, 155, 60], [212, 154, 60])} s="#fff" w={1.4} />{st.who('theo', 'shrug', 300, 40, { flip: true, mood: 'oh' })}{st.flat(378, 0, 4, 196, C.woodD, 40)}
  {st.who('karim', 'give', 500, 40, { mood: 'smile', hold: <g transform="translate(52 -118)"><P d="M-7 0H7L9 -16H-9Z" f={C.coral} /><Steam x={0} y={-18} s={1} /></g> })}{st.who('awa', 'cup', 616, 40, { wear: 'b', flip: true, mood: 'smile', has: 'cup' })}<Flakes x={6} y={8} w={288} h={70} n={60} />
</>);

/* ── Over the exercises ───────────────────────────────────────────────────── */
export const N11: Record<string, Art> = {
  'bilan-annee': niche(DAY, { day: true }, st => <>{st.frame(150, 96, 60, 60, '#40437a', <g transform="translate(30 54)"><Small f={C.lamp} on s={0.8} /></g>)}{st.frame(224, 96, 60, 60, C.lampL, <path d="M6 50L24 30L36 38L54 12" fill="none" stroke={C.coral} strokeWidth="6" />)}{st.who('priya', 'point', 92, 46, { wear: IN, mood: 'smile' })}</>),
  'bilan-objectifs': niche(DAY, { day: true }, st => <>{st.on(156, 176, <><circle cx="50" cy="50" r="48" fill={C.coral} /><circle cx="50" cy="50" r="34" fill="#fff" /><circle cx="50" cy="50" r="20" fill={C.coral} /><circle cx="50" cy="50" r="8" fill={C.lamp} /><L d="M50 50L112 18" s={C.ink} w={4} /><P d="M104 16L122 4L120 16L130 22L112 30Z" f={C.deep} /></>)}{st.who('theo', 'think', 84, 46, { mood: 'calm' })}</>),
  'bilan-paie': niche(DAY, { day: true }, st => <>{st.on(142, 178, <><P d="M0 0H100V128H0Z" f="#fff" /><P d="M0 0H100V18H0Z" f={C.deep} /><P d="M10 28H54V34H10ZM74 28H90V34H74ZM10 44H60V50H10ZM74 44H90V50H74ZM10 60H48V66H10ZM74 60H90V66H74Z" f="#c4d0dc" /><P d="M8 84H92V108H8Z" f={C.lampL} /><T x={50} y={103} size={18}>net</T></>)}{st.who('solene', 'point', 88, 46, { mood: 'calm' })}</>),
  'bilan-demander': niche(DAY, { day: true }, st => <>{st.chair(70, 60, 1, C.coral)}{st.who('priya', 'ask', 68, 60, { wear: IN, mood: 'talk' })}{st.round(156, 60, 30, 74, C.woodL)}{st.chair(246, 60, -1, C.deep)}{st.who('helene', 'listen', 248, 60, { flip: true, mood: 'stern' })}</>),
  'bilan-former': niche(DAY, { day: true }, st => <>{[0, 1, 2, 3].map(i => <g key={i}>{st.box(100 + i * 48, 60, 200 - i * 48, 24, 40, [C.cel, C.lamp, C.coral, C.deep][i], i * 24)}</g>)}{st.who('awa', 'walk', 168, 66, { y: 48, k: 0.62, mood: 'smile' })}{st.who('karim', 'wave', 60, 46, { wear: 'forge', mood: 'smile' })}</>),
  'bilan-retour': niche(DAY, { day: true }, st => <>{st.who('solene', 'speak', 92, 46, { mood: 'talk' })}{st.who('theo', 'think', 214, 46, { flip: true, mood: 'worry' })}{st.g(156, 150, 60, <path d="M0 0C-16 -14 -8 -26 0 -16C8 -26 16 -14 0 0Z" fill={C.coral} />)}</>),
  'bilan-ecrire': niche(DAY, { day: true }, st => <>{snow(st, 24, 80, 100, 94, 2)}{st.chair(168, 60, 1, C.coral)}{st.who('priya', 'note', 166, 60, { wear: IN, mood: 'calm', has: 'pen' })}{st.desk(190, 34, 100, C.woodL, 60)}{st.lamp(270, 60, 74, C.coral, true, 0.9)}</>),
};

/* ── The front of the building, eight windows, and two people in the snow: 600 × 300 ── */
const ROOM = (back: string, dado: string, floor = '#b57f50'): Hour => ({ ...H, night: undefined, half: undefined, back, side: mix(back, C.ink, 0.12), dado: [dado, 78], ceil: mix(back, '#ffffff', 0.3), floor, line: mix(floor, C.ink, 0.3) });
const W8: [string, Hour, (st: Stage) => ReactNode][] = [
  ['lin', ROOM('#fde2a8', C.coral), st => <>{st.flat(178, 10, 74, 152, C.woodD, 128)}{st.flat(184, 16, 62, 140, '#cfe8ee', 127)}{st.who('lin', 'speak', 218, 126, { flip: true, mood: 'talk', k: 0.86 })}{st.flat(178, 0, 74, 16, C.woodD, 125)}{st.who('lin', 'speak', 120, 44, { mood: 'talk' })}{st.plant(40, 90, 5, 0, C.white, 1.3)}</>],
  ['bruno', ROOM('#f7cfa0', C.woodD), st => <>{st.carton(20, 90, 60, 44, 40, 0)}{st.carton(24, 90, 52, 40, 40, 44, C.woodL)}{st.carton(206, 80, 62, 46, 40, 0, C.woodL)}{st.who('bruno', 'speak', 128, 44, { mood: 'worry' })}</>],
  ['karim', ROOM('#fbd38a', '#8a4630'), st => <>{st.table(150, 60, 120, 60, C.woodD, '#74472f')}{st.lamp(200, 80, 74, C.lamp, true, 1.2)}{st.lamp(246, 80, 74, C.coral, false, 1)}{st.who('karim', 'speak', 100, 44, { wear: 'forge', mood: 'smile' })}</>],
  ['solene', ROOM('#f6e3c2', C.deep), st => <>{st.shelf(16, 110, 96, 150, 4, C.woodD, 8)}{st.chair(150, 60, 1, C.coral)}{st.who('solene', 'ask', 148, 60, { mood: 'stern' })}{st.desk(176, 34, 100, C.white, 60, C.cel)}</>],
  ['theo', ROOM('#fbe0d6', C.coral), st => <>{st.who('theo', 'speak', 90, 44, { mood: 'worry' })}{st.plant(202, 60, 6, 0, C.coral, 1.7)}</>],
  ['awa', ROOM('#fde2a8', C.deep), st => <>{st.box(150, 60, 110, 70, 46, '#6b7f7a')}{st.g(180, 70, 80, <path d="M-16 0C-16 -20 -8 -28 0 -28S16 -20 16 0Z" fill={C.coral} />)}{st.g(226, 70, 80, <path d="M-16 0C-16 -20 -8 -28 0 -28S16 -20 16 0Z" fill={C.lamp} />)}{st.who('awa', 'read', 96, 44, { wear: 'forge', mood: 'smile', has: 'paper' })}</>],
  ['luc', ROOM('#f7cfa0', '#5b7796'), st => <>{st.on(150, 160, <><P d="M0 0H100V84H0Z" f="#fff" /><P d="M0 0H100V20H0Z" f={C.coral} /><P d={Array.from({ length: 15 }, (_, i) => `M${8 + (i % 5) * 18} ${28 + Math.floor(i / 5) * 18}h13v12h-13Z`).join('')} f="#e6d9c3" /><P d="M62 28H93V76H62Z" f={C.lamp} o={0.6} /></>)}{st.who('luc', 'point', 96, 44, { mood: 'smile' })}</>],
  ['odette', ROOM('#fbe0d6', C.deep), st => <>{st.chair(132, 60, 1, C.coral)}{st.who('odette', 'sit', 130, 60, { mood: 'smirk', has: 'cup' })}{st.tall(220, 90, C.lamp, true, 140)}{st.box(200, 40, 60, 40, 40, C.woodD)}{st.plant(230, 50, 8, 40, C.white, 0.9)}</>],
];
const passer = (who: Who, pose: PoseName, x: number, y: number, s: number, flip: boolean, mood: Mood, hold?: ReactNode, wear?: string) => <><ellipse cx={x} cy={y} rx={30 * s} ry={4 * s} fill="#7f9cc4" opacity=".6" /><Figure who={who} wear={wear} pose={pose} mood={mood} x={x} y={y} s={s} flip={flip} hold={hold} /></>;
export function Facade({ half }: { half?: 0 | 1 }) {
  const wall = '#46618f', dark = '#33496f', cells = W8.map((w, i) => [w, i] as const).filter(([, i]) => half === undefined || (i % 4 > 1 ? 1 : 0) === half);
  return (
    <>
      <svg x="0" y="0" width="600" height="60" viewBox="0 8 300 30" preserveAspectRatio="xMidYMin slice"><Outside h={H} trees={false} near={false} /></svg>
      <P d="M0 34H600V262H0Z" f={wall} /><L d={Array.from({ length: 19 }, (_, i) => `M0 ${46 + i * 12}H600`).join('')} s="#3f5984" w={1} /><P d="M0 26H600V38H0Z" f={dark} /><path d="M0 26V17C30 10 60 20 96 15S170 9 216 15S300 20 348 14S450 9 500 15S570 19 600 12V26C590 33 580 27 560 27S520 34 500 28S420 33 390 27S300 34 270 28S180 26 150 31S60 27 30 31S8 29 0 26Z" fill="#fff" />
      {cells.map(([[id, h, draw], i]) => { const x0 = 16 + (i % 4) * 146 + (i % 4 > 1 ? 6 : 0), y0 = i < 4 ? 52 : 146; return (
        <g key={id}><P d={`M${x0 - 5} ${y0 - 5}h134v90h-134Z`} f={dark} /><Cell id={`bu-w${id}`} h={h} x0={x0} x1={x0 + 124} y0={y0} y1={y0 + 78} u={0.43} deep={130} vx={x0 + 62} vy={y0 + 34} look={{ day: true }} draw={draw} /><P d={`M${x0} ${y0}h124v3h-124ZM${x0 + 41} ${y0}h2v8h-2ZM${x0 + 82} ${y0}h2v8h-2Z`} f={dark} /><path d={`M${x0 - 8} ${y0 + 82}C${x0 + 20} ${y0 + 74} ${x0 + 60} ${y0 + 80} ${x0 + 90} ${y0 + 76}S${x0 + 126} ${y0 + 77} ${x0 + 132} ${y0 + 82}V${y0 + 87}H${x0 - 8}Z`} fill="#fff" /></g>
      ); })}
      <path d="M0 252C80 244 160 256 260 248S460 244 600 252V300H0Z" fill="#e6eff7" /><path d="M0 274C100 264 200 280 320 270S520 268 600 276V300H0Z" fill="#fff" />
      {half !== 1 && <><g transform="translate(66 284) scale(.62)"><circle cx="-32" cy="-20" r="19" fill="none" stroke={C.ink} strokeWidth="3" /><circle cx="32" cy="-20" r="19" fill="none" stroke={C.ink} strokeWidth="3" /><L d="M-32 -20L-16 -50L18 -46L0 -18L-16 -50M0 -18L-32 -20M18 -46L32 -20M18 -46L15 -60L25 -62M-22 -54H-8" s={C.coral} w={3.6} /><path d="M-26 -56C-20 -64 -8 -62 -4 -56ZM12 -63C16 -69 26 -68 29 -63Z" fill="#fff" /></g><circle cx="214" cy="266" r="16" fill="#fff" stroke="#c9d6e6" strokeWidth="1.400" /><circle cx="214" cy="243" r="11" fill="#fff" stroke="#c9d6e6" strokeWidth="1.400" /><P d="M204 232H224V235H204ZM208 219H220V232H208Z" f={C.ink} /><P d="M214 243L226 246L214 247Z" f={C.coral} /><circle cx="210" cy="240" r="1.300" /><circle cx="218" cy="240" r="1.300" /><P d="M204 250H225V254H204Z" f={C.lamp} />{passer('echarpe', 'give', 176, 284, 0.5, false, 'laugh')}{passer('casque', 'point', 254, 284, 0.5, true, 'smile', inHand('snow', 'point'))}</>}
      {half !== 0 && <><P d="M338 188H340V280H338Z" f={C.ink} /><P d="M326 188H352L346 174H332Z" f={C.ink} /><P d="M330 186H348L345 177H333Z" f={C.lamp} /><path d="M339 188L300 282H378Z" fill="#ffe9a8" opacity=".5" />{passer('priya', 'walk', 420, 286, 0.52, false, 'calm', undefined, 'priya')}</>}
      <Flakes x={0} y={0} w={600} h={296} n={150} seed={12} />
    </>
  );
}
/* ── Six steps: 300 × 300 ─────────────────────────────────────────────────── */
export function Marches() {
  const S: [string, string][] = [['tutorat', C.cel], ['formation', C.lamp], ['CPF', C.coral], ['bilan', C.cel1], ['VAE', C.woodL], ['promotion', C.deep]], X = (i: number) => 2 + i * 47.5, Y = (i: number) => 236 - i * 31;
  const who: [Who, PoseName, Mood, string?][] = [['theo', 'walk', 'calm'], ['awa', 'read', 'smile'], ['lin', 'think', 'calm'], ['bruno', 'wait', 'worry'], ['karim', 'speak', 'smile'], ['priya', 'wave', 'laugh', 'priyaIn']];
  return (
    <>
      <svg x="0" y="0" width="300" height="230" viewBox="60 0 196 150" preserveAspectRatio="xMidYMid slice"><Outside h={H} trees={false} /></svg><P d="M0 226H300V300H0Z" f="#fff" /><path d="M0 238C60 230 130 246 300 232V300H0Z" fill="#dce8f3" />
      <Flakes x={0} y={0} w={300} h={240} n={70} seed={31} />
      {S.map(([t, f], i) => <g key={t}><P d={`M${X(i)} ${Y(i)}H${i === 5 ? 302 : X(i) + 47.5}V284H${X(i)}Z`} f={f} /><P d={`M${X(i)} ${Y(i)}H${X(i) + 6}V284H${X(i)}Z`} f={mix(f, C.ink, 0.2)} /><path d={`M${X(i) - 2} ${Y(i) + 3}V${Y(i) - 3}Q${X(i) + 12} ${Y(i) - 7} ${X(i) + 26} ${Y(i) - 4}T${X(i) + (i === 5 ? 64 : 48.5)} ${Y(i) - 4}V${Y(i) + 3}Q${X(i) + 40} ${Y(i) + 8} ${X(i) + 30} ${Y(i) + 4}T${X(i) - 2} ${Y(i) + 3}Z`} fill="#fff" /><T x={X(i) + 26.5} y={Y(i) + (i ? 24 : 21)} size={t.length > 7 ? 8.6 : i ? 12.5 : 11} f={i === 5 ? '#fff' : C.ink}>{t}</T></g>)}
      {who.map(([w, pose, mood, wear], i) => <Figure key={w} who={w} wear={wear} pose={pose} mood={mood} x={X(i) + 23} y={Y(i) - 4} s={0.38} />)}
    </>
  );
}
export const G11 = { neige: Facade, marches: Marches };
export const PICS11 = { lille2: Lille, idee: Idee }, STRIPS11 = { annee: Annee, drapeaux: Drapeaux, balance: Balance, boule: Neige };
