// The poster of the phrase book: a coat pocket, and what sticks out of it. And the
// thirteenth poster of Joseph, which has the name that the reader gives it.
import type { ReactNode } from 'react';
import { dark, lit, n, P } from './ink';
import { Case, Cloud, Glow, Name } from './kit';
import { Person } from './people';
import { MEMORY } from './things12';

export const Poche = () => (
  <svg viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <path d="M0 0H300V400H0Z" fill={P.sea} /><path d={Array.from({ length: 30 }, (_, i) => `M${i * 14 - 120} 400L${i * 14} 0`).join('')} stroke={dark(P.sea, 0.12)} strokeWidth="3" />
    {/* the lapel, with a flower in it */}
    <path d="M0 0H70L128 148L66 128L86 176L0 330Z" fill={dark(P.sea, 0.3)} /><path d="M0 0H52L108 128L52 112L70 160L0 292Z" fill={dark(P.sea, 0.12)} /><path d="M0 0H16L44 98L0 180Z" fill={P.cream} /><path d="M0 0H6L20 92L0 130Z" fill={P.white} />
    <g transform="translate(50 128)">{[0, 72, 144, 216, 288].map(a => <path key={a} transform={`rotate(${a})`} d="M0 0Q-17 -10 -11 -26Q0 -34 11 -26Q17 -10 0 0Z" fill={a % 144 ? P.red : lit(P.red, 0.16)} />)}<path d="M0 0L13 -17" stroke={P.sun} strokeWidth="4" strokeLinecap="round" /><circle cx="14" cy="-18" r="3.600" fill={P.sun} /></g>
    {/* what is in the pocket */}
    <g transform="translate(222 204) rotate(9)"><path d="M-34 -112H34V60H-34Z" fill={P.cream} /><path d="M-34 -112L-11 -104V60H-34ZM11 -104L34 -112V60H11Z" fill={dark(P.cream, 0.14)} /><path d="M-28 -84Q-6 -98 6 -70T30 -52" stroke={P.red} strokeWidth="3" strokeDasharray="6 4" fill="none" /><path d="M-30 -56Q0 -40 32 -30V-10H-30Z" fill={P.lagoon} /><circle cx="20" cy="-78" r="5" fill={P.red} /></g>
    <g transform="translate(140 214) rotate(-5)"><path d="M-54 -146H52V60H-54Z" fill={dark(P.red, 0.34)} /><path d="M-48 -140H58V60H-48Z" fill={P.white} /><path d="M-60 -148H46Q50 -148 50 -144V60H-60Z" fill={P.red} /><path d="M-60 -148H-48V60H-60Z" fill={dark(P.red, 0.2)} />
      <circle cx="0" cy="-86" r="33" fill={P.sun} /><path d="M-26 -78Q-14 -100 0 -78T26 -78M-26 -64Q-14 -86 0 -64T26 -64" stroke={P.red} strokeWidth="5" fill="none" strokeLinecap="round" /><path d="M-18 -104L18 -112L10 -100L-2 -98L-8 -90L-12 -97Z" fill={P.white} />
      {[P.sun, P.lagoon, P.orange, P.violet, P.leaf].map((c, i) => <path key={c} d={`M50 ${-132 + i * 22}h10v16h-10Z`} fill={c} />)}<path d="M-30 -36H34M-22 -26H26" stroke={P.cream} strokeWidth="4" /></g>
    <g transform="translate(70 206) rotate(-13)"><path d="M-5 -92Q0 -102 5 -92V40H-5Z" fill={P.sun} /><path d="M0 -98Q3 -98 5 -92V40H0Z" fill={dark(P.sun, 0.16)} /><path d="M5 -84H9V-40H6V-78H5Z" fill={P.ink} /></g>
    {/* the pocket */}
    <path d="M36 196H266V400H36Z" fill={dark(P.sea, 0.42)} opacity=".5" transform="translate(6 7)" /><path d="M36 192L268 202V400H36Z" fill={P.navy} /><path d="M36 192L268 202V228L36 218Z" fill={dark(P.navy)} /><path d="M43 224L261 233M44 226V400M260 236V400" stroke={P.ice} strokeWidth="1.800" strokeDasharray="7 5" opacity=".75" fill="none" />
    <Name y={292} x={58} w={188} size={50} fill={P.cream}>EN POCHE</Name><path d="M58 308H246V312H58Z" fill={P.sun} />
  </svg>
);

