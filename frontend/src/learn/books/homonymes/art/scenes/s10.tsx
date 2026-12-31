// Chapter 10: all the pairs at the seaside. The veil under the sail, the pan on the stove, the lap of the tower.
import { A, C, F, L, Rays, Tube, X } from '../ink';
import { Tower, Veil } from '../cards/c10';
import { VERNET, Person } from '../people';
import { Cloud } from '../kit';
import { Wheel } from '../cards/c08';
import { Worm } from '../worm';

export const SPOTS10: Record<string, [number, number, number, number]> = { a: [28, 16, 74, 150], b: [6, 134, 90, 104], c: [208, 8, 78, 92], d: [156, 74, 62, 84], e: [190, 212, 88, 92], f: [178, 176, 118, 34] };
export function S10() {
  return (
    <>
      <F d="M-200 -200H520V120H-200Z" f="bl" /><C x={150} y={24} r={15} f="y" /><Rays x={150} y={24} r1={19} r2={27} n={14} l="yd" /><Cloud x={-50} y={36} s={1.1} /><Cloud x={128} y={62} s={0.62} /><Cloud x={360} y={30} s={1} />
      <F d="M-200 104H520V200H-200Z" f="b" p="wv" /><L d="M-200 104H520" />
      {/* The boat: a bride under the sail */}
      <X d="M206 0H211V142H206Z" f="o" /><X d="M213 6Q292 50 288 122H213Z" f="w" p="ckr" /><F d="M244 28Q292 66 288 122H262Q272 66 244 28Z" p="h" /><X d="M206 0L188 5L206 11Z" f="y" />
      <A x={186} y={104} s={0.98}><Veil /></A>
      <X d="M134 138H300Q294 172 266 174H166Q140 170 134 138Z" f="od" p="hz" /><X d="M130 134H304V142H130Z" f="r" /><C x={166} y={155} r={5} f="bl" /><C x={190} y={155} r={5} f="bl" /><C x={214} y={155} r={5} f="bl" /><L w={2} l="w" d="M120 168Q134 160 146 170T172 172M250 174Q270 164 286 172T312 170" />
      {/* The quay */}
      <X d="M-200 172Q-60 158 60 164Q130 172 176 184H520V520H-200Z" f="yl" /><F d="M-200 240Q100 220 520 248V520H-200Z" p="dw" /><L w={1.1} d="M120 196H142M36 262H58M112 276H140M244 192H262" />
      {/* The tower, and the lap of the tower */}
      <A x={64} y={168} s={1.62}><Tower /></A>
      <path d="M-12 196Q-16 232 64 234T144 196" fill="none" stroke="#df3239" strokeWidth="3" strokeDasharray="7 6" /><F d="M-10 176Q60 160 138 178Q120 166 64 164Q10 166 -10 176Z" p="hh" />
      <A x={44} y={236}><F d="M-34 0Q0 6 44 0Q10 -4 -34 0Z" p="hh" /><A x={-20} y={-16}><Wheel r={15} /></A><A x={28} y={-16}><Wheel r={15} f="b" /></A><L w={3.4} l="g" d="M-20 -16L-8 -36H18L4 -16ZM-8 -36L4 -16M18 -36L28 -16M16 -42L18 -36" /><L w={2.4} d="M12 -43H24M-14 -40H-2" />
        <Tube d="M-4 -46L10 -32L4 -14" w={8} f="b" /><X d="M0 -14H12V-9H0Z" f="k" /><X d="M-14 -44Q-14 -70 2 -72Q14 -70 10 -56L2 -42Z" f="r" p="sz" /><Tube d="M4 -62L14 -52L22 -46" w={7} f="r" /><A x={7} y={-84} s={0.66} r={6}><Person {...VERNET.sami} face={{ ...VERNET.sami.face, eyes: 'open', mouth: 'grin' }} head /></A></A>
      {/* The stove, and the pan on the stove */}
      <F d="M182 306Q236 316 300 304Q270 296 230 298Z" p="hh" /><X d="M244 284V170Q244 160 254 160H520V174H258V284Z" f="k" /><A x={234} y={304} s={1.6}><X d="M-30 -62H30V-54H-30Z" f="k" /><X d="M-27 -54H27V-8H-27Z" f="sd" /><F d="M12 -54H27V-8H12Z" p="h" /><X d="M-18 -44H18V-18H-18Z" f="k" /><X d="M-11 -19Q-16 -29 -7 -36Q-6 -30 -2 -31Q-3 -39 4 -42Q3 -34 9 -32Q14 -25 9 -19Z" f="o" /><X d="M-5 -19Q-7 -25 -1 -29Q0 -25 4 -25Q6 -21 3 -19Z" f="y" /><X d="M-24 -8H-17L-19 0H-25ZM24 -8H17L19 0H25Z" f="k" /></A>
      <X d="M254 198H300Q304 198 304 202T300 206H254Z" f="od" /><X d="M188 194H262Q260 206 250 206H200Q190 206 188 194Z" f="k" /><C x={225} y={194} r={37} ry={6} f="sd" /><X d="M202 193Q212 186 224 189Q240 184 248 193Q236 199 222 197Q208 199 202 193Z" f="w" /><C x={226} y={190} r={7} ry={4.6} f="y" /><L w={2} l="sd" d="M210 182Q204 174 212 168T212 154M236 180Q242 172 234 166T236 152" />
      <A x={126} y={300} s={0.98}><Worm /></A>
    </>
  );
}
