// 7. La réunion: it should have ended at five; the sky is pink, and everybody can see it.
import { Figure } from './figures';
import { niche, plate, scene, strip, type Art } from './frames';
import { LOOK, type Who } from './heads';
import { HOUR } from './hours';
import { C, mix } from './ink';
import { At, L, P, Plant, T } from './kit';
import { Outside } from './outside';
import type { Stage } from './stage';

const H = HOUR.reunion, IN = 'priyaIn', EAU = '#8fcbb0', SAUGE = '#a5bf98';
const cups = (st: Stage, xs: [number, number][], y = 74) => xs.map(([x, z]) => <g key={x}>{st.thing('cup', x, y + 6, z)}</g>);

export const P7 = plate(H, { bulbs: [{ x: 92, y: 236, z: 96, r: 30, f: C.dusk }, { x: 232, y: 236, z: 96, r: 30, f: C.dusk }] }, st => <>
  {st.window(16, 116, 300, 176, 4, 1, C.ink2, { x: 20, y: 14, w: 210 })}{st.balloon(262, 222, 262, 0.8, 34)}{st.clock(166, 330, 18, 45, 20)}
  {st.who('solene', 'note', 62, 150, { mood: 'stern', k: 1.08 })}{st.who('karim', 'listen', 140, 150, { mood: 'smirk', k: 1.08 })}{st.who('lin', 'ask', 262, 150, { flip: true, mood: 'talk', k: 1.08 })}
  {st.table(30, 84, 270, 72, C.woodD, '#74472f')}{st.sheets(70, 100, 74, 3)}{st.sheets(196, 104, 74, 2)}{st.lamp(150, 126, 74, EAU, false, 0.9)}{st.lamp(180, 126, 74, SAUGE, false, 0.9)}{cups(st, [[60, 104], [122, 110], [246, 108]])}
  {st.chair(44, 44, 1, C.coral)}{st.who('priya', 'chin', 42, 44, { wear: IN, mood: 'worry', k: 1.12 })}{st.chair(290, 44, -1, C.deep)}{st.who('theo', 'chin', 292, 44, { flip: true, mood: 'shut', k: 1.12 })}
</>);

/* ── The scenes ───────────────────────────────────────────────────────────── */
const room = (st: Stage) => <>{st.window(120, 88, 290, 116, 6, 1, C.ink2, { x: 20, w: 230 })}{st.box(440, 170, 70, 80, 34, C.woodD)}{st.plant(474, 186, 5, 80, C.coral, 1)}</>;
const Vert = scene(H, { bulbs: [{ x: 150, y: 206, z: 90, r: 26, f: C.dusk }, { x: 340, y: 206, z: 90, r: 26, f: C.dusk }] }, st => <>
  {room(st)}{st.clock(66, 176, 18, 45, 15)}
  {st.who('solene', 'note', 150, 130, { mood: 'stern' })}{st.who('karim', 'listen', 236, 130, { mood: 'calm' })}{st.who('lin', 'ask', 382, 130, { flip: true, mood: 'talk' })}
  {st.table(120, 66, 270, 72, C.woodD, '#74472f')}{st.lamp(284, 96, 74, EAU, false, 0.85)}{st.lamp(322, 96, 74, SAUGE, false, 0.85)}{st.sheets(160, 84, 74, 2)}{cups(st, [[146, 88], [350, 90]])}
  {st.chair(76, 44, 1, C.coral)}{st.who('priya', 'chin', 74, 44, { wear: IN, mood: 'worry' })}{st.chair(436, 44, -1, C.wood)}{st.who('bruno', 'sit', 438, 44, { flip: true, mood: 'oh' })}
</>);
const Pareil = scene({ ...H, night: '#ac8cba', half: '#e0bcc6' }, { bulbs: [{ x: 214, y: 118, z: 74, r: 20, a: 62, ghost: true }, { x: 300, y: 118, z: 74, r: 20, a: 62, ghost: true }] }, st => <>
  {room(st)}{st.clock(66, 176, 19, 10, 15)}
  {st.who('lin', 'lean', 150, 130, { mood: 'oh' })}{st.who('bruno', 'folded', 366, 130, { flip: true, mood: 'smile' })}
  {st.table(150, 50, 220, 66, C.woodD, '#74472f')}{st.lamp(214, 76, 74, EAU, true, 1.35)}{st.lamp(300, 76, 74, SAUGE, true, 1.35)}
  {st.who('helene', 'folded', 86, 60, { mood: 'calm' })}{st.who('karim', 'speak', 440, 56, { flip: true, mood: 'smirk' })}
</>);

