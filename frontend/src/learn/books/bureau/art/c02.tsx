// 2. Le CV: the night of the same Tuesday, 22 h 30, then the mail room of the firm.
import { niche, scene, strip, type Art } from './frames';
import { HOUR } from './hours';
import { C, mix, n1, seeded } from './ink';
import { Dusk, L, P, Pendant, T } from './kit';
import { Outside } from './outside';
import { Nuit } from './g02';
import { path } from './space';
import { stage, type Stage } from './stage';

const H = HOUR.cv, DAY = { ...H, night: undefined, back: '#e8eef6', dado: ['#9bc9b4', 84] as [string, number], sky: ['#cddcec', '#e6eef4', '#fbf3df'], far: '#a9bccf', roof: '#7f93ad', town: '#cfd9e2', lit: undefined, disc: undefined, sun: '#fff4d0' };
/** A poster of Kochi: the great fishing nets, at sunset. 0 0 is its top left corner. */
const Kochi = ({ w = 44, h = 56 }: { w?: number; h?: number }) => <><P d={`M0 0H${w}V${h}H0Z`} f={C.coralL} /><P d={`M0 ${h * 0.68}H${w}V${h}H0Z`} f={C.night} /><circle cx={w * 0.7} cy={h * 0.5} r={w * 0.14} fill={C.lampL} /><L d={`M${w * 0.1} ${h * 0.8}L${w * 0.42} ${h * 0.14}L${w * 0.86} ${h * 0.46}M${w * 0.42} ${h * 0.14}L${w * 0.34} ${h * 0.6}M${w * 0.42} ${h * 0.14}L${w * 0.66} ${h * 0.62}`} w={1.3} /><P d={`M${w * 0.34} ${h * 0.6}Q${w * 0.56} ${h * 0.84} ${w * 0.86} ${h * 0.46}Q${w * 0.6} ${h * 0.6} ${w * 0.34} ${h * 0.6}Z`} f={C.white} o={0.7} /></>;
/** An old radio, half repaired. */
const Radio = ({ f = C.woodD }: { f?: string }) => <><P d="M-20 0V-20Q-20 -25 -15 -25H15Q20 -25 20 -20V0Z" f={f} /><P d="M-16 -4V-19H2V-4Z" f={C.sand} /><L d="M-14 -16H0M-14 -12H0M-14 -8H0" s={f} w={1.1} /><circle cx="10" cy="-14" r="4.500" fill={C.lampL} /><circle cx="10" cy="-5" r="1.800" fill={C.cream} /><L d="M14 -25L22 -42" w={1.2} s={C.night} /></>;
const Bed = ({ st, x, z = 40, w = 150, d = 74, f, who }: { st: Stage; x: number; z?: number; w?: number; d?: number; f: string; who?: boolean }) => <>{st.box(x, z, w, 30, d, C.woodD)}{st.box(x + 3, z + 2, w - 6, 13, d - 4, '#f4eedd', 30)}{st.box(x + w * 0.3, z - 2, w * 0.7 + 2, 17, d + 2, f, 28)}{st.box(x + 7, z + 10, 30, 11, d - 24, C.white, 43)}{who && <><circle cx={st.at(x + 26, 60, z + 22)[0]} cy={st.at(x + 26, 60, z + 22)[1]} r={9 * st.k(z)} fill={C.wood} /><P d={path([st.at(x + 40, 45, z), st.at(x + 52, 66, z + 10), st.at(x + 96, 62, z + 10), st.at(x + w, 48, z)])} f={f} /></>}</>;

