// 9. Un smoking: no smoking. The sign on the door is very clear, and he has nothing else to wear. 300 by 250.
import { bars, C, Clip, O, P, S } from '../kit';
import { Folk } from '../folk';
import { Tag } from '../letters';

const RING = 'M0 -76A76 76 0 1 1 -.1 -76Z';
/** A gentleman who has done nothing wrong. */
export const InDinner = () => (
  <Folk skin="a" hair="short" hc="n" top="n" coat low="n" low2="n" look="oh" l={[[-48, -206], [-74, -226]]} lh="open" r={[[48, -206], [72, -226]]} rh="open"><P d="M-13 -242H13L6 -176H-6Z" f="#fff" /><P d="M0 -242H13L6 -176H0Z" f="#d9e6ec" /><P d="M-13 -242L-26 -228L-20 -212L-5 -174ZM13 -242L26 -228L20 -212L5 -174Z" f="q" /><P d="M0 -234L-15 -243V-225ZM0 -234L15 -243V-225Z" f="h" /><O y={-234} r={4} f="r" /><O x={0} y={-166} r={2.500} f="l" /></Folk>
);
export const NoSmoking = () => (
  <>
    <P d="M-10 -160H310V262H-10Z" f="#5aa1bd" /><P d={bars(-10, -160, 320, 440, 34, 17)} f="#64abc6" /><P d="M-10 236H310V262H-10Z" f="#0b3042" /><P d="M-10 236H310V239H-10Z" f="b" />
    <g transform="translate(104 136)">
      <P d={RING} f="n" o={0.3} t="translate(0 6)" /><P d={RING} f="#fffaf4" />
      <Clip d={RING}><g transform="translate(0 6) scale(.92)">
        <P d="M-24 -50H24V60H-24Z" f="#fff" /><P d="M0 -50H24V60H0Z" f="#d9e6ec" /><S d="M-14 -56L-34 -48Q-54 -40 -58 -14L-66 52H-46L-42 8L-40 66H40L42 8L46 52H66L58 -14Q54 -40 34 -48L14 -56L4 8H-4Z" f="n" sh={0} /><P d="M14 -56L34 -48Q54 -40 58 -14L66 52H46L42 8L40 66H0V8H4Z" f="p" /><P d="M-14 -56L-34 -44L-28 -24L-34 -16L-3 30V8ZM14 -56L34 -44L28 -24L34 -16L3 30V8Z" f="q" /><O x={0} y={42} r={3} f="l" /><P d="M0 -46L-18 -57V-35ZM0 -46L18 -57V-35Z" f="h" /><O y={-46} r={4.500} f="r" /><P d="M24 -4L38 -6L36 0L24 1Z" f="i" />
      </g></Clip>
      <path d="M0 -67A67 67 0 1 1 -.1 -67ZM-47 -47L47 47" fill="none" stroke={C.r} strokeWidth="17" /><path d="M0 -74A74 74 0 1 1 -.1 -74Z" fill="none" stroke={C.w} strokeWidth="3" />
    </g>
    <S d="M44 219H164V245H44Z" f="#fffaf4" sh={3} /><Tag t="NO SMOKING" x={104} y={224} h={16} f={C.r} />
    <g transform="translate(238 262) scale(.68)"><InDinner /></g>
  </>
);
