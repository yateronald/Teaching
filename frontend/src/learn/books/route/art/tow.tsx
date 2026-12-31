// The caravan, and the great bridge: they come back in the picture, in the game and at the end
// of the chapter 5.
import { C, dark } from './ink';

/** From the side, going to the right, its hitch in front. 0 0: the ground under its middle; about 150 long, 92 high. */
export const Caravan = ({ x = 0, y = 0, s = 1, band = C.blue2 }: { x?: number; y?: number; s?: number; band?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-66 -1H74V3H-66Z" fill="#000" opacity=".2" /><path d="M58 -19L84 -23V-18L58 -11Z" fill={C.tar2} /><path d="M78 -28H88V-17H78Z" fill={C.tar0} /><path d="M70 -20H74V0H70Z" fill={C.tar2} />
    <path d="M-66 -14V-64Q-66 -92 -40 -92H36Q52 -92 58 -74L64 -44V-14Z" fill={C.cream} /><path d="M-66 -40H64.500V-26H-66Z" fill={band} /><path d="M-66 -20H64V-14H-66Z" fill={dark(C.cream, 0.18)} />
    <path d="M-52 -80H-14V-50H-52ZM24 -80H40Q46 -80 48 -72L53 -50H24Z" fill="#cfe7f2" /><path d="M-52 -80H-14V-74Q-20 -66 -33 -74Q-46 -66 -52 -74Z" fill={C.red} /><path d="M-8 -84H18V-14H-8Z" fill={dark(C.cream, 0.1)} /><path d="M-3 -79H13V-56H-3Z" fill="#cfe7f2" /><path d="M11 -46H15V-42H11Z" fill={C.tar2} />
    <path d="M-48 -13A21 21 0 0 1 -8 -13Z" fill={C.tar0} /><circle cx="-28" cy="-16" r="16" fill={C.tar0} /><circle cx="-28" cy="-16" r="8.500" fill={C.cream} /><path d="M-66 -38H-62V-29H-66Z" fill={C.red} />
  </g>
);
/** From behind, on the motorway: 0 0 the ground under its middle; 100 wide. */
export const CaravanBack = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-40 -14H-24V0H-40ZM24 -14H40V0H24Z" fill={C.tar0} /><path d="M-50 -12V-98Q-50 -114 -34 -114H34Q50 -114 50 -98V-12Z" fill={C.cream} /><path d="M34 -114Q50 -114 50 -98V-12H36V-100Q36 -108 30 -114Z" fill={dark(C.cream, 0.14)} /><path d="M-34 -98H34V-62H-34Z" fill="#a9cfe2" /><path d="M-34 -98H34V-90Q18 -78 0 -90Q-18 -78 -34 -90Z" fill={C.red} /><path d="M-50 -48H50V-34H-50Z" fill={C.blue2} /><path d="M-46 -30H-34V-20H-46ZM34 -30H46V-20H34Z" fill={C.red} /><path d="M-52 -14H52V-8H-52Z" fill="#aeb4bb" /></g>;

/** A bridge on arches, from x0 to x1: its road at `y`, its feet on the ground that `foot` gives. */
export function Viaduct({ x0, x1, y, step, w, deck, foot, c = '#ece4d2' }: { x0: number; x1: number; y: number; step: number; w: number; deck: number; foot: (x: number) => number; c?: string }) {
  const r = (step - w) / 2, spring = y + deck + 2 + r, at = Array.from({ length: Math.round((x1 - x0) / step) + 1 }, (_, i) => x0 + i * step), k = (q: number) => Math.round(q * 10) / 10;
  return (
    <g>
      <path d={at.map(x => `M${k(x - w / 2)} ${k(spring - 1)}H${k(x + w / 2)}L${k(x + w * 0.72)} ${k(foot(x))}H${k(x - w * 0.72)}Z`).join('')} fill={c} /><path d={at.map(x => `M${k(x + w * 0.1)} ${k(spring - 1)}H${k(x + w / 2)}L${k(x + w * 0.72)} ${k(foot(x))}H${k(x + w * 0.1)}Z`).join('')} fill={dark(c, 0.2)} />
      <path d={at.slice(1).map(x => `M${k(x - step)} ${k(y + deck)}H${k(x)}V${k(spring)}H${k(x - w / 2)}A${k(r)} ${k(r)} 0 0 0 ${k(x - step + w / 2)} ${k(spring)}H${k(x - step)}Z`).join('')} fill={c} />
      <path d={`M${x0 - step} ${y}H${x1 + step}V${y + deck}H${x0 - step}Z`} fill={c} /><path d={`M${x0 - step} ${y + deck}H${x1 + step}V${y + deck + 1.6}H${x0 - step}Z`} fill={dark(c, 0.24)} />
    </g>
  );
}
