// 10. Quand ça va mal: the 8th of December, a storm, and forty lamps in the wrong town.
import type { ReactNode } from 'react';
import { Figure } from './figures';
import { niche, plate, scene, strip, wide, type Art } from './frames';
import { inHand, Small } from './hands';
import type { Who } from './heads';
import { HOUR } from './hours';
import { C, mix, n1, seeded } from './ink';
import { At, L, P, Rain, T } from './kit';
import { Outside } from './outside';
import type { Stage } from './stage';

const H = HOUR.tempete, DAY = { ...H, night: undefined, half: undefined, back: '#cfd0ea', dado: ['#8f92c4', 100] as [string, number], ceil: '#a3a5cf', floor: '#b7a9a8' }, IN = 'priyaIn';
const storm = (st: Stage, x: number, y: number, w: number, h: number, n = 3) => st.window(x, y, w, h, n, 2, C.ink2, { x: 130, y: 0, w: 150 });
const crates = (st: Stage, x: number, z: number, n: number) => Array.from({ length: n }, (_, i) => <g key={i}>{st.carton(x + (i % 2) * 5, z, 58, 36, 40, i * 36, i % 2 ? C.woodL : C.wood)}</g>);
/** France, its two towns, and a red thread between them. In centimetres, 110 high. */
const France = ({ far = true }: { far?: boolean }) => <><P d="M0 0H112V118H0Z" f="#fff" /><path d="M54 8L66 6L72 16L84 22L98 26L104 34L98 46L94 56L99 66L96 78L102 88L92 96L78 94L70 100L68 108L52 104L34 100L22 96L26 80L24 64L16 54L4 46L6 40L20 40L28 34L26 28L36 28L46 18Z" fill={C.cel} /><path d="M54 8L46 18L36 28L26 28L28 34L20 40L6 40L4 46L16 54L24 64L26 80L22 96L34 100C40 70 40 40 54 8Z" fill={C.deep} opacity=".35" />{far && <L d="M82 74L62 13" s={C.coral} w={3} dash="5 5" />}<circle cx="82" cy="74" r="5" fill={C.lamp} stroke={C.ink} strokeWidth="1.600" />{far && <circle cx="62" cy="13" r="5" fill={C.coral} stroke={C.ink} strokeWidth="1.600" />}</>;

export const P10 = plate(H, { bulbs: [{ x: 96, y: 236, z: 96, r: 32, f: C.coral }, { x: 256, y: 258, z: 120, r: 30, f: C.dusk }], front: st => st.balloon(336, 330, 150, 0.95, 40) }, st => <>
  {storm(st, 92, 130, 220, 150, 4)}{crates(st, 272, 150, 4)}{st.carton(222, 160, 48, 34, 40, 0, C.wood)}
  {st.who('karim', 'shrug', 254, 100, { flip: true, mood: 'worry', k: 1.08 })}{st.who('theo', 'sorry', 56, 116, { mood: 'worry', k: 1.08 })}
  {st.carton(292, 30, 66, 48, 44, 0, C.woodL)}{st.text(325, 16, 29, 23, 'LILLE', C.coralD)}
  {st.who('priya', 'phone', 142, 44, { wear: IN, mood: 'oh', k: 1.16, has: 'phone' })}
</>);