/* ── Across the lessons ───────────────────────────────────────────────────── */
/** Each has a lamp, and each lamp has a colour. */
const Avis = strip(H, { day: true }, st => <>
  {st.window(300, 70, 170, 100, 4, 1, C.ink2, { x: 30, w: 190 })}{([['solene', C.lamp, 100], ['karim', EAU, 228], ['lin', C.coral, 356], ['priya', C.deep, 484], ['bruno', C.woodL, 612]] as [Who, string, number][]).map(([who, f, x], i) => <g key={who}>{st.who(who, 'carry', x, 50, { wear: who === 'priya' ? IN : undefined, mood: (['stern', 'smile', 'talk', 'smile', 'calm'] as const)[i], hold: <g transform="translate(31 -101)"><P d="M-8 0H8V-3H-8ZM-1.200 -3V-20H1.200V-3Z" f={C.ink2} /><path d="M-14 -18C-14 -29 -7 -34 0 -34S14 -29 14 -18Z" fill={f} /><ellipse cy="-18" rx="13" ry="2.600" fill={C.lampL} /></g> })}</g>)}
</>);
/** The more one agrees, the closer one sits. */
const Chaises = strip(H, { day: true }, st => <>
  {st.round(140, 70, 36, 74, C.woodD)}{st.chair(76, 60, 1, C.cel)}{st.who('lin', 'sit', 74, 60, { mood: 'smile' })}{st.chair(204, 60, -1, C.cel1)}{st.who('priya', 'sit', 206, 60, { wear: IN, flip: true, mood: 'smile' })}{st.chair(352, 60, -1, C.lamp)}{st.who('karim', 'listen', 354, 60, { flip: true, mood: 'smirk' })}{st.chair(500, 60, -1, C.coral)}{st.who('solene', 'listen', 502, 60, { flip: true, mood: 'stern' })}{st.chair(668, 70, 1, C.coralD)}{st.who('bruno', 'sit', 666, 70, { mood: 'stern' })}{st.plant(600, 100, 5, 0, C.coral, 1.2)}
</>);
/** Everybody speaks; one hand goes up. */
const Main = strip(H, { day: true }, st => {
  const bub = (x: number, y: number, w: number, f: string, k = 0) => st.on(x, y, <path d={`M0 0H${w}V28H${k ? w - 12 : 26}L${k ? w - 12 : 12} 40V28H0Z`} fill={f} />, 60);
  return <>{st.who('solene', 'speak', 96, 60, { mood: 'talk' })}{st.who('karim', 'speak', 210, 60, { flip: true, mood: 'talk' })}{st.who('lin', 'speak', 470, 60, { mood: 'talk' })}{st.who('bruno', 'speak', 610, 60, { flip: true, mood: 'talk' })}{st.who('priya', 'wave', 336, 40, { wear: IN, mood: 'calm' })}{bub(112, 194, 40, C.coralL)}{bub(158, 186, 40, '#fff', 1)}{bub(488, 194, 46, '#fff')}{bub(540, 186, 50, C.lamp, 1)}</>;
});
/** On the wall: who, what, by when. */
const Tableau = strip(H, { day: true }, st => <>
  {st.on(210, 182, <><P d="M0 0H330V124H0Z" f="#fff" /><P d="M0 0H330V5H0Z" f={C.ink2} />{(['Qui ?', 'Quoi ?', 'Quand ?'] as const).map((t, i) => <T key={t} x={12 + i * 108} y={31} size={27} at="start" f={C.coralD}>{t}</T>)}<L d="M108 8V120M216 8V120M0 38H330M0 66H330M0 94H330" s="#d9c3c0" w={1.4} />{[C.deep, C.lamp, C.coral].map((f, i) => <P key={f} d={`M16 ${47 + i * 28}h${[60, 44, 70][i]}v9h-${[60, 44, 70][i]}ZM124 ${47 + i * 28}h${[78, 66, 50][i]}v9h-${[78, 66, 50][i]}ZM232 ${47 + i * 28}h${[52, 74, 60][i]}v9h-${[52, 74, 60][i]}Z`} f={f} />)}</>)}
  {st.who('helene', 'point', 150, 56, { mood: 'calm', has: 'pen', at: 'f' })}{st.chair(616, 60, -1, C.deep)}{st.who('theo', 'note', 618, 60, { flip: true, mood: 'oh', has: 'pen' })}{st.box(520, 50, 74, 70, 44, C.woodD)}
</>);

