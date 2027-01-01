// 3. L'entretien: a white morning in March. Frost on the sheds, an office that is all light.
import { great, niche, plate, scene, strip, wide, type Art } from './frames';
import { HOUR } from './hours';
import { C } from './ink';
import { L, P, T } from './kit';
import type { Stage } from './stage';

const H = HOUR.entretien, IN = 'priyaIn';
/** A coat on a hook. */
const Coat = ({ f = C.coral, d = C.coralD }: { f?: string; d?: string }) => <><P d="M-3 -4H3V4H-3Z" f={C.woodD} /><P d="M-14 4C-10 0 10 0 14 4L20 78H-20Z" f={f} /><P d="M-14 4C-12 2 -6 1 -2 1L-4 78H-20Z" f={d} /><L d="M-1 6V76" s={d} w={1.4} /></>;
const Radiator = ({ st, x, w }: { st: Stage; x: number; w: number }) => <>{st.box(x, st.o.deep - 14, w, 52, 12, '#e6ecea', 12)}<L d={Array.from({ length: Math.floor(w / 12) - 1 }, (_, i) => st.line([x + 12 * (i + 1), 16, st.o.deep - 14], [x + 12 * (i + 1), 60, st.o.deep - 14])).join('')} s="#b9c8c8" w={1} /></>;
/** The lamps that the firm has mended, on a shelf. */
const Lamps = ({ st, x, y, n = 3, step = 46 }: { st: Stage; x: number; y: number; n?: number; step?: number }) => <>{st.box(x - 22, st.o.deep - 30, n * step, 4, 28, C.woodL, y - 4)}{Array.from({ length: n }, (_, i) => <g key={i}>{st.lamp(x + i * step, st.o.deep - 20, y, [C.coral, C.deep, C.lamp, C.dusk][i % 4], i % 3 !== 1, 0.95)}</g>)}</>;

export const P3 = plate(H, { day: true, open: true, front: st => <>{st.balloon(196, 300, 258, 0.6, 50)}</> }, st => <>
  {st.window(14, 92, 236, 244, 4, 4, '#8fa9ad', { x: 56, y: 2, w: 142 })}
  <P d={[[14, 92], [73, 92], [132, 92], [191, 92]].map(([x, y]) => st.poly([x + 3, y + 3, 259], [x + 40, y + 3, 259], [x + 20, y + 14, 259], [x + 3, y + 34, 259])).join('')} f="#fff" o={0.75} />
  <Radiator st={st} x={26} w={212} />{st.sun(14, 92, 236, 244, 4, 0.8, 1.05, '#ffffff')}
  {st.door(270, C.deep, '#fff7df', 78)}{st.flat(282, 218, 58, 18, C.ink)}{st.text(311, 223, 259, 11, 'Direction', '#fff')}{st.clock(310, 268, 9, 50, 17)}
  <P d={st.poly([270, 0, 258], [348, 0, 258], [330, 0, 40], [190, 0, 40])} f="#fff3c9" o={0.7} />
  {st.chair(58, 116, 1, C.dusk)}{st.who('lin', 'type', 56, 116, { mood: 'calm', has: 'phone', at: 'n' })}{st.chair(150, 106, 1, C.dusk)}{st.who('echarpe', 'listen', 146, 106, { mood: 'shut' })}
  {st.chair(236, 84, 1, C.dusk)}{st.who('priya', 'sit', 234, 84, { mood: 'worry', look: 0.5, has: 'folder', at: 'n' })}
  {st.plant(20, 60, 2, 0, C.white, 1.5)}
</>);