export const DECORS = ['mer', 'montagne', 'ville', 'campagne'] as const;
export type Decor = typeof DECORS[number];
const tree = (x: number, y: number, h: number, w = h * 0.36) => `M${n(x)} ${n(y - h)}L${n(x + w / 2)} ${y}H${n(x - w / 2)}Z`;
/** The land of the last poster: the sky, and what is under it, down to y = 400. */
const LAND: Record<Decor, ReactNode> = {
  mer: <>
    <path d="M0 0H300V400H0Z" fill="#9ed6d8" /><Glow x={214} y={150} r={[92, 68, 44]} inks={['#c3e2cf', '#f3e3ae', P.sun]} /><Cloud x={66} y={132} s={0.7} /><path d="M0 190H300V400H0Z" fill={P.lagoon} /><path d="M0 222Q80 214 160 224T300 220V400H0Z" fill={P.sea} />
    <path d="M0 196L46 168L70 178L104 160L150 196Z" fill={P.green} /><path d="M104 160L150 196H92Z" fill={dark(P.green)} /><path d="M160 204H262M186 212H236" stroke="#fff3c9" strokeWidth="3" />
    <path d="M196 236L200 176L238 230Z" fill={P.white} /><path d="M192 234L195 186L168 230Z" fill={P.red} /><path d="M162 238H240L228 252H174Z" fill={P.navy} />
    <path d="M0 296Q90 268 190 288T300 276V400H0Z" fill="#fff3da" /><path d="M0 304Q90 276 190 296T300 284V400H0Z" fill={P.sand} />
  </>,
  montagne: <>
    <path d="M0 0H300V400H0Z" fill="#f6c69a" /><path d="M0 0H300V104H0Z" fill="#ef9f78" /><circle cx="62" cy="150" r="26" fill="#fff0c8" />
    <path d="M-20 262L70 140L112 196L176 104L320 262Z" fill={P.violet} /><path d="M176 104L320 262H196L210 214L184 178Z" fill={dark(P.violet)} /><path d="M176 104L206 137L194 150L184 140L172 156L160 140L150 141ZM70 140L88 164L78 168L70 160L60 170L52 164Z" fill={P.white} />
    <path d="M0 238Q70 214 150 236T300 226V400H0Z" fill={P.green} /><path d={[20, 44, 62, 236, 256, 282].map((x, i) => tree(x, 254, 44 + (i % 3) * 9)).join('')} fill={P.forest} />
    <path d="M96 252Q150 240 214 252L226 276Q150 292 84 276Z" fill={P.lagoon} /><path d="M118 258H176M130 268H196" stroke={P.ice} strokeWidth="3" /><path d="M0 296Q90 270 190 290T300 278V400H0Z" fill={P.leaf} />
  </>,
  ville: <>
    <path d="M0 0H300V400H0Z" fill={P.violet} /><path d="M0 126H300V400H0Z" fill="#8a6aa6" /><path d="M0 176H300V400H0Z" fill="#e58f83" /><circle cx="232" cy="136" r="21" fill={P.cream} />
    <path d="M0 274V196H26V180H54V212H72V150H84V136H92V150H104V274ZM196 274V172L214 156L232 172V206H250V188H278V214H300V274Z" fill={dark(P.violet, 0.2)} />
    <path d="M36 290V224L58 204L80 224V290ZM84 290V188H128V290ZM132 290V216H150V206H168V216H186V290ZM190 290V232L212 214L234 232V290ZM238 290V200H286V290Z" fill={P.night} />
    <path d={[[46, 232], [62, 232], [46, 252], [92, 198], [108, 198], [92, 218], [108, 238], [140, 226], [156, 246], [170, 226], [200, 240], [216, 256], [248, 212], [266, 212], [248, 232], [266, 252], [62, 270], [92, 258], [140, 264], [248, 270]].map(([x, y]) => `M${x} ${y}h8v11h-8Z`).join('')} fill={P.sun} />
    <path d="M0 286H300V400H0Z" fill={P.navy} /><path d="M0 286H300V292H0Z" fill={P.stone} /><path d="M20 304H90M130 300H230M60 314H150M200 316H280" stroke={P.sun} strokeWidth="3" opacity=".7" /><path d="M0 326Q150 314 300 326V400H0Z" fill={P.stone} /><path d="M0 326Q150 314 300 326V332Q150 320 0 332Z" fill={dark(P.stone, 0.2)} />
  </>,
  campagne: <>
    <path d="M0 0H300V400H0Z" fill="#cfe7e4" /><Cloud x={226} y={128} s={0.8} /><Cloud x={72} y={150} s={0.5} flip />
    <path d="M0 214Q80 172 170 206T300 190V400H0Z" fill="#7ea55c" /><g transform="translate(-6 0)"><path d="M196 214V170L206 142L216 170V214Z" fill={P.white} /><path d="M196 170L206 142L216 170Z" fill={P.brick} /><path d="M218 214V190H240V214ZM172 214V194H194V214ZM242 214V196H258V214Z" fill={P.cream} /><path d="M215 191L229 180L243 191ZM169 195L183 185L197 195ZM239 197L250 188L261 197Z" fill={P.red} /></g><path d="M150 214Q170 200 200 208T270 206V220H150Z" fill="#7ea55c" />
    <path d="M0 250Q110 196 200 232T300 216V400H0Z" fill={P.sun} /><path d="M0 262Q110 208 200 244M0 276Q120 220 230 256M20 288Q130 236 270 262" stroke={dark(P.sun, 0.2)} strokeWidth="4" fill="none" />
    <path d="M40 252Q32 200 42 176Q54 200 46 252ZM62 244Q55 206 63 184Q73 206 67 244Z" fill={P.forest} /><path d="M0 296Q90 262 190 284T300 266V400H0Z" fill={P.leaf} /><path d="M150 400Q128 330 176 296Q210 270 196 240L202 238Q222 272 196 302Q164 336 214 400Z" fill={P.cream} />
  </>,
};
/** The thirteenth poster. This time there are people on it. */
export function Affiche({ place, decor, mark }: { place: string; decor: Decor; mark: string }) {
  const name = (place.trim() || 'Où allez-vous ?').toLocaleUpperCase('fr'), size = Math.min(58, 262 / (0.69 * Math.max(4, name.length))), night = decor === 'ville';
  return (
    <svg viewBox="0 0 300 400" className="vy-affiche" role="img" aria-label={`A travel poster: ${place.trim() || 'the place is not chosen yet'}`}>
      {LAND[decor]}
      <text x="150" y={62 + size * 0.36} textAnchor="middle" className="vy-poster" fontSize={n(size)} fill={night ? P.cream : P.navy}>{name}</text>
      <g transform="translate(112 372) scale(.94)"><Person who="joseph" arm={[-150, -165]} far={[12, 20]} mood="smile" /></g>
      <g transform="translate(176 374) scale(.94)"><Person who="maya" flip arm={[8, 22]} far={[24, 40]} mood="smile" /></g>
      <Case x={238} y={372} s={0.74} fill={P.red}><g transform="translate(0 -26)"><path d="M-15 -11H15V11H-15Z" fill={P.cream} /><text x="0" y="6" textAnchor="middle" className="vy-poster" fontSize="17" fill={P.navy}>{mark}</text></g></Case>
      <g transform="translate(52 366) scale(.5)">{MEMORY.boussole}</g>
      <path d="M0 372H300V400H0Z" fill={P.navy} /><text x="152" y="385.500" textAnchor="middle" className="vy-poster" fontSize="11.500" letterSpacing="4" fill={P.cream}>BON VOYAGE !</text>
      <path d="M5 5H295V395H5Z" fill="none" stroke={P.white} strokeWidth="10" />
    </svg>
  );
}
