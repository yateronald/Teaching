// 9. Le miroir, à 23 h 30: the hall of mirrors. Count the people in the room, then in the glass.
import type { ReactNode } from 'react';
import { At, bars, C, Clip, Magpie, O, P, S, star, Sym } from '../kit';
import { Arm, BarnabeFigure, GUEST_HEADS, GuestFigure, OliveFigure } from '../people';
import { frame, type Layer } from '../stage';

const arch = (x: number, w: number, y: number, foot: number) => `M${x - w / 2} ${foot}V${y + w / 2}A${w / 2} ${w / 2} 0 0 1 ${x + w / 2} ${y + w / 2}V${foot}Z`;
function Glass({ x, w = 96, y = 88, f, g, crest = 'l', children }: { x: number; w?: number; y?: number; f: string; g: string; crest?: string; children?: ReactNode }) {
  const d = arch(x, w, y, 340);
  return (
    <>
      <S d={arch(x, w + 18, y - 9, 346)} f={f} sh={5} /><P d={`M${x} ${y - 9}A${w / 2 + 9} ${w / 2 + 9} 0 0 1 ${x + w / 2 + 9} ${y + w / 2}V346H${x}Z`} f={g} />
      <P d={d} f="#cdeaf4" /><Clip d={d}><P d={`M${x - 80} 262H${x + 80}V345H${x - 80}Z`} f="#9ccbdc" /><P d={bars(x - 80, 60, 160, 202, 26, 13)} f="#bfe1ee" />{children}<P d={`M${x - 70} 250L${x + 60} 60H${x + 82}L${x - 70} 284ZM${x - 40} 345L${x + 70} 180V200L${x - 22} 345Z`} f="#fff" o={0.3} /></Clip>
      <g transform={`translate(${x} ${y - 10})`}><S d="M-22 6Q-20 -12 0 -16Q20 -12 22 6Q0 -2 -22 6Z" f={crest} sh={2} /><O x={0} y={-5} r={4} f="h" /></g>
    </>
  );
}
/** Olive from behind: her coat, her hair, her pencil. */
const OliveBack = () => (
  <>
    <P d="M-16 -70L-13 -6H-3L-1 -70ZM16 -70L13 -6H3L1 -70Z" f="p" /><Sym><S d="M3 -8H15Q20 -2 18 4H3Z" f="h" sh={1} /></Sym>
    <Arm s={[27, -227]} e={[54, -206]} w={[48, -256]} f="x" skin="b" hand="open" flip wd={[10.5, 9, 7]} />
    <S d="M-14 -242L-34 -231Q-40 -200 -30 -176L-46 -54Q0 -42 46 -54L30 -176Q40 -200 34 -231L14 -242Z" f="x" /><P d="M0 -242H14L34 -231Q40 -200 30 -176L46 -54Q24 -47 0 -46Z" f="d" o={0.55} /><P d="M-31 -182H31V-170H-31Z" f="d" /><P d="M-1 -150H1V-48H-1Z" f="d" /><P d="M-28 -226Q0 -212 28 -226V-218Q0 -204 -28 -218Z" f="d" o={0.5} />
    <Arm s={[-27, -227]} e={[-52, -200]} w={[-44, -160]} f="x" skin="b" hand="open" wd={[10.5, 9, 7]} />
    <S d="M-20 -246Q0 -236 20 -246L22 -230Q0 -218 -22 -230Z" f="h" sh={1.5} /><S d="M0 -316C36 -318 46 -292 44 -264L40 -232Q0 -222 -40 -232L-44 -264C-46 -292 -36 -318 0 -316Z" f="n" /><path d="M-26 -300Q-36 -280 -32 -240M-8 -308Q-14 -276 -12 -232M14 -308Q20 -278 16 -232" fill="none" stroke={C.v} strokeWidth="3" /><g transform="translate(38 -276) rotate(24)"><P d="M-3 -26H3V20H-3Z" f="h" /><P d="M-3 -26H3L0 -36Z" f="i" /></g>
  </>
);
const Carpe = GUEST_HEADS.carpe;
/** The coat, the tie, and a hand on it: he is getting ready. */
const Dandy = ({ hand }: { hand?: boolean }) => <><g transform="translate(0 -42)"><S d="M-44 260Q-52 96 -26 78H26Q52 96 44 260Z" f="w" sh={0} /><P d="M0 78H26Q52 96 44 260H0Z" f="n" o={0.25} /><P d="M-16 78H16L6 200H-6Z" f="i" /><P d="M-26 78L-4 130L-10 200H-20L-34 100ZM26 78L4 130L10 200H20L34 100Z" f="r" /><g transform="translate(0 88)"><P d="M0 0L-20 -11V11ZM0 0L20 -11V11Z" f="l" /><O r={5} f="x" /></g></g><Carpe />{hand && <g transform="translate(0 -42)"><path d="M44 130Q66 132 40 96L22 90" fill="none" stroke={C.w} strokeWidth="17" strokeLinejoin="round" /><O x={20} y={90} r={9} f="b" /></g>}</>;
export const S09: Layer[] = [
  { far: 0, draw: () => (
    <>
      <P d="M-20 -60H620V440H-20Z" f="#4e96b3" /><P d={bars(-20, -60, 640, 420, 40, 20)} f="#5aa1bd" />
      <P d="M-20 58H620V70H-20Z" f="#dff2f8" /><P d="M-20 70H620V74H-20Z" f="#2f7391" /><P d={Array.from({ length: 26 }, (_, i) => `M${i * 24 - 16} 58h12v12h-12Z`).join('')} f="#b7dbe8" />
      <P d="M-20 340H620V440H-20Z" f="#d3ebf3" />{Array.from({ length: 13 }, (_, i) => <P key={i} d={`M${300 + (i - 6.5) * 44} 340h22l${(i - 6) * 30 + 16} 100h-54Z`} f="#b2d7e4" />)}<P d="M-20 340H620V344H-20Z" f="#2f7391" /><P d="M240 344H360L470 440H130Z" f="#ffd3e0" o={0.5} />
      <P d="M284 96H316V340H284Z" f="#dff2f8" /><P d="M300 96H316V340H300Z" f="#a9cfde" /><P d="M276 88H324V98H276ZM278 330H322V342H278Z" f="b" />
    </>
  ) },
  { far: 0.2, draw: side => (side ? (
    <>
      <Glass x={394} f="b" g="#e2708f" crest="i"><g transform="translate(394 344) scale(.72 .5)"><GuestFigure who="coq" /></g></Glass>
      <Glass x={520} f="i" g="k"><At x={518} y={176} s={0.72}><Dandy hand /></At></Glass>
    </>
  ) : (
    <>
      <Glass x={96} f="i" g="k"><g transform="translate(98 342) scale(.3 .74)"><BarnabeFigure mood="oh" l={[[-54, -204], [-40, -160]]} r={[[54, -204], [40, -160]]} /></g></Glass>
      <Glass x={222} f="b" g="#e2708f" crest="i"><At x={248} y={174} s={0.5}><Dandy /></At><At x={214} y={360} s={0.6}><OliveFigure mood="oh" l={[[-54, -206], [-48, -256]]} lh="open" r={[[52, -200], [44, -160]]} rh="open" /></At></Glass>
    </>
  )) },
  { far: 0.42, draw: side => (side ? <><P d="M438 -40H440V52H438Z" f="i" /><g transform="translate(439 60)">{[-34, -17, 0, 17, 34].map((x, i) => <g key={x}><path d={`M0 -8Q${x} -6 ${x} ${12 - Math.abs(i - 2) * 5}`} fill="none" stroke="#dff2f8" strokeWidth="2.500" /><P d={star(x, 20 - Math.abs(i - 2) * 5, 6, 4, 0.45)} f={i % 2 ? 'b' : '#fff'} /></g>)}</g></> : <><P d="M158 -40H160V52H158Z" f="i" /><g transform="translate(159 60)">{[-34, -17, 0, 17, 34].map((x, i) => <g key={x}><path d={`M0 -8Q${x} -6 ${x} ${12 - Math.abs(i - 2) * 5}`} fill="none" stroke="#dff2f8" strokeWidth="2.500" /><P d={star(x, 20 - Math.abs(i - 2) * 5, 6, 4, 0.45)} f={i % 2 ? 'b' : '#fff'} /></g>)}</g></>) },
  { far: 0.72, draw: side => (side ? (
    <>
      <At x={352} y={416} s={0.63}><GuestFigure who="coq" /></At><At x={564} y={414} s={0.64}><GuestFigure who="lune" /></At><Magpie x={318} y={330} s={0.42} holds={<P d="M-12 -4L2 -7L5 9L-9 12Z" f="i" />} />
    </>
  ) : (
    <>
      <At x={40} y={416} s={0.68}><BarnabeFigure mood="oh" l={[[-54, -204], [-40, -160]]} r={[[54, -204], [40, -160]]} /></At>
      <At x={176} y={424} s={0.72}><OliveBack /></At>
    </>
  )) },
  { far: 0.92, draw: side => (side ? <P d="M600 60H640V440H590Q612 300 600 60Z" f="#0b3042" /> : <P d="M0 60H-30V440H12Q-12 300 0 60Z" f="#0b3042" />) },
  frame({ drape: null, cloth: '#0b3042', hem: '#ff97b0', bulb: '#dff2f8', shell: ['#ff97b0', '#115e82'], cut: 'scallop' }),
];