/* ── The scenes ───────────────────────────────────────────────────────────── */
const Attente = scene(H, { day: true }, st => <>
  {st.window(26, 84, 190, 112, 4, 2, '#8fa9ad', { x: 60, w: 190 })}{st.sun(26, 84, 190, 112, 4, 0.7, 1, '#ffffff')}<Radiator st={st} x={36} w={170} />
  {st.door(392, C.deep, undefined, 84, 'Direction')}{st.clock(350, 178, 9, 50)}{st.on(262, 190, <Coat f={C.dusk} d={C.ink2} />)}
  {st.chair(120, 90, 1, C.dusk)}{st.chair(190, 86, 1, C.dusk)}{st.chair(262, 78, 1, C.dusk)}{st.who('priya', 'sit', 260, 78, { mood: 'worry', look: 0.4 })}
  {st.who('odette', 'give', 384, 48, { flip: true, mood: 'smile', has: 'water' })}{st.plant(488, 90, 2, 0, C.coral, 1.3)}
</>);
/** Her office, over two pages. Between them, a table, and a year that nobody has asked about yet. */
const Entretien = wide(H, { day: true }, st => <>
  {st.window(60, 78, 420, 126, 7, 2, '#8fa9ad', { x: 0, y: 6, w: 300 })}{st.sun(60, 78, 420, 126, 7, 0.4, 1, '#ffffff')}<Radiator st={st} x={80} w={300} />
  <Lamps st={st} x={560} y={118} n={4} />{st.frame(566, 170, 74, 36, C.sand, <P d="M8 28L22 10L34 22L46 6L66 28Z" f={C.deep} />)}{st.shelf(760, 150, 130, 150, 4, C.woodL, 9, 34, [C.cel, C.white, C.cel1, C.deep])}
  {st.on(520, 180, <Coat />)}
  {st.chair(330, 86, 1, C.dusk)}{st.who('priya', 'ask', 328, 86, { wear: IN, mood: 'talk', look: 0.4 })}{st.chair(682, 86, -1, C.coral)}{st.who('helene', 'note', 684, 86, { flip: true, mood: 'stern', has: 'pen' })}
  {st.table(370, 46, 270, 74, C.white, '#8fa9ad')}{st.sheets(420, 56, 74, 1)}{st.g(400, 74, 96, <><P d="M-5 0L-6 -14H6L5 0Z" f="#d7ebee" /><P d="M-5.500 -8L-5 0H5L5.500 -8Z" f="#a9d2dd" /></>)}{st.sheets(580, 54, 74, 3)}{st.lamp(520, 90, 74, C.coral)}{st.thing('cup', 636, 74, 60)}
  {st.plant(180, 70, 3, 0, C.wood, 1.4)}{st.plant(836, 60, 7, 0, C.coral, 1.2)}
</>);
/** Friday, in the number 3 bus. */
const Bus = scene({ ...H, sky: ['#ffd9b0', '#ffe9cb', '#fff6e4'], back: '#e7efe9', floor: '#8fa9ad', line: '#7a9599', dado: [C.deep, 78] }, { day: true, wall: '#dfeae4' }, st => <>
  {st.window(24, 92, 136, 92, 1, 1, C.ink2, { x: 10, w: 130 })}{st.window(178, 92, 136, 92, 1, 1, C.ink2, { x: 90, w: 130 })}{st.window(332, 92, 136, 92, 1, 1, C.ink2, { x: 170, w: 130 })}
  {st.flat(20, 192, 470, 16, C.ink2)}{st.text(200, 196, 219, 12, 'C3 · Musée des Beaux-Arts', C.lampL)}
  <L d={st.line([0, 176, 130], [540, 176, 130])} s={C.lamp} w={2.4} />{[150, 300, 360].map(x => <L key={x} d={st.line([x, 176, 130], [x, 158, 130])} s={C.lamp} w={1.8} />)}
  {[70, 150].map((x, i) => <g key={x}>{st.chair(x, 120, 1, C.coral)}{st.who(i ? 'casque' : 'echarpe', 'speak', x, 120, { mood: 'smile', half: false })}</g>)}
  {st.who('bruno', 'speak', 432, 120, { flip: true, mood: 'smile' })}{st.who('awa', 'up', 378, 128, { flip: true, mood: 'smile' })}{st.who('lin', 'speak', 488, 80, { flip: true, mood: 'oh' })}
  {st.who('priya', 'phone', 262, 44, { mood: 'smile' })}<L d={st.line([330, 0, 40], [330, 220, 40])} s={C.lamp} w={3.4} />
</>);

