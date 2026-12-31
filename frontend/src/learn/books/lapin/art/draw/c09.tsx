// Time.
import { Cat } from '../animals';
import { Bread } from '../food';
import { At, Bg, Dot, Dots, F, Floor, L, O, Rays, S, T, Under } from '../ink';
import { Star } from '../more';
import { CAST, Head, Person } from '../people';
import { Bed, Case, Clock, Pane, Sun } from '../things';

/** A sheet of a calendar. 0 0: the middle of its top. */
export const Calendar = ({ day, on = 'k', w = 60, h = 66, f = 'p', head = 'b' }: { day: string; on?: string; w?: number; h?: number; f?: string; head?: string }) => (
  <g><S d={`M${-w / 2} 0H${w / 2}V${h}H${-w / 2}Z`} f={f} /><S d={`M${-w / 2} 0H${w / 2}V${h * 0.24}H${-w / 2}Z`} f={head} /><L d={`M${-w * 0.25} ${-h * 0.08}V${h * 0.09}M${w * 0.25} ${-h * 0.08}V${h * 0.09}`} w={4} /><text y={h * 0.84} fontSize={h * 0.58} textAnchor="middle" fill={`var(--x${on})`} className="mt-poster">{day}</text></g>
);
export const p81 = () => (
  <>
    <S d="M22 44Q30 30 44 42V196H22Z" f="m" /><S d="M268 112Q280 100 290 112V196H268Z" f="m" /><L d="M32 196V206M280 196V206" w={8} />
    <S d="M42 176H270V196H42Z" f="p" /><S d="M40 176Q26 116 64 108Q112 100 116 132Q120 160 104 176Z" f="p" />
    <Person who="papi" x={132} y={146} r={-82} s={0.9} bust lh={[-20, -6, 1]} rh={[20, -6, -1]} back="lr" mood="sleep" t={0.1} />
    <S d="M100 178Q92 130 122 104Q138 92 160 92Q196 58 236 86Q276 92 274 138Q280 170 268 188Q180 198 104 188Z" f="b" /><L d="M150 112Q184 88 214 104M130 150Q170 128 210 140M226 118Q250 116 256 136M150 176Q196 160 240 170" w={2.8} /><S d="M100 178Q92 130 122 104L138 116Q116 140 122 184Z" f="p" />
    <At x={212} y={80} s={0.5}><Cat f="p" mood="sleep" /></At>
  </>
);
const d81 = () => <><Bg f="al" /><Floor f="a" /><At x={136} y={38} s={0.98}><Clock r={24} h={12} m={0} /></At>{p81()}<text x="58" y="86" fontSize="22" fill="var(--xk)" className="mt-poster">z</text><text x="66" y="62" fontSize="30" fill="var(--xk)" className="mt-poster">Z</text></>;
export const p82 = () => (
  <>
    <At x={84} y={205}><Bed w={196} f="a" /></At>
    <Person who="lin" x={128} y={146} lf={[60, 59, -1]} rf={[34, 59, -1]} lh={[-22, 0, 1]} rh={[24, 2, -1]} mood="angry" t={0.8} wears={{ bot: 'p', top: 'p', shoe: 's1', hc: 'k' }} hat={<L d="M-12 -34l-6 -12M0 -36l2 -14M12 -32l8 -10" w={3} />} />
    <S d="M172 196Q176 172 194 172Q206 176 214 186L250 188Q262 194 256 205H176Q170 204 172 196Z" f="s1" /><L d="M250 190q-6 5 -4 14M240 188v6M230 187v5" w={2.2} />
    <Rays x={214} y={186} r1={34} r2={48} n={5} from={-40} to={70} />
  </>
);
const d82 = () => <><Bg f="bl" /><At x={196} y={24}><Pane w={56} h={62} sky="al" frame="p"><O x={18} y={46} r={12} f="b" w={2.4} o={0} /></Pane></At><Floor f="al" />{p82()}</>;
export const p83 = () => (
  <>
    <Person who="hugo" x={150} y={126} s={1.12} lean={16} lf={[-56, 22, -1]} rf={[54, 40, -1]} toe={[74, -22]} lh={[-50, -34, 1]} rh={[48, -26, -1]} mood="oh" t={1} wears={{ hc: 'k', shoe: 'b' }} hold={<At x={50} y={10} r={-14} s={0.9}><Case f="b" /></At>} />
    <At x={214} y={50} s={0.36} r={8}><Bread f="b" /></At>
    <L d="M70 60H18M58 92H-8M66 128H26M52 160H4" w={3.8} />
  </>
);
const d83 = () => <><Bg f="a" /><At x={268} y={44}><Clock r={26} h={8} m={58} f="p" /></At><Floor f="al" /><Under x={156} y={205} r={56} />{p83()}</>;
/** Somebody stretched from one side to the other. */
const Bridge = () => (
  <g>
    <T d="M190 112Q206 108 232 121" w={17} f="k" /><T d="M188 116Q206 114 230 122" w={17} f="k" /><S d="M226 124H240Q250 122 248 112Q240 108 226 112Z" f="b" />
    <T d="M108 108Q86 104 62 120" w={14} f="p" /><S d="M66 112Q50 110 48 120Q50 128 66 126Z" f="s2" w={2.6} />
    <S d="M102 100Q150 84 198 102L196 124Q150 108 106 122Z" f="p" /><L d="M118 96V118M134 92V113M150 90V112M166 92V113M182 96V118" w={3.4} l="a" />
    <At x={88} y={86} s={0.86} r={-12}><Head look={{ ...CAST.tom }} mood="proud" t={-0.7} /></At>
  </g>
);
const d84 = () => (
  <>
    <Bg f="bl" /><At x={44} y={30} s={0.98}><Calendar day="J" head="b" w={48} h={52} /></At><At x={256} y={30} s={0.98}><Calendar day="S" head="a" w={48} h={52} /></At>
    <S d="M-900 122H74V152Q66 168 76 184V1200H-900Z" f="a" /><S d="M226 122H1200V1200H224V188Q234 170 226 154Z" f="a" /><S d="M76 206Q112 196 150 206T226 204V1200H76Z" f="al" />
    <Bridge /><At x={150} y={90} s={0.54}><Person who="mamie" y={-66} rh={[34, -36, -1]} lf={[-18, 66, 1]} rf={[18, 66, -1]} mood="smile" t={1} wears={{ top: 'a' }} hold={<At x={36} y={8} s={0.9}><Case f="b" /></At>} /></At>
  </>
);
export const p85 = () => (
  <>
    <T d="M206 150L190 200" w={9} f="p" /><T d="M246 150L262 198" w={9} f="p" /><S d="M178 196H196V206H172Q172 198 178 196ZM256 194L274 198Q280 202 278 206H252Z" f="k" o={0} />
    <T d="M182 104Q164 92 158 68" w={9} f="p" /><T d="M270 104Q292 96 292 70" w={9} f="p" /><At x={226} y={102}><Clock r={50} h={10} m={8} f="b" /></At><O x={212} y={92} r={8} f="p" w={2.4} /><O x={242} y={92} r={8} f="p" w={2.4} /><Dot x={209} y={93} r={3} /><Dot x={239} y={93} r={3} /><S d="M218 124a8 9 0 1 0 16 0a8 9 0 1 0 -16 0Z" f="k" o={0} />
    <Person who="marc" x={82} y={140} lf={[-34, 65, 1]} rf={[34, 65, -1]} lh={[-44, -56, 1]} rh={[50, -44, -1]} mood="angry" t={0.9} wears={{ wear: undefined, top: 'p' }} hold={<g transform="translate(50 -46) rotate(6)"><L d="M4 0H92" w={4.4} /><S d="M6 -10V10Q14 0 6 -10Z" f="b" w={2.6} /></g>} />
  </>
);
const d85 = () => <><Bg f="al" /><Floor f="a" /><Under x={82} y={205} r={44} f="p" /><Under x={226} y={205} r={50} f="p" />{p85()}</>;
export const p86 = () => (
  <>
    <Person who="papi" x={98} y={170} lean={-26} lf={[62, 16, -1]} rf={[70, 20, -1]} toe={[-50, -40]} lh={[-34, -56, 1]} rh={[6, -34, -1]} mood="proud" t={0.6} wears={{ top: 'p', bot: 'a' }} hat={<g><S d="M-36 -10Q-26 -14 -22 -20Q-20 -42 0 -42Q20 -42 22 -20Q28 -12 40 -8Q0 -22 -36 -10Z" f="r" /><S d="M-5 -34H7V-20Q1 -16 -5 -20Z" f="b" w={2.2} /></g>} />
    <L d="M44 118L118 190M118 190V206M60 206L92 168" w={6} /><L d="M118 190L170 190" w={6} />
    <S d="M196 206V166H222V206Z" f="r" /><L d="M192 166H226M196 180H222" w={4} /><path d="M196 160Q209 134 222 160" stroke="var(--xk)" strokeWidth="3" />
  </>
);
const d86 = () => (
  <>
    <Bg f="bl" /><At x={246} y={36}><Sun r={14} /></At><S d="M-60 122L10 40L44 82L92 18L146 88L178 56L236 122Z" f="a" /><S d="M68 50L92 18L122 57L108 52L96 62L84 50ZM-8 61L10 40L27 61L12 58Z" f="p" /><S d="M160 122L226 72L330 122Z" f="al" />
    <S d="M-900 122H1200V174H-900Z" f="al" /><L d="M20 138h30M120 134h44M216 142h40M66 152h26M250 156h30" w={3} l="p" /><Floor y={174} f="b" />
    <At x={236} y={136} s={0.6}><S d="M-40 -8H40L28 8H-28Z" f="p" /><L d="M0 -8V-62" w={4} /><S d="M5 -58L32 -14H5Z" f="r" /></At>{p86()}
  </>
);
export const p87 = () => (
  <>
    <At x={176} y={102} s={1.06}><Clock r={92} h={2} m={0} /></At><g className="mt-poster" fill="var(--xk)" fontSize="18" textAnchor="middle"><text x="176" y="26">12</text><text x="262" y="108">3</text><text x="176" y="192">6</text><text x="91" y="108">9</text></g>
    <Person who="ines" x={62} y={139} rh={[46, -76, -1]} lh={[-24, 4, 1]} mood="worry" t={0.8} up={-3} wears={{ top: 'b', bot: 'k' }} hold={<g transform="translate(52 -92) rotate(40)"><T d="M0 14V-10" w={8} f="m" /><O y={-34} r={25} f="al" /><O y={-34} r={19} f="p" w={2.2} /></g>} />
  </>
);
const d87 = () => <><Bg f="b" /><Floor f="al" /><Under x={62} y={205} r={34} />{p87()}</>;
export const p88 = () => (
  <>
    <Person who="zoe" x={108} y={112} lf={[-26, 44, 1]} rf={[28, 36, -1]} toe={[24, -20]} lh={[-38, -84, 1]} rh={[40, -82, -1]} lg="open" rg="open" mood="laugh" t={0.6} wears={{ top: 'a', bot: 'b' }} />
    <L d="M84 176v14M108 180v14M134 174v14" w={3.4} /><At x={46} y={205} s={0.92}><Case f="a" /></At>
    <At x={226} y={42} s={1.12}><Calendar day="1" w={78} h={84} head="b" /></At><S d="M186 160L214 148L222 172L194 184ZM248 176L278 166L284 190L256 200Z" f="p" w={2.4} /><L d="M194 168l14 -5M256 184l14 -5" w={2} />
  </>
);
const d88 = () => <><Bg f="bl" /><Dots d="M108 100m-104 0a104 104 0 1 0 208 0a104 104 0 1 0 -208 0" f="b" r={1.3} g={7} /><Floor f="b" /><Under x={108} y={205} r={30} />{p88()}</>;
const d89 = () => (
  <>
    <Bg f="b" /><Rays x={150} y={104} r1={118} r2={400} n={18} w={7} l="p" />
    <At x={150} y={104} s={2.9}><Head look={{ ...CAST.nora, wrap: 'a' }} mood="smile" t={0.2} on={<><F d="M2 -12H17V3H2Z" f="s3" /><L d="M3 -4q6 -7 13 0M5 -1l-3 3M10 -1v4M15 -1l3 3" w={2.8} /></>} /></At>
    <At x={244} y={56} s={1.2}><Star r={17} f="p" /></At><At x={270} y={92}><Star r={9} f="p" /></At>
  </>
);
const d90 = () => (
  <>
    <Bg f="al" /><Floor f="a" />
    <S d="M112 14H278V190H112Z" f="p" /><S d="M112 14H278V46H112Z" f="b" /><L d="M146 4V24M196 4V24M246 4V24" w={5} />
    <L d="M112 80H278M112 112H278M112 144H278M153 46V190M195 46V190M236 46V190" w={2} l="g" /><L d="M112 14H278V190H112Z" />
    <g className="mt-poster" fill="var(--xk)" fontSize="15" textAnchor="middle"><text x="132" y="69">28</text><text x="174" y="69">29</text><text x="216" y="69">30</text><text x="257" y="69">31</text><text x="132" y="101">32</text><text x="174" y="101">33</text><text x="216" y="101">34</text><text x="257" y="101">35</text></g>
    <text x="196" y="170" fontSize="50" textAnchor="middle" fill="var(--xa)" className="mt-poster">36</text><path d="M148 152Q146 116 196 116Q246 118 244 152Q240 184 194 182Q150 180 148 152Q150 132 172 122" stroke="var(--xr)" strokeWidth="4.4" />
    <Person who="omar" x={56} y={139} rh={[14, -78, 1]} lh={[-26, 2, 1]} rg="flat" mood="oh" t={0.9} up={-1} wears={{ top: 'b' }} />
  </>
);
export const C09 = { 81: d81, 82: d82, 83: d83, 84: d84, 85: d85, 86: d86, 87: d87, 88: d88, 89: d89, 90: d90 };