/* ── The scenes ───────────────────────────────────────────────────────────── */
const Lille = scene(H, { bulbs: [{ x: 134, y: 186, z: 90, r: 28, f: C.coral }, { x: 392, y: 186, z: 90, r: 28, f: C.dusk }] }, st => <>
  {storm(st, 40, 84, 160, 114, 2)}{st.on(276, 198, <France />)}{crates(st, 430, 150, 3)}{crates(st, 486, 130, 2)}
  {st.table(210, 96, 150, 66, C.woodD, '#5d3c30')}{st.sheets(280, 110, 74, 3)}{st.thing('phone', 320, 76, 112)}
  {st.who('theo', 'sorry', 384, 54, { flip: true, mood: 'worry' })}{st.who('karim', 'folded', 446, 70, { flip: true, mood: 'stern' })}{st.who('priya', 'phone', 160, 50, { wear: IN, mood: 'oh', has: 'phone' })}
</>);
/** Whose fault is it? Over two pages: on the left those who say « c’est moi », on the right the door. */
const Faute = wide(H, { bulbs: [{ x: 160, y: 188, z: 96, r: 30, f: C.coral }, { x: 384, y: 188, z: 96, r: 30, f: C.dusk }, { x: 640, y: 188, z: 96, r: 30, f: C.coral }, { x: 860, y: 188, z: 96, r: 30, f: C.dusk }] }, st => <>
  {storm(st, 30, 84, 330, 114, 5)}{storm(st, 560, 84, 170, 114, 3)}{st.shelf(392, 180, 120, 150, 3, C.woodD, 8, 34)}{st.door(800, C.deep, '#2c2d56', 92)}{crates(st, 24, 130, 3)}{crates(st, 86, 140, 2)}
  {st.table(150, 90, 300, 66, C.woodD, '#5d3c30')}{st.sheets(200, 104, 74, 3)}{st.sheets(330, 104, 74, 2)}{st.lamp(296, 116, 74, C.lamp, false, 0.95)}{st.thing('cup', 390, 78, 104)}
  {st.who('theo', 'sorry', 116, 52, { mood: 'worry' })}{st.who('karim', 'speak', 236, 48, { mood: 'calm' })}{st.who('priya', 'sorry', 352, 48, { wear: IN, flip: true, mood: 'worry' })}{st.who('solene', 'folded', 444, 58, { flip: true, mood: 'stern' })}
  {st.who('lin', 'think', 566, 70, { mood: 'worry' })}{st.who('bruno', 'read', 640, 60, { mood: 'oh', has: 'clip' })}{st.who('helene', 'walk', 794, 60, { flip: true, mood: 'stern' })}{st.who('odette', 'toast', 890, 90, { flip: true, mood: 'calm', has: 'umbrella' })}
</>);
/** The hall of the hotel: forty lamps, and somebody who looks for something to say. */
const Correctes = scene({ ...H, back: '#f3dcc0', dado: [C.coralD, 90], ceil: '#c98f6a', floor: '#b5714a', line: '#8a5030', night: '#d8b0ac', half: '#efd5c8' }, { bulbs: [{ x: 74, y: 112, z: 110, r: 22, a: 62, ghost: true }, { x: 196, y: 116, z: 150, r: 22, a: 62, ghost: true }, { x: 330, y: 116, z: 150, r: 22, a: 62, ghost: true }, { x: 466, y: 112, z: 110, r: 22, a: 62, ghost: true }] }, st => <>
  {storm(st, 200, 96, 130, 104, 2)}{st.box(140, 166, 250, 66, 36, C.woodD)}{([[164, C.lamp], [212, C.cel], [318, C.coral], [366, C.lamp]] as [number, string][]).map(([x, f]) => <g key={x}>{st.lamp(x, 178, 66, f, true, 1.05)}</g>)}{st.box(48, 120, 50, 60, 40, C.woodD)}{st.lamp(73, 130, 60, C.coral, true, 1.3)}{st.box(440, 120, 50, 60, 40, C.woodD)}{st.lamp(465, 130, 60, C.cel, true, 1.3)}
  {st.text(264, 210, 219, 22, 'Hôtel Vasseur', C.ink)}
  {st.who('theo', 'carry', 128, 66, { mood: 'laugh', has: 'lit' })}{st.who('helene', 'folded', 200, 60, { mood: 'calm' })}{st.who('priya', 'carry', 276, 46, { wear: 'priya', mood: 'smile', has: 'lit' })}{st.who('vasseur', 'think', 392, 50, { flip: true, mood: 'oh' })}
</>);

