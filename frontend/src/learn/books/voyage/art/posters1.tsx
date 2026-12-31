// The posters: Bruxelles, Abidjan, Genève.
import { dark, lit, n, P } from './ink';
import { Case, frond, Gable, Glow, Name, PanamaHat, panes, Plane } from './kit';

/** Bruxelles at sunrise, from a window under the roofs; the suitcase is ready. */
export const Bruxelles = () => (
  <svg viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <path d="M0 0H300V400H0Z" fill={P.navy} />
    <Glow x={206} y={224} r={[176, 136, 100, 66, 30]} inks={['#2b6a8c', '#5b9aa0', P.sun, '#fbd27a', P.white]} />
    <path d="M300 88L216 62.4L217 60Z" fill={P.white} opacity=".9" /><Plane x={210} y={59.6} s={0.15} turn={16} flip />
    <Name y={136} size={50} fill={P.cream}>BRUXELLES</Name>
    {/* the tower of the town hall */}
    <g fill={P.plum}><path d="M84 262V166H112V262Z" /><path d="M80 170L82 146L86 170ZM110 170L114 146L116 170Z" /><path d="M87 168V130H109V168Z" /><path d="M85 134L87 114L90 134ZM106 134L109 114L111 134Z" /><path d="M91 131L97.6 68H98.4L105 131Z" /></g>
    <path d="M91 262V166H112V262ZM98 168V130H109V168ZM98 131V68H98.4L105 131Z" fill={dark(P.plum, 0.4)} />
    <path d="M89 182h5v16h-5ZM101 182h5v16h-5ZM89 210h5v16h-5ZM101 210h5v16h-5ZM92 142h4v14h-4ZM101 142h4v14h-4Z" fill={P.sun} />
    <path d="M0 252L22 236L46 250V230L60 214L74 230V262H0ZM112 262V240L128 222L144 240V262ZM144 262L160 232L178 262ZM236 262V236L252 218L268 236V250L300 240V262Z" fill={P.plum} />
    <Gable x={150} y={330} w={58} h={66} fill={P.brick} rows={3} cols={3} on={[1, 5]} light="#fbd27a" steps={4} step={8} />
    <Gable x={-6} y={330} w={56} h={58} fill={P.red} rows={3} cols={3} on={[2]} light="#fbd27a" steps={4} step={8} />
    <Gable x={50} y={330} w={50} h={42} fill={P.sand} rows={2} cols={3} on={[4]} steps={4} step={7} />
    <Gable x={100} y={330} w={50} h={52} fill={P.orange} rows={2} cols={3} on={[0]} steps={4} step={8} />
    <Gable x={208} y={330} w={48} h={50} fill={P.cream} rows={2} cols={3} on={[5]} steps={4} step={7} />
    <Gable x={256} y={330} w={56} h={70} fill={P.orange} rows={3} cols={3} on={[0, 7]} steps={4} step={8} />
    <path d="M182 256L206 296V330H198V300ZM30 264L50 300V330H44V302Z" fill={P.ink} opacity=".2" />
    {/* the window sill */}
    <path d="M0 322H300V400H0Z" fill={P.ink} /><path d="M0 322H300V334H0Z" fill="#fbd27a" /><path d="M0 334H300V339H0Z" fill={P.orange} />
    <path d="M36 322L-10 400H180L222 322Z" fill="#0b1826" /><path d="M36 334L150 334L128 322H36Z" fill={P.woodD} opacity=".55" />
    <Case x={112} y={326} s={1.42} fill={P.orange}><path d="M-10 -46L14 -52L18 -34L-6 -28Z" fill={P.cream} /><path d="M-6 -42L13 -47M-5 -37L10 -41" stroke={P.navy} strokeWidth="2" /></Case>
    <PanamaHat x={150} y={229} s={1.05} turn={-4} />
    <g transform="translate(214 326)"><path d="M-4 0L10 -88L24 -86L12 0Z" fill={P.white} /><path d="M-4 0L10 -88L15 -87L3 0Z" fill={P.stone} /><ellipse cx="17" cy="-87" rx="7" ry="3" fill={P.ice} transform="rotate(9 17 -87)" /><path d="M2 -39L16 -37L15 -29L1 -31Z" fill={P.red} /></g>
  </svg>
);

