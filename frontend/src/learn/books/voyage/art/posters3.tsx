// The posters of Nice and of Lyon.
import { dark, mix, n, P } from './ink';
import { House, Name, PanamaHat } from './kit';

/** A palm along the promenade: x y at its foot, s its size. */
const Tree = ({ x, y, s }: { x: number; y: number; s: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-3 0Q2 -40 -1 -78H4Q6 -40 4 0Z" fill={P.woodD} />{([[-34, -88, -46, -60], [-22, -108, -44, -92], [0, -118, -14, -116], [24, -110, 44, -94], [34, -90, 48, -62], [12, -92, 20, -58], [-10, -92, -20, -58]] as const).map(([a, b, c, d]) => <path key={c} d={`M0 -80Q${a} ${b} ${c} ${d}Q${n(a * 0.55)} ${n(b + 20)} 0 -74Z`} fill={d < -90 ? P.leaf : P.green} />)}</g>
);
/** The bay, from a balcony. */
export const Nice = () => (
  <svg viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <path d="M0 0H300V400H0Z" fill="#f7cf8f" /><circle cx="226" cy="150" r="64" fill="#fae0b0" /><circle cx="226" cy="150" r="36" fill={P.white} />
    <Name x={24} w={252} y={164} size={92} fill={P.red}>NICE</Name>
    {/* the hill and the old town, far round the bay */}
    <path d="M-10 214Q4 158 46 154Q86 152 108 186Q150 176 186 196Q226 190 262 206L310 204V232H-10Z" fill={P.green} /><path d="M-10 214Q4 158 46 154Q34 176 60 196L90 232H-10Z" fill={P.forest} /><path d="M30 160h9v-10h-9ZM42 162h6v-16l-3 -5l-3 5Z" fill={P.cream} />
    <path d="M100 232V214H112V208H124V216H136V210H150V216H164V206H172V216H188V212H204V219H222V214H238V222H258V232Z" fill={P.pink} /><path d="M112 208l6 -5l6 5ZM136 210l7 -5l7 5ZM164 206l4 -10l4 10ZM188 212l8 -5l8 5ZM222 214l8 -4l8 4Z" fill={P.brick} />
    {/* the sea, the beach and the promenade */}
    <path d="M300 226Q188 224 142 238Q92 256 88 296Q88 344 150 400H300Z" fill={P.lagoon} /><path d="M300 250Q214 246 176 262Q142 280 150 312Q160 352 204 400H300Z" fill={P.sea} /><path d="M196 276H232M246 266H290M216 302H270M182 292H200M238 324H292M200 340H232" stroke="#8fd0d3" strokeWidth="2.600" />
    <path d="M300 222Q180 220 130 236Q70 256 66 300Q66 350 120 400H152Q92 344 92 296Q96 258 144 240Q190 228 300 228Z" fill={P.cream} />
    <path d="M300 217Q170 214 116 232Q46 254 38 302Q34 352 78 400H120Q66 350 66 300Q70 256 130 236Q180 220 300 222Z" fill="#e4a27c" /><path d="M-10 226H100Q34 254 20 304Q14 352 44 400H-10Z" fill={P.pink} />
    {([[-8, 262, 30, 44, P.sun], [22, 246, 24, 34, P.cream], [46, 238, 20, 26, P.orange], [66, 233, 17, 20, P.pink], [83, 230, 14, 15, P.sun]] as const).map(([x, y, w, h, c]) => <g key={x}><House x={x} y={y + 6} w={w} h={h} c={c} /><path d={[0.3, 0.62].flatMap(k => [0.2, 0.5].map(j => `M${n(x + w * k)} ${n(y + 6 - h + h * j)}h${n(w * 0.16)}v${n(h * 0.17)}h${n(-w * 0.16)}Z`)).join('')} fill={P.sea} /></g>)}
    {([[96, 276, 7], [104, 266, 5.5], [118, 256, 4.4], [98, 292, 8.5]] as const).map(([x, y, r]) => <g key={x + y}><path d={`M${x - r} ${y}Q${x} ${y - r * 1.5} ${x + r} ${y}Z`} fill={x % 4 ? P.red : P.white} /><path d={`M${x} ${y}V${y + r}`} stroke={P.ink} strokeWidth="1" /></g>)}
    <Tree x={86} y={244} s={0.3} /><Tree x={68} y={256} s={0.42} /><Tree x={50} y={276} s={0.6} /><Tree x={40} y={316} s={0.9} />
    <g transform="translate(246 262)"><path d="M0 0V-30L18 -3Z" fill={P.white} /><path d="M-2 0V-24L-12 -3Z" fill={P.white} /><path d="M-15 0H21L15 6H-10Z" fill={P.red} /></g>
    {/* the awning, the balcony, a table with a hat on it */}
    <path d="M0 0H300V62H0Z" fill={P.white} /><path d={Array.from({ length: 8 }, (_, i) => `M${i * 40} 0h20V62h-20Z`).join('')} fill={P.red} />{Array.from({ length: 15 }, (_, i) => <path key={i} d={`M${i * 20} 61h20v8a10 10 0 0 1 -20 0Z`} fill={i % 2 ? P.white : P.red} />)}
    <g transform="translate(0 -38)"><path d="M0 388H300V440H0Z" fill={P.stone} /><path d="M0 326H300V333H0ZM0 388H300V400H0Z" fill={P.ink} /><path d={Array.from({ length: 21 }, (_, i) => `M${i * 15 + 1} 332V390`).join('')} stroke={P.ink} strokeWidth="2.600" /><path d={Array.from({ length: 10 }, (_, i) => `M${i * 30 + 1} 360a7.500 10 0 0 1 15 0a7.500 10 0 0 1 -15 0Z`).join('')} fill="none" stroke={P.ink} strokeWidth="2.200" />
    <path d="M196 338Q236 328 276 338L272 346H200Z" fill={P.white} /><path d="M196 338Q236 344 276 338L272 346H200Z" fill={P.stone} /><path d="M233 346H239V400H233Z" fill={P.slate} /><PanamaHat x={224} y={340} s={0.94} /><path d="M252 316H266L263 338H255Z" fill={P.sun} /><path d="M252 316H266L265 322H253Z" fill={P.white} /><path d="M262 318L270 302" stroke={P.red} strokeWidth="2" />
    <path d="M150 330H156L160 400H153ZM184 330H190L186 400H179Z" fill={P.sea} /><path d="M150 330H190V338H151ZM152 346H189V353H153Z" fill={P.sea} /><path d="M146 366H196L200 376H142Z" fill={dark(P.sea)} /></g>
  </svg>
);

/** A table by the window, over the river, at the end of the day. */
export const Lyon = () => (
  <svg viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <path d="M0 0H300V400H0Z" fill="#5b2440" />
    {/* what one sees through the window */}
    <path d="M26 0H274V252H26Z" fill="#e4735a" /><path d="M26 0H274V96H26Z" fill="#c4525a" /><path d="M26 124H274V252H26Z" fill="#f0a06c" />
    <Name x={42} w={216} y={122} size={78} fill={P.cream}>LYON</Name>
    <path d="M26 176Q70 142 124 146Q190 146 274 186V252H26Z" fill="#7a3350" /><path d="M136 146V128H140V118L143 112L146 118V126H168V118L171 112L174 118V128H178V146Z" fill="#7a3350" /><path d="M148 126Q157 116 166 126Z" fill="#7a3350" />
    {([[26, 216, 30, 46, '#d9774f'], [56, 214, 24, 38, '#ecb06e'], [80, 215, 28, 48, '#c95745'], [108, 214, 22, 36, '#f0c78c'], [130, 215, 30, 44, '#dd8658'], [160, 214, 24, 50, '#b84a4a'], [184, 215, 28, 38, '#ecb06e'], [212, 214, 26, 46, '#d9774f'], [238, 216, 36, 40, '#c95745']] as const).map(([x, y, w, h, c]) => <g key={x}><path d={`M${x} ${y}V${y - h}H${x + w}V${y}Z`} fill={c} /><path d={`M${x} ${y - h}L${x + w * 0.5} ${y - h - 7}L${x + w} ${y - h}Z`} fill={P.brick} /><path d={[0.18, 0.44, 0.7].flatMap(k => [0.18, 0.44, 0.7].map(j => `M${n(x + w * k)} ${n(y - h + h * j)}h4v6h-4Z`)).join('')} fill={x % 3 ? P.night : P.sun} /></g>)}
    <path d="M26 214H274V221H26Z" fill={P.cream} /><path d="M26 221H274V252H26Z" fill={P.sea} /><path d="M40 230H76M96 236H150M170 229H214M226 240H262M60 244H92" stroke="#f0a06c" strokeWidth="2.600" />
    <path d="M26 206Q88 186 150 206Q212 186 274 206" fill="none" stroke={P.ink} strokeWidth="3" /><path d={Array.from({ length: 13 }, (_, i) => `M${34 + i * 19} 214V${n(206 - Math.abs(Math.sin((i * 19 + 8) / 124 * Math.PI)) * 9)}`).join('')} stroke={P.ink} strokeWidth="1.200" />
    {/* the window: its frame, its half curtain on a brass rail */}
    <path d="M14 0H26V262H14ZM274 0H286V262H274ZM14 252H286V264H14Z" fill="#3a1830" />
    <path d="M22 170H278" stroke={P.sun} strokeWidth="3.600" /><path d="M24 172Q58 182 62 252H24ZM276 172Q242 182 238 252H276Z" fill={P.white} /><path d="M34 176Q46 200 46 252M266 176Q254 200 254 252" stroke={P.stone} strokeWidth="2.600" fill="none" /><path d="M24 240h36l1 6h-37ZM276 240h-36l-1 6h37Z" fill={P.red} />
    {/* the table */}
    <path d="M-10 286L30 262H270L310 286V400H-10Z" fill={P.white} />
    <path d={Array.from({ length: 11 }, (_, i) => { const a = 30 + i * 24, b = 30 + (i + 0.5) * 24, x = (k: number) => 150 + (k - 150) * 1.75; return i < 10 ? `M${a} 262H${b}L${n(x(b))} 400H${n(x(a))}Z` : ''; }).join('')} fill={P.red} /><path d="M12 273H288L300 282H0ZM-20 296H320V312H-20ZM-20 330H320V352H-20ZM-20 374H320V400H-20Z" fill={P.red} opacity=".62" />
    <g transform="translate(0 -18)"><ellipse cx="146" cy="330" rx="76" ry="29" fill={mix(P.stone, P.brick, 0.3)} /><ellipse cx="146" cy="325" rx="76" ry="29" fill={P.white} /><ellipse cx="146" cy="325" rx="54" ry="19" fill={P.ice} />
    <path d="M104 328Q104 312 128 311L170 313Q192 316 188 330Q176 342 142 341Q108 342 104 328Z" fill={P.orange} /><path d="M112 322Q116 312 134 312L162 314Q180 316 178 325Q160 334 138 332Q112 334 112 322Z" fill={P.cream} /><path d="M124 319Q144 314 168 321" stroke={P.sand} strokeWidth="3" fill="none" strokeLinecap="round" /><path d="M176 312q8 -10 16 -8q-2 9 -12 12Z" fill={P.leaf} /></g>
    {/* the pot of wine, a glass, the bread */}
    <path d="M238 222H258V246Q272 258 272 284V306Q272 312 266 312H230Q224 312 224 306V284Q224 258 238 246Z" fill={P.ice} /><path d="M224.500 276Q248 270 271.500 276L272 306Q272 312 266 312H230Q224 312 224 306Z" fill="#8c1f3a" /><path d="M238 222H243V247Q232 262 232 286V312H230Q224 312 224 306V284Q224 258 238 246Z" fill={P.white} opacity=".6" />
    <path d="M36 246H70Q74 280 54 286V304Q66 305 68 309H38Q40 305 51 304V286Q32 280 36 246Z" fill={P.ice} /><path d="M37 260H69.500Q70 280 53 285Q35 280 37 260Z" fill="#8c1f3a" /><path d="M36 246H42Q40 276 53 286Q32 280 36 246Z" fill={P.white} opacity=".7" />
    <g transform="translate(246 334) rotate(-16)"><path d="M-40 6Q-42 -8 -24 -10H26Q44 -8 42 6Q38 14 0 14T-40 6Z" fill={P.wood} /><path d="M-40 4Q-40 -8 -24 -10H26Q38 -9 40 0Q0 -4 -40 4Z" fill={P.sand} /><path d="M-22 -9l6 9M-4 -10l6 9M14 -10l6 9" stroke={P.cream} strokeWidth="4" strokeLinecap="round" /></g>
    <path d="M52 312V300h2v12h3V300h2v12h3V300h2v16l-4 5v42h-4v-42l-4 -5Z" fill={P.slate} transform="rotate(8 56 330)" />
  </svg>
);