/* ── Across the lessons ───────────────────────────────────────────────────── */
/** A box, and how one tells it. */
const Annoncer = strip(DAY, { day: true }, st => <>
  {storm(st, 300, 80, 150, 92, 2)}{crates(st, 60, 70, 3)}{st.who('theo', 'carry', 170, 50, { mood: 'calm', has: 'box' })}<g transform={`rotate(-26 ${st.at(300, 60, 60).join(' ')})`}>{st.carton(276, 60, 54, 34, 34, 60)}</g>{st.who('theo', 'shrug', 366, 50, { flip: true, mood: 'oh' })}{st.carton(478, 60, 56, 26, 34)}<L d={st.line([462, 40, 58], [470, 50, 58]) + st.line([505, 44, 58], [505, 58, 58]) + st.line([548, 40, 58], [540, 50, 58])} s={C.coralD} w={1.6} />{st.who('theo', 'speak', 600, 50, { mood: 'worry' })}{st.who('helene', 'folded', 696, 50, { flip: true, mood: 'calm' })}
</>);
/** Files that arrive; a hand that says no. */
const Non = strip(DAY, { day: true }, st => <>
  {storm(st, 60, 80, 170, 92, 3)}{st.who('bruno', 'carry', 90, 50, { mood: 'smile', has: 'box' })}{st.who('lin', 'carry', 210, 50, { mood: 'talk', has: 'folder' })}{st.who('theo', 'carry', 326, 50, { mood: 'laugh', has: 'laptop' })}{st.desk(470, 40, 160, C.white, 60, C.cel)}{st.g(520, 74, 62, <>{Array.from({ length: 7 }, (_, i) => <P key={i} d={`M${-26 + (i % 2) * 4} ${-i * 8}h50v-7h-50Z`} f={[C.coral, '#fff', C.lamp, C.cel][i % 4]} />)}</>)}{st.g(584, 74, 62, <>{Array.from({ length: 5 }, (_, i) => <P key={i} d={`M${-26 + (i % 2) * 4} ${-i * 8}h50v-7h-50Z`} f={[C.cel, C.lamp, '#fff', C.coral][i % 4]} />)}</>)}{st.who('priya', 'wave', 436, 60, { wear: IN, flip: true, mood: 'calm' })}
</>);
/** A shelf that leans, and four people who hold it. */
const Aide = strip(DAY, { day: true }, st => { const [a, b] = st.at(330, 0, 80); return <>
  {storm(st, 540, 80, 150, 92, 2)}<g transform={`rotate(-9 ${n1(a)} ${n1(b)})`}>{st.shelf(330, 80, 190, 164, 4, C.woodD, 6, 34)}</g>{st.who('priya', 'push', 262, 50, { wear: IN, mood: 'worry' })}{st.who('karim', 'run', 130, 50, { mood: 'talk' })}{st.who('theo', 'run', 50, 60, { mood: 'oh' })}{st.who('solene', 'push', 590, 60, { flip: true, mood: 'stern' })}{st.who('lin', 'run', 700, 50, { flip: true, mood: 'talk' })}
</>; });
/** Two roads, a post, and the lorry that takes the wrong one. */
const Routes: Art = strip({ ...DAY }, { day: true, wall: '#40437a', bare: () => <><svg x="4" y="5" width="292" height="76" viewBox="0 20 300 78" preserveAspectRatio="xMidYMid slice"><Outside h={H} trees={false} near={false} /></svg><P d="M4 56Q80 46 150 56T296 52V81H4Z" f="#3c6b5c" /><P d="M4 72H296V81H4Z" f="#3a3b5e" /><L d="M4 76.500H296" s="#fff" w={1} dash="7 6" cap="butt" /></> }, st => <>
  {st.on(360, 188, <><P d="M-4 0H4V160H-4Z" f={C.woodD} /><P d="M-96 8H-6V46H-96L-116 27Z" f={C.lamp} /><P d="M6 54H96L116 73L96 92H6Z" f="#fff" /><T x={-54} y={38} size={31}>Lille</T><T x={52} y={84} size={31}>Lyon</T></>, 40)}
  {st.g(150, 0, 30, <g transform="scale(-1 1)"><P d="M-92 -112H34V-18H-92Z" f="#fff" /><P d="M-92 -112H34V-100H-92Z" f={C.cel} /><path d="M38 -84H66L84 -52V-18H38Z" fill={C.coral} /><P d="M46 -76H63L74 -54H46Z" f="#bfe0ea" /><circle cx="-58" cy="-14" r="15" fill={C.ink} /><circle cx="-58" cy="-14" r="7" fill="#b9c3bd" /><circle cx="54" cy="-14" r="15" fill={C.ink} /><circle cx="54" cy="-14" r="7" fill="#b9c3bd" /><P d="M84 -36L128 -26V-12L84 -26Z" f={C.lampL} o={0.6} /><g transform="translate(-28 -52) scale(-1.300 1.300)"><Small f={C.coral} on={false} /></g></g>)}
  {st.who('priya', 'run', 600, 30, { flip: true, mood: 'oh', wear: 'priya' })}
</>);