/* ── Over the exercises ───────────────────────────────────────────────────── */
export const N7: Record<string, Art> = {
  'reunion-avis': niche(H, { day: true }, st => <>{st.who('lin', 'carry', 86, 46, { mood: 'talk', has: 'lamp' })}{st.who('karim', 'folded', 226, 46, { flip: true, mood: 'smirk' })}</>),
  'reunion-accord': niche(H, { day: true }, st => <>{st.round(156, 76, 34, 74, C.woodD)}{st.chair(94, 60, 1, C.cel)}{st.who('priya', 'sit', 92, 60, { wear: IN, mood: 'smile' })}{st.chair(222, 60, 1, C.coral)}{st.who('solene', 'listen', 220, 60, { mood: 'stern' })}</>),
  'reunion-mot': niche(H, { day: true }, st => <>{st.who('priya', 'wave', 158, 46, { wear: IN, mood: 'talk' })}{st.on(20, 180, <path d="M0 0H88V40H72V54L56 40H0Z" fill={C.coralL} />, 60)}{st.on(214, 172, <path d="M0 0H76V36H28L14 50V36H0Z" fill={C.lampL} />, 60)}</>),
  'reunion-minutes': niche(H, { day: true }, st => <>{st.chair(82, 60, 1, C.lamp)}{st.who('theo', 'note', 80, 60, { mood: 'worry', has: 'pen' })}{st.desk(104, 36, 160, C.woodL, 66)}{st.sheets(140, 50, 74, 3)}{st.who('solene', 'folded', 256, 100, { flip: true, mood: 'stern' })}</>),
  'reunion-decider': niche(H, { day: true }, st => <>{st.on(130, 170, <><P d="M0 0H140V96H0Z" f="#fff" /><path d="M14 24L22 34L36 14M14 54L22 64L36 44M14 82L22 92L36 72" fill="none" stroke={C.deep} strokeWidth="6" /><P d="M48 20H124V28H48ZM48 50H108V58H48ZM48 78H118V86H48Z" f={C.cel1} /></>)}{st.who('helene', 'point', 84, 46, { mood: 'smile' })}</>),
  'reunion-expressions': niche(H, { day: true }, st => <>{st.who('karim', 'shrug', 230, 46, { flip: true, mood: 'smile' })}{st.g(104, 0, 50, <Sheep />, 1.5)}</>),
  'reunion-ecrire': niche(H, { day: true }, st => <>{st.window(36, 84, 100, 92, 2, 1, C.ink2, { x: 40, w: 100 })}{st.chair(172, 60, 1, C.coral)}{st.who('priya', 'note', 170, 60, { wear: IN, mood: 'calm', has: 'pen' })}{st.desk(194, 34, 100, C.woodL, 60)}</>),
};

