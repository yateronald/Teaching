// The lighthouse, floor by floor: ten steps on each, and somebody who climbs them.
import { CarBack } from './car';
import { Glitter, Lighthouse } from './coast';
import { C, dark, n } from './ink';
import { Person, type Who } from './people';

export const Stars = ({ list, r = 1 }: { list: [number, number][]; r?: number }) => <path d={list.map(([x, y], i) => { const k = r * (i % 3 ? 0.8 : 1.3); return `M${x} ${n(y - k)}L${n(x + k)} ${y}L${x} ${n(y + k)}L${n(x - k)} ${y}Z`; }).join('')} fill="#fff" />;
export const Moon = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M4 -14A14 14 0 1 0 13 7A11.500 11.500 0 0 1 4 -14Z" fill="#fff3cf" />;

const X = 26, W = 25, top = (i: number) => 82 - i * 2.7;
const CLIMB: Who[] = ['nils', 'ines', 'farid', 'nils'];
/** The ten steps; those already climbed are lit. */
const Steps = ({ at, c }: { at: number; c: string }) => <>{Array.from({ length: 10 }, (_, i) => <g key={i}><path d={`M${X + i * W} ${n(top(i))}H${X + (i + 1) * W}V96H${X + i * W}Z`} fill={i % 2 ? c : dark(c, 0.12)} /><path d={`M${X + i * W} ${n(top(i))}h${W}v3h${-W}Z`} fill={i < at ? C.yellow : '#ffffff'} opacity={i < at ? 1 : 0.4} /></g>)}</>;
const Room = ({ n: floor }: { n: number }) => {
  if (floor === 1) return <><path d="M0 0H300V96H0Z" fill={C.night} /><path d="M0 34H300V60H0Z" fill={C.night2} /><Stars list={[[20, 12], [64, 24], [104, 8], [150, 18], [196, 10], [84, 40]]} /><Moon x={124} y={22} s={0.7} /><path d="M0 60H300V96H0Z" fill="#0c3a55" /><Glitter x={124} y={62} to={90} w={30} c="#8fb6c9" /><path d="M262 0H300V96H262Z" fill="#fff" /><path d="M288 0H300V96H288Z" fill="#cdd5da" /><path d="M262 0H300V18H262Z" fill={C.red} /><path d="M268 58V40A8 8 0 0 1 284 40V58Z" fill="#fff3bf" /><path d="M8 40h12v4h-12ZM12 44h4v44h-4Z" fill={C.tar3} /><path d="M9 32h10v8h-10Z" fill="#fff3bf" /></>;
  if (floor === 2) return <><path d="M0 0H300V96H0Z" fill="#c9d3d8" /><path d="M0 0H300V6H0Z" fill="#a9b6bd" /><path d="M0 22H40V24H0ZM52 38H110V40H52ZM150 12H210V14H150ZM232 34H300V36H232ZM120 56H168V58H120ZM10 62H60V64H10Z" fill="#b2bec5" /><path d="M66 44V20A11 11 0 0 1 88 20V44ZM196 40V16A11 11 0 0 1 218 16V40Z" fill="#fff" /><path d="M69 41V20A8 8 0 0 1 85 20V41ZM199 37V16A8 8 0 0 1 215 16V37Z" fill={C.night2} /><Stars list={[[75, 22], [81, 30], [204, 18], [210, 27]]} r={0.9} /><path d="M20 60L286 30" stroke={C.red} strokeWidth="2.500" /></>;
  if (floor === 3) return <><path d="M0 0H300V96H0Z" fill="#8a5a3a" /><path d="M0 0H300V5H0Z" fill="#6d4429" /><path d="M36 0V96M78 0V96M120 0V96M162 0V96M204 0V96M246 0V96" stroke="#7b4e31" strokeWidth="1.500" /><path d="M88 14H128V38H88Z" fill={C.yellow} /><path d="M91 17H125V35H91Z" fill="#9fd0de" /><path d="M108 20V30H100ZM109.500 18V30H118Z" fill="#fff" /><path d="M98 31H120L116 34.500H102Z" fill={C.red} /><path d="M176 30H226V33H176Z" fill="#5a3620" /><path d="M182 21H206Q212 21 212 25.500T206 30H182Z" fill="#cfe9ef" /><path d="M212 24H217V27H212Z" fill="#cfe9ef" /><path d="M194 22V27.500H188ZM196 22L201 27.500H196Z" fill="#fff" /><path d="M187 28H203V29.500H187Z" fill={C.red} /><path d="M266 0H278V34H266Z" fill={C.ink} /><path d="M254 34H292V60H254Z" fill={C.tar} /><path d="M260 40H286V52H260Z" fill="#f39200" /><path d="M266 52Q268 42 273 46Q276 40 280 52Z" fill={C.yellow} /></>;
  return <><path d="M0 0H300V96H0Z" fill={C.night} /><Stars list={[[24, 14], [58, 34], [92, 10], [130, 26], [168, 12], [44, 54]]} /><path d="M0 62H300V96H0Z" fill="#0c3a55" /><path d="M262 30L0 2V44Z" fill="#fff3bf" opacity=".5" /><path d="M40 0H43V96H40ZM112 0H115V96H112ZM184 0H187V96H184ZM0 0H300V5H0Z" fill={C.ink} /><path d="M240 8H292V58H240Z" fill={C.ink} /><circle cx="266" cy="32" r="21" fill="#fff6c9" /><circle cx="266" cy="32" r="14" fill="none" stroke={C.yellow} strokeWidth="2.500" /><circle cx="266" cy="32" r="7" fill={C.yellow} /></>;
};
const STONE = ['#7f8a94', '#93a0a8', '#5f3c25', '#4a5560'];
export function Floor({ n: floor, at }: { n: number; at: number }) {
  const i = Math.min(at, 9);
  return <><Room n={floor} /><Steps at={at} c={STONE[floor - 1]} /><g className="cg-climb" style={{ transform: `translate(${X + i * W + 12}px, ${n(top(i))}px)` }}><Person who={CLIMB[floor - 1]} s={0.34} legs="walk" mood={i > 7 ? 'smile' : i > 4 ? 'worry' : 'calm'} left={[-30, 10]} right={[30, 60]} /></g></>;
}

/** The sea at night, 300 by 120: under the result. */
export const NightSea = ({ on }: { on: boolean }) => (
  <>
    <path d="M0 0H300V120H0Z" fill={C.night} /><path d="M0 48H300V84H0Z" fill={C.night2} /><Stars list={[[18, 16], [52, 40], [96, 14], [134, 34], [172, 18], [276, 20], [250, 44]]} /><Moon x={60} y={26} s={0.8} /><path d="M0 84H300V120H0Z" fill="#0c3a55" /><Glitter x={60} y={86} to={116} w={34} c="#8fb6c9" />
    <Lighthouse x={214} y={98} s={0.9} on={on} beam={330} /><path d="M160 120Q180 94 214 94T276 120Z" fill="#0a2436" /><path d="M0 108H120V120H0Z" fill="#26303a" /><CarBack x={30} y={114} s={0.34} lit={on} />
  </>
);
