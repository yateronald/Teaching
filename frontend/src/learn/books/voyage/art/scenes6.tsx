// A little restaurant in Lyon, the evening of a Tuesday.
import { dark, P } from './ink';
import { Person } from './people';

/** 300 by 250. */
export const Bouchon = () => (
  <svg viewBox="0 0 300 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <path d="M0 0H300V250H0Z" fill="#e9b77d" /><path d="M0 0H300V16H0Z" fill="#d79f63" />
    {/* the window and its half curtain */}
    <path d="M8 26H80V128H8Z" fill={P.woodD} /><path d="M14 32H74V122H14Z" fill="#4b5f8c" /><path d="M14 98L30 82L44 92L60 74L74 88V122H14Z" fill="#33456f" /><path d="M22 106h4v6h-4ZM38 104h4v6h-4ZM54 98h4v6h-4ZM64 106h4v6h-4Z" fill={P.sun} /><path d="M42 32H46V122H42Z" fill={P.woodD} /><path d="M12 82H76" stroke={P.sun} strokeWidth="2.600" /><path d="M14 83H74V122H14Z" fill={P.white} /><path d="M20 83V122M32 83V122M44 83V122M56 83V122M68 83V122" stroke={P.red} strokeWidth="4" /><path d="M14 92H74M14 104H74M14 116H74" stroke={P.red} strokeWidth="4" opacity=".45" />
    {/* the slate, the shelf */}
    <path d="M196 24H290V92H196Z" fill={P.wood} /><path d="M201 29H285V87H201Z" fill="#24332f" /><text x="243" y="44" textAnchor="middle" fontSize="11" className="vy-poster" fill={P.sun}>LE MENU</text><path d="M210 54H252M210 63H244M210 72H256" stroke={P.white} strokeWidth="2.600" strokeLinecap="round" /><path d="M268 54h8M268 63h8M268 72h8" stroke={P.white} strokeWidth="2.600" strokeLinecap="round" /><path d="M210 80H276" stroke={P.rose} strokeWidth="2.600" strokeLinecap="round" />
    <path d="M94 52H184V57H94Z" fill={P.woodD} />{[[98, P.green, 24], [108, P.plum, 28], [118, P.green, 24], [156, P.plum, 26], [166, P.green, 28]].map(([x, c, h]) => <path key={x as number} d={`M${x} 52V${52 - +h + 9}Q${x} ${52 - +h + 6} ${+x + 2} ${52 - +h + 5}V${52 - +h}H${+x + 5}V${52 - +h + 5}Q${+x + 7} ${52 - +h + 6} ${+x + 7} ${52 - +h + 9}V52Z`} fill={c as string} />)}<path d="M130 40H150V52H130Z" fill={P.red} /><path d="M132 34H148V40H132Z" fill={P.cream} />
    <path d="M0 146H300V250H0Z" fill="#8a4a32" /><path d="M0 140H300V148H0Z" fill="#6e3827" /><path d={Array.from({ length: 10 }, (_, i) => `M${i * 32 + 6} 154H${i * 32 + 32}V206H${i * 32 + 6}Z`).join('')} fill="#7b402b" /><path d="M0 212H300V250H0Z" fill="#5a3a3c" />
    {/* the lamp */}
    <path d="M125 0H128V60H125Z" fill={P.ink} /><path d="M108 78Q108 60 126.500 60T145 78Z" fill={P.red} /><path d="M108 78H145L176 168H78Z" fill={P.sun} opacity=".2" /><circle cx="126.500" cy="79" r="5" fill="#fff3c4" />
    {/* the chairs, Joseph and Maya */}
    <path d="M18 146H26V250H18ZM18 196H64V203H18Z" fill={P.woodD} /><path d="M56 203H63V250H56Z" fill={P.woodD} /><path d="M208 146H216V250H208ZM172 196H216V203H172ZM172 203H179V250H172Z" fill={P.woodD} />
    <g transform="translate(42 242) scale(1.06)"><Person who="joseph" legs="sit" mood="oh" hat={null} arm={[28, 96]} far={[34, 70]} hold={<g transform="translate(6 -3)"><path d="M-8 -26H18V9H-8Z" fill={P.plum} /><path d="M-8 -26H-4V9H-8Z" fill={dark(P.plum)} /><path d="M0 -17H13M0 -11H13M0 -5H9" stroke={P.sun} strokeWidth="1.800" /></g>} /></g>
    <g transform="translate(192 242) scale(1.06)"><Person who="maya" legs="sit" flip mood="talk" arm={[34, 76]} far={[20, 70]} /></g>
    {/* the table */}
    <path d="M70 176H166L172 214H64Z" fill={P.white} /><path d={[78, 94, 110, 126, 142, 158].map(x => { const k = (v: number) => 118 + (v - 118) * 1.13; return `M${x} 176H${x + 6}L${k(x + 6).toFixed(1)} 214H${k(x).toFixed(1)}Z`; }).join('')} fill={P.red} /><path d="M69 184H168V190H68ZM67 200H170V206H66Z" fill={P.red} opacity=".55" /><path d="M112 214H124V250H112Z" fill={P.woodD} /><path d="M98 246H138V250H98Z" fill={P.woodD} />
    <ellipse cx="92" cy="180" rx="14" ry="4.500" fill={P.stone} /><ellipse cx="92" cy="178.500" rx="14" ry="4.500" fill="#fff" /><ellipse cx="142" cy="180" rx="14" ry="4.500" fill={P.stone} /><ellipse cx="142" cy="178.500" rx="14" ry="4.500" fill="#fff" />
    <path d="M112 150H122V158Q128 163 128 172V180H106V172Q106 163 112 158Z" fill={P.ice} /><path d="M106.500 168H127.500V180H106Z" fill={P.lagoon} /><path d="M130 160H139L138 170Q134.500 173 131 170Z" fill={P.ice} /><path d="M134 170H135.500V179H134ZM131 179H138.500V180.500H131Z" fill={P.ice} />
    <path d="M100 172Q104 164 116 168L112 178Q102 180 100 172Z" fill={P.wood} />
    {/* the waiter */}
    <g transform="translate(258 254) scale(1.2)"><Person who="serveur" flip mood="smile" arm={[30, 118]} far={[62, 168]} hold={<g transform="rotate(-10)"><path d="M-3 -9H9V6H-3Z" fill={P.white} /><path d="M0 -5H6M0 -2H6" stroke={P.slate} strokeWidth="1.200" /></g>} other={<g><path d="M-22 -4H22L18 0H-18Z" fill={P.slate} /><path d="M-14 -4Q-13 -15 0 -15T14 -4Z" fill={P.stone} /><circle cy="-17" r="2.400" fill={P.slate} /></g>} /></g>
  </svg>
);