/* ── Over the exercises ───────────────────────────────────────────────────── */
export const N10: Record<string, Art> = {
  'tempete-annoncer': niche(DAY, { day: true }, st => <>{st.who('theo', 'speak', 96, 46, { mood: 'worry' })}{st.who('helene', 'folded', 214, 46, { flip: true, mood: 'calm' })}{st.carton(136, 60, 48, 20, 30)}</>),
  'tempete-excuses': niche(DAY, { day: true }, st => <>{st.on(150, 180, <France />)}{st.who('priya', 'sorry', 92, 46, { wear: IN, mood: 'worry' })}</>),
  'tempete-non': niche(DAY, { day: true }, st => <>{st.who('bruno', 'carry', 76, 46, { mood: 'smile', has: 'box' })}{st.who('solene', 'wave', 226, 46, { flip: true, mood: 'stern' })}</>),
  'tempete-aide': niche(DAY, { day: true }, st => <>{st.who('priya', 'carry', 156, 46, { wear: IN, mood: 'worry', hold: <g transform="translate(26 -100)">{[0, 1, 2, 3].map(i => <P key={i} d={`M${-22 + (i % 2) * 7} ${-i * 20}h40v-19h-40Z`} f={[C.wood, C.woodL, C.wood, C.woodD][i]} />)}</g> })}{st.who('karim', 'give', 254, 60, { flip: true, mood: 'smile' })}</>),
  'tempete-droits': niche(DAY, { day: true }, st => <>{storm(st, 30, 80, 90, 92, 1)}{st.who('odette', 'toast', 150, 46, { mood: 'smile', has: 'umbrella' })}{st.who('theo', 'folded', 232, 60, { flip: true, mood: 'smile' })}</>),
  'tempete-regrets': niche(DAY, { day: true }, st => <>{storm(st, 160, 78, 120, 96, 2)}{st.chair(96, 50, 1, C.coral)}{st.who('priya', 'chin', 94, 50, { wear: IN, mood: 'worry' })}</>),
  'tempete-ecrire': niche(DAY, { day: true }, st => <>{storm(st, 20, 80, 110, 92, 2)}{st.chair(168, 60, 1, C.coral)}{st.who('theo', 'note', 166, 60, { mood: 'calm', has: 'pen' })}{st.desk(190, 34, 100, C.woodL, 60)}</>),
};