/* ── Across the lessons ───────────────────────────────────────────────────── */
/** The first minute: the door, the hand, the coat, the chair. */
const Minute = strip(H, { day: true }, st => <>
  {st.door(30, C.deep, '#fff7df', 66)}{st.who('priya', 'walk', 92, 60, { mood: 'calm' })}
  {st.who('priya', 'give', 236, 56, { mood: 'smile' })}{st.who('helene', 'give', 340, 56, { flip: true, mood: 'calm' })}
  {st.on(430, 158, <Coat />)}{st.who('priya', 'point', 480, 56, { wear: IN, flip: true, mood: 'calm' })}
  {st.chair(596, 66, 1, C.dusk)}{st.who('priya', 'sit', 594, 66, { wear: IN, mood: 'smile' })}{st.table(640, 40, 90, 50, C.white, '#8fa9ad')}{st.thing('water', 676, 78, 60)}
</>);
/** The questions fall from the other side of the table. */
const Cartes = strip({ ...H, back: '#dcebe7' }, { day: true }, st => <>
  {['qui ?', 'pourquoi ?', 'où ?', 'combien ?', 'quand ?'].map((t, i) => <g key={t}>{st.on(212 + i * 78, 176 - (i % 2) * 26, <g transform={`rotate(${[-6, 4, -3, 5, -4][i]})`}><P d="M0 0H76V40H0Z" f={[C.coral, '#fff', C.lamp, '#fff', C.deep][i]} /><T x={38} y={26} size={14} f={i === 4 || i === 0 ? '#fff' : C.ink}>{t}</T></g>)}</g>)}
  {st.chair(110, 66, 1, C.dusk)}{st.who('priya', 'listen', 108, 66, { wear: IN, mood: 'calm', look: 0.4 })}{st.table(170, 36, 400, 60, C.white, '#8fa9ad')}{st.thing('water', 200, 78, 50)}{st.sheets(420, 44, 74, 3)}
  {st.chair(640, 66, -1, C.coral)}{st.who('helene', 'ask', 642, 66, { flip: true, mood: 'talk' })}
</>);
/** Harder ones: the light has moved, she has put her pen down. */
const Dures = strip({ ...H, back: '#c9dadd', dado: ['#a9c2c4', 92] }, { day: true }, st => <>
  {st.window(270, 70, 200, 96, 4, 2, '#7f9a9e', { x: 60, w: 200 })}{st.clock(560, 140, 10, 25)}
  {st.chair(150, 66, 1, C.dusk)}{st.who('priya', 'chin', 148, 66, { wear: IN, mood: 'worry' })}{st.table(206, 36, 330, 60, C.white, '#8fa9ad')}{st.thing('water', 236, 78, 50)}{st.g(460, 74, 50, <P d="M-12 0L12 -3L13 -1L-11 2Z" f={C.ink} />)}
  {st.chair(600, 66, -1, C.coral)}{st.who('helene', 'listen', 602, 66, { flip: true, mood: 'stern' })}
</>);
/** Four people, four faults: one is late, one counts everything twice, one cannot say no, one talks. */
const Defauts = strip({ ...H, back: '#e9f1ec' }, { day: true }, st => <>
  {st.who('theo', 'run', 70, 50, { mood: 'oh', has: 'bag', at: 'f' })}{st.clock(136, 132, 9, 12, 18)}
  {st.table(200, 40, 96, 50, C.wood, C.woodD)}{[0, 1, 2, 3, 4].map(i => <g key={i}>{st.box(212 + i * 15, 50, 11, 11, 10, [C.coral, C.deep, C.lamp][i % 3], 74)}</g>)}{st.who('solene', 'point', 326, 50, { flip: true, mood: 'stern' })}
  {st.who('karim', 'carry', 440, 50, { mood: 'worry', hold: <g transform="translate(26 -102)">{[0, 1, 2, 3].map(i => <g key={i}><P d={`M${-22 + i * 3} ${-24 * i}H${22 - i * 2}V${-24 * i - 23}H${-22 + i * 3}Z`} f={[C.wood, C.woodL, C.deep, C.coral][i]} /><P d={`M-4 ${-24 * i}H4V${-24 * i - 23}H-4Z`} f="#fff" o={0.4} /></g>)}</g> })}
  {st.who('casque', 'speak', 600, 50, { mood: 'talk' })}{st.who('echarpe', 'folded', 672, 60, { flip: true, mood: 'shut' })}<P d={[0, 1, 2].map(i => { const [a, b] = st.at(624 + i * 14, 150 + i * 9, 50); return `M${a} ${b}h${5 + i}v2h-${5 + i}ZM${a} ${b + 4}h${7 + i}v2h-${7 + i}Z`; }).join('')} f={C.coral} />
</>);
/** Before, what she did, after. */
const Recit = strip({ ...H, back: '#e4eef0' }, { day: true }, st => <>
  {[250, 506].map(x => <P key={x} d={st.poly([x, 0, 0], [x, 0, 170], [x, 196, 170], [x, 196, 0])} f="#8fa9ad" />)}
  {st.table(110, 44, 120, 56, C.wood, C.woodD)}{([[C.coral, 118, 0], [C.deep, 150, 8], [C.lamp, 182, 2], [C.dusk, 140, 20]] as const).map(([f, x, z], i) => <g key={i}>{st.box(x, 50 + z, 34, 5, 24, f, 74 + (i > 2 ? 5 : 0))}</g>)}{st.sheets(196, 70, 74, 2)}{st.who('priya', 'shrug', 60, 50, { wear: IN, mood: 'worry' })}
  {st.flat(338, 62, 140, 100, '#fff')}<L d={Array.from({ length: 5 }, (_, i) => st.line([338, 62 + i * 20, 168], [478, 62 + i * 20, 168])).join('') + Array.from({ length: 5 }, (_, i) => st.line([338 + i * 35, 62, 168], [338 + i * 35, 162, 168])).join('')} s={C.deep} w={0.9} />{st.flat(342, 126, 27, 12, C.coral, 167)}{st.flat(377, 106, 27, 12, C.lamp, 167)}{st.flat(412, 86, 27, 12, C.deep, 167)}{st.who('priya', 'point', 312, 50, { wear: IN, mood: 'talk' })}
  {st.on(560, 160, <><L d="M0 0V84H150" w={3} /><L d="M8 14L50 28L84 58L140 66" s={C.coral} w={5} /></>)}{st.who('priya', 'up', 706, 50, { wear: IN, mood: 'smile' })}
</>);
/** It is her turn to ask. */
const Tour = strip({ ...H, back: '#f3efe2', dado: ['#e4d3b2', 92], sky: ['#cfe4ef', '#eaf3f4', '#fff6df'] }, { day: true }, st => <>
  {st.window(300, 70, 180, 96, 4, 2, C.woodL, { x: 60, w: 190 })}{st.sun(300, 70, 180, 96, 4, -0.5, 1)}
  {st.chair(170, 66, 1, C.dusk)}{st.who('priya', 'ask', 168, 66, { wear: IN, mood: 'smile' })}{st.table(226, 36, 310, 60, C.white, '#8fa9ad')}{st.g(262, 74, 56, <><P d="M-16 0H16V-3H-16Z" f={C.coral} /><P d="M-14 -3H14L10 -6H-12Z" f="#fff" /></>)}
  {st.chair(600, 66, -1, C.coral)}{st.who('helene', 'listen', 602, 66, { flip: true, mood: 'smirk' })}{st.on(40, 160, <Coat />)}
</>);

