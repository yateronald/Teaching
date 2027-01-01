// 12. Une pie, on a pie: who has been moving the labels since eight o'clock? 300 by 250.
import { bars, C, Magpie, O, P, S } from '../kit';
import { Tag } from '../letters';

export const Pie = () => (
  <>
    <P d="M-10 -160H310V262H-10Z" f="#e98a93" /><P d={bars(-10, -160, 320, 440, 30, 13)} f="#f09ba1" />
    {/* The window of the kitchen, at sunrise */}
    <S d="M34 -40H266V206H34Z" f="#fff4e6" sh={3} /><P d="M44 -40H256V198H44Z" f="#ffc58f" /><P d="M44 128H256V198H44Z" f="#ffdca6" /><O x={196} y={150} r={40} f="#fff6dc" /><P d="M44 198V166H70V152H92V170H116L130 154L144 170H168V158H190V174H222V160H244V172H256V198Z" f="#c0566b" /><P d="M146 -40H154V198H146Z" f="#fff4e6" />
    <S d="M14 200H286V216H14Z" f="#fff4e6" sh={4} /><P d="M14 216H286V262H14Z" f="#9c3553" /><P d={bars(24, 216, 262, 46, 24, 9)} f="#c0566b" />
    {/* The other pie */}
    <path d="M84 118q-9 -10 0 -20q9 -9 0 -20M214 120q-9 -10 0 -20q9 -9 0 -20" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
    <S d="M56 158H244L226 202H74Z" f="d" sh={3} /><P d="M150 158H244L226 202H150Z" f="#5e3a0c" /><P d="M64 178H236L234 183H66Z" f="x" /><S d="M46 156Q50 126 150 124Q250 126 254 156Q250 166 238 160Q228 168 216 160Q206 168 194 160Q184 168 172 160Q162 168 150 160Q138 168 128 160Q116 168 106 160Q94 168 84 160Q72 168 62 160Q50 166 46 156Z" f="x" sh={3} /><P d="M150 124Q250 126 254 156Q250 166 238 160Q228 168 216 160Q206 168 194 160Q184 168 172 160Q162 168 150 160Z" f="#b97c1d" /><path d="M96 142l16 -5M190 137l16 5M120 150l12 -3M172 147l12 3" stroke={C.d} strokeWidth="4" strokeLinecap="round" />
    <g transform="translate(150 130) scale(1.18)"><Magpie holds={<g transform="translate(-2 2) rotate(-6)"><path d="M0 0L-4 10" stroke={C.r} strokeWidth="2" /><S d="M-34 14L-26 6H18L26 14V40H-34Z" f="i" sh={2} /><O x={-4} y={12} r={2.400} f="r" /><Tag t="PIE" x={-4} y={18} h={17} f={C.r} /></g>} /></g>
  </>
);
