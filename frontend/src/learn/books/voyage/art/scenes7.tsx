// The carpet shop: tea is served, the price is discussed.
import { dark, P } from './ink';
import { Person } from './people';

const Rug = ({ x, y, w, h, a, b, c }: { x: number; y: number; w: number; h: number; a: string; b: string; c: string }) => (
  <g transform={`translate(${x} ${y})`}><path d={`M0 0H${w}V${h}H0Z`} fill={a} /><path d={`M0 0H${w * 0.16}V${h}H0Z`} fill={dark(a)} /><path d={`M${w / 2} ${h * 0.1}L${w * 0.86} ${h / 2}L${w / 2} ${h * 0.9}L${w * 0.14} ${h / 2}Z`} fill={b} /><path d={`M${w / 2} ${h * 0.3}L${w * 0.68} ${h / 2}L${w / 2} ${h * 0.7}L${w * 0.32} ${h / 2}Z`} fill={c} /><path d={`M4 5H${w - 4}M4 ${h - 5}H${w - 4}`} stroke={b} strokeWidth="2.400" strokeDasharray="4 3" /></g>
);
/** 300 by 250. */
export const Souk = () => (
  <svg viewBox="0 0 300 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <path d="M0 0H300V250H0Z" fill="#d9855a" /><path d="M0 0H300V20H0Z" fill="#8a3a2a" /><path d="M0 204H300V250H0Z" fill="#c26a47" /><path d="M0 204H300V208H0Z" fill="#a2513a" />
    {/* carpets on the wall */}
    <path d="M6 26H204" stroke="#5a2318" strokeWidth="4" /><Rug x={12} y={28} w={56} h={104} a={P.navy} b={P.sun} c={P.red} /><Rug x={76} y={28} w={50} h={92} a={P.red} b={P.cream} c={P.sea} /><Rug x={134} y={28} w={60} h={110} a={P.leaf} b={P.cream} c={P.plum} />
    {/* the shelves: slippers, pottery, teapots */}
    <path d="M206 26H300V160H206Z" fill="#8a3a2a" /><path d="M206 62H300V67H206ZM206 100H300V105H206ZM206 138H300V143H206Z" fill="#5a2318" />
    {[212, 230, 248, 266, 284].map((x, i) => <path key={x} d={`M${x} 60Q${x - 2} 52 ${x + 5} 51Q${x + 12} 54 ${x + 14} 60Z`} fill={[P.sun, P.red, P.lagoon, P.sun, P.rose][i]} />)}{[214, 238, 262, 284].map((x, i) => <path key={x} d={`M${x + 3} 78H${x + 11}V82Q${x + 16} 86 ${x + 15} 92Q${x + 14} 99 ${x + 10} 100H${x + 4}Q${x} 99 ${x - 1} 92Q${x - 2} 86 ${x + 3} 82Z`} fill={[P.sea, P.white, P.orange, P.sea][i]} />)}{[214, 246, 276].map((x, i) => <g key={x} fill={i % 2 ? P.sun : P.stone}><path d={`M${x} 128Q${x} 118 ${x + 9} 118T${x + 18} 128Q${x + 18} 138 ${x + 9} 138T${x} 128Z`} /><path d={`M${x + 5} 118q0 -5 4 -5t4 5Z`} /><path d={`M${x + 17} 130q6 -2 5 -8l3 -1q1 11 -8 14Z`} /></g>)}
    {/* lanterns */}
    {[[104, P.sun, 0], [198, P.lagoon, 14]].map(([x, c, d]) => <g key={x as number} transform={`translate(${x} ${d})`}><path d="M-.8 0H.8V16H-.8Z" fill="#3a1713" /><path d="M-7 24Q-6 16 0 16T7 24ZM-9 24H9L11 34L6 44H-6L-11 34Z" fill={c as string} /><path d="M-9 24H9M-11 34H11M-3 24L-4 34L-2 44M3 24L4 34L2 44" stroke="#5a2318" strokeWidth="1.600" fill="none" /></g>)}
    {/* the pile of carpets, and Joseph on it */}
    {[0, 1, 2, 3].map(i => <g key={i}><path d={`M8 ${196 + i * 11}H108Q112 ${196 + i * 11} 112 ${201 + i * 11}T108 ${207 + i * 11}H8Z`} fill={[P.plum, P.sun, P.sea, P.red][i]} /><path d={`M14 ${201.500 + i * 11}H104`} stroke={[P.sun, P.red, P.cream, P.cream][i]} strokeWidth="2" strokeDasharray="5 4" /></g>)}
    <g transform="translate(48 240) scale(1.02)"><Person who="joseph" legs="sit" mood="talk" arm={[52, 110]} far={[24, 84]} hold={<g transform="translate(4 -6)"><path d="M-4 -8H5L4 7H-3Z" fill={P.ice} /><path d="M-3.600 -3H4.600L4 7H-3Z" fill="#b9762c" /><path d="M0 -8q0 -6 5 -7q0 5 -5 7Z" fill={P.leaf} /></g>} /></g>
    {/* the low table with the tray */}
    <path d="M106 206H168L160 246H156L160 214H114L118 246H114Z" fill="#5a2318" /><ellipse cx="137" cy="206" rx="34" ry="7" fill={dark(P.sun, 0.25)} /><ellipse cx="137" cy="203.500" rx="34" ry="7" fill={P.sun} /><g transform="translate(128 188) scale(.62)" fill={P.stone}><path d="M-20 0Q-20 -14 0 -14T20 0Q20 20 8 22H-8Q-20 20 -20 0Z" /><path d="M-12 -14Q-10 -22 0 -22T12 -14Z" fill={P.slate} /><circle cy="-25" r="3.400" /><path d="M18 2Q26 0 24 -10L31 -14Q32 6 19 13Z" /><path d="M-18 -4Q-34 -10 -31 4Q-28 14 -17 12" fill="none" stroke={P.slate} strokeWidth="4" /></g><path d="M150 192H158L157 204H151Z" fill={P.ice} /><path d="M150.400 196H157.600L157 204H151Z" fill="#b9762c" />
    <g transform="translate(196 252) scale(1.08)"><Person who="maya" flip mood="smile" arm={[-10, 62]} far={[36, 158]} other={<path d="M-9 -14Q0 -20 9 -14L13 40H-14Z" fill={P.lagoon} />} bag={P.red} /></g>
    <g transform="translate(262 254) scale(1.12)"><Person who="marchand" flip mood="smile" arm={[40, 74]} far={[20, 50]} front={undefined} /></g>
  </svg>
);
