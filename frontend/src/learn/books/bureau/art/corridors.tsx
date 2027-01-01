// Five contracts, five corridors: what one sees when the ground floor is cut from end to end.
import type { ReactNode } from 'react';
import { Mini } from './mini';
import { C, mix } from './ink';
import { Box, L, P, T, Walls, type Room } from './kit';
import { space } from './space';
import type { Who } from './heads';

const S = space(150, 18, 260), Y = 46, r = (x0: number, x1: number): Room => ({ x0, x1, y0: 5, y1: Y, z: 40 });
const Hall = ({ a, b, back = C.cel1, floor = C.woodL }: { a: number; b: number; back?: string; floor?: string }) => <Walls s={S} r={r(a, b)} c={{ back, floor, ceil: mix(back, C.ink, 0.14) }} />;
/** A door in the wall at the back. */
const Door = ({ x, f = C.dusk, open }: { x: number; f?: string; open?: boolean }) => <><P d={S.poly([x - 1.500, 13, 40], [x + 17.500, 13, 40], [x + 17.500, Y, 40], [x - 1.500, Y, 40])} f={C.ink2} /><P d={S.poly([x, 15, 40], [x + 16, 15, 40], [x + 16, Y, 40], [x, Y, 40])} f={open ? C.lampL : f} />{!open && <circle cx={S.at(x + 13, 31, 40)[0]} cy={S.at(x + 13, 31, 40)[1]} r=".9" fill={C.lampL} />}</>;
const Lamps = ({ at }: { at: number[] }) => <>{at.map(x => <g key={x}><P d={`M${x - 3} 13L${x - 16} ${Y}H${x + 16}L${x + 3} 13Z`} f={C.lampL} o={0.42} /><L d={`M${x} 5V9.500`} w={0.7} /><P d={`M${x - 5} 13Q${x - 4.500} 8.500 ${x} 8.500T${x + 5} 13Z`} f={C.ink2} /></g>)}</>;
const Go = ({ who, x, pose = 'walk' }: { who: Who; x: number; pose?: 'walk' | 'stand' | 'carry' }) => <Mini who={who} pose={pose} x={x} y={Y - 1.200} s={0.19} />;
/** The end: a wall of ink. */
const Wall = ({ x, w = 4 }: { x: number; w?: number }) => <P d={`M${x} 5H${x + w}V${Y}H${x}Z`} />;
const Trial = ({ a, b }: { a: number; b: number }) => <L d={Array.from({ length: Math.floor((b - a) / 5) }, (_, i) => S.line([a + i * 5, Y, 0], [a + i * 5 + 8, Y, 40])).join('')} s={C.woodD} w={1} cap="butt" />;

