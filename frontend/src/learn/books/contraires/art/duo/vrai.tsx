// 9. One word, two sides: the same word on both halves, and two contrary meanings.
import { At, L, O, P, R } from '../kit';
import { CAST, Person } from '../people';
import { Bust } from './gens';
import type { Two } from '.';

const floor = <R x={-60} y={78} w={240} h={30} f="b" />;
const key = (x: number, y: number, r = 0) => <At x={x} y={y} r={r}><O x={0} y={0} r={6} f="n" s="y" w={3.4} /><L d="M6 0H22M17 0V6M22 0V5" s="y" w={3.4} /></At>;
const soup = <><O x={60} y={66} r={38} ry={9} f="w" /><P d="M24 64Q30 88 60 88T96 64Z" f="w" /></>;
export const VRAI: Record<string, Two> = {
  louer: n => (n
    ? <>{floor}<Person who="paul" x={74} y={96} s={0.88} flip mood="laugh" t={0.6} lh={[-12, -46]} rh={[18, -64]} re={1} />{key(48, 40, -20)}</>
    : <>{floor}<At x={14} y={78}><R x={-20} y={-34} w={40} h={34} f="w" /><P d="M-27 -32L0 -56L27 -32Z" f="t" /><R x={-5} y={-18} w={11} h={18} f="v" /></At><Person who="awa" x={48} y={96} s={0.88} mood="smile" t={0.6} lh={[-12, -46]} rh={[18, -64]} re={1} />{key(66, 38, 20)}</>),
  apprendre: n => (n
    ? <><R x={-60} y={66} w={240} h={50} f="r" /><At x={64} y={78}><Person who="kid" x={0} y={30} s={1.5} mood="oh" t={-0.2} lh={[-12, -52]} rh={[12, -52]} /></At><P d="M36 60Q50 52 64 60V78Q50 70 36 78ZM92 60Q78 52 64 60V78Q78 70 92 78Z" f="w" /><L d="M41 64q9 -4 18 0M41 70q9 -4 18 0M69 64q9 -4 18 0M69 70q9 -4 18 0" s="c" w={1.6} /></>
    : <><R x={2} y={4} w={66} h={50} r={2} f="r" /><R x={6} y={8} w={58} h={42} f="#2a6b52" /><L d="M12 36L18 18L24 36M14 30H22M30 18V36H35Q41 32 35 27Q40 22 35 18H30" s="w" w={2.2} />{floor}<Person who="lin" x={64} y={102} s={0.98} flip mood="smile" t={0.7} lh={[-12, -46]} rh={[18, -84]} re={1} /></>),
  hote: n => (n
    ? <>{floor}<R x={60} y={-20} w={80} h={98} f="b" /><Person who="hugo" x={72} y={96} s={0.9} flip mood="laugh" t={0.7} lh={[-13, -44]} rh={[14, -50]} held={<><P d="M14 -50L20 -70L34 -62Z" f="w" /><O x={21} y={-73} r={4.6} f="t" /><O x={29} y={-75} r={4.6} f="y" /><O x={35} y={-68} r={4.6} f="t" /></>} /></>
    : <>{floor}<R x={6} y={-20} w={62} h={98} f="w" /><R x={12} y={-14} w={56} h={92} f="y" /><P d="M12 -14L-6 -22V88L12 78Z" f="t" /><Person who="ines" x={46} y={92} s={0.9} mood="laugh" t={0.7} lh={[-16, -72]} rh={[20, -58]} le={-1} re={1} /></>),
  personne: n => <>{floor}{n ? <><P d="M46 96V62Q46 50 54 48Q48 42 48 33Q48 21 60 21T72 33Q72 42 66 48Q74 50 74 62V96" f="n" s="w" w={2.6} dash="4 5" /></> : <Person who="rose" x={60} y={100} s={0.86} mood="smile" t={0} />}</>,
  plus: n => <><R x={-60} y={78} w={240} h={40} f="r" />{soup}{n ? <><O x={60} y={66} r={30} ry={6} f="#dfe4f3" /><L d="M92 40L70 64" s="c" w={4} /><O x={68} y={66} r={6} ry={3.4} f="c" /></> : <><O x={60} y={66} r={32} ry={6.6} f="#f08a3c" /><P d="M34 8L58 20V40Q58 46 50 44L30 34Q24 32 28 26Z" f="c" /><P d="M52 40Q56 52 54 64H48Q50 52 46 42Z" f="#f08a3c" /><L d="M30 16L8 2" s="c" w={5} /></>}</>,
  terrible: n => (n
    ? <><Bust look={{ ...CAST.marcel, top: 'c' }} mood="sad" /><At x={90} y={64}><R x={-15} y={0} w={34} h={26} f="d" /><O x={2} y={-3} r={13} ry={8} f="#7a8a5a" /><L d="M-3 -14q-4 -5 0 -9M6 -14q4 -5 0 -9" s="c" w={2} /></At></>
    : <><Bust look={{ ...CAST.ines, top: 't' }} mood="laugh" /><At x={28} y={60}><O x={0} y={4} r={22} ry={5} f="w" /><P d="M-14 2L0 -22L14 2Z" f="#f0b35a" /><O x={0} y={-22} r={5} f="#f1573a" /><P d="M-14 2q5 6 9 0q5 6 10 0q5 6 9 0Z" f="#fff3d0" /></At><L d="M22 22l-7 -7M38 12l-2 -9" s="t" w={2.6} /></>),
};
