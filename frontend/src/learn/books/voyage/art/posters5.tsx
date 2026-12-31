// The posters of Luxembourg and of Québec.
import { dark, n, P } from './ink';
import { Cloud, House, Name, PanamaHat } from './kit';
import { Person } from './people';

const rain = (n0: number, w: number, h: number, seed: number) => Array.from({ length: n0 }, (_, i) => { const x = (i * 73 + seed) % w, y = (i * 47 + seed * 3) % h; return `M${x} ${y}l-6 16`; }).join('');
/** The high bridge, the old town, the rain of January, and a hat that has gone. */
export const Luxembourg = () => (
  <svg viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <path d="M0 0H300V400H0Z" fill="#1b2f52" /><path d="M0 0H300V150H0Z" fill="#24406b" /><circle cx="236" cy="128" r="70" fill="#2f5180" /><circle cx="236" cy="128" r="44" fill="#3d6596" /><circle cx="236" cy="128" r="22" fill="#fdf0c8" />
    <Name x={16} w={268} y={108} size={48} fill={P.sun}>LUXEMBOURG</Name>
    {/* the upper town on its rock */}
    <path d="M-10 262V206H20V200H62V206H106V198H150L166 262Z" fill="#101f3b" /><path d="M8 206V178H16V166L22 148L28 166V178H40V166L46 148L52 166V178H60V206ZM76 204V184L88 172L100 184V204ZM112 200V176H122V160L128 140L134 160V176H144V200Z" fill="#101f3b" /><path d="M20 184h5v8h-5ZM44 184h5v8h-5ZM84 190h7v9h-7ZM124 182h7v9h-7ZM30 188h7v12h-7Z" fill={P.sun} />
    <path d="M-10 262Q60 240 166 254L176 300H-10Z" fill="#2c4a43" /><path d="M-10 280Q70 262 180 278V310H-10Z" fill="#1d3a37" />
    {/* the viaduct */}
    <path d="M108 214H310V228H108Z" fill="#c98a5c" /><path d="M108 210H310V215H108Z" fill="#e6ad78" />{[0, 1, 2, 3].map(i => { const x = 120 + i * 50; return <path key={i} d={`M${x} 228H${x + 50}V330H${x + 41}V262A16 18 0 0 0 ${x + 9} 262V330H${x}Z`} fill="#c98a5c" />; })}{[0, 1, 2, 3].map(i => <path key={i} d={`M${120 + i * 50} 228H${127 + i * 50}V330H${120 + i * 50}ZM${161 + i * 50} 262V330H${165 + i * 50}V250Z`} fill="#96603f" />)}
    {/* a train on it */}
    <path d="M176 194Q176 190 180 190H284Q296 192 300 210H176Z" fill={P.red} /><path d="M176 202H298L300 206H176Z" fill={P.white} /><path d={[184, 200, 216, 232, 248, 264].map(x => `M${x} 194h11v7h-11Z`).join('')} fill={P.sun} /><path d="M281 194h6q5 2 7 7h-13Z" fill={P.ice} />
    {/* the houses down by the river */}
    <path d="M0 330H300V400H0Z" fill="#0f2038" />{([[2, 334, 34, 40, '#e9b36b'], [38, 332, 28, 30, '#d98a5f'], [70, 334, 36, 46, '#f0cf94'], [110, 332, 26, 32, '#c9685a'], [196, 334, 34, 38, '#e9b36b'], [234, 332, 28, 30, '#f0cf94'], [266, 334, 36, 44, '#d98a5f']] as const).map(([x, y, w, h, c]) => <g key={x}><House x={x} y={y} w={w} h={h} c={c} roof="#33405c" /><path d={[0.18, 0.58].flatMap(k => [0.22, 0.6].map(j => `M${n(x + w * k)} ${n(y - h + h * j)}h${n(w * 0.22)}v${n(h * 0.2)}h${n(-w * 0.22)}Z`)).join('')} fill="#fff3c4" /></g>)}
    <path d="M0 334H300V400H0Z" fill="#23476b" /><path d="M10 342H60M84 348H118M200 342H244M262 350H296M20 360H44M210 362H240" stroke={P.sun} strokeWidth="3" opacity=".7" />
    {/* the footbridge */}
    <g transform="translate(0 -26)"><path d="M60 372Q150 338 250 372V400H60Z" fill="#6d5a5e" /><path d="M56 370Q150 334 254 370" stroke="#a58d85" strokeWidth="6" fill="none" /><path d={Array.from({ length: 13 }, (_, i) => { const x = 66 + i * 14.500, y = 353 + ((x - 153) / 98) ** 2 * 17; return `M${n(x)} ${n(y)}v-13`; }).join('')} stroke="#a58d85" strokeWidth="2.200" /><path d="M58 357Q150 321 252 357" stroke="#a58d85" strokeWidth="3" fill="none" />
    <g transform="translate(142 354) scale(.5)"><Person who="maya" legs="run" arm={[60, 120]} far={[-40, 20]} /></g><g transform="translate(176 354) scale(.5)"><Person who="joseph" legs="stand" mood="oh" hat={null} arm={[140, 165]} far={[120, 150]} look={{ scarf: P.red }} /></g>
    <g transform="rotate(-24 246 262)"><PanamaHat x={236} y={264} s={0.8} /></g><path d="M196 300q14 -18 30 -22M194 286q10 -14 22 -18" stroke="#fff" strokeWidth="2" fill="none" strokeDasharray="4 4" /></g>
    <path d={rain(44, 300, 400, 11)} stroke="#a9c4dc" strokeWidth="1.600" opacity=".55" />
  </svg>
);