const DRAW: Record<string, () => ReactNode> = {
  // It goes on, further than the page.
  cdi: () => <><Hall a={4} b={330} /><Trial a={6} b={54} /><Lamps at={[34, 92, 150, 208, 266]} />{[64, 122, 180, 238].map((x, i) => <Door key={x} x={x} f={i % 2 ? C.deep : C.dusk} />)}<Go who="priya" x={80} /></>,
  // It stops at a date.
  cdd: () => <><Hall a={4} b={196} /><Trial a={6} b={34} /><Lamps at={[34, 92, 150]} /><Door x={64} /><Door x={122} f={C.deep} /><Go who="casque" x={96} /><Wall x={196} /><L d="M200 9H222" w={1.4} /><P d="M206 13H240V41H206Z" f={C.white} /><P d="M206 13H240V21H206Z" f={C.coral} /><T x={223} y={37} size={15}>30</T><T x={223} y={19.200} size={6} f={C.white} sp="0">juin</T><L d="M212 9V15M234 9V15M222 9H234" w={1.4} /><Tree x={272} s={0.9} /></>,
  // One firm, then another.
  interim: () => <>{[[4, 74, C.cel1, C.woodL], [86, 166, C.cream, C.cel], [178, 238, C.cel, C.cream]].map(([a, b, back, floor]) => <g key={a as number}><Hall a={a as number} b={b as number} back={back as string} floor={floor as string} /><Lamps at={[((a as number) + (b as number)) / 2]} /></g>)}<P d="M77 0H83V46H77ZM169 0H175V46H169Z" f={C.dusk} /><Wall x={74} w={3} /><Wall x={83} w={3} /><Wall x={166} w={3} /><Wall x={175} w={3} /><Wall x={238} /><Box s={S} at={[20, Y, 20]} w={14} h={12} d={10} f={C.wood} /><Box s={S} at={[34, Y, 22]} w={12} h={8} d={10} f={C.woodL} /><Box s={S} at={[104, Y, 18]} w={30} h={13} d={8} f={C.deep} /><Door x={206} f={C.ink2} /><Go who="echarpe" x={150} pose="carry" /><path d="M250 46V5H296V46M262 46V26H276V46" fill="none" stroke={C.night} strokeWidth="1.200" strokeDasharray="3 3" /></>,
  // It begins at school, and it is short.
  stage: () => <><Hall a={4} b={62} back={C.dusk} floor={C.cream} /><P d={S.poly([12, 12, 40], [50, 12, 40], [50, 32, 40], [12, 32, 40])} f={C.wood} /><P d={S.poly([14, 14, 40], [48, 14, 40], [48, 30, 40], [14, 30, 40])} f={C.deep} /><L d={S.line([18, 19, 40], [38, 19, 40]) + S.line([18, 24, 40], [44, 24, 40])} s={C.white} w={0.9} /><Wall x={62} /><Hall a={66} b={138} /><Lamps at={[102]} /><Door x={76} f={C.deep} /><Go who="solene" x={112} /><Wall x={138} /><Tree x={176} /><Tree x={200} s={0.7} /><Box s={S} at={[222, 46, 6]} w={34} h={2} d={8} f={C.wood} /><L d="M226 45V40M252 45V40" w={1.6} /><Box s={S} at={[222, 41, 6]} w={34} h={2} d={8} f={C.wood} /></>,
  // School, firm, school, firm.
  alternance: () => <>{[0, 1, 2, 3].map(i => { const a = 4 + i * 58; return <g key={i}><Hall a={a} b={a + 54} back={i % 2 ? C.cel1 : C.dusk} floor={i % 2 ? C.woodL : C.cream} />{i % 2 ? <><Lamps at={[a + 27]} /><Door x={a + 32} f={C.deep} /></> : <><P d={S.poly([a + 10, 12, 40], [a + 46, 12, 40], [a + 46, 31, 40], [a + 10, 31, 40])} f={C.wood} /><P d={S.poly([a + 12, 14, 40], [a + 44, 14, 40], [a + 44, 29, 40], [a + 12, 29, 40])} f={C.deep} /><L d={S.line([a + 16, 20, 40], [a + 34, 20, 40])} s={C.white} w={0.9} /></>}<Wall x={a + 54} /></g>; })}<Go who="theo" x={84} /><P d="M250 12H284V37H250Z" f={C.white} /><L d="M256 19H278M256 24H278M256 29H268" s={C.night} w={1.4} /><circle cx="277" cy="31" r="3.600" fill={C.lamp} /><L d="M254 46L258 37M280 46L276 37" s={C.woodD} w={1.6} /></>,
};
const END: Record<string, number> = { cdi: 300, cdd: 200, interim: 242, stage: 142, alternance: 236 };
const Tree = ({ x, s = 1 }: { x: number; s?: number }) => <g transform={`translate(${x} 46) scale(${s})`}><L d="M0 0V-16" s={C.woodD} w={1.6} /><P d="M0 -36C9 -36 13 -28 11 -21S4 -10 0 -10S-9 -14 -11 -21S-9 -36 0 -36Z" f={C.deep} /><P d="M0 -36C-9 -36 -13 -28 -11 -21S-4 -10 0 -10C-6 -17 -6 -28 0 -36Z" f={C.dusk} /></g>;
/** 300 × 47. `id`: the contract. */
export function Corridor({ id }: { id: string }) {
  const A = DRAW[id], e = END[id];
  return <svg viewBox="0 0 300 47" aria-hidden="true"><P d={`M0 0H${e}V5H0ZM0 46H300V47H0Z`} f={C.ink} /><A /><P d="M0 5H4V46H0Z" f={C.ink} /><P d="M4 46H300V47H4Z" f={C.cel} /></svg>;
}