/* ── The opening: a house cut in two, one lit room under the roof ─────────── */
export function P2() {
  // The room under the roof: 254 cm wide, 232 cm at the top, 92 at its walls.
  const st = stage({ h: H, u: 0.66, y: 262, x0: 66, x1: 234, high: 232, deep: 190, vx: 150, vy: 196, d: 300 }), W = 254.5, K = 92, A = 232, M = W / 2, D = 190;
  const { poly, at, box } = st, bulb = { x: 66 + 172 * 0.66, y: 262 - 150 * 0.66, z: 60 * 0.66, r: 15, a: 41 }, rnd = seeded(31);
  const low = stage({ h: H, u: 0.44, y: 346, x0: 60, x1: 148, high: 172, deep: 150, vx: 150, vy: 250 }), stairs = stage({ h: H, u: 0.44, y: 346, x0: 154, x1: 240, high: 172, deep: 150, vx: 150, vy: 250 });
  const front = poly([0, 0, 0], [W, 0, 0], [W, K, 0], [M, A, 0], [0, K, 0]);
  return (
    <>
      <P d="M0 340H300V420H0Z" f="#0d1a38" /><svg x="0" y="0" width="300" height="352" viewBox="0 -86 300 236" preserveAspectRatio="xMidYMax slice"><P d="M0 -90H300V10H0Z" f={H.sky[0]} /><P d={Array.from({ length: 46 }, () => `M${n1(rnd() * 300)} ${n1(rnd() * 84 - 86)}h1.300v1.300h-1.300Z`).join('')} f="#fff" o={0.75} /><Outside h={{ ...H, disc: [40, 8, 15, '#f4eedd'] }} trees={false} /></svg>
      {/* the house: its walls, its roof, its floors */}
      <P d="M54 196L54 420H246V196L262 206L268 198L150 78L32 198L38 206Z" f="#0d1a38" /><P d="M200 150V74H216V150ZM196 70H220V76H196Z" f="#0d1a38" /><L d="M206 70V52M198 56H214M200 61H212" s="#0d1a38" w={1.6} />
      <clipPath id="bu-p2"><path d={front} /></clipPath>
      <g clipPath="url(#bu-p2)">
        <Dusk s={st.s} r={st.room} lamps={[bulb]} view={[60, 100, 180, 170]} night={H.night} half={H.half} glow={1.2}>
          <P d={poly([0, 0, D], [W, 0, D], [W, K, D], [M, A, D], [0, K, D])} f="#f6e6c8" /><P d={poly([0, 0, 0], [W, 0, 0], [W, 0, D], [0, 0, D])} f={H.floor} /><P d={poly([0, 0, 0], [0, 0, D], [0, K, D], [0, K, 0]) + poly([W, 0, 0], [W, 0, D], [W, K, D], [W, K, 0])} f="#d9c49e" /><P d={poly([0, K, 0], [0, K, D], [M, A, D], [M, A, 0])} f="#eedbb8" /><P d={poly([W, K, 0], [W, K, D], [M, A, D], [M, A, 0])} f="#e4cfa9" />
          <L d={Array.from({ length: 9 }, (_, i) => st.line([26 * (i + 1), 0, 0], [26 * (i + 1), 0, D])).join('')} s={H.line} w={0.6} />
          {/* the window of the roof, on the left */}
          <P d={poly([30, 124, 46], [30, 124, 128], [84, 183, 128], [84, 183, 46])} f="#12305f" /><P d={poly([35, 129, 52], [35, 129, 84], [79, 177, 84], [79, 177, 52]) + poly([35, 129, 90], [35, 129, 122], [79, 177, 122], [79, 177, 90])} f="#3b62a8" />
          <circle cx={at(56, 152, 72)[0]} cy={at(56, 152, 72)[1]} r="3.400" fill="#f4eedd" />
          {st.on(118, 176, <Kochi />)}{st.on(168, 168, <><P d="M0 0H26V32H0Z" f={C.woodD} /><P d="M3 3H23V29H3Z" f={C.sand} /><circle cx="13" cy="13" r="5" fill={C.woodD} /><path d="M5 29Q13 15 21 29Z" fill={C.white} /></>)}
          <Bed st={st} x={4} z={96} w={132} d={80} f={C.coral} />{box(140, 150, 46, 40, 34, C.wood)}{st.g(163, 40, 156, <Radio />)}
          {st.shelf(196, 156, 56, 78, 2, C.wood, 12, 26)}
          {/* the umbrella, that dries */}
          {st.g(46, 0, 30, <g transform="translate(0 -30) rotate(-104)"><P d="M-40 0C-38 -25 -20 -38 0 -38S38 -25 40 0C33 -6 24 -6 18 0C12 -6 4 -6 0 0C-5 -6 -13 -6 -18 0C-24 -6 -33 -6 -40 0Z" f={C.deep} /><P d="M-18 0C-17 -20 -9 -33 0 -38C9 -33 17 -20 18 0C12 -6 4 -6 0 0C-5 -6 -13 -6 -18 0Z" f={C.cel} /><L d="M0 0V34" s={C.woodD} w={2.4} /></g>)}
          {st.chair(142, 52, 1, C.woodD)}{st.who('priya', 'chin', 140, 52, { wear: 'priyaIn', mood: 'worry', look: 0.3 })}
          {st.table(160, 34, 84, 48, C.wood, C.woodD)}{st.laptop(184, 40, 74, '#fff')}{st.thing('mug', 172, 79, 40)}{st.sheets(222, 38, 74, 2)}
        </Dusk>
        <g className="bu-glow"><P d={poly([184, 77, 50], [218, 77, 50], [218, 97, 50], [184, 97, 50])} f="#fff" o={0.3} /></g>
      </g>
      <Pendant s={st.s} l={bulb} top={262 - 205 * 0.66} f={C.coral} />
      {/* under her: people who sleep, and somebody who is thirsty */}
      <clipPath id="bu-p2b"><path d="M60 270H148V346H60ZM154 270H240V346H154Z" /></clipPath>
      <g clipPath="url(#bu-p2b)">
        <P d="M60 270H148V346H60Z" f="#2a4274" />{low.flat(0, 0, 200, 172, '#31508a')}<P d={low.poly([0, 0, 0], [200, 0, 0], [200, 0, 150], [0, 0, 150])} f="#263b68" />{low.window(118, 74, 52, 74, 2, 2, '#1b2f5a', { x: 100, w: 90 })}<g style={{ filter: 'none' }}><Bed st={low} x={16} z={40} w={164} f="#4f6fb0" who /></g>
        <T x={92} y={304} size={9} f="#8ea9d8">z</T><T x={99} y={297} size={12} f="#8ea9d8">z</T><T x={108} y={288} size={15} f="#8ea9d8">z</T>
        <P d="M154 270H240V346H154Z" f="#263b68" />{stairs.flat(0, 0, 200, 172, '#2c477e')}<P d={stairs.poly([0, 0, 0], [200, 0, 0], [200, 0, 150], [0, 0, 150])} f="#22365f" />
        {stairs.box(118, 60, 62, 150, 50, '#dfe8f4')}<P d={stairs.poly([122, 40, 60], [176, 40, 60], [176, 146, 60], [122, 146, 60])} f={C.lampL} /><P d={stairs.poly([126, 74, 60], [172, 74, 60], [172, 77, 60], [126, 77, 60]) + stairs.poly([126, 108, 60], [172, 108, 60], [172, 111, 60], [126, 111, 60])} f={C.night} />{stairs.thing('mug', 138, 79, 60)}{stairs.thing('bulb', 160, 82, 60)}<P d={stairs.poly([122, 0, 58], [176, 0, 58], [120, 0, 0], [30, 0, 0])} f={C.lampL} o={0.6} />
        {stairs.who('bruno', 'cup', 84, 30, { wear: 'c', mood: 'shut', has: 'glass', at: 'n' })}
      </g>
    </>
  );
}

