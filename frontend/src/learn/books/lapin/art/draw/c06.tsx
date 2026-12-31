// The colours. In this chapter `a` and `b` are the inks of the page itself (lapin.css).
import { Sheep } from '../animals';
import { Cake } from '../food';
import { At, Bg, Dot, Dots, F, Floor, L, O, S, Under } from '../ink';
import { Star } from '../more';
import { CAST, Head, Person } from '../people';
import { Bed, ChairFront, Clock, Cloud, House, Palm, Pane, Tree } from '../things';

const d51 = () => (
  <>
    <Bg f="a" /><Floor f="p" /><At x={214} y={16}><Pane w={62} h={64} sky="k" frame="p"><O x={36} y={26} r={15} f="b" w={2.4} o={0} /></Pane></At><At x={40} y={40}><Clock r={20} h={4} m={10} /></At>
    <At x={136} y={205}><Bed w={236} f="p" wood="al"><Person who="tom" x={76} y={-54} s={0.98} bust lh={[-22, -8, 1]} rh={[24, -8, -1]} t={0.2} wears={{ top: 'al' }} face={<><O x={-8} y={-5} r={8.5} f="p" w={2.4} /><O x={11} y={-5} r={8.5} f="p" w={2.4} /><Dot x={-7} y={-5} r={2.2} /><Dot x={11} y={-5} r={2.2} /><L d="M-14 7q6 4 12 0M5 7q6 4 12 0M-6 17h12" w={2.2} /></>} /></Bed></At>
    <At x={222} y={146} s={0.74} r={-6}><Sheep t={-0.4} /></At><text x="262" y="112" fontSize="22" fill="var(--xp)" className="mt-poster">z z</text>
  </>
);
const d52 = () => (
  <>
    <Bg f="al" /><Floor f="b" /><Under x={172} y={205} r={52} /><At x={108} y={24} s={1.16}><Cloud f="a" /></At><L d="M78 46l-4 12M98 48l-4 12M118 48l-4 12M138 46l-4 12" w={3} />
    <S d="M134 205V128Q134 122 140 122H206Q212 122 212 128V205Z" f="p" /><S d="M146 160H200V196H146Z" f="b" /><Dot x={173} y={168} r={3.4} /><S d="M144 122Q146 92 173 92Q200 92 202 122Z" f="a" /><F d="M156 196Q166 182 176 186Q190 180 196 196Z" f="k" />
    <L d="M173 92V74H124" w={6} /><O x={124} y={70} r={8} f="b" />
    <Person who="lin" x={74} y={139} rh={[48, -64, -1]} lh={[-24, 4, 1]} mood="sad" t={0.8} up={1} wears={{ pat: undefined, top: 'a', bot: 'k' }} />
    <S d="M216 206Q222 178 240 176Q250 164 262 176Q282 180 288 206Z" f="k" o={0} /><Dot x={228} y={166} r={3} /><Dot x={268} y={160} r={3.6} /><Dot x={248} y={154} r={2.6} />
  </>
);
const d53 = () => (
  <>
    <Bg f="bl" /><Dots d="M150 104m-150 0a150 150 0 1 0 300 0a150 150 0 1 0 -300 0" f="b" r={1.8} g={7} />
    <S d="M66 206Q150 238 234 206L300 330H0Z" f="k" o={0} /><S d="M118 196L150 222L182 196L176 184H124Z" f="p" />
    <At x={150} y={106} s={3}><Head look={{ ...CAST.marc, s: 'b' }} mood="calm" t={0} on={<><S d="M-14 7Q0 11 14 7Q15 20 0 20Q-15 20 -14 7Z" f="p" /><L d="M-14 13Q0 17 14 13M-7 9V18M0 10V19M7 9V18" w={2} /><L d="M-19 5q-2 3 0 6M19 5q2 3 0 6" w={2.2} /></>} /></At>
    <At x={236} y={62} s={0.8}><S d="M0 -34Q14 -14 13 -6Q11 4 0 4Q-11 4 -13 -6Q-14 -14 0 -34Z" f="p" /></At><At x={252} y={104} s={0.5}><S d="M0 -34Q14 -14 13 -6Q11 4 0 4Q-11 4 -13 -6Q-14 -14 0 -34Z" f="p" /></At>
  </>
);
const d54 = () => (
  <>
    <Bg f="p" /><Floor f="al" /><F d="M88 62L900 -170V330L88 78Z" f="b" />
    <At x={196} y={205} s={1}><Tree f="a" /></At><At x={258} y={205}><House w={56} h={56} f="b" roof="a" /></At><At x={214} y={40} s={0.6}><Cloud f="b" /></At>
    <At x={50} y={92} s={1.9}><Head look={{ ...CAST.papi, hc: 'p', s: 'b' }} mood="angry" t={1} /></At><S d="M6 160Q50 186 98 160L132 330H-40Z" f="a" />
    <L d="M-4 72q-14 -8 -8 -22q6 -12 -4 -22M112 62" w={4} /><L d="M6 50q-8 -10 0 -20" w={3} />
  </>
);
/** A mouse, looking left. */
export const Mouse = ({ f = 'p' }: { f?: string }) => <g><path d="M20 -6Q40 -4 38 -20T50 -30" stroke="var(--xk)" strokeWidth="3" /><S d="M-26 -8Q-20 -26 0 -26Q22 -26 22 -8Q22 0 14 0H-18Q-28 -2 -26 -8Z" f={f} /><O x={-6} y={-27} r={8} f={f} /><Dot x={-15} y={-14} r={2.4} /><Dot x={-27} y={-8} r={3} /></g>;
const d55 = () => (
  <>
    <Bg f="bl" /><Floor f="a" /><Under x={196} y={205} r={44} f="p" />
    <At x={196} y={205} s={1.1}><ChairFront f="p" h={44} /></At>
    <Person who="hugo" x={196} y={104} s={0.82} lf={[-12, 64, 1]} rf={[12, 64, -1]} toe={[180, 0]} lh={[-34, -72, 1]} rh={[34, -72, -1]} lg="open" rg="open" mood="oh" t={-0.8} up={2} wears={{ s: 'b', hc: 'a', top: 'p', bot: 'k', shoe: 'p' }} />
    <L d="M150 44l-14 -8M146 64h-16M242 44l14 -8M246 64h16" w={3.2} />
    <At x={66} y={204} flip><Mouse f="b" /></At>
  </>
);
const d56 = () => (
  <>
    <Bg f="al" /><Dots d="M-300 -300H600V600H-300Z" f="bl" r={2.6} g={9} /><S d="M54 206Q150 240 246 206L310 330H-10Z" f="p" />
    <At x={150} y={108} s={3}><Head look={{ ...CAST.awa, wrap: 'a' }} mood="smile" t={0} /></At>
    {[-1, 1].map(k => <g key={k} transform={`translate(${150 + k * 38} 136)`}><S d="M0 0C-44 -26 -40 -66 -16 -64C-5 -64 0 -54 0 -50C0 -54 5 -64 16 -64C40 -66 44 -26 0 0Z" f="b" /><L d="M-20 -46Q-20 -55 -11 -55" w={4} l="p" /></g>)}<L d="M144 92Q150 86 156 92M78 92L62 86M222 92L238 86" w={5} />
    <At x={34} y={60}><Star r={11} f="p" /></At><At x={266} y={44}><Star r={13} f="p" /></At><At x={276} y={150}><Star r={8} f="p" /></At>
  </>
);
const Flower = ({ f = 'p' }: { f?: string }) => <g>{[0, 72, 144, 216, 288].map(a => <g key={a} transform={`rotate(${a})`}><S d="M0 0Q-9 -8 -6 -15Q0 -21 6 -15Q9 -8 0 0Z" f={f} w={2.4} /></g>)}<O r={4.6} f="b" w={2.4} /></g>;
const Sprout = () => <g><L d="M0 0V-14" w={3} /><S d="M0 -12Q-18 -12 -18 -26Q-4 -28 0 -12Q2 -30 18 -30Q18 -14 0 -12Z" f="b" w={2.4} /></g>;
const d57 = () => (
  <>
    <Bg f="bl" /><At x={150} y={118} s={1.34}><Palm f="a" sleeve="a" /></At><Floor f="a" /><Under x={150} y={205} r={60} f="p" />
    <S d="M96 160H204L192 206H108Z" f="m" /><S d="M90 150H210V166H90Z" f="m" />
    <At x={126} y={54}><Sprout /></At><At x={146} y={30} s={1.1}><Flower f="p" /></At><At x={171} y={37}><Sprout /></At><At x={197} y={62} s={0.9}><Flower f="p" /></At><At x={90} y={110} r={-40}><Sprout /></At>
  </>
);
const d58 = () => (
  <>
    <Bg f="al" /><Floor f="b" /><Under x={150} y={205} r={96} />
    <S d="M66 34H234V146H66Z" f="p" /><Dots d="M70 134H230V142H70ZM222 38H230V142H222Z" f="b" r={1.2} />
    <Person who="nora" x={42} y={139} rh={[30, -34, -1]} lh={[34, -18, -1]} mood="smile" t={0.9} wears={{ top: 'a', wrap: 'b' }} />
    <Person who="hugo" x={256} y={139} lh={[-30, -36, 1]} rh={[-34, -14, 1]} mood="oh" t={-0.9} wears={{ hc: 'k', shoe: 'k' }} />
    <L d="M150 14v-12M118 18l-6 -10M182 18l6 -10" w={3.2} />
  </>
);
const d59 = () => (
  <>
    <Bg f="bl" /><Floor y={196} f="b" />
    <At x={128} y={118} s={2.5}><Head look={{ ...CAST.lea, s: 'b', hc: 'k' }} mood="sulk" t={0.3} up={1} hat={<g><S d="M-13 -30L2 -62L13 -31Q0 -36 -13 -30Z" f="r" /><Dot x={0} y={-40} r={2.6} f="p" /><Dot x={5} y={-49} r={2} f="p" /><O x={2} y={-62} r={4} f="p" w={2.2} /></g>} /></At>
    <S d="M44 208Q128 240 212 208L250 330H0Z" f="a" />
    <L d="M262 120Q256 160 266 200" w={2.4} /><S d="M262 60Q286 62 284 88Q280 110 262 118Q244 110 240 88Q238 62 262 60Z" f="r" /><L d="M250 84Q250 74 258 72" w={3} l="p" />
    <At x={252} y={226} s={0.56}><Cake /></At>
  </>
);
const Splash = ({ f }: { f: string }) => <F d="M-12 0Q-18 -8 -9 -11Q-8 -20 2 -15Q12 -20 13 -9Q22 -4 13 3Q13 13 3 9Q-6 16 -9 6Q-18 8 -12 0Z" f={f} />;
export const p60 = () => (
  <>
    <Person who="papi" x={92} y={139} lh={[-34, -30, 1]} rh={[36, -30, -1]} lg="open" rg="open" mood="sulk" t={0.6} wears={{ top: 'p', bot: 'p', shoe: 'k' }} chest={<><At x={-10} y={-38} s={0.8}><Splash f="r" /></At><At x={12} y={-18} s={0.9}><Splash f="v" /></At><At x={-8} y={-8} s={0.7}><Splash f="u" /></At><At x={14} y={-44} s={0.5}><Splash f="b" /></At></>} face={<><At x={-10} y={-20} s={0.7}><Splash f="v" /></At><At x={12} y={-27} s={0.5}><Splash f="b" /></At></>} />
    <At x={84} y={176} s={0.6}><Splash f="r" /></At><At x={102} y={188} s={0.5}><Splash f="b" /></At>
    <Person who="hugo" x={234} y={154} s={0.78} lh={[-50, -56, 1]} rh={[30, -10, -1]} mood="laugh" t={-0.9} wears={{ shoe: 'k', hc: 'k' }} holdL={<At x={-50} y={-58} r={-52}><L d="M0 14V-20" w={5} /><S d="M-7 -20H7L5 -38Q0 -46 -5 -38Z" f="r" /></At>} />
    <F d="M186 82Q166 60 142 74Q160 78 164 92Q178 100 186 82Z" f="v" />
    {([[198, 'u'], [268, 'b'], [290, 'r']] as const).map(([x, f]) => <g key={x} transform={`translate(${x} 206)`}><S d="M-13 -24H13L10 0H-10Z" f="p" /><S d="M-13 -24A13 4 0 0 1 13 -24A13 4 0 0 1 -13 -24Z" f={f} o={0} /><path d="M-6 -22V-12Q-4 -8 -2 -12V-21" stroke={`var(--x${f})`} strokeWidth="4" /></g>)}
  </>
);
const d60 = () => <><Bg f="al" /><Floor f="bl" /><Under x={92} y={205} r={40} />{p60()}</>;
export const C06 = { 51: d51, 52: d52, 53: d53, 54: d54, 55: d55, 56: d56, 57: d57, 58: d58, 59: d59, 60: d60 };