/* ── The procession: 600 × 300, a street of Lyon, in the rain ─────────────── */
/** A house of the town, at night: a row of small candles on each window. */
function Maison({ x, w, top, f, rows, cols, seed }: { x: number; w: number; top: number; f: string; rows: number; cols: number; seed: number }) {
  const q = seeded(seed), dw = w / cols, lit: string[] = [], dark: string[] = [], sills: string[] = [], glass: Record<string, string[]> = {}, flames: string[] = [], tones = [C.coral, C.cel, C.lamp, '#6f8fd6'];
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const a = x + dw * (c + 0.26), b = top + 12 + r * 33, ww = dw * 0.48; (q() < 0.4 ? lit : dark).push(`M${n1(a)} ${b}h${n1(ww)}v20h${n1(-ww)}Z`); sills.push(`M${n1(a - 2)} ${b + 20}h${n1(ww + 4)}v2h${n1(-ww - 4)}Z`);
    const n = Math.floor(ww / 3.6); for (let i = 0; i < n; i++) { const v = n1(a + 1 + i * 3.6); (glass[tones[(i + r) % 4]] ??= []).push(`M${v} ${b + 16.600}h2.400v3.400h-2.400Z`); flames.push(`M${n1(v + 0.5)} ${b + 14}h1.400v2.600h-1.400Z`); }
  }
  return <><P d={`M${x} ${top}H${x + w}V250H${x}Z`} f={f} /><P d={`M${x} ${top}H${n1(x + w * 0.16)}V250H${x}Z`} f={mix(f, '#0e0f2a', 0.3)} /><P d={`M${x - 3} ${top}L${x + 5} ${top - 13}H${x + w - 5}L${x + w + 3} ${top}Z`} f="#23244a" /><P d={dark.join('')} f="#23244a" /><P d={lit.join('')} f="#ffd16a" /><P d={sills.join('')} f={mix(f, '#ffffff', 0.35)} />{Object.entries(glass).map(([k, d]) => <P key={k} d={d.join('')} f={k} />)}<P d={flames.join('')} f="#fff4c9" /></>;
}
const Halo = ({ x, y, r = 40 }: { x: number; y: number; r?: number }) => <><circle cx={x} cy={y} r={r} fill="#ffd97a" opacity=".17" /><circle cx={x} cy={y} r={r * 0.62} fill="#ffd97a" opacity=".25" /></>;
const PACE = 0.74;
/** One of the procession: their lamp, and what it lights. */
function Porteur({ who, x, y = 274, f, mood = 'calm', wear }: { who: Who; x: number; y?: number; f: string; mood?: 'calm' | 'smile' | 'laugh' | 'stern' | 'talk' | 'oh'; wear?: string }) {
  const a = x + 35 * PACE, b = y - 124 * PACE;
  return <><Halo x={a} y={b} /><ellipse cx={x} cy={y} rx="20" ry="2.600" fill="#0e0f2a" opacity=".5" /><path d={`M${a - 13} ${y + 5}h26v1.800h-26ZM${a - 9} ${y + 10}h19v1.800h-19ZM${a - 12} ${y + 15}h15v1.800h-15ZM${a - 4} ${y + 20}h11v1.800h-11Z`} fill="#ffd97a" opacity=".6" /><Figure who={who} wear={wear} pose="carry" mood={mood} x={x} y={y} s={PACE} hold={<g transform="translate(34 -101)"><P d="M-8 0H8V-3H-8ZM-1.300 -3V-22H1.300V-3Z" f={C.ink} /><P d="M-14 -20H14L20 0H-20Z" f="#fff1bd" o={0.5} /><path d="M-16 -20C-16 -33 -8 -38 0 -38S16 -33 16 -20Z" fill={f} /><ellipse cy="-20" rx="15" ry="3" fill="#fff4c9" /></g>} /></>;
}
export function Cortege({ half }: { half?: 0 | 1 }) {
  return (
    <>
      <svg x="0" y="0" width="600" height="224" viewBox="0 0 300 112" preserveAspectRatio="xMidYMin slice"><Outside h={H} trees={false} near={false} /></svg>
      <P d="M0 224H600V300H0Z" f="#34355e" />
      {half !== 1 && <><Maison x={-8} w={74} top={52} f="#6d5078" rows={5} cols={3} seed={3} /><Maison x={66} w={56} top={84} f="#54528f" rows={4} cols={2} seed={7} /><Maison x={122} w={76} top={70} f="#7b566f" rows={5} cols={3} seed={5} /></>}
      {half !== 0 && <><Maison x={392} w={62} top={78} f="#5c5796" rows={4} cols={2} seed={11} />
        <P d="M454 40H604V250H454Z" f="#4a3f6e" /><P d="M454 40H476V250H454Z" f="#382f58" /><P d="M448 34H604V44H448Z" f="#23244a" />{[50, 86].map(y => [486, 524, 562].map(x => <P key={`${x}${y}`} d={`M${x} ${y}h22v28h-22Z`} f={(x + y) % 3 ? '#ffd16a' : '#23244a'} />))}<T x={529} y={136} size={18} f="#fff4c9">Hôtel Vasseur</T>
        <P d="M488 170H578V250H488Z" f="#ffd16a" /><P d="M530 170H536V250H530ZM488 170H492V250H488ZM574 170H578V250H574Z" f="#382f58" /><path d="M478 158H588L596 180Q587 188 578.500 180Q570 188 561.500 180Q553 188 544.500 180Q536 188 527.500 180Q519 188 510.500 180Q502 188 493.500 180Q482 188 470 180Z" fill={C.coral} /><path d="M478 158H498L493.500 180Q482 188 470 180ZM516 158H532L527.500 180Q519 188 510.500 180ZM550 158H567L561.500 180Q553 188 544.500 180Z" fill="#fff" opacity=".85" /><P d="M480 250H590L604 300H466Z" f={C.coralD} /></>}
      <P d="M0 250H600V254H0Z" f="#23244a" o={0.6} /><L d={Array.from({ length: 24 }, (_, i) => `M${(i * 97) % 600} ${262 + (i * 13) % 34}h${16 + (i % 4) * 8}`).join('')} s="#4d4f86" w={1.6} />
      {half !== 1 && <>
        <g opacity=".95"><At x={196} y={250}><Figure who="echarpe" pose="walk" mood="smile" s={0.5} /></At><At x={214} y={250}><Figure who="casque" pose="toast" mood="laugh" s={0.5} hold={inHand('umbrella', 'toast', 'f')} /></At></g>
        <Porteur who="bruno" x={22} f={C.lamp} /><Porteur who="lin" x={88} f={C.coral} mood="smile" /><Porteur who="solene" x={156} f="#fff" mood="stern" /><Porteur who="helene" x={236} f={C.cel} />
      </>}
      {half !== 0 && <>
        <Porteur who="karim" x={326} f={C.lamp} mood="talk" /><Porteur who="priya" wear="priya" x={396} f={C.coral} mood="smile" /><Porteur who="theo" x={462} f={C.cel1} mood="laugh" /><Figure who="vasseur" pose="folded" mood="stern" x={556} y={266} s={0.66} flip />
      </>}
      {half !== 1 && <Figure who="odette" pose="toast" mood="calm" x={278} y={282} s={0.72} flip hold={inHand('umbrella', 'toast', 'f')} />}
      <Rain x={-10} y={-10} w={620} h={310} n={170} seed={8} o={0.4} len={22} />
    </>
  );
}