/* ── The scenes ───────────────────────────────────────────────────────────── */
/** Two windows on the same call: Lyon at night, Montréal in the afternoon. */
const Appel: Art = (() => {
  const a = scene(H, { more: { x0: -14, x1: 146, vx: 90 }, bulbs: [{ x: 148, y: 148, z: 60, r: 22, a: 40, f: C.coral }] }, st => <>
    {st.window(20, 92, 74, 100, 2, 2, '#1b2f5a', { x: 150, w: 120 })}{st.on(196, 196, <Kochi />)}{st.shelf(196, 176, 62, 82, 2, C.wood, 8, 30)}
    {st.chair(104, 56, 1, C.woodD)}{st.who('priya', 'type', 102, 56, { wear: 'priyaIn', mood: 'worry' })}{st.table(124, 34, 128, 56, C.wood, C.woodD)}{st.laptop(150, 44, 74, '#fff')}{st.thing('mug', 208, 79, 44)}{st.g(228, 74, 60, <Radio />)}
  </>);
  const SNOW = { ...DAY, back: '#f3e4cf', dado: ['#c98d58', 84] as [string, number], sky: ['#bcd6ea', '#dcebf4', '#fff3da'], roof: '#fff', town: '#c98a6a', snow: true as const, far: '#c6d6e2' };
  const b = scene(SNOW, { day: true, more: { x0: 154, x1: 314, vx: 210 } }, st => <>
    {st.window(40, 84, 110, 108, 3, 2, C.woodD, { x: 20, w: 150 })}{st.flat(172, 96, 60, 80, C.deep)}{st.on(178, 170, <><T x={24} y={20} size={15} f="#fff">16 h 30</T><P d="M4 30H44V34H4ZM4 40H36V44H4Z" f={C.cel1} /></>)}
    {st.chair(174, 56, -1, C.dusk)}{st.who('meera', 'ask', 176, 56, { flip: true, mood: 'talk' })}{st.table(24, 34, 128, 56, C.woodL, C.woodD)}{st.laptop(96, 44, 74, '#fff')}{st.thing('cup', 62, 78, 42)}{st.plant(40, 60, 3, 74, C.coral, 0.6)}
  </>);
  return () => <><clipPath id="bu-ap1"><path d="M0 0H146V180H0Z" /></clipPath><clipPath id="bu-ap2"><path d="M154 0H300V180H154Z" /></clipPath><g clipPath="url(#bu-ap1)">{a()}</g><g clipPath="url(#bu-ap2)">{b()}</g><P d="M145 -5H155V153H145Z" /></>;
})();
/** The mail room, the next day but one. */
const Loge = scene(DAY, { day: true }, st => {
  const rnd = seeded(5), cells = Array.from({ length: 32 }, (_, i) => ({ x: 196 + (i % 8) * 33, y: 66 + Math.floor(i / 8) * 34, k: rnd() }));
  return <>
    {st.window(18, 86, 108, 118, 2, 2, C.ink2, { x: 40, w: 150 })}{st.sun(18, 86, 108, 118, 2, 0.75, 1)}
    {st.flat(190, 60, 276, 146, C.woodD)}{cells.map((c, i) => <g key={i}>{st.flat(c.x, c.y, 29, 30, mix(C.woodD, C.ink, 0.45))}{c.k > 0.35 && st.flat(c.x + 2, c.y + 1, 25, 6 + c.k * 14, i % 5 === 1 ? C.lampL : '#fff')}{c.k > 0.82 && st.flat(c.x + 7, c.y + 2, 6, 22, C.coral)}</g>)}
    {st.drawers(470, 130, 3, C.deep, 50)}{st.plant(492, 150, 1, 102, C.wood, 1.2)}
    {st.box(250, 100, 96, 82, 56, C.white, 0, { side: C.sand })}{st.box(246, 96, 104, 16, 62, C.dusk, 82)}{st.flat(258, 88, 30, 5, C.lampL, 96)}{st.box(222, 104, 30, 3, 40, C.cream, 76)}
    {st.who('odette', 'read', 318, 40, { flip: true, mood: 'smirk', has: 'sheet' })}{st.who('priya', 'stand', 176, 44, { mood: 'worry', k: 1 })}
    {st.carton(406, 40, 58, 40, 40)}{st.carton(412, 44, 40, 28, 32, 40, C.woodL)}{st.balloon(64, 208, 120, 1.1, 90)}
  </>;
});