const Pine = ({ x, y, s }: { x: number; y: number; s: number }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-2.500 0H2.500V10H-2.500Z" fill={P.woodD} /><path d="M-20 2L0 -26L20 2ZM-16 -14L0 -40L16 -14ZM-11 -30L0 -52L11 -30Z" fill="#285a5a" /><path d="M-20 2L-12 -9Q-4 -2 4 -8Q10 -3 13 -8L20 2ZM-11 -30L0 -52L11 -30Q4 -34 0 -30Q-5 -35 -11 -30ZM-16 -14L-9 -25Q-2 -19 3 -24Q7 -20 9 -25L16 -14Z" fill="#f4fafb" opacity=".9" /></g>;
/** The steep stairs of the lower town, after the snow. */
export const Quebec = () => (
  <svg viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <path d="M0 0H300V400H0Z" fill="#f3b8b0" /><path d="M0 0H300V84H0Z" fill="#8fb4d8" /><path d="M0 84H300V128H0Z" fill="#c4b9d6" /><circle cx="60" cy="146" r="24" fill="#fff0dc" />
    <Name x={26} w={248} y={118} size={53} fill={P.white}>QUÉBEC</Name>
    {/* the great hotel on its cliff */}
    <path d="M132 214V176H142V160H156V176H166V150L172 140V126L186 96L200 126V140L206 150V176H218V160H232V176H246V166L254 150L262 166V214Z" fill="#a4573f" /><path d="M172 140V126L186 96L200 126V140L206 150H166ZM139 162L149 142L159 162ZM215 162L225 142L235 162ZM244 168L254 146L264 168ZM130 178H170V170L162 170H140L130 176ZM206 178H248V170H206Z" fill="#3e7f77" /><path d="M186 96L200 126V140L206 150H190Z" fill="#2c625d" /><path d={[140, 150, 160, 172, 182, 192, 210, 222, 234, 246].flatMap(x => [184, 196].map(y => `M${x} ${y}h4v7h-4Z`)).join('') + 'M178 156h4v8h-4ZM190 156h4v8h-4ZM184 130h4v7h-4Z'} fill="#fbd98a" /><path d="M176 122Q186 112 196 122L186 100ZM142 158Q149 152 156 158L149 145ZM218 158Q225 152 232 158L225 145Z" fill="#fff" opacity=".85" />
    <path d="M100 240Q120 208 160 210H310V270H100Z" fill="#6f7f92" /><path d="M100 240Q120 208 160 210H310V218Q280 226 250 219T190 222T130 232Q112 236 100 240Z" fill="#fff" /><Pine x={286} y={214} s={0.6} /><Pine x={118} y={236} s={0.5} />
    {/* the two rows of houses */}
    <path d="M-10 190L52 214L104 246V330H-10Z" fill="#c9503c" /><path d="M-10 172L58 206L112 242L104 248L52 218L-10 196Z" fill="#fff" /><path d="M64 214V204H72V218Z" fill="#7a3a34" /><path d="M8 224h18v26h-18ZM38 236h15v24h-15ZM66 248h12v21h-12ZM88 258h9v17h-9Z" fill="#fbd98a" /><path d="M8 224h18v26h-18ZM38 236h15v24h-15ZM66 248h12v21h-12ZM88 258h9v17h-9Z M17 224v26M45.500 236v24M72 248v21M8 237h18M38 248h15M66 258h12" fill="none" stroke="#fff" strokeWidth="2.400" /><path d="M6 250h22v4H6ZM36 260h19v4h-19ZM64 269h16v4h-16Z" fill="#fff" />
    <path d="M310 186L246 214L204 246V330H310Z" fill="#e2a24c" /><path d="M310 166L240 204L196 240L204 248L246 220L310 194Z" fill="#fff" /><path d="M274 222h18v26h-18ZM246 236h15v24h-15ZM222 248h12v21h-12ZM208 260h8v15h-8Z" fill="#7fb1cf" /><path d="M274 222h18v26h-18ZM246 236h15v24h-15ZM222 248h12v21h-12ZM208 260h8v15h-8ZM283 222v26M253.500 236v24M228 248v21M274 235h18M246 248h15M222 258h12" fill="none" stroke="#fff" strokeWidth="2.400" /><path d="M272 248h22v4h-22ZM244 260h19v4h-19ZM220 269h16v4h-16Z" fill="#fff" />
    {/* a shop sign, the lamp */}
    <path d="M92 284H112" stroke={P.ink} strokeWidth="2.400" /><path d="M98 285H116V301H98Z" fill={P.sea} /><path d="M107 288l2 4h4l-3 3l1 4l-4 -2l-4 2l1 -4l-3 -3h4Z" fill="#fff" /><path d="M212 320V276" stroke={P.ink} strokeWidth="3" /><path d="M207 276L209 264H215L217 276Z" fill="#fff3c4" /><path d="M206 264L212 257L218 264Z" fill={P.ink} /><circle cx="212" cy="270" r="16" fill="#fff3c4" opacity=".35" />
    {/* the stairs */}
    <path d="M-10 330L98 268H206L310 330V400H-10Z" fill="#dce8ef" />{Array.from({ length: 11 }, (_, i) => { const t = i / 10, y = 268 + t * t * 116, a = 118 - t * 78, b = 186 + t * 78, h = 4 + t * 9; return <g key={i}><path d={`M${n(a)} ${n(y)}H${n(b)}V${n(y + h * 0.62)}H${n(a)}Z`} fill="#fff" /><path d={`M${n(a)} ${n(y + h * 0.62)}H${n(b)}V${n(y + h * 1.24)}H${n(a)}Z`} fill="#8b7a86" /></g>; })}
    <path d="M118 256L36 372M186 256L268 372" stroke={P.ink} strokeWidth="4" /><path d="M116 258V270M100 281V297M80 309V329M56 343V371M188 258V270M204 281V297M224 309V329M248 343V371" stroke={P.ink} strokeWidth="3" />
    {/* Joseph has sat down without wanting to */}
    <g transform="translate(150 358) scale(.56) rotate(-10)"><Person who="joseph" legs="sit" mood="oh" hat="tuque" look={{ hatInk: P.red, scarf: P.sun }} arm={[-50, -20]} far={[110, 140]} /></g><g transform="translate(112 318) scale(.46)"><Person who="maya" legs="walk" mood="oh" hat="tuque" look={{ hatInk: P.lagoon, scarf: P.white }} arm={[40, 60]} far={[60, 90]} /></g>
    {Array.from({ length: 38 }, (_, i) => <circle key={i} cx={(i * 71 + 13) % 300} cy={(i * 43 + 29) % 330} r={1.300 + (i % 3) * 0.5} fill="#fff" />)}<path d={`M0 392Q60 376 120 390T300 386V400H0Z`} fill={dark('#ffffff', 0.04)} /><Cloud x={250} y={60} s={0.4} />
  </svg>
);
