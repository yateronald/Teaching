// The coast: the sea, the lighthouse, the boats, the castles of sand.
import { C, dark, n } from './ink';

/** The lighthouse, its foot at x y, about 100 high; `on`: its two beams. */
export const Lighthouse = ({ x, y, s = 1, on, beam = 200 }: { x: number; y: number; s?: number; on?: boolean; beam?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>{on && <g fill="#fff3bf"><path d={`M4 -84L${beam} ${-84 - beam * 0.2}V${-84 + beam * 0.1}Z`} opacity=".62" /><path d={`M-4 -84L${-beam * 0.8} ${-84 - beam * 0.02}V${-84 + beam * 0.2}Z`} opacity=".34" /></g>}
    <path d="M-10 0L-7 -72H7L10 0Z" fill="#fff" /><path d="M2 -72H7L10 0H3Z" fill="#cdd5da" /><path d="M-7.600 -56H7.600L8.400 -40H-8.400ZM-9 -26H9L9.700 -10H-9.700Z" fill={C.red} /><path d="M2.200 -56H7.600L8.400 -40H2.500ZM2.700 -26H9L9.700 -10H3Z" fill={dark(C.red, 0.24)} /><path d="M-10 -76H10V-71H-10Z" fill={C.ink} /><path d="M-6 -90H6V-76H-6Z" fill={on ? '#fff6c9' : C.yellow} /><path d="M-6 -90H-4.500V-76H-6ZM4.500 -90H6V-76H4.500ZM-.8 -90H.8V-76H-.8Z" fill={C.ink} /><path d="M-8 -90L0 -100L8 -90Z" fill={C.red} />
  </g>
);
export const Sail = ({ x, y, s = 1, c = '#fff', flip }: { x: number; y: number; s?: number; c?: string; flip?: boolean }) => <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}><path d="M-2 -34V-4H-20ZM1 -40V-4H18Q14 -26 1 -40Z" fill={c} /><path d="M-22 -2H22L15 6H-15Z" fill={C.red} /></g>;
/** The path of the sun on the water: short bars, narrower and narrower. */
export const Glitter = ({ x, y, to, w, c = '#ffe09a' }: { x: number; y: number; to: number; w: number; c?: string }) => { let d = ''; for (let i = 0, q = y; q < to; i++) { const k = (q - y) / (to - y), a = w * (0.34 + k * 0.66) * (i % 2 ? 0.62 : 1), h = 1.6 + k * 2.6; d += `M${n(x - a / 2 + ((i * 11) % 7) - 3)} ${n(q)}h${n(a)}v${n(h)}h${n(-a)}Z`; q += h * 2.6; } return <path d={d} fill={c} />; };
/** A castle of sand, `t` towers wide; the foot at x y. */
export const Castle = ({ x, y, s = 1, flag = C.red }: { x: number; y: number; s?: number; flag?: string }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-34 0Q-30 -8 -24 -8H24Q30 -8 34 0Z" fill="#d9a552" /><path d="M-24 -4V-30H-20V-34H-16V-30H-12V-34H-8V-30H8V-34H12V-30H16V-34H20V-30H24V-4Z" fill="#edbf6c" /><path d="M-10 -28V-50H-6V-54H-2V-50H2V-54H6V-50H10V-28Z" fill="#edbf6c" /><path d="M4 -28V-50H6V-54H6V-50H10V-28ZM16 -30H24V-4H16Z" fill="#c98f3d" /><path d="M-4 -4V-14A4 4 0 0 1 4 -14V-4ZM-1.500 -38h3v6h-3Z" fill="#8a5a2a" /><path d="M-.7 -54V-68H.7V-54Z" fill={C.ink} /><path d="M.7 -68L12 -64L.7 -60Z" fill={flag} /></g>;