/* ── Six umbrellas: 300 × 300 ─────────────────────────────────────────────── */
export function Parapluies() {
  const one = (x: number, y: number, who: Who, f: string, label: string, dark: boolean, wear?: string, mood: 'smile' | 'calm' = 'calm'): ReactNode => <g key={label}>
    <ellipse cx={x} cy={y} rx="25" ry="3.400" fill="#23244a" opacity=".7" /><ellipse cx={x} cy={y + 1} rx="38" ry="5" fill="#6f73b4" opacity=".4" /><Figure who={who} wear={wear} pose="toast" mood={mood} x={x - 6} y={y} s={0.52} /><L d={`M${x + 15} ${y - 76}V${y - 116}`} s={C.woodL} w={2} />
    <path d={`M${x - 45} ${y - 92}C${x - 43} ${y - 116} ${x - 22} ${y - 127} ${x} ${y - 127}S${x + 43} ${y - 116} ${x + 45} ${y - 92}Q${x + 37} ${y - 98} ${x + 30} ${y - 92}Q${x + 22} ${y - 98} ${x + 15} ${y - 92}Q${x + 7} ${y - 98} ${x} ${y - 92}Q${x - 8} ${y - 98} ${x - 15} ${y - 92}Q${x - 23} ${y - 98} ${x - 30} ${y - 92}Q${x - 38} ${y - 98} ${x - 45} ${y - 92}Z`} fill={f} /><path d={`M${x - 45} ${y - 92}C${x - 43} ${y - 116} ${x - 22} ${y - 127} ${x} ${y - 127}C${x - 16} ${y - 122} ${x - 28} ${y - 110} ${x - 30} ${y - 92}Q${x - 38} ${y - 98} ${x - 45} ${y - 92}Z`} fill={mix(f, C.ink, 0.25)} /><P d={`M${x - 0.8} ${y - 132}H${x + 0.8}V${y - 126}H${x - 0.8}Z`} f={C.woodL} />
    <T x={x} y={y - 102} size={label.length > 8 ? 14 : 17} f={dark ? C.ink : '#fff'}>{label}</T>
  </g>;
  return (
    <>
      <P d="M0 0H300V300H0Z" f="#40437a" /><P d="M0 0H300V70L0 110Z" f="#2f3164" /><P d="M0 138H300V300H0Z" f="#4a4d86" /><P d="M0 141H300V144H0Z" f="#2f3164" /><path d="M250 0L236 26H245L232 54L262 20H250L266 0Z" fill="#fff4c9" /><Rain x={-10} y={-10} w={320} h={320} n={150} seed={21} o={0.42} len={20} />
      {one(52, 140, 'theo', C.cel, 'ma cheffe', true)}{one(150, 140, 'bruno', C.coral, 'les RH', false)}{one(248, 140, 'lin', C.lamp, 'le CSE', true, undefined, 'smile')}
      {one(52, 284, 'awa', '#ffffff', 'le médecin', true)}{one(150, 284, 'luc', C.deep, 'l’inspection', false)}{one(248, 284, 'priya', C.coralL, 'mes droits', true, 'priyaIn', 'smile')}
    </>
  );
}
export const G10 = { cortege: Cortege, parapluies: Parapluies };
export const PICS10 = { lille: Lille, faute: Faute, correctes: Correctes }, STRIPS10 = { annoncer: Annoncer, non: Non, aide: Aide, routes: Routes };