/* ── Over the exercises ───────────────────────────────────────────────────── */
export const N3: Record<string, Art> = {
  'entretien-minute': niche(H, { day: true }, st => <>{st.door(200, C.deep, '#fff7df', 70)}{st.who('priya', 'give', 96, 46, { mood: 'smile' })}{st.who('helene', 'give', 206, 46, { flip: true, mood: 'calm' })}</>),
  'entretien-reponses': niche({ ...H, back: '#dcebe7' }, { day: true }, st => <>{st.chair(68, 56, 1, C.dusk)}{st.who('priya', 'ask', 66, 56, { wear: IN, mood: 'talk' })}{st.table(110, 36, 90, 50, C.white, '#8fa9ad')}{st.thing('water', 130, 78, 50)}{st.chair(244, 56, -1, C.coral)}{st.who('helene', 'note', 246, 56, { flip: true, mood: 'calm', has: 'pen' })}</>),
  'entretien-portes': niche({ ...H, back: '#e9f1ec' }, { day: true }, st => <>{st.door(130, C.deep, '#fff7df', 62)}{st.door(222, C.coralD, undefined, 62)}<P d={st.poly([130, 0, 128], [192, 0, 128], [170, 0, 10], [60, 0, 10])} f="#fff3c9" o={0.8} />{st.who('priya', 'think', 80, 46, { wear: IN, mood: 'calm' })}</>),
  'entretien-moi': niche({ ...H, back: '#dcebe7' }, { day: true }, st => <>{st.flat(150, 40, 86, 126, C.woodL)}{st.flat(156, 46, 74, 114, '#f4fafb')}<g transform={`translate(${st.at(192, 34, 129)[0]} ${st.at(192, 34, 129)[1]}) scale(${st.k(129)})`}><clipPath id="bu-mir"><path d="M-37 -126H37V-12H-37Z" /></clipPath><g clipPath="url(#bu-mir)">{<Mirror />}</g></g>{st.who('priya', 'speak', 94, 40, { wear: IN, mood: 'talk' })}{st.plant(272, 50, 2, 0, C.coral, 1.2)}</>),
  'entretien-recit': niche({ ...H, back: '#e4eef0' }, { day: true }, st => <>{st.on(130, 166, <><P d="M0 0H140V96H0Z" f="#fff" /><L d="M12 10V84H130" w={3} /><L d="M20 24L56 36L84 62L124 70" s={C.coral} w={6} /></>)}{st.who('priya', 'point', 92, 44, { wear: IN, mood: 'smile' })}</>),
  'entretien-questions': niche({ ...H, back: '#f3efe2', dado: ['#e4d3b2', 92] }, { day: true }, st => <>{st.flat(80, 60, 200, 108, C.ink2)}{['?', '?', '?'].map((t, i) => <g key={i}>{st.text(116 + i * 62, 88 + (i % 2) * 14, 128, 64, t, [C.coral, C.lampL, C.cel][i])}</g>)}{st.who('priya', 'note', 60, 46, { wear: IN, has: 'pen', mood: 'calm' })}{st.chair(62, 46, 1, C.dusk)}{st.who('priya', 'note', 60, 46, { wear: IN, has: 'pen', mood: 'calm' })}{st.table(96, 30, 90, 40, C.white, '#8fa9ad')}{st.g(136, 74, 40, <P d="M-20 0H20V-3H-20Z" f={C.coral} />)}</>),
  'entretien-ecrire': niche({ ...H, back: '#eaf1ee' }, { day: true }, st => <>{st.on(128, 172, <><circle cx="52" cy="50" r="44" fill="#fff" stroke={C.ink} strokeWidth="7" /><P d="M52 50V12A38 38 0 0 1 52 88Z" f={C.coral} /><circle cx="52" cy="50" r="5" fill={C.ink} /></>)}{st.who('priya', 'speak', 88, 44, { wear: IN, mood: 'talk' })}</>),
};
function Mirror() { return <><path d="M-37 -126H37V-12H-37Z" fill="#e4f1f2" /><path d="M-16 -30C-16 -56 -10 -64 2 -64S20 -56 20 -30V-12H-16Z" fill="#fff" /><circle cx="2" cy="-80" r="15" fill="#a9684a" /><path d="M-13 -78C-15 -94 -6 -100 2 -100S19 -94 17 -78C12 -88 -6 -90 -13 -78ZM12 -84C20 -76 20 -56 18 -44L12 -46Z" fill="#241c1e" /><path d="M-30 -100L-10 -120M-30 -80L10 -120" stroke="#fff" strokeWidth="4" /></>; }

