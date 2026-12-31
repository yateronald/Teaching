// The posters of Marrakech and of Fort-de-France.
import { dark, n, P } from './ink';
import { Name } from './kit';
import { Person } from './people';

const Lantern = ({ x, y, s, c }: { x: number; y: number; s: number; c: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-.8 -90H.8V-28H-.8Z" fill="#3a1713" /><circle cy="0" r="34" fill={c} opacity=".16" /><path d="M-5 -30H5V-26H-5ZM-12 -14Q-9 -25 0 -26Q9 -25 12 -14Z" fill="#5a2318" /><path d="M-14 -14H14L18 2L9 18H-9L-18 2Z" fill={c} /><path d="M-14 -14H-5L-8 2L-4 18H-9L-18 2Z" fill={dark(c, 0.2)} /><path d="M-5 -14L-8 2L-4 18M5 -14L8 2L4 18M-18 2H18" stroke="#5a2318" strokeWidth="2" fill="none" /><path d="M-9 18H9L5 25H-5Z" fill="#5a2318" /><path d="M0 25V33" stroke="#5a2318" strokeWidth="2" /></g>
);
const Rug = ({ d, a, b, c }: { d: [number, number, number, number]; a: string; b: string; c: string }) => {
  const [x, y, w, h] = d, cx = x + w / 2, cy = y + h / 2;
  return <g><path d={`M${x} ${y}h${w}v${h}h${-w}Z`} fill={a} /><path d={`M${x + 4} ${y + 5}h${w - 8}v${h - 10}h${8 - w}Z`} fill="none" stroke={b} strokeWidth="2.400" /><path d={`M${cx} ${y + 12}L${x + w - 9} ${cy}L${cx} ${y + h - 12}L${x + 9} ${cy}Z`} fill={b} /><path d={`M${cx} ${y + h * 0.32}L${x + w * 0.68} ${cy}L${cx} ${y + h * 0.68}L${x + w * 0.32} ${cy}Z`} fill={c} /><path d={Array.from({ length: Math.floor(w / 6) }, (_, i) => `M${x + 3 + i * 6} ${y + h}v6`).join('')} stroke={P.cream} strokeWidth="1.600" /></g>;
};
/** The covered street of the souk, and the light that falls into it. */
export const Marrakech = () => (
  <svg viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <path d="M0 0H300V400H0Z" fill="#b8452c" />
    {/* the end of the street: the sky, the tower, the wall */}
    <path d="M96 96H204V310H96Z" fill="#f8d9a0" /><circle cx="184" cy="176" r="26" fill="#fff1cf" /><path d="M128 140H162V290H128Z" fill="#d9774a" /><path d="M128 140H138V290H128Z" fill="#b8573a" /><path d="M126 140V134H131V138H136V134H141V138H147V134H152V138H158V134H164V140Z" fill="#d9774a" /><path d="M138 134V116H152V134Z" fill="#d9774a" /><path d="M138 116Q145 104 152 116Z" fill="#b8573a" /><path d="M145 108V94" stroke={P.ink} strokeWidth="1.600" /><circle cx="145" cy="101" r="2" fill={P.sun} /><circle cx="145" cy="96" r="1.400" fill={P.sun} /><path d="M140 154a5 6 0 0 1 10 0v12h-10ZM140 186a5 6 0 0 1 10 0v12h-10Z" fill="#7c3325" /><path d="M130 146h30v4h-30ZM130 174h30v3h-30Z" fill="#2f8f8a" /><path d="M96 232H204V310H96Z" fill="#e08a58" /><path d="M96 232h8v-6h8v6h8v-6h8v6h8v-6h8v6h8v-6h8v6h8v-6h8v6h8v-6h8v6h12v6H96Z" fill="#e08a58" /><path d="M134 310V270a16 20 0 0 1 32 0V310Z" fill="#7c3325" /><path d="M139 310V272a11 15 0 0 1 22 0V310Z" fill="#f8d9a0" />
    {/* the two sides, in perspective */}
    <path d="M0 0L110 130V304L0 400Z" fill="#8a2f26" /><path d="M300 0L190 130V304L300 400Z" fill="#a43b2a" /><path d="M0 400L110 300H190L300 400Z" fill="#e6a56a" /><path d="M56 400L128 300H146L112 400ZM176 400L158 300H166L214 400Z" fill="#f8d9a0" opacity=".7" />
    {/* the reeds overhead, and the light between them */}
    <path d="M0 0H300L190 134H110Z" fill="#5b1f1c" />{[0, 1, 2, 3, 4, 5].map(i => { const y = 14 + i * i * 1.500 + i * 14, k = y * 0.82, t = 5 - i * 0.5; return <path key={i} d={`M${n(k)} ${y}H${n(300 - k)}L${n(300 - k - t)} ${n(y + t)}H${n(k + t)}Z`} fill="#f2b45e" />; })}
    <path d="M70 30L16 400H64L104 44ZM150 60L122 400H170L176 66ZM214 34L238 400H280L238 26Z" fill="#ffe2a6" opacity=".17" />
    {/* the shops: carpets on the left, copper and scarves on the right */}
    <Rug d={[8, 166, 38, 104]} a={P.navy} b={P.sun} c={P.red} /><Rug d={[52, 174, 26, 78]} a="#d8492f" b={P.cream} c={P.navy} /><Rug d={[84, 176, 16, 58]} a={P.leaf} b={P.cream} c={P.red} />
    <path d="M254 148H296M224 166H250M204 178H220" stroke="#5a2318" strokeWidth="3" />{[[258, 150, 11, 104, P.lagoon], [271, 150, 11, 90, P.sun], [284, 150, 11, 112, P.rose], [227, 167, 8, 74, P.orange], [237, 167, 8, 64, P.navy], [206, 179, 6, 44, P.lagoon], [213, 179, 6, 50, P.sun]].map(([x, y, w, h, c]) => <path key={x as number} d={`M${x} ${y}h${w}v${h}q${-(w as number) / 2} 7 ${-(w as number)} 0Z`} fill={c as string} />)}
    {/* the spices */}
    <path d="M0 338L74 300V322L0 372Z" fill="#5a2318" />{[[8, 344, 17, P.sun], [32, 330, 14, '#d8492f'], [52, 319, 11, P.leaf], [67, 311, 8, P.orange]].map(([x, y, r, c]) => <path key={x as number} d={`M${+x - +r} ${y}L${x} ${+y - +r * 1.500}L${+x + +r} ${y}Z`} fill={c as string} />)}
    <path d="M300 336L230 302V320L300 366Z" fill="#5a2318" /><g fill={P.sun}><path d="M262 324q0 -13 12 -13t12 13q0 9 -12 9t-12 -9ZM270 311q0 -5 4 -5t4 5ZM284 318q8 -1 7 -9l4 -2q2 12 -9 17Z" /><ellipse cx="243" cy="309" rx="11" ry="4" /></g>
    <Lantern x={52} y={142} s={0.86} c="#f7b63e" /><Lantern x={106} y={140} s={0.56} c="#8bc7c4" /><Lantern x={246} y={134} s={0.94} c="#e8573a" /><Lantern x={196} y={142} s={0.56} c="#f7b63e" />
    <g transform="translate(136 344) scale(.4)"><Person who="maya" legs="walk" arm={[-20, 6]} far={[24, 40]} bag={P.lagoon} /></g><g transform="translate(168 348) scale(.42)"><Person who="joseph" legs="walk" flip arm={[40, 96]} far={[-10, 6]} hold={<path d="M-6 -18H26V8H-6Z" fill={P.navy} stroke={P.sun} strokeWidth="2" />} /></g>
    <Name x={26} w={248} y={102} size={46} fill={P.cream}>MARRAKECH</Name>
  </svg>
);

/** A long wooden boat, its big square sail, and the crew that leans out over the water. */
const Yole = ({ x, y, s, c, d }: { x: number; y: number; s: number; c: string; d: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-6 -92L52 -80L46 -8L-10 -14Z" fill={c} /><path d="M-6 -92L10 -88.700L6 -12.300L-10 -14Z" fill={dark(c, 0.14)} /><path d="M14 -62L34 -58L31 -36L12 -40Z" fill={d} /><path d="M-8 -96L-10 0" stroke={P.woodD} strokeWidth="3" /><path d="M-52 -2Q0 8 58 -8L50 6Q0 18 -42 9Z" fill={P.red} /><path d="M-50 1Q0 11 56 -5" stroke={P.cream} strokeWidth="2.400" fill="none" />{[-34, -18, -2, 14, 30].map((k, i) => <g key={k}><path d={`M${k} 2L${k - 20} -10`} stroke={P.woodD} strokeWidth="2" /><path d={`M${k - 8} -2L${k - 19} -14`} stroke={i % 2 ? P.white : P.sun} strokeWidth="6" strokeLinecap="round" /><circle cx={k - 23} cy={-18} r="4" fill="#5b3325" /></g>)}</g>
);
const Heliconia = ({ x, y, s, r }: { x: number; y: number; s: number; r: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d="M0 60Q4 0 0 -60" stroke={P.forest} strokeWidth="5" fill="none" />{[0, 1, 2, 3, 4].map(i => <g key={i}><path d={`M0 ${-10 - i * 15}Q${i % 2 ? 22 : -22} ${-10 - i * 15} ${i % 2 ? 40 - i * 3 : -40 + i * 3} ${-34 - i * 15}Q${i % 2 ? 14 : -14} ${-34 - i * 15} 0 ${-26 - i * 15}Z`} fill={P.red} /><path d={`M${i % 2 ? 8 : -8} ${-21 - i * 15}Q${i % 2 ? 22 : -22} ${-24 - i * 15} ${i % 2 ? 40 - i * 3 : -40 + i * 3} ${-34 - i * 15}`} stroke={P.sun} strokeWidth="3" fill="none" /></g>)}</g>
);
const Leaf = ({ x, y, w, h, r, c }: { x: number; y: number; w: number; h: number; r: number; c: string }) => <g transform={`translate(${x} ${y}) rotate(${r})`}><path d={`M0 0Q${-w} ${-h * 0.4} 0 ${-h}Q${w} ${-h * 0.4} 0 0Z`} fill={c} /><path d={`M0 0Q${w} ${-h * 0.4} 0 ${-h}Z`} fill={dark(c, 0.2)} /><path d={`M0 0V${-h}`} stroke={P.leaf} strokeWidth="2" /></g>;
/** The race of the sailing boats, below the volcano. */
export const FortDeFrance = () => (
  <svg viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <path d="M0 0H300V400H0Z" fill="#8fd3d1" /><path d="M0 0H300V110H0Z" fill="#6cc0c4" /><path d="M0 150H300V230H0Z" fill="#c8e8dc" />
    <Name x={18} w={264} y={106} size={46} fill={P.white}>FORT-DE-FRANCE</Name>
    <path d="M-10 226Q30 206 64 190Q98 166 120 136L134 140L148 133L160 138Q184 172 224 194Q262 212 310 222V240H-10Z" fill={P.green} /><path d="M-10 226Q30 206 64 190Q98 166 120 136L134 140Q128 176 104 200Q84 220 70 240H-10Z" fill={P.forest} /><path d="M160 138Q184 172 224 194Q206 196 190 188Q166 170 160 138Z" fill="#4f9a5c" />
    <path d="M96 146Q88 134 104 130Q108 118 126 121Q140 110 154 121Q172 116 176 130Q192 132 186 143Q176 150 160 145Q140 152 122 146Q106 152 96 146Z" fill={P.white} />
    <path d="M0 230H300V400H0Z" fill={P.sea} /><path d="M0 230H300V252H0Z" fill={P.lagoon} /><path d="M12 226h12v-9l7 -6l7 6v9h10v-7h12v7h10v-11l6 -5l6 5v11h22v6H12Z" fill={P.cream} /><path d="M24 217l7 -7l7 7ZM80 215l6 -6l6 6ZM46 219h16v-3h-16Z" fill={P.red} />
    <Yole x={226} y={262} s={0.44} c={P.rose} d={P.white} /><Yole x={66} y={272} s={0.5} c={P.sun} d={P.navy} />
    <path d="M10 292H70M210 284H280M120 270H160M20 330H60M230 322H290" stroke="#5fb3c6" strokeWidth="3" />
    <Yole x={160} y={332} s={1.06} c={P.white} d={P.orange} /><path d="M88 344Q130 356 224 338L236 346Q150 372 84 354Z" fill={P.white} opacity=".75" />
    <Leaf x={-8} y={410} w={46} h={170} r={16} c={P.green} /><Leaf x={30} y={420} w={40} h={130} r={44} c={P.forest} /><Leaf x={306} y={410} w={46} h={150} r={-22} c={P.forest} /><Leaf x={262} y={424} w={38} h={120} r={-52} c={P.green} />
    <Heliconia x={34} y={356} s={0.92} r={-6} /><Heliconia x={276} y={372} s={0.72} r={10} />
  </svg>
);