const TOWERS: [number, number, number, number][] = [[20, 24, 62, 0], [46, 20, 96, 1], [68, 30, 74, 2], [100, 18, 118, 3], [120, 26, 88, 1], [148, 22, 104, 0], [172, 30, 66, 2], [204, 20, 84, 3], [226, 26, 56, 1], [254, 22, 72, 0]];
/** Abidjan: the towers of the Plateau across the lagoon, a plane coming down in the evening. */
export const Abidjan = () => (
  <svg viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <path d="M0 0H300V400H0Z" fill={P.plum} /><Glow x={78} y={262} r={[290, 226, 168, 116, 72, 40]} inks={['#8c2f45', P.red, P.orange, P.sun, '#fbd27a', P.white]} />
    <path d="M0 268H300V400H0Z" fill="#5b2450" />
    {TOWERS.map(([x, w, h, k]) => <g key={x}><path d={k === 3 ? `M${x} 270V${270 - h + 8}L${x + w * 0.5} ${270 - h - 6}L${x + w} ${270 - h + 8}V270Z` : `M${x} 270V${270 - h}H${x + w}V270Z`} fill={[P.night, '#2a2350', '#3a2250', '#221d44'][k]} /><path d={`M${x} 270V${270 - h + (k === 3 ? 8 : 0)}H${n(x + w * 0.24)}V270Z`} fill={P.orange} opacity=".75" /><path d={panes(x + w * 0.28, 270 - h + 14, w * 0.7, h - 16, 3, Math.floor(h / 11), 2.6, 4, i => (i * 7 + k * 3) % 5 < 2)} fill="#fbd27a" /></g>)}
    <path d="M0 268Q40 260 86 267T190 266T300 268V276H0Z" fill={P.ink} />
    {/* the lagoon, and the light on it */}
    <path d="M0 276H300V400H0Z" fill="#7c2c4d" /><path d="M44 276H116L150 400H-20Z" fill={P.red} /><path d="M60 276H98L106 400H26Z" fill={P.orange} />
    <path d="M150 288h40v3h-40ZM20 286h30v3h-30ZM120 300h50v3h-50Z" fill="#a43f5c" />
    <Name y={338} size={56} fill="#fbd27a">ABIDJAN</Name>
    <g transform="translate(226 292) scale(.62)"><path d="M-56 0Q-30 9 0 9T58 -5Q46 16 14 17H-22Q-44 14 -56 0Z" fill={P.ink} /><path d="M-56 0Q-30 9 0 9T58 -5Q52 3 46 7Q10 14 -30 9Q-48 6 -56 0Z" fill={P.lagoon} /><path d="M-8 9Q-9 -12 -5 -18Q0 -20 3 -14L8 9Z" fill={P.ink} /><circle cx="-2" cy="-23" r="5" fill={P.ink} /><path d="M4 -10L26 22" stroke={P.ink} strokeWidth="2.4" /></g>
    {/* the plane, over our heads */}
    <g transform="translate(196 118) rotate(24)">
      <path d="M-20 -4L-96 34L-92 42L4 18ZM22 -6L74 -62L82 -58L34 18Z" fill={P.ice} /><path d="M-20 -4L-96 34L-94 38L4 8ZM22 -6L74 -62L77 -60L30 8Z" fill={dark(P.ice, 0.35)} />
      <path d="M-52 27q-5 -3 -1 -9l12 -5q6 6 0 11ZM52 -23q-1 -8 5 -9l7 -4q5 6 -1 12Z" fill={P.red} />
      <path d="M-118 -10Q-60 -20 44 -14Q84 -10 92 3Q84 16 44 17Q-60 14 -118 -10Z" fill={P.white} /><path d="M-118 -10Q-50 6 92 3Q84 16 44 17Q-60 14 -118 -10Z" fill={dark(P.ice, 0.28)} />
      <path d="M-104 -9L-128 -48L-112 -48L-68 -14Z" fill={P.sun} /><path d="M-104 -9L-128 -48L-122 -48L-92 -11Z" fill={dark(P.sun, 0.25)} /><path d="M-100 -6L-132 0L-126 5L-84 0Z" fill={P.ice} />
      <path d="M66 -9Q80 -6 85 -1L68 -2Z" fill={P.night} /><path d={Array.from({ length: 17 }, (_, i) => `M${-62 + i * 7} ${n(-9 + i * 0.25)}h3.4v4h-3.4Z`).join('')} fill={P.night} />
    </g>
    <g fill={P.ink}><path d={frond([-10, -14], [52, -10], [92, 40], 34, 14)} /><path d={frond([-14, 0], [34, 34], [40, 128], 36, 15)} /></g><path d={frond([-20, -20], [50, 22], [72, 92], 34, 15)} fill="#2b1433" />
  </svg>
);

