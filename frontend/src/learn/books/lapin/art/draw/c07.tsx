// At home.
import { At, Bg, Dots, F, Floor, L, O, Rays, S, Under } from '../ink';
import { Person } from '../people';
import { Candle, Chair, Door, Hill, Pot, Sofa, Table, Tree } from '../things';

const Fire = ({ s = 1 }: { s?: number }) => <At s={s}><g className="xp-flame"><S d="M0 0Q-44 -2 -40 -44Q-38 -62 -26 -74Q-26 -58 -16 -54Q-16 -92 10 -112Q8 -86 24 -74Q30 -82 28 -92Q48 -66 42 -36Q38 -2 0 0Z" f="a" /><S d="M0 0Q-24 -4 -20 -30Q-14 -42 -6 -48Q-4 -38 4 -34Q8 -46 6 -56Q24 -38 20 -20Q16 -2 0 0Z" f="p" w={2.4} /></g></At>;
export const p61 = () => (
  <>
    <Person who="lea" x={42} y={146} bust lh={[-22, -6, 1]} rh={[10, -62, -1]} rg="flat" mood="oh" t={0.9} wears={{ top: 'b' }} /><Person who="omar" x={262} y={146} bust lh={[-10, -62, 1]} lg="flat" rh={[24, -6, -1]} mood="oh" t={-0.9} wears={{ top: 'b' }} />
    <Person who="marc" x={150} y={92} s={0.76} lf={[-13, 66, 1]} rf={[13, 66, -1]} toe={[180, 0]} lh={[-44, -36, 1]} rh={[44, -36, -1]} lg="open" rg="open" mood="worry" t={0.2} />
    <At x={150} y={205}><Table w={142} h={62} /></At>
    <S d="M84 122H216Q212 143 190 143H110Q88 143 84 122Z" f="p" /><path d="M92 126H208Q204 134 196 134H104Q96 134 92 126Z" fill="var(--xa)" /><S d="M36 143H264V170Q250 180 236 170T207 170T178 170T150 170T121 170T92 170T64 170T36 170Z" f="b" />
    <L d="M92 114l-14 -12M208 114l14 -12M104 108l-6 -14M196 108l6 -14" w={3} l="a" />
  </>
);
const d61 = () => <><Bg f="bl" /><Floor f="p" /><Under x={150} y={205} r={132} />{p61()}</>;
const Foot = ({ x, y, r }: { x: number; y: number; r: number }) => <g transform={`translate(${x} ${y}) rotate(${r})`}><ellipse rx="7" ry="3.4" fill="var(--xk)" /><circle cx="11" cy="0" r="2.8" fill="var(--xk)" /></g>;
export const p62 = () => (
  <>
    <At x={156} y={186} s={1.42}><Pot w={48} h={62} f="a" lid /></At>
    <Person who="tom" x={52} y={134} s={0.94} lf={[-24, 66, 1]} rf={[26, 62, -1]} toe={[0, -14]} lh={[-26, -6, 1]} rh={[22, -14, -1]} lean={6} mood="sly" t={0.9} wears={{ top: 'b', bot: 'k' }} />
    {[[100, 204, 8], [128, 212, 4], [158, 213, 0], [188, 211, -4], [218, 206, -10], [246, 196, -24], [262, 178, -60]].map(([x, y, r]) => <Foot key={x} x={x} y={y} r={r} />)}
    <L d="M258 160Q254 138 236 128" w={4} /><L d="M250 126L234 126L240 141" w={4} />
  </>
);
const d62 = () => <><Bg f="al" /><Floor y={176} f="p" />{p62()}</>;
export const p63 = () => (
  <>
    <S d="M168 40H272V146H168Z" f="p" /><S d="M180 54H260V86H180Z" f="b" /><S d="M180 100H260V132H180Z" f="b" /><L d="M200 58V82M220 58V82M240 58V82M200 104V128M220 104V128M240 104V128" w={6} /><L d="M220 146V400M220 40V-400" w={5} />
    <S d="M214 6L224 30L250 14L244 42L276 44L250 62L272 86L240 82L238 112L218 88L196 106L200 78L170 76L194 58L172 34L204 38Z" f="r" /><S d="M218 34L224 50L240 46L232 60L244 72L228 72L222 86L214 72L200 72L210 60L202 46L216 48Z" f="p" w={2.4} />
    <Person who="hugo" x={80} y={139} lh={[-44, -74, 1]} rh={[46, -66, -1]} lg="open" rg="open" mood="shout" t={0.2} wears={{ hc: 'k', h: 'spiky', shoe: 'k' }} hat={<L d="M-24 -30l-10 -14M-10 -38l-4 -16M4 -38l2 -17M17 -34l8 -14" w={3} />} />
  </>
);
const d63 = () => <><Bg f="b" /><Floor f="bl" /><Under x={80} y={205} r={36} />{p63()}</>;
export const p64 = () => (
  <>
    <At x={84} y={205} s={1.24} flip><Chair f="a" h={44} /></At><At x={216} y={205} s={1.24}><Chair f="b" h={44} /></At>
    <Person who="papi" x={150} y={168} lf={[-44, 36, 1]} rf={[46, 36, -1]} toe={[190, -10]} lh={[-46, -32, 1]} rh={[46, -32, -1]} mood="oh" t={0} up={2} wears={{ top: 'p', bot: 'k' }} />
    <L d="M116 196l-10 6M184 196l10 6M150 202v-8" w={3} />
  </>
);
const d64 = () => <><Bg f="al" /><Floor f="p" /><Under x={150} y={205} r={110} />{p64()}</>;
const d65 = () => (
  <>
    <Bg f="bl" /><Hill x={60} y={130} w={280} h={36} f="al" /><Hill x={250} y={130} w={260} h={48} f="al" /><F d="M-900 112H1200V1200H-900Z" f="b" /><L d="M-900 112H1200" />
    <S d="M207 112Q200 122 172 131Q136 146 186 162Q238 180 186 200Q118 220 88 280H176Q184 238 228 214Q300 178 226 152Q190 141 204 130Q216 122 218 112Z" f="p" />
    <At x={212} y={112} s={0.3} thin={1.6}><Door f="a" /></At><At x={256} y={128} s={0.36} thin={1.4}><Tree f="a" /></At><At x={26} y={150} s={0.56} thin={1.2}><Tree f="a" /></At><At x={282} y={172} s={0.7}><Tree f="a" /></At>
    <Person who="ines" x={74} y={150} s={1.02} lh={[-24, -2, 1]} rh={[22, -84, -1]} rg="flat" mood="worry" t={0.8} wears={{ top: 'a', bot: 'k' }} holdL={<At x={-24} y={16}><S d="M-14 -4H14V24H-14Z" f="p" /><L d="M-6 -4Q-6 -14 0 -14Q6 -14 6 -4" w={2.6} /></At>} />
  </>
);
const Foam = ({ at }: { at: [number, number, number][] }) => <>{at.map(([x, y, r]) => <O key={`${x}.${y}`} x={x} y={y} r={r} f="p" w={2.4} />)}</>;
export const p66 = () => (
  <>
    <Person who="hugo" x={218} y={146} s={0.92} lf={[-9, 64, 1]} rf={[9, 64, -1]} lh={[-20, 8, 1]} rh={[20, 8, -1]} mood="sulk" t={-0.6} wears={{ hc: 'k', shoe: 'k' }} />
    <Foam at={[[196, 26, 14], [220, 16, 18], [244, 28, 14], [250, 48, 10], [186, 46, 10], [188, 96, 12], [206, 106, 14], [230, 104, 13], [250, 96, 12], [198, 124, 10], [240, 122, 11], [272, 70, 7], [280, 30, 5], [166, 14, 6]]} />
    <Person who="mamie" x={80} y={139} lh={[56, -40, -1]} rh={[60, -62, -1]} mood="shout" t={0.9} lean={6} wears={{ top: 'a' }} />
    <At x={160} y={84} r={-10}><S d="M-40 -14Q-40 -24 -30 -24H26Q38 -24 38 -12V12Q38 24 26 24H-30Q-40 24 -40 14Z" f="b" /><L d="M-24 0H22M-12 -10H10" w={3} l="p" /></At>
  </>
);
const d66 = () => <><Bg f="al" /><Floor f="a" /><S d="M168 206Q166 194 182 196Q190 184 206 192Q220 184 234 192Q252 184 258 196Q272 196 268 208Q240 220 200 216Q172 216 168 206Z" f="p" />{p66()}</>;
export const p67 = () => (
  <>
    <S d="M196 74L198 196Q160 210 120 204Q84 198 48 206L44 196Q84 186 122 192Q158 196 186 186L184 74Z" f="p" />
    <S d="M168 34H258V96H168Z" f="p" /><S d="M168 34A9 31 0 0 0 168 96A9 31 0 0 0 168 34Z" f="p" /><S d="M168 53A4 12 0 0 0 168 77A4 12 0 0 0 168 53Z" f="m" w={2.4} /><S d="M258 34A9 31 0 0 1 258 96Z" f="p" /><L d="M190 40V90M206 38V92M222 38V92M240 38V92" w={1.8} l="g" />
    <L d="M160 65H132V20M266 65H292V20" w={5} />
    <Person who="lin" x={82} y={180} lf={[44, 20, -1]} rf={[54, 22, -1]} lh={[-20, 14, 1]} rh={[24, 10, -1]} lean={-6} tilt={-12} mood="sick" t={0.5} wears={{ top: 'a', pat: undefined, bot: 'k' }} hold={<S d="M20 -2L48 -14L54 2L26 14Z" f="p" w={2.4} />} />
  </>
);
const d67 = () => <><Bg f="b" /><Floor f="bl" />{p67()}</>;
export const p68 = () => (
  <>
    <L d="M176 202L252 188M180 188L250 203" w={13} /><L d="M176 202L252 188M180 188L250 203" w={7} l="m" />
    <At x={214} y={192} s={1.46}><Fire /></At>
    <Person who="zoe" x={62} y={139} rh={[42, -58, -1]} lh={[36, -40, -1]} mood="sly" t={0.9} wears={{ top: 'b', bot: 'k' }}
      hold={<g transform="translate(50 -62) rotate(28)"><S d="M-20 -26H18V26H-20Z" f="p" /><S d="M18 -20L40 -26V-16L18 -8Z" f="p" /><S d="M-14 -10H12V12H-14Z" f="a" w={2.4} /><L d="M-16 -26Q-2 -42 12 -26" w={4} /></g>} />
    <L d="M152 86Q170 92 174 124" w={6} /><L d="M152 86Q170 92 174 124" w={2.4} l="b" />
  </>
);
const d68 = () => <><Bg f="bl" /><Dots d="M214 120m-110 0a110 110 0 1 0 220 0a110 110 0 1 0 -220 0" f="al" r={1.9} g={6} /><Floor f="b" /><Under x={62} y={205} r={34} />{p68()}</>;
export const p69 = () => (
  <>
    <L d="M196 206V120" w={12} /><L d="M196 206V120" w={6} l="g" />
    <Person who="marc" x={92} y={92} r={74} lf={[-14, 64, 1]} rf={[22, 60, -1]} lh={[-30, 0, 1]} rh={[34, 4, -1]} lg="open" rg="open" mood="sick" t={0.4} />
    <S d="M150 24H226L266 72L226 120H150Z" f="a" /><path d="M160 32H222L255 72L222 112H160Z" stroke="var(--xp)" strokeWidth="3.4" />
    <S d="M168 54L180 58L190 48L198 60L214 62L206 74L212 88L196 88L186 98L178 86L164 88L170 74Z" f="k" o={0} />
    <g transform="translate(150 78)"><S d="M-6 -26Q12 -26 12 0Q12 22 -6 22Z" f="a" w={0.1} /></g>
    <Rays x={186} y={72} r1={82} r2={96} n={6} from={-20} to={130} />
  </>
);
const d69 = () => <><Bg f="b" /><Floor f="bl" /><Under x={196} y={205} r={30} />{p69()}</>;
export const p70 = () => (
  <>
    <At x={196} y={205} s={1.1}><Sofa w={84} f="a" /></At>
    <Person who="nora" x={164} y={148} lf={[-6, 57, 1]} rf={[10, 57, -1]} lh={[-18, -4, 1]} rh={[30, -20, -1]} mood="proud" t={0.9} tilt={8} wears={{ top: 'b', wrap: 'p', wear: undefined }} /><Person who="omar" x={228} y={148} lf={[-10, 57, 1]} rf={[6, 57, -1]} lh={[-32, -22, 1]} rh={[20, -4, -1]} mood="proud" t={-0.9} tilt={-8} wears={{ top: 'p' }} />
    <Person who="tom" x={46} y={139} rh={[44, -42, -1]} lh={[-22, 4, 1]} mood="sulk" t={-0.4} wears={{ top: 'b', bot: 'k' }} hold={<At x={46} y={-36} s={1.2}><Candle f="p" /></At>} />
    <S d="M196 44C172 30 174 8 185 8C192 8 196 14 196 17C196 14 200 8 207 8C218 8 220 30 196 44Z" f="r" w={2.6} />
  </>
);
const d70 = () => <><Bg f="bl" /><Floor f="b" /><Under x={46} y={205} r={34} /><Under x={196} y={205} r={96} />{p70()}</>;
export const C07 = { 61: d61, 62: d62, 63: d63, 64: d64, 65: d65, 66: d66, 67: d67, 68: d68, 69: d69, 70: d70 };
