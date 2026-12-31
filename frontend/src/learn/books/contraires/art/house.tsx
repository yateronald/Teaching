// Number 12, rue du Midi, from the front: twelve windows, one for each chapter.
import { ink, L, Letters, O, P, R } from './kit';

const COLS = [56, 100, 144];
/** Where the windows are: from the ground floor up, so that the light climbs. */
export const PANES = [0, 1, 2, 3].flatMap(r => COLS.map(x => ({ x, y: 196 - r * 46, top: r === 3 })));
/** `lit`: the windows with a light; `here`: the one of this chapter. */
export function House({ lit, here }: { lit: boolean[]; here?: number }) {
  return (
    <>
      <P d="M18 262V84H182V262Z" f="t" /><P d="M10 86L30 30H170L190 86Z" f="e" /><R x={8} y={82} w={184} h={6} f="w" />
      <R x={42} y={12} w={14} h={26} f="v" /><R x={39} y={9} w={20} h={5} f="e" /><R x={146} y={16} w={12} h={22} f="v" /><R x={143} y={13} w={18} h={5} f="e" />
      {PANES.map(({ x, y, top }, i) => {
        const on = lit[i];
        return (
          <g key={i}>
            {top ? <P d={`M${x - 13} ${y + 26}V${y + 2}L${x} ${y - 9}L${x + 13} ${y + 2}V${y + 26}Z`} f="w" /> : <><R x={x - 21} y={y} w={7} h={30} f="e" /><R x={x + 14} y={y} w={7} h={30} f="e" /><R x={x - 13} y={y - 2} w={26} h={34} f="w" /></>}
            <rect x={x - 11} y={top ? y + 4 : y} width="22" height={top ? 22 : 30} fill={on ? ink('y') : ink('d')} />
            <L d={`M${x} ${top ? y + 4 : y}V${top ? y + 26 : y + 30}${top ? '' : `M${x - 11} ${y + 11}h22`}`} s="w" w={1.5} />
            {here === i && <><rect x={x - 17} y={top ? y - 13 : y - 6} width="34" height={top ? 43 : 42} fill="none" stroke={ink('y')} strokeWidth="2.4" /></>}
          </g>
        );
      })}
      <R x={18} y={230} w={164} h={4} f="w" />
      <P d="M86 262V242Q100 232 114 242V262Z" f="w" /><P d="M89 262V243Q100 235 111 243V262Z" f="e" /><O x={107} y={253} r={1.4} f="y" />
      <R x={30} y={239} w={28} h={14} f="w" /><R x={32} y={241} w={24} h={10} f="d" /><R x={142} y={239} w={28} h={14} f="w" /><R x={144} y={241} w={24} h={10} f="d" />
      <R x={118} y={243} w={12} h={9} f="w" /><Letters x={124} y={250.4} size={7.4} f="d">12</Letters>
    </>
  );
}