/* ── The table from the ceiling, over two pages ───────────────────────────── */
const CLOTH: Partial<Record<Who, [string, string]>> = { helene: [C.cel, C.deep], solene: [C.cream, '#cdbd9d'], karim: [C.dusk, C.ink2], priya: [C.white, '#d3ddd2'], theo: [C.cel1, C.cel], lin: [C.coralL, C.coral], bruno: [C.wood, C.woodD], odette: [C.deep, '#417c69'] };
/** Somebody seen from above, looking up the page. */
function Top({ who, x, y, r = 0, pose = 'rest' }: { who: Who; x: number; y: number; r?: number; pose?: 'rest' | 'write' | 'folded' | 'asleep' }) {
  const [f, d] = CLOTH[who]!, { skin, hair } = LOOK[who], bald = who === 'bruno', arms = { rest: 'M-23 -2L-25 -22L-12 -36M23 -2L25 -22L13 -36', write: 'M-23 -2L-24 -20L-6 -34M23 -2L27 -20L16 -40', folded: 'M-23 -2L-22 -20L10 -22M23 -2L22 -16L-10 -25', asleep: 'M-23 -2L-30 -26L-10 -42M23 -2L30 -26L10 -40' }[pose];
  const hands = { rest: [[-12, -38], [13, -38]], write: [[-6, -36], [16, -42]], folded: [], asleep: [[-8, -43], [8, -41]] }[pose] as [number, number][];
  return (
    <g transform={`translate(${x} ${y}) rotate(${r})`}>
      <ellipse cx="4" cy="6" rx="32" ry="17" fill={C.ink} opacity=".25" /><P d="M-22 4H22V26Q0 34 -22 26Z" f={mix(d, C.ink, 0.35)} />
      <path d={arms} fill="none" stroke={d} strokeWidth="11.500" strokeLinejoin="round" strokeLinecap="round" />{hands.map(([a, b], i) => <circle key={i} cx={a} cy={b} r="5.400" fill={skin} />)}
      <ellipse rx="31" ry="14" fill={f} /><path d="M0 -14C-17 -14 -31 -8 -31 0S-17 14 0 14Z" fill={d} />
      <g transform={pose === 'asleep' ? 'translate(0 -22)' : 'translate(0 -5)'}><ellipse cy="-6" rx="12" ry="11" fill={skin} /><path d="M-2.500 -16L0 -21L2.500 -16Z" fill={skin} />{who === 'solene' && <circle cy="8" r="7.500" fill={hair} />}{who === 'priya' && <path d="M-3 8L-7 24L-1 32L4 24L3 8Z" fill={hair} />}<path d={bald ? 'M-14 -4C-15 10 -8 14 0 14S15 10 14 -4C12 6 6 8 0 8S-12 6 -14 -4Z' : who === 'helene' || who === 'lin' ? 'M-15 -12C-17 4 -13 14 0 14S17 4 15 -12C10 -15 5 -14 0 -14S-10 -15 -15 -12Z' : 'M-13.500 -9C-16 4 -11 13 0 13S16 4 13.500 -9C8 -14 -8 -14 -13.500 -9Z'} fill={hair} />{!bald && <path d="M0 -12C-2 -4 -2 4 1 12" fill="none" stroke={mix(hair, '#ffffff', 0.25)} strokeWidth="1.400" />}{who === 'theo' && <path d="M-9 -8q4 -5 8 0t8 0M-8 0q4 -5 8 0t8 0M-6 7q4 -4 6 0t6 0" fill="none" stroke={mix(hair, C.ink, 0.3)} strokeWidth="1.600" />}{who === 'karim' && <P d="M8 -2L20 -8L21 -5L9 1Z" f={C.lamp} />}</g>
    </g>
  );
}
const Cup = ({ x, y, f = C.coral }: { x: number; y: number; f?: string }) => <g transform={`translate(${x} ${y})`}><circle cx="2" cy="2.500" r="8.500" fill={C.ink} opacity=".25" /><circle r="8" fill="#fff" /><circle r="5.500" fill={f} /><circle r="4.200" fill="#6b3f22" /></g>;
const Sheet = ({ x, y, r = 0, f = '#fff', n = 4 }: { x: number; y: number; r?: number; f?: string; n?: number }) => <g transform={`translate(${x} ${y}) rotate(${r})`}><P d="M2 2H32V44H2Z" o={0.22} /><P d="M0 0H30V42H0Z" f={f} /><L d={Array.from({ length: n }, (_, i) => `M5 ${9 + i * 7}H${i % 2 ? 19 : 25}`).join('')} s={C.dusk} w={1.4} /></g>;
const Shade = ({ x, y, f }: { x: number; y: number; f: string }) => <g><circle cx={x} cy={y} r="40" fill="#ffe7a8" opacity=".38" /><circle cx={x} cy={y} r="29" fill="#ffe7a8" opacity=".45" /><circle cx={x} cy={y} r="17" fill={f} /><path d={`M${x} ${y - 17}A17 17 0 0 0 ${x} ${y + 17}A24 24 0 0 1 ${x} ${y - 17}Z`} fill={mix(f, C.ink, 0.22)} /><circle cx={x} cy={y} r="3.400" fill={C.ink2} /></g>;
export function Plan({ half }: { half?: 0 | 1 }) {
  const wood = '#a4633c', floor = '#8d5a63';
  return (
    <>
      <P d="M0 0H600V300H0Z" f={floor} /><L d={Array.from({ length: 9 }, (_, i) => `M0 ${i * 36 + 10}H600`).join('') + Array.from({ length: 26 }, (_, i) => `M${(i * 83) % 600} ${10 + (i % 8) * 36}v36`).join('')} s="#7a4a55" w={1} />
      {/* the last of the sun, through the windows */}
      <P d="M60 0L0 120V0ZM110 0H210L40 300H-60ZM240 0H340L170 300H70ZM370 0H470L300 300H200ZM500 0H600V20L430 300H330Z" f="#ff9f86" o={0.34} />
      <path d="M40 60H560Q584 60 584 84V216Q584 240 560 240H40Q16 240 16 216V84Q16 60 40 60Z" fill={C.ink} opacity=".16" />
      <path d="M84 92H516Q534 92 534 110V194Q534 212 516 212H84Q66 212 66 194V110Q66 92 84 92Z" fill={C.ink} opacity=".35" transform="translate(6 8)" /><path d="M84 92H516Q534 92 534 110V194Q534 212 516 212H84Q66 212 66 194V110Q66 92 84 92Z" fill={wood} /><L d="M70 122H530M66 152H534M70 182H530" s="#8a4f2e" w={1} /><P d="M200 92H290L222 212H132ZM330 92H420L352 212H262Z" f="#ffb092" o={0.4} />
      {half !== 1 && <>
        <Top who="helene" x={42} y={152} r={90} pose="folded" /><Top who="solene" x={150} y={66} r={180} pose="write" /><Top who="karim" x={240} y={64} r={180} pose="folded" /><Top who="priya" x={130} y={240} pose="write" /><Top who="theo" x={226} y={240} pose="asleep" />
        <Sheet x={132} y={134} r={84} /><Sheet x={164} y={146} r={184} n={5} /><Sheet x={128} y={158} r={-6} n={3} /><Cup x={190} y={112} f={C.cel} /><Cup x={102} y={184} /><Shade x={258} y={150} f={EAU} />
      </>}
      {half !== 0 && <>
        <Top who="lin" x={372} y={66} r={180} /><Top who="bruno" x={468} y={64} r={180} pose="folded" /><Top who="odette" x={376} y={240} pose="write" />
        <g transform="translate(476 246)"><P d="M-20 -16H20V18Q0 26 -20 18Z" f={C.deep} /><P d="M-20 18Q0 26 20 18V23Q0 32 -20 23Z" f={C.dusk} /><T x={0} y={8} size={13} f="#fff">?</T></g>
        <Shade x={338} y={150} f={SAUGE} /><Sheet x={392} y={145} r={176} f={C.lampL} /><Sheet x={378} y={158} r={4} n={5} /><Sheet x={440} y={156} r={-20} n={2} /><Sheet x={452} y={150} r={8} n={3} /><Cup x={430} y={128} f={C.lamp} /><Cup x={500} y={130} f={C.cel} /><g transform="translate(500 180)"><circle cx="3" cy="4" r="15" fill={C.ink} opacity=".25" /><circle r="14" fill="#cfe8ee" /><circle r="9.500" fill="#9fd0dc" /><path d="M12 -8L20 -14L16 -4Z" fill="#cfe8ee" /></g>
      </>}
    </>
  );
}

