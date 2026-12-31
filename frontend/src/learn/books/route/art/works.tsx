// The road works: the digger, the barrier on its feet, the cones, the puddles.
import { C, dark, n } from './ink';

/** The digger, looking to the left (`flip`: to the right). 0 0: the ground under its middle; about 170 wide, 120 high. */
export const Digger = ({ x, y, s = 1, flip, up = 0 }: { x: number; y: number; s?: number; flip?: boolean; up?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <g transform={`rotate(${-up} 6 -56)`}><path d="M10 -62L-46 -108L-54 -102L0 -46Z" fill={C.amber} /><path d="M-46 -108L-54 -102L-49 -96Z" fill={dark(C.amber)} /><path d="M-56 -108L-46 -106L-72 -42L-82 -44Z" fill={C.yellow} /><path d="M-86 -46H-66L-58 -24Q-72 -14 -88 -22L-84 -30L-90 -32L-86 -38Z" fill={C.tar0} /><circle cx="-50" cy="-104" r="5" fill={C.tar0} /></g>
    <path d="M-6 -34H72V-60Q72 -66 66 -66H36V-92Q36 -98 30 -98H2Q-4 -98 -5 -92Z" fill={C.yellow} /><path d="M36 -66H66Q72 -66 72 -60V-34H36Z" fill={C.amber} /><path d="M2 -91H29V-60H-1Z" fill="#cfe7f2" /><path d="M14 -91H18V-60H14Z" fill={C.yellow} /><path d="M44 -58H64V-54H44ZM44 -50H64V-46H44Z" fill={dark(C.amber, 0.3)} /><path d="M10 -104H20V-98H10Z" fill={C.car} />
    <path d="M-20 -34H66V-28H-20Z" fill={C.tar2} /><rect x="-28" y="-28" width="102" height="28" rx="14" fill={C.tar0} /><rect x="-21" y="-21" width="88" height="14" rx="7" fill={C.tar2} />{[-12, 8, 28, 48, 58].map(c => <circle key={c} cx={c} cy="-14" r="5" fill={C.tar3} />)}
  </g>
);
/** A barrier on its two feet, with its lamps; the middle of its foot at 0 0. */
export const Stand = ({ x, y, s = 1, w = 90, lamps = true }: { x: number; y: number; s?: number; w?: number; lamps?: boolean }) => {
  const k = Math.round(w / 15), step = w / k;
  const band = (top: number) => <g><path d={`M${-w / 2} ${top}h${w}v12h${-w}Z`} fill="#fff" /><path d={Array.from({ length: k }, (_, i) => (i % 2 ? '' : `M${n(-w / 2 + i * step + 4)} ${top}h${n(step)}l-6 12h${n(-step)}Z`)).join('')} fill={C.red} /></g>;
  return <g transform={`translate(${x} ${y}) scale(${s})`}><path d={`M${-w / 2 + 8} 0V-48h5V0ZM${w / 2 - 13} 0V-48h5V0ZM${-w / 2} -3h21v3h-21ZM${w / 2 - 21} -3h21v3h-21Z`} fill={C.tar2} />{band(-46)}{band(-27)}{lamps && [-w / 2 + 10.5, w / 2 - 10.5].map(c => <g key={c}><circle cx={c} cy="-54" r="10" fill={C.yellow} opacity=".3" /><path d={`M${c - 4} -48h8v-6a4 4 0 0 0 -8 0Z`} fill={C.amber} /></g>)}</g>;
};
export const Puddle = ({ x, y, s = 1, c = '#8fa0b4' }: { x: number; y: number; s?: number; c?: string }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-30 0Q-24 -6 -6 -5T22 -4T30 2Q16 7 0 5T-30 0Z" fill={c} /><path d="M-14 0Q-6 -3 4 -1M6 2Q14 0 20 1" stroke="#fff" strokeWidth="1.200" fill="none" opacity=".7" /></g>;
/** The round board on its stick that the man in yellow holds. 0 0: his hand. */
export const Halt = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-2.500 40V-60H2.500V40Z" fill={C.wood} /><circle cy="-72" r="23" fill="#fff" /><circle cy="-72" r="21" fill={C.red} /><path d="M-13 -76.500H13V-67.500H-13Z" fill="#fff" /></g>;
