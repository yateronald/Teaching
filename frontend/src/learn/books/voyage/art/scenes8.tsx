// On the way up to the volcano: above the bay, among the clouds.
import { dark, P } from './ink';
import { Cloud } from './kit';
import { Person } from './people';

/** 300 by 250. */
export const Sentier = () => (
  <svg viewBox="0 0 300 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <path d="M0 0H300V250H0Z" fill="#9fd9dc" /><path d="M0 0H300V60H0Z" fill="#86cbd1" /><circle cx="44" cy="36" r="17" fill={P.sun} />
    {/* the sea and the other side of the bay */}
    <path d="M0 98H300V170H0Z" fill={P.sea} /><path d="M0 98H300V112H0Z" fill={P.lagoon} /><path d="M0 98Q30 84 62 90Q92 78 124 98Z" fill={P.green} opacity=".75" /><path d="M20 122H54M96 118H132M66 136H108" stroke="#5fb3c6" strokeWidth="2.600" />
    <path d="M70 118V100L82 117Z" fill={P.white} /><path d="M66 119H86L82 124H70Z" fill={P.red} />
    {/* the top */}
    <path d="M150 170Q196 126 222 66L234 70L246 58L262 66Q280 96 300 112V170Z" fill={P.green} /><path d="M150 170Q196 126 222 66L234 70Q226 118 196 170Z" fill={P.forest} /><Cloud x={236} y={58} s={0.72} /><Cloud x={120} y={30} s={0.5} />
    <path d="M246 170Q236 150 254 136T252 108Q246 100 252 90" stroke={P.sand} strokeWidth="4" fill="none" />
    {/* the slope, and the path */}
    <path d="M0 160Q70 138 150 158T300 150V250H0Z" fill={P.leaf} /><path d="M0 188Q80 168 170 190T300 182V250H0Z" fill="#6f9a42" /><path d="M60 250Q92 222 150 214T226 184Q246 172 244 156L254 156Q262 178 244 192Q214 212 184 222Q150 232 142 250Z" fill={P.sand} />
    {/* the sign */}
    <path d="M22 110H28V204H22Z" fill={P.woodD} /><path d="M4 104H58L68 113L58 122H4Z" fill={P.wood} /><path d="M46 128H4L-2 135L4 142H46Z" fill={P.wood} /><text x="33" y="117.500" textAnchor="middle" fontSize="11" className="vy-poster" fill={P.cream}>SOMMET</text><text x="25" y="139" textAnchor="middle" fontSize="9" className="vy-poster" fill={P.cream}>PLAGE</text>
    {/* bushes and a flower */}
    <path d="M262 214q-12 -30 -30 -32q8 18 22 34ZM266 214q-4 -36 8 -50q8 20 0 50ZM272 214q10 -28 28 -34q-2 22 -20 36Z" fill={P.forest} /><path d="M272 170q-10 -4 -10 -13q10 0 12 8q2 -10 12 -10q0 10 -10 15Z" fill={P.red} />
    {/* Joseph rests on a rock, his shoes in his hand */}
    <path d="M56 232Q56 200 84 200H108Q126 202 128 232Z" fill={P.slate} /><path d="M56 232Q56 200 84 200Q78 214 82 232Z" fill={dark(P.slate)} />
    <g transform="translate(92 246) scale(1)"><Person who="joseph" legs="sit" mood="sad" arm={[26, 74]} far={[8, 40]} look={{ shoes: P.white }} hold={<g transform="translate(2 -2) rotate(14)"><path d="M0 -8H12Q14 0 28 2Q32 4 31 9H0Z" fill={P.woodD} /><path d="M0 9H31V12H0Z" fill={P.ink} /></g>} /></g>
    <g transform="translate(160 246) scale(1.06)"><Person who="maya" legs="stand" mood="smile" bag={P.lagoon} arm={[56, 140]} far={[50, 130]} hold={<g transform="translate(4 -4)"><path d="M-8 -7H12V7H-8Z" fill={P.ink} /><path d="M-3 -10H5V-7H-3Z" fill={P.ink} /><circle cx="3" r="4.400" fill={P.lagoon} /></g>} /></g>
    <g transform="translate(236 248) scale(1.08)"><Person who="guide" flip mood="talk" arm={[-60, -100]} far={[20, 50]} bag={P.orange} /></g>
  </svg>
);