/* ── Five expressions, taken at their word: 300 × 300 ─────────────────────── */
/** A sheep of the meeting room, its feet at 0. */
export function Sheep({ specs, tie }: { specs?: boolean; tie?: string }) {
  return <g><L d="M-14 0V-14M-6 0V-14M10 0V-14M18 0V-14" w={4} /><path d="M-22 -14C-32 -18 -30 -32 -20 -33C-20 -44 -6 -48 0 -41C6 -48 20 -46 21 -36C32 -34 32 -18 22 -14C16 -8 6 -8 0 -12C-6 -7 -16 -8 -22 -14Z" fill="#fff" /><path d="M-22 -14C-32 -18 -30 -32 -20 -33C-22 -24 -18 -16 -8 -10C-14 -8 -18 -10 -22 -14Z" fill="#d8dfe0" /><path d="M20 -50C30 -52 40 -46 41 -38C42 -30 36 -26 30 -28C22 -30 18 -38 20 -50Z" fill={C.ink} /><path d="M20 -47L10 -44L18 -40Z" fill={C.ink} /><path d="M17 -52C18 -60 28 -61 31 -54C28 -50 22 -48 17 -52Z" fill="#fff" /><circle cx="30" cy="-42" r="2.300" fill="#fff" /><circle cx="30.600" cy="-42" r="1.100" fill={C.ink} />{specs && <g fill="none" stroke={C.lamp} strokeWidth="1.600"><circle cx="30" cy="-42" r="4.600" /><path d="M26 -44L20 -46" /></g>}{tie && <P d="M22 -28L28 -27L30 -12L25 -8L21 -13Z" f={tie} />}</g>;
}
export function Moutons() {
  return (
    <>
      <P d="M0 0H300V300H0Z" f={H.back} /><P d="M22 10H278V128H22Z" f={C.ink2} /><svg x="28" y="16" width="244" height="106" viewBox="30 14 230 100" preserveAspectRatio="xMidYMid slice"><Outside h={H} trees={false} /></svg><P d="M88 16H92V122H88ZM148 16H152V122H148ZM208 16H212V122H208Z" f={C.ink2} /><P d="M0 196H300V300H0Z" f={H.floor} /><P d="M0 142H300V200H0Z" f={H.dado![0]} /><L d="M0 222H300M0 250H300M0 282H300M40 200L20 300M110 200L96 300M190 200L204 300M260 200L280 300" s={H.line} w={1} />
      {/* the flock, at its place */}
      <At x={44} y={168} s={1.05}><Sheep specs /></At><At x={112} y={168} s={0.95}><Sheep tie={C.coral} /></At>
      <Figure who="bruno" pose="shrug" mood="oh" x={250} y={160} s={0.62} flip />
      {/* the table */}
      <P d="M10 160H290L298 174H2Z" f="#c07a4d" /><P d="M2 174H298V184H2Z" f="#8a4f2e" /><P d="M22 184H32V262H22ZM268 184H278V262H268Z" f="#74472f" />
      {/* a foot in the dish */}
      <g transform="translate(12 0)"><ellipse cx="238" cy="166" rx="34" ry="6.500" fill="#fff" /><ellipse cx="238" cy="165" rx="27" ry="4.200" fill={C.coral} /><path d="M208 163q4 -7 9 -3t9 -1M250 160q7 -5 10 2" stroke={C.coral} strokeWidth="3" fill="none" /></g>
      {/* the fish, drowned */}
      <g transform="translate(24 0)"><path d="M140 126H176L172 170H144Z" fill="#dff1f4" opacity=".85" /><path d="M142 138H174.500L172 170H144Z" fill="#8cc9da" /><path d="M148 154C154 145 164 145 169 153C164 161 154 161 148 154L142 160V148Z" fill={C.coral} /><circle cx="164" cy="152" r="1.500" fill={C.ink} /><circle cx="166" cy="143" r="1.600" fill="none" stroke="#fff" /><circle cx="162" cy="133" r="2" fill="none" stroke="#7fb8c8" /></g>
      {/* the pear, in two */}
      <g transform="translate(36 171)"><path d="M-14 0C-18 -14 -8 -16 -7 -26C-6 -32 0 -32 0 -26V0Z" fill="#fff3c9" stroke="#8fae5a" strokeWidth="2.600" /><path d="M6 0V-26C6 -32 12 -32 13 -26C14 -16 24 -14 20 0Z" fill="#fff3c9" stroke="#8fae5a" strokeWidth="2.600" /><circle cx="-5" cy="-9" r="1.700" fill={C.woodD} /><circle cx="11" cy="-9" r="1.700" fill={C.woodD} /><P d="M-1 -30L4 2L2.500 2.500L-2 -29Z" f="#8b9a97" /></g>
      {/* round and round the pot */}
      <ellipse cx="150" cy="272" rx="92" ry="17" fill="none" stroke="#fff" strokeWidth="2" strokeDasharray="3 6" /><At x={150} y={244} s={1.05}><Plant age={4} pot={C.coral} /></At><ellipse cx="150" cy="282" rx="26" ry="5" fill={C.ink} opacity=".25" /><P d="M124 236H176L168 282H132Z" f={C.coral} /><P d="M124 236H138L142 282H132Z" f={C.coralD} /><P d="M119 228H181V239H119Z" f={C.coralL} />
      <Figure who="theo" pose="run" mood="talk" x={74} y={290} s={0.46} /><Figure who="lin" pose="run" mood="smile" x={226} y={268} s={0.4} flip />
    </>
  );
}
export const G7 = { plan: Plan, moutons: Moutons };
export const PICS7 = { vert: Vert, pareil: Pareil }, STRIPS7 = { avis: Avis, chaises: Chaises, main: Main, quiquoi: Tableau };