/** The train along the lake, between the vineyards and the Alps. */
export const Geneve = () => (
  <svg viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <path d="M0 0H300V400H0Z" fill="#8fc6cf" /><path d="M0 0H300V84Q150 62 0 96Z" fill={P.sea} /><path d="M0 96Q150 62 300 84V120Q150 98 0 132Z" fill="#58a5b4" />
    <Name y={128} size={60} fill={P.white}>GENÈVE</Name>
    {/* the Alps */}
    <path d="M-10 214L34 150L58 172L104 104L132 146L152 128L192 176L226 134L262 178L310 142V230H-10Z" fill={P.white} />
    <path d="M104 104L98 142L112 156L104 182L122 206L140 214H-10L34 150L44 176L58 172ZM152 128L150 160L166 180L160 214H140L132 146ZM226 134L222 166L236 186L230 214H190L192 176ZM310 142L296 172L302 214H262Z" fill="#5d93b0" />
    <path d="M-10 216L30 196L70 208L120 190L176 210L226 194L310 214V240H-10Z" fill={P.navy} />
    {/* the lake */}
    <path d="M0 226H300V400H0Z" fill={P.sea} /><path d="M0 226H300V242Q160 236 0 250Z" fill="#4c9fb2" />
    <path d="M182 230H262V233H182ZM206 240H290V244H206ZM150 250H214V254H150ZM226 262H296V267H226Z" fill={P.ice} />
    <g transform="translate(236 252)"><path d="M0 0V-38L22 -4Z" fill={P.white} /><path d="M-2 0V-30L-14 -4Z" fill={P.sun} /><path d="M-18 0H26L18 7H-12Z" fill={P.red} /></g>
    {/* the vineyards going down in steps */}
    <path d="M0 236Q70 246 122 288T214 400H0Z" fill={P.green} /><path d="M0 236Q70 246 122 288T214 400H176Q140 330 98 300T0 262Z" fill={P.leaf} />
    <path d="M0 278Q60 286 98 318T158 400H132Q108 348 78 326T0 300ZM0 322Q46 330 74 356T108 400H78Q62 372 44 360T0 346Z" fill={P.leaf} />
    <path d="M0 262Q58 270 98 300M0 300Q46 306 78 326T132 400M0 346Q28 348 44 360T78 400" stroke={P.cream} strokeWidth="4" fill="none" />
    <path d={Array.from({ length: 13 }, (_, i) => `M${n(4 + i * 7.4)} ${n(246 + i * i * 0.34)}v11`).join('') + Array.from({ length: 11 }, (_, i) => `M${n(3 + i * 8.4)} ${n(284 + i * i * 0.5)}v13`).join('') + Array.from({ length: 8 }, (_, i) => `M${n(3 + i * 9)} ${n(328 + i * i * 0.8)}v14`).join('')} stroke={P.forest} strokeWidth="3" strokeLinecap="round" />
    <g transform="translate(30 246)"><path d="M0 0V-22L15 -33L30 -22V0Z" fill={P.cream} /><path d="M-4 -20L15 -36L34 -20L30 -17L15 -30L0 -17Z" fill={P.brick} /><path d="M7 -16h5v7h-5ZM18 -16h5v7h-5Z" fill={P.night} /></g>
    {/* the line, and the train that comes round the bend */}
    <path d="M118 262Q178 296 214 338T262 400H336Q300 330 236 292T126 254Z" fill={P.stone} /><path d="M122 260Q190 294 232 340T292 400" stroke={P.woodD} strokeWidth="3" fill="none" />
    <path d="M124 246Q152 252 184 272L190 256Q158 236 128 234Z" fill={P.red} /><path d="M184 272Q214 292 238 322L250 298Q222 268 190 256Z" fill={P.red} /><path d="M128 234Q158 236 190 256Q222 268 250 298L251 292Q222 262 190 250Q160 232 129 231Z" fill={P.white} />
    <path d="M132 238L142 240V247L131 245ZM147 242L157 245V253L146 249ZM162 248L172 252V261L161 255ZM176 254L183 258V267L175 263ZM196 264L206 270V282L195 274ZM210 273L220 280V294L209 285ZM224 284L232 291V307L223 297Z" fill={P.night} />
    <path d="M238 322L250 298Q258 292 274 300Q290 310 292 330L288 372Q286 382 276 380L246 366Q236 360 236 348Z" fill={P.red} /><path d="M250 298Q258 292 274 300Q290 310 292 330L290 350L247 330L246 312Z" fill={P.night} /><path d="M253 304Q260 299 272 306Q284 314 286 330L285 340L251 325Z" fill={P.ice} /><path d="M262 303L266 332M253 304L251 325" stroke={P.night} strokeWidth="2.4" />
    <path d="M238 322L247 330L246 366Q236 360 236 348Z" fill={dark(P.red, 0.3)} /><path d="M246 344L289 362L288 370L246 352Z" fill={P.white} /><circle cx="253" cy="340" r="4" fill={lit(P.sun)} /><circle cx="282" cy="352" r="4" fill={lit(P.sun)} />
  </svg>
);