/* ── Across the lessons ───────────────────────────────────────────────────── */
/** Verbs that work: she organises, she trains, she deals, she counts. */
const Verbes = strip({ ...DAY, back: '#d5e1ef' }, { day: true }, st => <>
  {st.shelf(24, 130, 116, 150, 4, C.woodD, 17)}{st.who('priya', 'point', 122, 70, { wear: 'priyaIn', flip: true, mood: 'calm' })}
  {st.flat(196, 74, 128, 92, C.ink2)}{st.flat(200, 78, 120, 84, C.deep)}{st.on(206, 156, <><L d="M4 12H66M4 24H92M4 36H54" s={C.white} w={3} /><L d="M74 60L92 48L100 54L112 38" s={C.lamp} w={3.4} /></>)}{st.who('priya', 'speak', 214, 60, { wear: 'priyaIn', mood: 'talk' })}{st.stool(300, 66, C.wood, 46)}{st.who('lin', 'note', 296, 66, { flip: true, mood: 'smile' })}{st.stool(352, 60, C.wood, 46)}{st.who('theo', 'note', 348, 60, { flip: true, mood: 'oh' })}
  {st.who('priya', 'phone', 440, 60, { wear: 'priyaIn', mood: 'talk' })}{[0, 1, 2].map(i => <g key={i}>{st.carton(500 + i * 72, 90, 60, 42, 44)}{st.carton(506 + i * 72, 92, 48, 34, 40, 42, C.woodL)}{i < 2 && st.carton(512 + i * 72, 94, 40, 28, 34, 76)}</g>)}{st.who('priya', 'read', 600, 40, { wear: 'priyaIn', has: 'clip', flip: true })}{st.who('karim', 'carry', 690, 44, { flip: true, has: 'box' })}
</>);
/** The years, as the doors of a corridor. */
const Dates = strip({ ...DAY, back: '#cfdcf0', floor: '#d9b48a' }, { day: true }, st => <>
  {['2018', '2020', '2023', ''].map((y, i) => <g key={i}>{st.flat(56 + i * 180, 0, 78, 158, C.ink2)}{st.flat(61 + i * 180, 0, 68, 153, i === 3 ? C.lampL : [C.deep, C.coral, C.dusk][i])}{i === 3 ? <P d={st.poly([610, 0, 170], [560, 0, 90], [660, 0, 40], [674, 0, 170])} f={C.lampL} o={0.8} /> : st.text(95 + i * 180, 104, 169, 25, y, '#fff')}</g>)}
  {st.who('priya', 'stand', 40, 60, { wear: 'b', mood: 'smile', has: 'book', at: 'n' })}{st.who('priya', 'carry', 210, 60, { wear: 'meera', has: 'box' })}{st.who('priya', 'walk', 390, 56, { mood: 'calm' })}{st.who('priya', 'walk', 552, 60, { wear: 'priyaIn', mood: 'smile' })}
  <L d={st.line([10, 0, 20], [540, 0, 20])} s={C.coral} w={1.6} dash="1 5" />
</>);

