// The body.
import { Ant } from '../animals';
import { Bread, Cake, Cheese } from '../food';
import { At, Bg, Dot, Dots, Floor, L, O, Rays, S, T, Under } from '../ink';
import { CAST, Head, Person } from '../people';
import { Palm, Sofa, Table, Tray } from '../things';

export const Heart = ({ f = 'b' }: { f?: string }) => <g><S d="M0 0C-52 -34 -46 -78 -20 -76C-6 -76 0 -62 0 -58C0 -62 6 -76 20 -76C46 -78 52 -34 0 0Z" f={f} /><L d="M-28 -54Q-28 -66 -18 -66" w={3.4} l="p" /></g>;
const Carton = ({ w = 44, h = 34, f = 'm' }: { w?: number; h?: number; f?: string }) => <g><S d={`M${-w / 2} ${-h}H${w / 2}V0H${-w / 2}Z`} f={f} /><L d={`M-5 ${-h}V${-h * 0.55}H5V${-h}`} w={2.4} /></g>;

export const p21 = () => (
  <>
    <Person who="lin" x={52} y={139} lh={[38, -6, 1]} rh={[52, -4, -1]} lg="flat" rg="flat" lf={[-22, 66, 1]} rf={[12, 66, -1]} lean={-6} mood="oh" t={0.9} up={-1} />
    <At x={122} y={132}><Carton w={76} h={44} f="b" /><At x={-4} y={-44}><Carton w={60} h={36} /></At><At x={6} y={-80} r={5}><Carton w={48} h={30} f="p" /></At></At>
  </>
);
const d21 = () => <><Bg f="al" /><Floor f="a" /><Under x={50} y={205} r={32} f="p" />{p21()}<g transform="translate(178 131) scale(-1.7 1.7)"><Tray f="s3" sleeve="p" /></g><Rays x={122} y={90} r1={104} r2={118} n={4} from={10} to={74} w={3.4} /></>;
export const p22 = () => (
  <>
    <Person who="marc" x={92} y={139} lf={[-12, 66, 1]} rf={[30, 66, -1]} lh={[-30, -60, 1]} rh={[32, -64, -1]} lg="open" rg="open" mood="shout" t={0.6} />
    <S d="M106 205V184H128Q136 176 152 180Q172 186 170 205Z" f="p" /><L d="M118 196l8 -8l4 9l8 -7l5 10" w={2.6} />
    <Person who="hugo" x={222} y={150} s={0.84} lh={[-54, -54, -1]} rh={[-46, -66, -1]} mood="laugh" t={-0.9} lean={-8} hold={<At x={-50} y={-60} r={-30}><T d="M0 6V-40" w={8} f="m" /><S d="M-19 -56H19V-36H-19Z" f="b" /></At>} />
    <Rays x={150} y={176} r1={22} r2={36} n={5} from={-60} to={60} />
  </>
);
const d22 = () => <><Bg f="b" /><Floor f="bl" /><Under x={96} y={205} r={44} /><Under x={222} y={205} r={30} />{p22()}</>;
const d23 = () => (
  <>
    <Bg f="a" /><Dots d="M150 118m-116 0a116 116 0 1 0 232 0a116 116 0 1 0 -232 0" f="al" r={1.3} g={7} />
    <At x={152} y={150} s={1.62}><Palm f="s2" sleeve="b" /></At>
    <L d="M156 152Q146 60 178 6Q196 -26 222 -8Q238 8 220 20Q206 26 204 12" w={5} />
    <L d="M146 152q10 -7 20 0" w={3} />
  </>
);
const d24 = () => (
  <>
    <Bg f="bl" /><Dots d="M186 92m-110 0a110 110 0 1 0 220 0a110 110 0 1 0 -220 0" f="b" r={1.6} g={6} />
    <At x={176} y={154} s={2}><Tray f="s4" sleeve="a" /></At><g className="xp-beat"><At x={174} y={152} s={1.5}><Heart f="r" /></At></g>
    <Rays x={174} y={94} r1={92} r2={108} n={7} from={-80} to={80} w={3.4} />
  </>
);
export const Tongue = () => <><S d="M-13 0Q-15 34 0 34Q15 34 13 0Z" f="c" /><L d="M0 2V22" w={2.2} /></>;
const d25 = () => (
  <>
    <Bg f="b" />
    <At x={118} y={98} s={2.9}><Head look={{ ...CAST.ines, h: 'bun', hc: 'k' }} mood="oh" t={0.6} up={-1} /></At><S d="M50 200Q118 236 186 200L250 330H-14Z" f="a" />
    <S d="M122 138Q150 128 178 142Q206 156 216 178Q218 192 202 190Q170 176 142 166Q116 160 122 138Z" f="c" /><L d="M140 148Q170 152 198 176" w={2.6} />
    <g className="xp-bob"><S d="M196 118H282V166H226L214 180L210 166H196Z" f="p" /><text x="239" y="152" fontSize="29" textAnchor="middle" fill="var(--xk)" className="mt-poster">mot</text></g>
  </>
);
export const p26 = () => (
  <>
    <At x={82} y={205} s={1.06}><Sofa w={72} f="a" /></At>
    <Person who="papi" x={86} y={152} lf={[92, 40, -1]} rf={[100, 53, -1]} toe={[-10, 0]} lh={[-34, -20, 1]} rh={[42, -24, -1]} rg="open" mood="oh" t={0.9} up={2} wears={{ bot: 'p' }} />
    {[[106, 160, 4], [124, 164, 10], [142, 170, 14], [160, 178, 16], [118, 178, 8], [138, 186, 10], [156, 193, 8]].map(([x, y, r], i) => <At key={i} x={x} y={y} r={r} s={0.62} thin={1.4}><Ant /></At>)}
    {[[206, 204], [230, 204], [254, 204], [278, 204], [302, 204]].map(([x, y], i) => <At key={x} x={x} y={y} s={i % 2 ? 0.8 : 0.9} flip thin={1.2}><Ant /></At>)}
  </>
);
const d26 = () => <><Bg f="al" /><Floor f="p" /><Under x={92} y={205} r={70} />{p26()}</>;
export const p27 = () => (
  <>
    <Person who="tom" x={150} y={176} lh={[-50, 27, 1]} rh={[50, 27, -1]} lg="flat" rg="flat" lf={[0, 0, 1]} rf={[0, 0, -1]} bust mood="oh" t={0.8} wears={{ top: 'b' }}
      hat={null} face={<g transform="translate(0 86)"><T d="M-10 4C-54 30 -76 -40 -34 -58" w={18} f="a" /><T d="M10 4C54 30 76 -40 34 -58" w={18} f="a" /><At x={-26} y={-56} r={-40} flip><S d="M-9 -12H7Q8 -7 17 -5Q23 -3 21 1H-10Q-11 -7 -9 -12Z" f="k" o={0} /></At><At x={26} y={-56} r={40}><S d="M-9 -12H7Q8 -7 17 -5Q23 -3 21 1H-10Q-11 -7 -9 -12Z" f="k" o={0} /></At></g>} />
  </>
);
const d27 = () => <><Bg f="bl" /><Floor f="b" /><Under x={150} y={205} r={66} />{p27()}<L d="M58 90H14M52 116H0M58 142H22M60 166H34" w={3.6} /><Dots d="M20 206q-20 -30 10 -30q8 -18 26 -4q20 4 8 34Z" r={1.4} /></>;
export const p28 = () => (
  <>
    <S d="M40 40Q150 18 260 40Q276 96 260 150Q150 134 40 150Q24 96 40 40Z" f="p" />
    {[-1, 1].map(k => <g key={k} transform={`translate(${150 + k * 62} 98) scale(${k} 1)`}><S d="M-14 26Q-20 -6 2 -30Q34 -44 44 -8Q48 20 26 28Q22 48 2 46Q-14 42 -14 26Z" f="s1" /><L d="M4 -14Q26 -22 28 0Q28 14 12 16M6 32Q14 28 10 20" w={2.8} /></g>)}
    <At x={150} y={96} s={1.9}><Head look={{ ...CAST.lea, h: 'spiky', hc: 'b' }} mood="sleep" t={0} /></At>
  </>
);
const d28 = () => (
  <>
    <Bg f="a" /><S d="M14 14H286V500H14Z" f="al" />{p28()}
    <S d="M14 168Q80 154 150 168T286 166V500H14Z" f="b" /><S d="M14 168Q80 154 150 168T286 166V190Q220 180 150 192T14 192Z" f="p" /><T d="M112 178V196" w={18} f="s1" /><T d="M186 178V196" w={18} f="s1" />
    <g className="xp-bob"><text x="240" y="44" fontSize="26" fill="var(--xk)" className="mt-poster">z</text><text x="262" y="24" fontSize="36" fill="var(--xk)" className="mt-poster">Z</text></g>
  </>
);
const d29 = () => (
  <>
    <Bg f="b" /><At x={92} y={108} s={2.7}><Head look={CAST.awa} mood="sly" t={-0.5} up={-1} /></At><S d="M26 204Q92 236 160 204L220 330H-40Z" f="a" />
    <O x={150} y={112} r={13} ry={18} f="s4" o={0} />
    <S d="M214 330V210Q196 196 204 176L212 150Q216 140 226 144Q234 148 232 158L230 172Q240 160 252 164Q262 160 270 168Q286 168 286 184L282 330Z" f="s4" /><L d="M230 172Q226 184 232 194M252 166Q248 180 252 192M270 170Q268 182 270 194" w={2.8} />
    <S d="M202 190Q188 150 186 116Q186 98 200 98Q214 98 214 116Q216 146 226 176" f="s4" /><Dot x={193} y={114} r={2.6} f="p" /><Dot x={203} y={114} r={2.6} f="p" /><S d="M186 124Q178 120 178 128Q180 134 188 132Z" f="k" o={0} w={2} />
    <L d="M172 118l-8 -3M170 128h-9M172 138l-8 4" w={3} />
  </>
);
export const p30 = () => (
  <>
    <Person who="hugo" x={74} y={150} bust lh={[-24, 0, 1]} rh={[44, -14, -1]} mood="smile" t={0.8} wears={{ hc: 'b' }} holdL={<g />}
      face={<><O x={-7} y={-8} r={19} f="p" /><O x={27} y={-9} r={22} f="p" /><Dot x={2} y={-4} r={8} /><Dot x={38} y={-4} r={9} /><Dot x={0} y={-8} r={2.4} f="p" /><Dot x={36} y={-8} r={2.8} f="p" /></>} />
    <At x={164} y={205}><Table w={132} h={62} /></At><S d="M36 143H292V172Q276 182 260 172T228 172T196 172T164 172T132 172T100 172T68 172T36 172Z" f="p" />
    <At x={200} y={143}><Cheese w={46} h={34} f="b" /><At x={-4} y={-46} s={0.56}><Cake /></At><At x={34} y={-40} s={0.6}><Bread /></At><At x={-60} s={0.6}><S d="M-34 -30H34Q30 0 0 0Q-30 0 -34 -30Z" f="p" /><O y={-34} r={13} f="r" /><O x={-19} y={-31} r={11} f="b" /><O x={18} y={-32} r={12} f="r" /></At></At>
    <At x={96} y={143}><S d="M-22 -4A22 5 0 0 1 22 -4Q12 2 0 2Q-12 2 -22 -4Z" f="p" /></At>
  </>
);
const d30 = () => <><Bg f="al" /><Floor f="p" /><Under x={164} y={205} r={128} />{p30()}</>;
export const C03 = { 21: d21, 22: d22, 23: d23, 24: d24, 25: d25, 26: d26, 27: d27, 28: d28, 29: d29, 30: d30 };
