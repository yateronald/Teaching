// At table.
import { Apple, Cake, Carrot, Cheese, Cherry, Jar, Leaf, Onion, Peach, Steam } from '../food';
import { At, Bg, Dots, F, Floor, L, O, Rays, S, T, Under } from '../ink';
import { CAST, Head, Person } from '../people';
import { Clock, Fork, Hill, Knife, Pot } from '../things';

const d11 = () => (
  <>
    <Bg f="al" /><Dots d="M150 100m-128 0a128 128 0 1 0 256 0a128 128 0 1 0 -256 0" f="p" r={1.7} g={6} /><Floor f="a" />
    <At x={150} y={108} s={1.75}><Peach /></At>
    <Person who="lin" x={150} y={152} lh={[-46, -70, 1]} rh={[46, -70, -1]} lg="flat" rg="flat" lf={[-30, 50, -1]} rf={[12, 53, -1]} toe={[180, 0]} mood="laugh" t={0.2} wears={{ bot: 'b', top: 'p', pat: undefined }} />
    <Rays x={150} y={62} r1={78} r2={92} n={9} from={-100} to={100} w={3.4} />
  </>
);
export const p12 = () => (
  <>
    {[[52, 205], [92, 205], [132, 205], [172, 205], [212, 205], [252, 205], [72, 178], [112, 176], [192, 176], [234, 178]].map(([x, y], i) => <At key={i} x={x} y={y} s={1.08}><Apple f={i % 3 ? 'r' : 'a'} /></At>)}
    <Person who="marc" x={176} y={136} r={-72} lh={[-30, 38, 1]} rh={[34, -86, -1]} rg="open" lg="open" lf={[-16, 62, 1]} rf={[24, 54, -1]} mood="sick" t={0.3} />
    {[[30, 207], [152, 180], [272, 206], [128, 206], [206, 206]].map(([x, y], i) => <At key={i} x={x} y={y} s={1.08} r={i * 9 - 16}><Apple f={i % 2 ? 'r' : 'a'} /></At>)}
    <L d="M96 40q-16 -10 -30 2M84 60q-14 -6 -24 6M112 26q-6 -12 -20 -14" w={3.2} />
  </>
);
const d12 = () => (
  <>
    <Bg f="b" /><Floor f="bl" /><Under x={150} y={205} r={128} />
    {p12()}
  </>
);
export const p13 = () => (
  <>
    <Person who="omar" x={56} y={139} rh={[42, -50, -1]} rg="open" lh={[-22, 8, 1]} mood="laugh" t={1} wears={{ beard: undefined, top: 'r' }} />
    {[[92, 60, -10], [116, 44, 14], [140, 62, -18], [160, 40, 8], [122, 80, 20], [182, 66, -12], [152, 92, 6], [186, 100, 24]].map(([x, y, r], i) => <At key={i} x={x} y={y} r={r} s={0.86}><Leaf f={i % 3 === 1 ? 'al' : 'a'} /></At>)}
    <At x={158} y={205}><S d="M-34 -30H34Q30 0 0 0Q-30 0 -34 -30Z" f="p" /><At x={-14} y={-34} s={0.8}><Leaf /></At><At x={14} y={-36} s={0.8} r={16}><Leaf f="al" /></At><S d="M-37 -32H37L35 -22H-35Z" f="b" /></At>
    <Person who="lea" x={246} y={139} lh={[13, -28, 1]} rh={[-12, -22, -1]} back="l" mood="sly" t={-0.8} wears={{ top: 'p' }} />
  </>
);
const d13 = () => (
  <>
    <Bg f="bl" /><Floor f="b" /><Under x={58} y={205} r={32} /><Under x={246} y={205} r={32} />
    {p13()}
  </>
);
export const p14 = () => (
  <>
    <At x={150} y={166} s={1.5}><Pot w={46} h={44} f="a">
      {[[-28, -34, -12], [-8, -38, 6], [12, -36, -4], [31, -34, 14]].map(([x, y, r], i) => <At key={i} x={x} y={y + 24} r={r} s={0.86}><Carrot f="b" /><L d="M-6 -34l5 5m0 -5l-5 5M2 -34l5 5m0 -5l-5 5" w={2} /></At>)}
    </Pot></At>
    <Steam x={150} y={44} /><Person who="chef" x={266} y={160} s={0.98} lh={[-14, -28, 1]} rh={[-4, -20, 1]} mood="sad" t={-0.8} tilt={-8} wears={{ h: 'bald', hc: 'k' }} chest={<S d="M-24 -16Q-26 -30 -14 -30Q-10 -40 2 -36Q14 -40 16 -28Q26 -24 20 -14L18 -6H-20Z" f="p" />} />
  </>
);
const d14 = () => (
  <>
    <Bg f="al" /><At x={52} y={52}><Clock r={24} h={8} m={45} /></At><Floor y={176} f="p" />
    <S d="M60 176H240V260H60Z" f="p" /><S d="M76 176V167H224V176Z" f="k" o={0} /><L d="M84 196H216" w={3} /><O x={92} y={214} r={6} f="b" /><O x={120} y={214} r={6} f="b" />
    {p14()}
  </>
);
export const p15 = () => (
  <>
    <At x={132} y={203} s={1.42}><Cake /></At>
    <At x={132} y={96} s={1.35}><Cherry /></At><L d="M156 15Q158 -8 156 -60" w={3.4} />
    <L d="M224 205L240 122M264 205L248 122M229 180H259M233 156H255M237 136H251" w={4} /><Person who="hugo" x={244} y={100} s={0.74} lf={[-8, 44, 1]} rf={[10, 62, -1]} lh={[-50, -60, -1]} lg="flat" rh={[12, 22, -1]} mood="smile" t={-1} tilt={-6} wears={{ hc: 'p' }} />
    <Rays x={132} y={74} r1={34} r2={46} n={5} from={-150} to={-40} />
  </>
);
const d15 = () => (
  <>
    <Bg f="b" /><Floor f="p" /><Under x={132} y={205} r={94} />
    {p15()}
  </>
);
export const p16 = () => (
  <>
    <L d="M174 190V150M136 203H212" w={8} /><S d="M118 42Q104 152 174 152Q244 152 230 42Z" f="p" /><F d="M114.5 78Q114 149.5 174 149.5Q234 149.5 233.5 78Z" f="c" /><F d="M114.5 78Q114 149.5 174 149.5Q234 149.5 233.5 78Q204 90 174 78T114.5 78Z" f="r" />
    <Person who="mamie" x={52} y={139} rh={[47, -78, -1]} lh={[40, -62, -1]} mood="smile" t={0.9} wears={{ top: 'a' }}
      hold={<g transform="translate(47 -80)"><S d="M-20 -30H18V8H-20Z" f="p" /><F d="M-18.5 -20H16.5V6.5H-18.5Z" f="al" /><S d="M18 -8L52 -34L58 -28L18 8Z" f="p" /><L d="M-20 -24Q-36 -20 -20 2" w={5} /></g>} />
    <L d="M158 26Q168 34 168 80M150 34Q160 42 160 78" w={3.4} l="a" /><L d="M162 92q10 6 22 0" w={2.6} l="p" />
  </>
);
const d16 = () => (
  <>
    <Bg f="bl" /><Floor f="b" /><Under x={174} y={205} r={56} />
    {p16()}
  </>
);
export const p17 = () => (
  <>
    <Person who="awa" x={48} y={139} rh={[48, -14, -1]} lh={[34, -6, -1]} mood="smile" t={0.9} up={2} tilt={6} wears={{ top: 'p', wrap: 'b' }}
      hold={<g transform="translate(48 -8)"><S d="M-14 -16H16V10H-14Z" f="b" /><L d="M-14 -10Q-28 -6 -14 6" w={4} /><S d="M16 0L34 -14L38 -9L16 8Z" f="b" /></g>} />
    <L d="M94 124l3 12M102 126l3 14M110 128l2 12" w={2.6} l="p" />
    <At x={104} y={206} s={0.94}><Onion f="p" face="smile" leaf="b" /></At><At x={146} y={206} s={1.05}><Onion f="b" face="sleep" leaf="p" /></At><At x={184} y={206} s={0.8}><Onion f="p" face="smile" leaf="b" /></At>
  </>
);
const d17 = () => (
  <>
    <Bg f="al" /><Hill x={60} w={360} h={56} f="a" /><Floor f="b" line={false} /><L d="M-900 205H1200" />
    <S d="M196 205V118L206 108L216 118V205ZM220 205V118L230 108L240 118V205ZM244 205V118L254 108L264 118V205ZM268 205V118L278 108L288 118V205ZM292 205V118L302 108L312 118V205Z" f="p" /><L d="M190 138H400M190 178H400" w={5} />
    <Person who="papi" x={262} y={134} s={0.9} bust lh={[-24, -34, 1]} rh={[24, -34, -1]} back="lr" mood="oh" t={-1} up={1} /><S d="M196 205V118L206 108L216 118V205ZM220 205V118L230 108L240 118V205ZM244 205V118L254 108L264 118V205ZM268 205V118L278 108L288 118V205ZM292 205V118L302 108L312 118V205Z" f="p" /><L d="M190 138H400M190 178H400" w={5} />
    {p17()}
  </>
);
export const p18 = () => (
  <>
    <At x={178} y={203}><Cheese w={110} h={66} f="b" /></At>
    <Person who="marc" x={214} y={76} s={0.6} lh={[-44, -76, 1]} rh={[44, -72, -1]} lg="open" rg="open" mood="shout" t={-0.4} lf={[-16, 64, 1]} rf={[16, 66, -1]} wears={{ top: 'k' }} />
    <Person who="lin" x={34} y={150} s={0.84} lh={[-14, 6, 1]} rh={[22, 34, -1]} rg="point" mood="calm" t={0.8} up={3} tilt={8} wears={{ top: 'a', pat: undefined, bot: 'k' }} />
    <S d="M62 205Q64 197 72 199Q79 200 77 205Z" f="b" w={2.4} />
  </>
);
const d18 = () => (
  <>
    <Bg f="bl" /><Floor f="p" /><Under x={176} y={205} r={128} />
    {p18()}
  </>
);
const d19 = () => (
  <>
    <Bg f="p" /><Dots d="M-300 -300H600V130H-300Z" f="al" r={2} g={7} /><Floor y={150} f="a" />
    <At x={176} y={196} r={0}><S d="M-104 0A104 26 0 1 0 104 0A104 26 0 1 0 -104 0Z" f="p" /><O r={70} ry={16} f="p" w={2.4} /></At>
    <At x={60} y={236} s={1.1} r={-14}><Fork /></At><At x={290} y={236} s={1.1} r={14}><Knife /></At>
    <Under x={48} y={184} r={30} /><Person who="tom" x={48} y={118} lh={[-12, -8, 1]} rh={[12, -10, -1]} back="" mood="sick" t={0.5} tilt={12} lean={4} wears={{ top: 'b', bot: 'k' }} />
    <S d="M146 170H206V196H146Z" f="p" /><L d="M206 170L212 176V199L206 196" /><text x="176" y="189" fontSize="16" textAnchor="middle" fill="var(--xk)" className="mt-poster">Tom</text>
  </>
);
const d20 = () => (
  <>
    <Bg f="a" />
    <At x={176} y={92} s={2.7}><Head look={{ ...CAST.papi, s: 's1', hc: 'p' }} mood="angry" t={-0.9} /></At><Dots d="M118 96Q120 40 176 30Q228 30 234 90Q230 60 176 60Q130 60 118 96Z" f="a" r={1.8} />
    <S d="M110 192Q176 226 246 190L320 330H40Z" f="p" />
    <At x={62} y={262} s={1.9}><Jar f="b" label={false} /><S d="M-15 -36H15V-18H-15Z" f="p" w={2.4} /><L d="M-9 -29H9M-6 -24H6" w={2.4} /></At><T d="M62 166Q58 128 92 132Q120 136 116 112Q114 104 126 104" w={24} f="b" l={3.4} /><L d="M66 156Q66 138 88 139" w={3} l="bl" />
    <L d="M236 6q12 -14 4 -26M256 20q16 -10 12 -26M110 4q-12 -14 -4 -26" w={3.6} l="p" />
  </>
);
export const C02 = { 11: d11, 12: d12, 13: d13, 14: d14, 15: d15, 16: d16, 17: d17, 18: d18, 19: d19, 20: d20 };
