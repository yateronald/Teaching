// Work and money.
import { Bull } from '../animals';
import { Baguette, Bread } from '../food';
import { At, Bg, Dot, F, Floor, L, O, Rays, S, T, Under } from '../ink';
import { Person } from '../people';
import { Bag, Clock } from '../things';

const d71 = () => (
  <>
    <Bg f="a" /><F d="M100 -900H200V1200H100Z" f="b" /><F d="M200 -900H1200V1200H200Z" f="k" /><L d="M100 -900V1200M200 -900V1200" w={4} />
    <S d="M-60 160H96V400H-60Z" f="al" o={0} /><S d="M14 206V74Q14 52 50 52Q86 52 86 74V206Z" f="p" /><S d="M22 80H78V122H22Z" f="al" /><Person who="marc" x={50} y={150} s={0.5} bust lh={[-20, -4, 1]} rh={[18, -66, -1]} mood="sleep" t={0} /><S d="M14 128H86V206H14Z" f="b" /><O x={28} y={150} r={6} f="p" /><O x={72} y={150} r={6} f="p" /><L d="M38 62H62M36 178H64M36 188H64" w={3} />
    <Person who="marc" x={136} y={164} s={0.62} bust lh={[-14, -2, 1]} rh={[34, -4, -1]} mood="sick" t={0.6} /><S d="M104 160H196V170H104Z" f="p" /><S d="M112 170H120V206H112ZM180 170H188V206H180Z" f="p" /><S d="M160 160V152H190V160ZM163 152V144H187V152ZM158 144V136H188V144ZM162 136V128H190V136Z" f="p" w={2.4} /><At x={150} y={74}><Clock r={18} h={7} m={30} /></At><S d="M104 206H196V400H104Z" f="bl" o={0} />
    <S d="M216 60H290V210H216Z" f="p" /><S d="M226 68H280V100H226Z" f="al" /><At x={253} y={92} s={0.62}><g transform="translate(0 86)"><Person who="marc" bust lh={[0, -30, 1]} rh={[0, -30, -1]} back="lr" mood="sleep" t={0.1} /></g></At><S d="M216 118Q252 108 290 118V210H216Z" f="a" /><F d="M264 34a16 16 0 1 0 18 -22a13 13 0 1 1 -18 22Z" f="b" /><S d="M204 210H400V400H204Z" f="al" o={0} />
  </>
);
export const p72 = () => (
  <>
    <S d="M96 186H286Q294 186 294 194V206H88V194Q88 186 96 186Z" f="m" /><O x={280} y={196} r={3.4} f="k" />
    {([[190, 186, 92, 0], [196, 169, 84, 2], [186, 152, 88, -2], [198, 134, 78, 3], [188, 117, 82, -3]] as const).map(([x, y, w, r]) => <At key={y} x={x} y={y} r={r}><Baguette w={w} /></At>)}
    <At x={160} y={98} s={0.9}><Bread /></At><At x={228} y={100} s={0.86} r={6}><Bread f="b" /></At><At x={194} y={78} s={0.92} r={-5}><Bread /></At><At x={204} y={57} s={0.74} r={8}><Bread f="b" /></At><At x={192} y={42} s={0.6} r={-10}><Bread /></At>
    <Person who="nora" x={46} y={139} lh={[-22, 4, 1]} rh={[26, -26, -1]} mood="worry" t={0.8} up={-2} wears={{ wear: 'apron', top: 'a', wrap: 'p' }} hold={<At x={27} y={-30} r={14}><S d="M-4 0V-14H4V0Z" f="k" o={0} /><S d="M-4 -14V-54Q7 -50 6 -14Z" f="p" w={2.6} /></At>} />
  </>
);
const d72 = () => <><Bg f="al" /><Floor f="a" /><Under x={46} y={205} r={32} f="p" />{p72()}</>;
export const p73 = () => (
  <>
    <At x={206} y={205} s={1.22} flip><Bull /></At>
    <Person who="lea" x={62} y={139} lh={[40, -28, -1]} rh={[50, -36, -1]} lf={[-28, 66, 1]} rf={[18, 66, -1]} lean={-10} mood="angry" t={0.9} wears={{ wear: undefined, top: 'p', bot: 'a' }} />
  </>
);
const d73 = () => <><Bg f="b" /><Floor f="bl" /><Under x={60} y={205} r={40} /><Under x={206} y={205} r={84} />{p73()}</>;
const d74 = () => (
  <>
    <Bg f="al" /><S d="M-60 176L64 132L84 206L-60 330ZM360 176L236 132L216 206L360 330Z" f="a" />
    <g className="xp-twirl"><T d="M100 136Q92 100 116 76" w={27} f="s3" /><L d="M108 72q8 -8 15 0" w={2.4} /></g><g className="xp-twirl is-back"><T d="M200 136Q208 100 184 76" w={27} f="s3" /><L d="M177 72q7 -8 15 0" w={2.4} /></g>
    <S d="M66 128Q150 108 234 128Q246 168 222 208Q150 224 78 208Q54 168 66 128Z" f="s3" />
    {[132, 152, 172, 192].map((y, i) => <g key={y}><T d={i % 2 ? `M222 ${y}H124` : `M78 ${y}H176`} w={22} f="s3" /><L d={i % 2 ? `M126 ${y - 5}q-7 5 0 10` : `M174 ${y - 5}q7 5 0 10`} w={2.2} /></g>)}
    <L d="M96 54A58 36 0 0 1 204 54" w={5.5} l="a" /><L d="M190 48L206 58L212 40" w={5.5} l="a" />
  </>
);
const d75 = () => (
  <>
    <Bg f="bl" /><Floor f="a" /><Under x={84} y={205} r={40} f="p" />
    <S d="M236 0H400V205H236Z" f="b" /><S d="M196 26H238V205H196Z" f="p" /><S d="M196 112A12 34 0 0 1 196 180Z" f="k" o={0} /><L d="M196 112A12 34 0 0 0 196 180" w={3} />
    <S d="M122 106H188V178H122Z" f="b" /><S d="M122 106L134 94H200L188 106Z" f="p" /><path d="M188 106L200 94V166L188 178Z" fill="var(--xb)" stroke="var(--xk)" strokeWidth="3" />
    <Person who="omar" x={68} y={146} lh={[46, -34, -1]} rh={[50, -10, -1]} lg="flat" rg="flat" lf={[-40, 59, 1]} rf={[-4, 59, -1]} lean={18} mood="sick" t={0.9} wears={{ top: 'a', shoe: 'k' }} />
    <L d="M26 40l-10 -10M40 24l-6 -14M62 18v-14" w={3} /><At x={108} y={36} s={0.5}><S d="M0 -34Q14 -14 13 -6Q11 4 0 4Q-11 4 -13 -6Q-14 -14 0 -34Z" f="p" /></At>
  </>
);
const d76 = () => (
  <>
    <Bg f="b" /><Floor f="al" /><Under x={150} y={205} r={70} />
    <T d="M124 158Q104 172 92 192" w={14} f="p" /><S d="M76 190L104 198L100 208L70 200Q70 190 76 190Z" f="k" o={0} /><T d="M178 158Q188 182 206 192" w={14} f="p" /><S d="M198 196Q200 186 208 186L232 184Q240 188 238 196L200 206Z" f="k" o={0} />
    <g className="xp-bob"><S d="M118 62V34Q118 22 130 22Q142 22 146 26Q150 22 162 22Q176 22 176 34V62Z" f="m" /><L d="M130 36H164M130 46H164" w={2.4} /></g>
    <S d="M86 72Q88 56 106 56H196Q214 56 216 72L222 152Q222 162 212 162H90Q80 162 80 152Z" f="a" /><S d="M108 62H192V70H108Z" f="k" o={0} />
    <T d="M82 108Q58 112 52 84" w={10} f="p" /><T d="M220 108Q244 118 254 96" w={10} f="p" /><O x={52} y={80} r={7} f="p" /><O x={255} y={92} r={7} f="p" />
    <O x={132} y={100} r={9} f="p" w={2.6} /><O x={168} y={100} r={9} f="p" w={2.6} /><Dot x={135} y={101} r={3.4} /><Dot x={171} y={101} r={3.4} /><L d="M128 124Q150 144 174 124" w={4} l="p" /><O x={204} y={140} r={6} f="p" w={2.4} />
    <L d="M40 128H14M46 148H24M30 168H8" w={3.4} />
  </>
);
const Eye = ({ r = 13, look = 0 }: { r?: number; look?: number }) => <g><O r={r} f="p" /><O x={look} r={r * 0.52} f="a" w={2.2} o={0} /><Dot x={look} r={r * 0.26} /></g>;
const d77 = () => (
  <>
    <Bg f="al" /><Floor f="b" /><Under x={60} y={205} r={34} />
    <S d="M126 126H400V205H126Z" f="p" /><S d="M118 116H400V128H118Z" f="m" />
    <Person who="lin" x={56} y={139} rh={[44, -38, -1]} lh={[36, -28, -1]} rg="flat" mood="proud" t={0.9} wears={{ pat: undefined, top: 'a', bot: 'k' }} />
    <At x={112} y={84}><Eye look={4} /></At><At x={138} y={98}><Eye look={4} /></At><L d="M112 66v-10M126 72l6 -8M150 82l8 -5" w={2.8} />
    <Person who="marc" x={256} y={128} bust lh={[-34, -28, 1]} rh={[24, -4, -1]} mood="smile" t={-0.9} />
    <At x={206} y={116} s={1.1}><Bag f="b" /></At><At x={196} y={52} r={-10}><S d="M-32 -13H24L34 0L24 13H-32Z" f="p" /><text x="-4" y="6" fontSize="17" textAnchor="middle" fill="var(--xk)" className="mt-poster">900 €</text></At><L d="M212 62L214 74" w={2.4} />
  </>
);
const Note = ({ f = 'a' }: { f?: string }) => <g><S d="M-17 -9Q-6 -13 2 -9T17 -9V9Q6 5 -2 9T-17 9Z" f={f} w={2.4} /><O r={4.4} f="p" w={2} /></g>;
export const p78 = () => (
  <>
    <S d="M150 -40H400V205H150Z" f="p" /><S d="M190 118H262V205H190Z" f="b" /><Dot x={252} y={164} r={3.6} />
    <S d="M186 18H276V98H186Z" f="al" /><Person who="awa" x={234} y={104} s={0.8} bust lh={[-52, -40, 1]} rh={[-30, -74, 1]} lg="open" rg="open" mood="laugh" t={-0.9} wears={{ pat: undefined, wear: undefined, top: 'b', wrap: 'a' }} /><S d="M180 96H282V108H180Z" f="m" /><L d="M182 18V98" w={5} />
    {([[142, 40, -20], [112, 26, 14], [120, 76, 30], [84, 60, -14], [62, 96, 20], [98, 116, -28], [40, 48, 10], [36, 140, -10], [80, 160, 24], [128, 150, -6], [22, 98, 34]] as const).map(([x, y, r], i) => <At key={i} x={x} y={y} r={r}><Note f={i % 3 === 1 ? 'p' : 'a'} /></At>)}
    {([[60, 200, 6], [104, 202, -8]] as const).map(([x, y, r], i) => <At key={i} x={x} y={y} r={r} s={0.9}><Note /></At>)}
  </>
);
const d78 = () => <><Bg f="bl" /><Floor f="b" />{p78()}</>;
const Wheat = ({ h = 60 }: { h?: number }) => <g><L d={`M0 0V${-h}`} w={2.8} /><S d={`M0 ${-h + 10}Q-9 ${-h} -6 ${-h - 10}Q0 ${-h - 26} 6 ${-h - 10}Q9 ${-h} 0 ${-h + 10}Z`} f="m" w={2.4} /><L d={`M0 ${-h - 18}v-9M-5 ${-h - 12}l-5 -8M5 ${-h - 12}l5 -8`} w={2} /></g>;
const d79 = () => (
  <>
    <Bg f="al" /><F d="M-900 168H1200V1200H-900Z" f="bl" /><L d="M-900 168H1200" />
    {[196, 214, 232, 250, 268, 286, 304].map((x, i) => <At key={x} x={x} y={176}><Wheat h={62 + (i % 3) * 8} /></At>)}{[205, 223, 241, 259, 277, 295].map((x, i) => <At key={x} x={x} y={206}><Wheat h={66 + (i % 2) * 8} /></At>)}
    {[14, 34, 150, 170, 186, 26, 120, 142].map((x, i) => <L key={i} d={`M${x} ${i > 4 ? 206 : 178}v-10m5 11v-8`} w={2.6} />)}
    <L d="M178 212L128 48" w={7} /><L d="M178 212L128 48" w={2.4} l="m" /><S d="M124 52Q70 22 20 62Q74 46 130 66Z" f="p" />
    <Person who="hugo" x={92} y={144} lf={[-14, 66, 1]} rf={[14, 66, -1]} lh={[-34, 4, 1]} rh={[34, 4, -1]} lg="open" rg="open" mood="sad" t={0.4} wears={{ hc: 'k', bot: 'a', shoe: 'k', pat: undefined, top: 'p' }} />
    <S d="M75 148L56 152L60 172L78 164ZM109 148L128 152L124 172L106 164Z" f="p" w={2.6} />
  </>
);
export const p80 = () => (
  <>
    <T d="M-300 150Q-20 150 30 104T86 82" w={16} f="m" cap="butt" /><T d="M600 150Q320 150 270 104T214 82" w={16} f="m" cap="butt" /><L d="M86 74l9 -3M88 81h10M87 88l9 4M214 74l-9 -3M212 81h-10M213 88l-9 4" w={2.6} />
    <L d="M22 104l10 10M40 90l8 12M58 80l6 13M278 104l-10 10M260 90l-8 12M242 80l-6 13M2 126l8 12M298 126l-8 12" w={2.4} />
    <Person who="zoe" x={150} y={139} lh={[-56, -56, 1]} rh={[56, -56, -1]} lf={[-20, 66, 1]} rf={[20, 66, -1]} mood="sick" t={0.1} wears={{ top: 'a', bot: 'k' }} />
    <Rays x={150} y={52} r1={44} r2={56} n={5} from={-50} to={50} />
  </>
);
const d80 = () => <><Bg f="b" /><Floor f="bl" /><Under x={150} y={205} r={40} />{p80()}</>;
export const C08 = { 71: d71, 72: d72, 73: d73, 74: d74, 75: d75, 76: d76, 77: d77, 78: d78, 79: d79, 80: d80 };
