// A courtyard in Dakar, one big dish for everybody, and the tea that is being poured.
import { dark, P } from './ink';
import { Person } from './people';
import { MEMORY } from './things12';
import { SOUK } from './things7';

const Stool = ({ x, y, c }: { x: number; y: number; c: string }) => <><path d={`M${x - 20} ${y}H${x + 20}V${y + 8}H${x - 20}Z`} fill={c} /><path d={`M${x - 16} ${y + 8}L${x - 20} ${y + 48}M${x + 16} ${y + 8}L${x + 20} ${y + 48}`} stroke={P.woodD} strokeWidth="4" /></>;
/** 300 by 250. */
export const Cour = () => (
  <svg viewBox="0 0 300 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <path d="M0 0H300V250H0Z" fill="#9bd3dc" /><path d="M0 34H300V176H0Z" fill="#efb19a" /><path d="M0 34H300V41H0Z" fill="#fff4e4" /><path d="M0 150H300V178H0Z" fill="#d98a78" /><path d="M0 176H300V250H0Z" fill="#ecca90" /><path d="M0 176H300V181H0Z" fill="#cfa468" />
    {/* the door, the window */}
    <path d="M18 78H60V176H18Z" fill={P.sea} /><path d="M18 78H39V176H18Z" fill={dark(P.sea, 0.16)} /><path d="M24 88H34V120H24ZM44 88H54V120H44ZM24 128H34V166H24ZM44 128H54V166H44Z" fill={dark(P.sea, 0.3)} /><path d="M14 72H64V79H14Z" fill="#fff4e4" />
    <g transform="translate(-38 -6)"><path d="M118 66H166V104H118Z" fill="#fff4e4" /><path d="M122 70H162V100H122Z" fill={P.navy} /><path d="M130 70V100M138 70V100M146 70V100M154 70V100M122 85H162" stroke="#fff4e4" strokeWidth="2" /></g>
    {/* the tree over the wall */}
    <path d="M250 176Q246 110 258 40L270 40Q264 116 272 176Z" fill={P.woodD} /><path d="M206 40Q196 14 226 12Q230 -10 262 -4Q296 -12 304 16V58Q286 70 270 58Q250 72 236 58Q214 62 206 40Z" fill={P.green} /><path d="M206 40Q196 14 226 12Q222 34 240 40Q234 54 236 58Q214 62 206 40Z" fill={dark(P.green)} />{[[226, 36], [250, 22], [276, 40], [262, 58], [292, 24]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="5" fill={P.orange} />)}
    {/* the sheep */}
    <g transform="translate(18 176) scale(-1 1)"><path d="M-22 -18Q-26 -40 -4 -40Q18 -42 20 -26V-10Q8 -2 -14 -6Z" fill={P.white} /><path d="M-14 -8V10M-6 -6V10M8 -6V10M15 -8V10" stroke={P.ink} strokeWidth="4" /><path d="M-24 -46Q-34 -44 -36 -32Q-32 -26 -24 -28L-17 -36Z" fill={P.ink} /><circle cx="-28" cy="-38" r="1.600" fill={P.white} /><path d="M-20 -44Q-12 -46 -12 -39" stroke={P.ink} strokeWidth="4" fill="none" strokeLinecap="round" /></g>
    {/* the mat */}
    <path d="M62 196H246L270 250H36Z" fill={P.red} /><path d="M80 196H98L82 250H58ZM126 196H144L138 250H114ZM170 196H188L196 250H172ZM214 196H232L252 250H228Z" fill={P.sun} /><path d="M56 209H252M49 226H260" stroke={P.white} strokeWidth="2.400" />
    {/* standing: the tea */}
    <g transform="translate(212 218) scale(.98)"><Person who="moussa" flip arm={[14, 60]} far={[104, 142]} mood="smile" other={<g transform="scale(.6) rotate(24)">{SOUK.theiere}</g>} /></g>
    {/* the ones who sit */}
    <Stool x={118} y={176} c={P.orange} /><g transform="translate(116 224) scale(.94)"><Person who="maya" legs="sit" arm={[14, 60]} far={[20, 66]} mood="smile" /></g>
    <Stool x={68} y={186} c={P.lagoon} /><g transform="translate(68 234) scale(.98)"><Person who="joseph" legs="sit" arm={[50, 92]} far={[40, 70]} mood="smile" /></g>
    <Stool x={250} y={190} c={P.violet} /><g transform="translate(252 240) scale(1)"><Person who="mame" legs="sit" flip arm={[46, 84]} far={[40, 76]} mood="talk" /></g>
    {/* the glasses, and the tea from high up */}
    <path d="M140 176H178V181H140Z" fill={P.stone} /><path d="M144 181L140 206M174 181L178 206" stroke={P.woodD} strokeWidth="3" /><path d="M147 162H156L155 176H148ZM163 162H172L171 176H164Z" fill={P.ice} /><path d="M147.500 168H155.500L155 176H148ZM163.500 169H171.500L171 176H164Z" fill={P.brick} /><path d="M147.200 164.500H155.800V168.500H147.200ZM163.200 165.500H171.800V169.500H163.200Z" fill={P.cream} /><path d="M150.500 72Q152.500 110 151.500 165" stroke={P.brick} strokeWidth="2" fill="none" />
    {/* the dish */}
    <path d="M112 205Q152 194 192 205L186 216Q152 224 118 216Z" fill={dark(P.red, 0.3)} opacity=".5" />
    <ellipse cx="152" cy="206" rx="43" ry="16" fill={P.slate} /><ellipse cx="152" cy="203" rx="43" ry="15" fill={P.white} /><ellipse cx="152" cy="201" rx="35" ry="10.500" fill={P.orange} /><path d="M130 199Q146 190 164 199L174 194V206L164 202Q146 208 130 199Z" fill={P.sea} /><path d="M124 204q6 -4 10 0t-8 3ZM168 206q8 -3 11 0t-9 2Z" fill={P.leaf} /><circle cx="152" cy="208" r="3.400" fill={P.sun} /><circle cx="144" cy="194" r="3" fill={P.violet} />
  </svg>
);
/** The last evening: a table by the lagoon, a card to write, and a letterbox. */
export const Rivage = () => (
  <svg viewBox="0 0 300 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <path d="M0 0H300V250H0Z" fill="#f6b985" /><path d="M0 0H300V48H0Z" fill="#b77aa8" /><path d="M0 46H300V84H0Z" fill="#e99586" /><circle cx="118" cy="104" r="19" fill="#ffe9b4" />
    <path d="M20 118L40 100L52 104L68 76L76 84L86 66L96 80L104 76L118 100L132 94L148 110L170 118Z" fill="#6a4f86" /><path d="M86 66L96 80L104 76L118 100L132 94L148 110L170 118H104L94 96Z" fill="#523e72" />
    <path d="M0 116H300V178H0Z" fill="#4fb3b5" /><path d="M0 116H300V124H0Z" fill="#f3c489" /><path d="M0 150Q80 144 160 152T300 148V180H0Z" fill="#2f8fa3" /><path d="M96 130H142M104 138H134M20 142H52M196 140H232" stroke="#ffe9b4" strokeWidth="2.600" />
    <g transform="translate(44 134) scale(.62)">{MEMORY.vaa}</g><path d="M0 172Q90 162 180 172T300 168V250H0Z" fill="#f2dcae" /><path d="M0 172Q90 162 180 172T300 168V174Q230 180 160 178T0 180Z" fill="#fff6e2" />
    {/* the food truck */}
    <path d="M200 88H300V168H200Z" fill={P.lagoon} /><path d="M200 146H300V168H200Z" fill={dark(P.lagoon)} /><path d="M210 100H300V130H210Z" fill="#fff0c8" /><path d="M204 84H300V102H204Z" fill={P.white} /><path d="M204 84H220V102H204ZM236 84H252V102H236ZM268 84H284V102H268Z" fill={P.red} /><path d="M204 102a8 6 0 0 0 16 0ZM236 102a8 6 0 0 0 16 0ZM268 102a8 6 0 0 0 16 0Z" fill={P.red} /><path d="M220 102a8 6 0 0 0 16 0ZM252 102a8 6 0 0 0 16 0ZM284 102a8 6 0 0 0 16 0Z" fill={P.white} /><path d="M206 130H300V136H206Z" fill={P.wood} /><circle cx="228" cy="170" r="11" fill={P.ink} /><circle cx="228" cy="170" r="5" fill={P.stone} /><path d="M282 116h12v14h-12ZM270 120h8v10h-8Z" fill={P.orange} />
    <path d="M200 60Q240 78 300 58" stroke={P.ink} strokeWidth="1.400" fill="none" />{[[214, 65.500], [234, 70.500], [254, 71], [274, 67.500], [292, 61.500]].map(([x, y], i) => <circle key={x} cx={x} cy={y + 4} r="4" fill={[P.sun, P.red, P.white, P.sun, P.red][i]} />)}
    {/* the letterbox */}
    <path d="M12 166H20V216H12Z" fill={P.slate} /><path d="M0 128Q0 116 12 116H22Q34 116 34 128V168H0Z" fill={P.sun} /><path d="M0 128Q0 116 8 116Q16 120 16 130V168H0Z" fill={dark(P.sun, 0.18)} /><path d="M9 132H28V137H9Z" fill={P.ink} /><path d="M13 146H25V156H13ZM13 146L19 151L25 146" fill={P.white} stroke={P.navy} strokeWidth="1.400" />
    {/* hina, joseph who writes, maya with her photographs */}
    <g transform="translate(248 250) scale(1.08)"><Person who="hina" flip arm={[20, 60]} far={[10, 40]} mood="smile" hold={<g transform="translate(6 0)"><path d="M-22 -3H22V2H-22Z" fill={P.wood} /><path d="M-15 -20H-3L-5 -3H-13Z" fill={P.sun} /><path d="M4 -20H16L14 -3H6Z" fill={P.sun} /><path d="M-10 -20L-6 -30M9 -20L13 -30" stroke={P.red} strokeWidth="2.400" /></g>} /></g>
    <path d="M70 196H98V203H70Z" fill={P.red} /><path d="M74 203L70 250M94 203L98 250" stroke={P.woodD} strokeWidth="4" /><g transform="translate(84 246) scale(1.04)"><Person who="joseph" legs="sit" arm={[34, 96]} far={[30, 70]} mood="smile" look={{ scarf: undefined }} hold={<path d="M-1 1L9 -16L12 -14L2 3Z" fill={P.sea} />} /><g transform="translate(3 -80)">{[-14, -8, -2, 4, 10, 15].map((x, i) => <circle key={x} cx={x} cy={[-8, -1, 3, 3, -1, -8][i]} r="4" fill={i % 2 ? P.white : P.rose} />)}</g></g>
    <path d="M94 186H200V194H94Z" fill={P.wood} /><path d="M104 194L100 250M190 194L194 250" stroke={P.woodD} strokeWidth="5" />
    <path d="M112 181L142 179L146 186H110Z" fill={P.white} /><path d="M134 181H140V184H134Z" fill={P.red} /><path d="M150 183L172 181L175 186H150Z" fill={P.white} /><path d="M154 183.500L169 182.500L171 185H154Z" fill={P.sea} />
    <g transform="translate(196 254) scale(1.04)"><Person who="maya" flip arm={[34, 100]} far={[10, 30]} mood="talk" hold={<g transform="rotate(8)"><path d="M-3 -20H9V4H-3Z" fill={P.ink} /><path d="M-1 -17H7V1H-1Z" fill={P.lagoon} /></g>} /></g>
  </svg>
);