/* ── What they think ──────────────────────────────────────────────────────── */
/** The same room, seen from its two sides: 600 × 300. */
export const Pensees = great(H, { day: true }, st => <>
  {st.window(70, 96, 620, 236, 9, 3, '#8fa9ad', { x: 0, y: 4, w: 300 })}{st.sun(70, 96, 620, 236, 9, 0.3, 1, '#ffffff')}<Radiator st={st} x={90} w={560} />
  <P d={Array.from({ length: 9 }, (_, i) => st.poly([73 + i * 69, 99, 259], [100 + i * 69, 99, 259], [86 + i * 69, 112, 259], [73 + i * 69, 130, 259])).join('')} f="#fff" o={0.8} />
  {st.on(14, 212, <Coat />)}{st.clock(730, 268, 10, 10, 20)}
  {st.chair(226, 96, 1, C.dusk)}{st.who('priya', 'sit', 224, 96, { wear: IN, mood: 'worry', look: 0.3, k: 1.18 })}{st.chair(580, 96, -1, C.coral)}{st.who('helene', 'note', 582, 96, { flip: true, mood: 'calm', has: 'pen', k: 1.18 })}
  {st.table(290, 44, 226, 80, C.white, '#8fa9ad')}{st.g(322, 74, 86, <><P d="M-7 0L-8 -20H8L7 0Z" f="#d7ebee" /><P d="M-7.600 -11L-7 0H7L7.600 -11Z" f="#a9d2dd" /></>)}{st.sheets(352, 54, 74, 1)}{st.sheets(458, 54, 74, 2)}{st.lamp(408, 100, 74, C.coral, true, 1.2)}
  {st.plant(96, 40, 4, 0, C.wood, 1.5)}{st.box(664, 60, 92, 78, 44, C.deep)}{st.lamp(690, 76, 78, C.lamp, true, 1.2)}{st.lamp(732, 76, 78, C.dusk, false, 1.1)}{st.g(150, 0, 50, <><P d="M-24 0H24V-40H-24Z" f={C.woodD} /><P d="M-24 -26H24V-23H-24Z" f={C.wood} /><path d="M-9 -40V-47H9V-40" stroke={C.woodD} strokeWidth="4" fill="none" /></>)}
</>);
export const G3 = { pensees: Pensees };
export const PICS3 = { attente: Attente, entretien: Entretien, bus: Bus }, STRIPS3 = { minute: Minute, cartes: Cartes, dures: Dures, defauts: Defauts, recit: Recit, tour: Tour };
