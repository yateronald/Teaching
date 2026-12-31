// The wardrobe.
import { At, Bg, Dots, Floor, L, O, Rays, S, T, Under } from '../ink';
import { Fir, Glove, Hedgehog, Pocket, Shirt, Shoe, Snow, Trophy } from '../more';
import { CAST, Head, Person } from '../people';
import { Chair, House, Plate, Pointing, Tree } from '../things';
import { Heart } from './c03';

export const p31 = () => (
  <>
    <S d="M126 206Q126 197 137 197H146V206ZM156 206V197H166Q178 197 178 206Z" f="k" o={0} />
    <T d="M176 92Q206 92 214 66" w={14} f="a" /><At x={214} y={60} r={180}><S d="M-5.5 -3Q-13 1 -13 6Q-11.5 9.5 -8.5 6L-6 4.5L-6.5 14Q-5 18 -2.6 14.5L-1.4 9L-.4 17Q2 20.5 3.6 16.5L3.4 8.5L6.2 14Q9 16.6 9.4 12.5L6 -3Z" f="s2" w={2.6} o={0} /></At>
    <At x={148} y={86}><Glove f="a" cuff="p" /></At><L d="M134 112V140M148 112V146M162 112V140" w={2.6} l="p" />
    <T d="M148 82V66" w={16} f="s2" /><At x={148} y={48}><Head look={{ ...CAST.zoe, s: 's2' }} mood="laugh" t={0.4} /></At>
    
  </>
);
const d31 = () => (
  <>
    <Bg f="al" /><Floor f="b" /><Under x={148} y={205} r={48} />
    {p31()}
    <Rays x={148} y={120} r1={96} r2={110} n={5} from={-130} to={-60} /><Rays x={148} y={130} r1={86} r2={100} n={5} from={64} to={124} />
  </>
);
const Open = () => <g><S d="M-66 4Q-52 -2 -40 0Q-34 -14 -26 -18Q-18 -20 -17 -12Q-20 -4 -20 2H34Q46 2 46 9Q46 15 36 15H30Q40 16 39 22Q38 27 28 27H22Q28 28 27 33Q26 37 18 37L-20 40Q-44 44 -66 38Z" f="b" /><L d="M36 15H6M28 27H6" w={2.2} /><S d="M-82 -6H-58V48H-82Z" f="p" /></g>;
const d32 = () => (
  <>
    <Bg f="bl" /><Floor f="a" /><Under x={92} y={205} r={34} f="p" />
    <At x={204} y={112} s={0.8}><Open /></At>
    <Person who="marc" x={90} y={139} lh={[46, -6, -1]} rh={[52, -26, -1]} back="r" mood="worry" t={0.9} up={2} lean={6} wears={{ wear: undefined, top: 'p', pat: 'stripes' }} />
    <At x={214} y={113} s={1.2}><Hedgehog /></At><At x={196} y={132} s={0.8}><Open /></At>
    <L d="M194 36l-8 -12M216 32v-14M238 36l8 -12" w={3.2} />
  </>
);
export const p33 = () => <At x={150} y={112}><Pocket w={92} h={128} f="a"><At y={30} s={1.22} r={-8}><Trophy /></At></Pocket></At>;
const d33 = () => <><Bg f="b" /><Dots d="M150 80m-120 0a120 120 0 1 0 240 0a120 120 0 1 0 -240 0" f="p" r={1.7} g={6} /><Rays x={146} y={52} r1={92} r2={108} n={7} from={-70} to={76} w={3.4} />{p33()}</>;
export const p34 = () => (
  <>
    <Person who="nora" x={150} y={134} s={1.04} lh={[-42, -8, 1]} rh={[42, -8, -1]} mood="proud" t={0.3} wears={{ wrap: 'b', top: 'a' }} body="M-20 -49Q-20 -57 -8 -58H8Q20 -57 20 -49L34 40Q0 47 -34 40Z" />
    <At x={96} y={152} s={0.62} r={-12}><Pocket w={44} h={62} f="a"><At x={-22} y={2} s={0.8}><House w={44} h={52} f="p" roof="b" /></At><At x={16} y={2} s={0.9}><House w={34} h={80} f="b" roof="p" /></At></Pocket></At>
    <At x={204} y={152} s={0.62} r={12}><Pocket w={44} h={62} f="a"><At x={20} y={4} s={0.9}><Tree f="b" /></At><At x={-14} y={2} s={0.8}><House w={40} h={64} f="p" roof="b" /></At></Pocket></At>
  </>
);
const d34 = () => <><Bg f="al" /><Floor f="p" /><Under x={150} y={205} r={40} />{p34()}</>;
export const p35 = () => (
  <>
    <Person who="tom" x={96} y={139} mood="oh" t={-0.6} up={-2} lh={[-26, 4, 1]} rh={[27, -92, -1]} rg="flat" wears={{ shoe: 's2', top: 'p', bot: 'a' }} />
    <At x={196} y={203} s={0.98}><Shoe f="b" /></At><At x={228} y={207} s={0.98}><Shoe f="b" /></At>
  </>
);
const d35 = () => <><Bg f="a" /><Floor f="al" /><Under x={96} y={205} r={34} /><Under x={212} y={206} r={54} />{p35()}<path d="M128 214Q150 226 168 214" stroke="var(--xk)" strokeWidth="2.6" strokeDasharray="1 7" /></>;
export const p36 = () => (
  <>
    <At x={74} y={205}><Chair f="a" h={52} /></At><Person who="papi" x={78} y={146} lh={[24, 4, 1]} rh={[30, 4, -1]} lf={[36, 59, -1]} rf={[78, 6, -1]} toe={[0, -34]} mood="smile" t={0.9} up={1} wears={{ shoe: 's2', top: 'b' }} />
    <Person who="mamie" x={236} y={160} lf={[-20, 45, 1]} rf={[26, 45, -1]} toe={[180, 180]} lh={[-44, -14, 1]} rh={[-30, -8, 1]} mood="smile" t={-0.9} wears={{ top: 'a', wear: undefined, bot: 'k' }} />
    <At x={186} y={148} s={0.72} r={-34} flip><Shoe f="b" /></At>
    <g className="xp-bob"><At x={164} y={86} s={0.5}><Heart f="a" /></At></g>
  </>
);
const d36 = () => <><Bg f="bl" /><Floor f="b" /><Under x={76} y={205} r={34} /><Under x={236} y={205} r={34} />{p36()}</>;
export const p37 = () => (
  <>
    <Person who="hugo" x={150} y={139} lf={[-14, 66, 1]} rf={[14, 66, -1]} lh={[-26, 6, 1]} rh={[26, 6, -1]} lg="open" rg="open" mood="sad" t={0} wears={{ hc: 'k' }} />
    <S d="M60 78Q150 104 240 78Q246 66 226 64Q222 -20 150 -20Q78 -20 74 64Q54 66 60 78Z" f="a" /><S d="M75 48Q150 72 225 48L226 64Q150 90 74 64Z" f="b" />
  </>
);
const d37 = () => <><Bg f="p" /><Dots d="M-300 -300H600V205H-300Z" f="bl" r={2.2} g={7} /><Floor f="b" /><Under x={150} y={205} r={40} />{p37()}<At x={96} y={128} s={0.9} r={-8}><Pointing f="s3" sleeve="k" /></At><At x={204} y={132} s={0.9} flip r={8}><Pointing f="s1" sleeve="a" /></At></>;
const d38 = () => (
  <>
    <Bg f="b" /><At x={36} y={184} s={0.9}><Fir f="a" /></At><At x={266} y={180} s={0.74}><Fir f="a" /></At><S d="M-900 178Q90 160 180 180T1200 176V1200H-900Z" f="p" />
    <Person who="zoe" x={148} y={160} s={1.12} bust lh={[-26, 0, 1]} rh={[46, -70, -1]} rg="open" mood="laugh" t={-0.6} wears={{ h: 'none', top: 'a', wear: 'coat' }} hat={<g transform="translate(0 -9)"><S d="M-25 2Q-28 -40 0 -44Q28 -40 25 2L16 -4Q0 -10 -16 -4Z" f="a" /><S d="M-27 -14Q0 -24 27 -14L28 0Q0 -12 -28 0Z" f="p" /><O y={-50} r={10} f="p" /><T d="M-24 2Q-22 36 0 40Q22 36 24 2" w={7} f="a" l={2.4} /><S d="M0 41L-13 34V49ZM0 41L13 34V49Z" f="p" w={2.4} /></g>} />
    <S d="M-900 192Q90 184 190 196T1200 190V1200H-900Z" f="p" /><Snow at={[[24, 30], [60, 62], [84, 18], [212, 24], [232, 70], [270, 40], [20, 96], [102, 100], [218, 118], [284, 96], [190, 54], [-20, 50], [320, 70], [76, 130], [250, 140]]} />
    <L d="M232 100h40M240 112h52M228 124h30" w={3} l="p" />
  </>
);
const d39 = () => (
  <>
    <Bg f="al" /><Floor f="b" /><Under x={150} y={205} r={40} />
    <Person who="lin" x={150} y={139} lh={[-62, -20, 1]} rh={[62, -20, -1]} mood="sick" t={0} wears={{ pat: undefined, top: 'a', bot: 'k' }} body="M-19 -49Q-19 -57 -8 -58H8Q19 -57 19 -49Q18 -32 7 -20Q18 -10 19 6H-19Q-18 -10 -7 -20Q-18 -32 -19 -49Z"
      chest={<><T d="M-60 -20H60" w={9} f="b" cap="butt" l={2.6} /><S d="M-9 -28H9V-12H-9Z" f="p" w={2.6} /></>} />
    <L d="M70 100l-14 -6M66 120H50M230 100l14 -6M234 120h16" w={3.2} />
    <At x={250} y={204}><Plate r={32}><O y={-11} r={5} f="b" w={2.4} /></Plate></At>
  </>
);
export const p40 = () => (
  <>
    <L d="M-60 18Q150 34 360 14" w={3} />
    {([[38, 24, 'p', 'oui'], [106, 26, 'b', 'non'], [174, 26, 'a', 'si !']] as const).map(([x, y, f, t]) => <At key={t} x={x} y={y} s={0.9}><Shirt f={f}><S d="M-17 50H17V72H-17Z" f="p" w={2.2} /><text y="67" fontSize="16" textAnchor="middle" fill="var(--xk)" className="mt-poster">{t}</text></Shirt></At>)}
    <Person who="omar" x={248} y={139} lh={[-34, -62, 1]} lg="flat" rh={[24, 2, -1]} mood="worry" t={-0.9} up={-1} bare="top" wears={{ top: 's3', bot: 'k', shoe: 'a' }} />
  </>
);
const d40 = () => <><Bg f="bl" /><Floor f="a" />{p40()}</>;
export const C04 = { 31: d31, 32: d32, 33: d33, 34: d34, 35: d35, 36: d36, 37: d37, 38: d38, 39: d39, 40: d40 };
