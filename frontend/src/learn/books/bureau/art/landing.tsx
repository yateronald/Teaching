// The landing of the ground floor, with the lift: its doors, its dial, and whoever is in it. 300 × 420.
import { Figure } from './figures';
import { C, mix } from './ink';
import { L, P, T } from './kit';

const X = 84, W = 132, TOP = 172, FLOOR = 366;
export function Landing({ open }: { open: boolean }) {
  const mid = X + W / 2, ang = (i: number) => (-82 + i * 27.300) * (Math.PI / 180), dot = (i: number, r: number) => [mid + Math.sin(ang(i)) * r, 158 - Math.cos(ang(i)) * r];
  return (
    <>
      <P d="M0 0H300V420H0Z" f={C.cel} /><P d="M99 20.500H245.600L330 420H0Z" f={C.cel1} o={0} /><P d="M166 21H178.600L262 366H82Z" f={C.cel1} o={0.55} />
      <P d="M0 262H300V366H0Z" f={C.deep} /><P d="M0 262H300V266H0Z" f={C.cel1} /><L d={Array.from({ length: 14 }, (_, i) => `M${i * 23.500 + 4} 272V356`).join('')} s={C.dusk} w={1} /><P d="M0 358H300V366H0Z" f={C.dusk} />
      <P d="M0 366H300V420H0Z" f={C.ink} />
      {/* the frame, and its dial */}
      <P d={`M${X - 14} ${FLOOR}V${TOP - 14}H${mid - 40}A40 40 0 0 1 ${mid + 40} ${TOP - 14}H${X + W + 14}V${FLOOR}Z`} f={C.ink} /><P d={`M${mid - 34} 158A34 34 0 0 1 ${mid + 34} 158Z`} f={C.white} />
      {['−1', '0', '1', '2', '3', '4', '5'].map((t, i) => { const [x, y] = dot(i, 25.500); return <T key={t} x={x} y={y + 2.600} size={7.600} f={C.ink} sp="0">{t}</T>; })}
      <g className="bu-dial" style={{ transform: `rotate(${open ? -54.700 : 54.700}deg)`, transformOrigin: `${mid}px 158px` }}><path d={`M${mid - 1.500} 158L${mid} 137L${mid + 1.500} 158Z`} fill={C.coral} /></g><circle cx={mid} cy="158" r="4" fill={C.ink} />
      {/* the cabin */}
      <clipPath id="bu-lift"><path d={`M${X} ${TOP}H${X + W}V${FLOOR}H${X}Z`} /></clipPath>
      <g clipPath="url(#bu-lift)">
        <P d={`M${X} ${TOP}H${X + W}V${FLOOR}H${X}Z`} f={C.lampL} /><P d={`M${X} ${TOP}L${X + 14} ${TOP + 12}V${FLOOR - 14}L${X} ${FLOOR}ZM${X + W} ${TOP}L${X + W - 14} ${TOP + 12}V${FLOOR - 14}L${X + W} ${FLOOR}Z`} f={C.lamp} /><P d={`M${X} ${FLOOR}L${X + 14} ${FLOOR - 14}H${X + W - 14}L${X + W} ${FLOOR}Z`} f={C.wood} /><P d={`M${X + 40} ${TOP}H${X + W - 40}L${X + W - 46} ${TOP + 5}H${X + 46}Z`} f="#fff" /><L d={`M${X + 14} 286H${X + W - 14}`} s={C.woodD} w={2.5} />
        {open && <><Figure who="karim" pose="wait" x={X + 40} y={FLOOR - 9} s={0.9} mood="stern" /><Figure who="solene" pose="stand" x={X + 100} y={FLOOR - 9} s={0.88} flip mood="oh" /><Figure who="theo" pose="phone" x={X + 118} y={FLOOR - 3} s={0.95} flip mood="laugh" /><Figure who="odette" pose="wait" x={X + 21} y={FLOOR - 3} s={0.86} mood="smirk" /><Figure who="helene" pose="carry" x={X + 66} y={FLOOR + 1} s={0.92} mood="calm" hold={<path d="M4 -120L36 -126L40 -98L8 -92Z" fill={C.coral} />} /></>}
        <g className="bu-door is-l"><P d={`M${X} ${TOP}H${mid}V${FLOOR}H${X}Z`} f={C.dusk} /><P d={`M${X + 9} ${TOP + 10}H${mid - 9}V${TOP + 84}H${X + 9}ZM${X + 9} ${TOP + 94}H${mid - 9}V${FLOOR - 12}H${X + 9}Z`} f={mix(C.dusk, C.deep, 0.6)} /><L d={`M${mid - 5} ${TOP + 78}V${TOP + 108}`} s={C.lampL} w={2} /><P d={`M${X + 15} ${TOP + 16}H${mid - 15}V${TOP + 78}H${X + 15}Z`} f={C.lampL} /><L d={`M${X + 34} ${TOP + 16}V${TOP + 78}M${X + 15} ${TOP + 47}H${mid - 15}`} s={C.dusk} w={1.6} /></g>
        <g className="bu-door is-r"><P d={`M${mid} ${TOP}H${X + W}V${FLOOR}H${mid}Z`} f={C.dusk} /><P d={`M${mid + 9} ${TOP + 10}H${X + W - 9}V${TOP + 84}H${mid + 9}ZM${mid + 9} ${TOP + 94}H${X + W - 9}V${FLOOR - 12}H${mid + 9}Z`} f={mix(C.dusk, C.deep, 0.6)} /><L d={`M${mid + 5} ${TOP + 78}V${TOP + 108}`} s={C.lampL} w={2} /><P d={`M${mid + 15} ${TOP + 16}H${X + W - 15}V${TOP + 78}H${mid + 15}Z`} f={C.lampL} /><L d={`M${mid + 34} ${TOP + 16}V${TOP + 78}M${mid + 15} ${TOP + 47}H${X + W - 15}`} s={C.dusk} w={1.6} /><L d={`M${mid + 0.5} ${TOP}V${FLOOR}`} w={1} /></g>
      </g>
      {/* the button */}
      <P d="M234 250H251V288H234Z" f={C.ink} /><circle cx="242.500" cy="262" r="5.600" fill={open ? C.lamp : C.white} /><path d="M239.500 264L242.500 259L245.500 264Z" fill={C.ink} /><circle cx="242.500" cy="277" r="5.600" fill={C.cel} /><path d="M239.500 275L242.500 280L245.500 275Z" fill={C.ink} />
    </>
  );
}
