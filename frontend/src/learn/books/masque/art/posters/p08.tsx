// 8. Un régime: a bunch of bananas, on a throne, on the scales. The three meanings in one picture. 300 by 250.
import { bars, C, O, P, S } from '../kit';
import { Tag } from '../letters';

const BANANA = 'M-7 -4Q-13 22 -8 44Q-4 60 4 62Q8 62 8 56Q14 34 8 -4Z';
const Hand = ({ y, n, w, s = 1 }: { y: number; n: number; w: number; s?: number }) => (
  <g transform={`translate(150 ${y}) scale(${s})`}>{Array.from({ length: n }, (_, i) => i).sort((a, b) => Math.abs(b - (n - 1) / 2) - Math.abs(a - (n - 1) / 2)).map(i => { const k = i / (n - 1) - 0.5; return <g key={i} transform={`translate(${k * w} ${Math.abs(k) * -10}) rotate(${-k * 74})`}><P d={BANANA} f="n" o={0.3} t="translate(0 4)" /><P d={BANANA} f={i % 2 ? '#ffd766' : 'l'} /><P d="M2 -4H8Q14 34 8 56Q8 62 4 62Q6 30 2 -4Z" f="x" /><P d="M0 58H8V64H1Z" f="d" /></g>; })}</g>
);
export const Regime = () => (
  <>
    <P d="M-10 -160H310V262H-10Z" f="#35435d" /><P d={bars(-10, -160, 320, 440, 36, 18)} f="#3a4966" />
    {/* The throne of the Ancien Régime */}
    <S d="M84 268V72Q84 30 150 22Q216 30 216 72V268Z" f="x" sh={4} /><P d="M94 268V76Q94 40 150 34Q206 40 206 76V268Z" f="r" /><P d={Array.from({ length: 5 }, (_, j) => Array.from({ length: 4 }, (_, i) => `M${110 + i * 26 + (j % 2) * 12} ${70 + j * 34}l5 7l-5 7l-5 -7Z`).join('')).join('')} f="w" /><O x={84} y={74} r={10} f="l" sh={2} /><O x={216} y={74} r={10} f="l" sh={2} />
    {/* The bunch */}
    <P d="M143 68H157L160 196H140Z" f="#6a8f3a" /><P d="M150 68H157L160 196H150Z" f="#4c6b27" /><Hand y={150} n={8} w={92} s={0.86} /><Hand y={118} n={8} w={96} /><Hand y={86} n={7} w={70} s={0.92} />
    {/* The crown, and the tape */}
    <g transform="translate(150 74)"><S d="M-30 0L-36 -34L-18 -16L0 -42L18 -16L36 -34L30 0Z" f="l" sh={3} /><P d="M0 -42L18 -16L36 -34L30 0H0Z" f="x" /><P d="M-31 -5H31V3H-31Z" f="d" /><O x={-36} y={-36} r={4} f="h" /><O x={0} y={-45} r={4.500} f="h" /><O x={36} y={-36} r={4} f="h" /><O x={0} y={-1} r={3} f="ml" /><O x={-15} y={-1} r={2.400} f="h" /><O x={15} y={-1} r={2.400} f="h" /></g>
    <path d="M86 160Q150 188 214 158" fill="none" stroke={C.n} strokeOpacity=".3" strokeWidth="13" transform="translate(0 4)" /><path d="M86 160Q150 188 214 158" fill="none" stroke={C.i} strokeWidth="13" /><path d="M88 163Q150 190 212 161" fill="none" stroke={C.r} strokeWidth="5" strokeDasharray="1.500 6" /><S d="M206 152L222 150L228 206L214 210Z" f="i" sh={2} /><path d="M213 164h7M214 172h9M215 180h7M216 188h9M217 196h7" stroke={C.r} strokeWidth="1.500" />
    {/* The scales */}
    <S d="M66 250V226Q66 212 82 212H218Q234 212 234 226V250Z" f="i" sh={0} /><P d="M150 212H218Q234 212 234 226V250H150Z" f="k" /><P d="M108 250Q108 219 150 219Q192 219 192 250Z" f="#1f2a40" /><path d="M116 250Q118 226 150 225Q182 226 184 250" fill="none" stroke={C.i} strokeWidth="3" strokeDasharray="1.500 5" /><path d="M150 252L176 230" stroke={C.h} strokeWidth="3.500" strokeLinecap="round" /><Tag t="KG" x={135} y={237} h={9} f={C.i} />
  </>
);