/* ── Over the exercises ───────────────────────────────────────────────────── */
const N = { ...DAY, back: '#dbe6f3' };
export const N2: Record<string, Art> = {
  'cv-verbes': niche(N, { day: true }, st => <>{st.flat(150, 70, 140, 96, C.deep)}{st.on(160, 158, <L d="M0 10H60M0 26H100M0 42H76" s="#fff" w={4} />)}{st.who('priya', 'point', 130, 40, { wear: 'priyaIn', mood: 'talk', has: 'pen', at: 'f' })}{st.stool(270, 50, C.wood, 46)}{st.who('theo', 'sit', 268, 50, { flip: true, mood: 'oh' })}</>),
  'cv-dates': niche(H, { bulbs: [{ x: 152, y: 178, z: 50, r: 22, a: 46, f: C.coral }] }, st => <>{st.on(190, 170, <><P d="M0 0H70V78H0Z" f="#fff" /><P d="M0 0H70V18H0Z" f={C.coral} /><P d={Array.from({ length: 20 }, (_, i) => `M${6 + (i % 5) * 12} ${25 + Math.floor(i / 5) * 12}h8v8h-8Z`).join('')} f={C.cel1} /><circle cx="46" cy="53" r="8" fill="none" stroke={C.coral} strokeWidth="2.500" /></>)}{st.who('priya', 'think', 120, 50, { wear: 'priyaIn', mood: 'worry' })}{st.table(170, 40, 110, 50, C.wood, C.woodD)}{st.g(230, 74, 54, <Radio />)}{st.sheets(186, 44, 74, 2)}</>),
  'cv-metiers': niche({ ...H, back: '#ffe7b0' }, { bulbs: [{ x: 126, y: 180, z: 50, r: 24, a: 46, f: C.coral }] }, st => <>{st.box(196, 86, 100, 150, 40, C.woodD)}{[30, 76, 122].map(y => <g key={y}>{st.flat(202, y, 88, 26, C.lamp, 86)}<P d={[0, 1, 2, 3].map(i => st.poly([206 + i * 21, y, 85], [222 + i * 21, y, 85], [219 + i * 21, y + 12, 85], [209 + i * 21, y + 12, 85])).join('')} f={C.woodD} /></g>)}{st.who('bruno', 'carry', 90, 50, { wear: 'c', mood: 'smile', hold: <g transform="translate(26 -104)"><P d="M-22 0H34V4H-22Z" f={C.woodD} /><path d="M-18 0C-18 -10 -4 -10 -4 0ZM0 0C0 -10 14 -10 14 0ZM18 0C18 -10 30 -10 30 0Z" fill={C.wood} /></g> })}{st.flat(62, 162, 44, 14, '#fff', 49)}</>),
  'cv-lettre': niche(N, { day: true }, st => <>{st.chair(98, 56, 1, C.deep)}{st.table(110, 40, 150, 60, C.wood, C.woodD)}{st.who('priya', 'note', 96, 56, { wear: 'priyaIn', has: 'pen', mood: 'calm' })}{st.sheets(136, 46, 74, 3)}{st.lamp(236, 60, 74, C.coral)}{st.flat(196, 96, 90, 74, C.ink2)}{st.flat(200, 100, 82, 66, N.sky[1])}</>),
  'cv-noms': niche(N, { day: true }, st => <>{st.shelf(150, 90, 140, 152, 4, C.woodD, 29)}{st.who('odette', 'point', 130, 50, { mood: 'calm', has: 'folder', at: 'n' })}</>),
  'cv-formules': niche({ ...N, back: '#e9d9b6', dado: ['#b98b58', 84], floor: '#9b673f', line: '#774c2e' }, { bulbs: [{ x: 190, y: 158, z: 60, r: 26, a: 40, f: C.woodD }], day: true }, st => <>{st.frame(200, 104, 60, 66, C.sand, <><circle cx="30" cy="24" r="11" fill="#c99a78" /><path d="M10 66Q30 26 50 66Z" fill={C.ink2} /><path d="M22 28Q30 34 38 28" stroke={C.woodD} strokeWidth="4" fill="none" /></>)}{st.chair(124, 56, 1, C.woodD)}{st.table(140, 40, 130, 60, C.woodD, '#5e3b22')}{st.who('vasseur', 'note', 122, 56, { has: 'pen', mood: 'stern', wear: 'b' })}{st.sheets(168, 44, 74, 2, '#fbeecb')}{st.g(246, 74, 50, <><P d="M-7 0H7V-9H-7Z" f={C.ink} /><path d="M0 -9C8 -24 18 -30 24 -32C20 -20 10 -12 2 -8Z" fill="#fff" /></>)}</>),
  'cv-ecrire': niche(N, { day: true }, st => <>{st.on(152, 164, <><P d="M0 0H56V74H0Z" f="#fff" /><P d="M0 0H56V20H0Z" f={C.coral} /><P d="M7 30H46V34H7ZM7 42H38V46H7ZM7 54H48V58H7Z" f={C.cel} /></>)}{st.on(222, 164, <><P d="M0 0H56V74H0Z" f="#fff" /><P d="M0 0H56V20H0Z" f={C.deep} /></>)}{st.who('karim', 'point', 108, 46, { mood: 'smile', has: 'pen', at: 'f' })}{st.box(210, 60, 74, 40, 40, C.wood)}{st.g(246, 40, 70, <><circle cy="-13" r="13" fill="#fff" /><path d="M0 -19L6 -14L4 -7H-4L-6 -14ZM0 -26V-19M12 -17L6 -14M8 -3L4 -7M-8 -3L-4 -7M-12 -17L-6 -14" fill={C.ink} stroke={C.ink} strokeWidth="1.200" /></>)}</>),
};
export const G2 = { nuit: Nuit };
export const PICS2 = { appel: Appel, loge: Loge }, STRIPS2 = { verbes: Verbes, dates: Dates };
