// 2. People: half of a face says one thing, the other half the contrary.
import type { ReactNode } from 'react';
import { At, L, O, P, R } from '../kit';
import { CAST, HeadOf, type Look, type Mood } from '../people';
import type { Two } from '.';

/** Somebody from the front, down to the chest. */
export const Bust = ({ look, mood, s = 1.56, children, wide = 15 }: { look: Look; mood: Mood; s?: number; children?: ReactNode; wide?: number }) => (
  <At x={60} y={166 * (s / 1.56)} s={s}><P d={`M${-wide} -40V-62Q${-wide + 1} -72 -5 -74H5Q${wide - 1} -72 ${wide} -62V-40Z`} f={look.top} /><P d="M-3.4 -76H3.4Q2.6 -71.6 0 -71.6T-3.4 -76Z" f={look.s} /><HeadOf look={look} mood={mood} />{children}</At>
);
const desk = <R x={-60} y={74} w={240} h={40} f="r" />;

export const GENS: Record<string, Two> = {
  bavard: n => <><Bust look={CAST.marcel} mood={n ? 'calm' : 'laugh'} />{n ? <L d="M52 43.5h16M54 41v5M58 41v5M62 41v5M66 41v5" s="d" w={1.4} /> : <L d="M96 36l12 -7M99 46h14M96 56l12 7M24 36l-12 -7M21 46h-14M24 56l-12 7" s="t" w={3.2} />}</>,
  genereux: n => <><Bust look={CAST.awa} mood={n ? 'angry' : 'smile'} />{n ? <><P d="M40 90V72Q44 64 60 64Q76 64 80 72V90Z" f="#8a5a2c" /><L d="M50 65q10 6 20 0" s="y" w={2.4} /><O x={42} y={76} r={6} f="s4" /><O x={78} y={76} r={6} f="s4" /></> : <><R x={38} y={62} w={44} h={26} f="w" /><R x={56} y={62} w={8} h={26} f="y" /><P d="M60 62Q46 50 42 58Q46 64 60 62Q74 64 78 58Q74 50 60 62Z" f="y" /><O x={37} y={78} r={6} f="s4" /><O x={83} y={78} r={6} f="s4" /></>}</>,
  gai: n => <><Bust look={CAST.rose} mood={n ? 'sad' : 'laugh'} />{n ? <L d={Array.from({ length: 9 }, (_, i) => `M${6 + i * 14} ${8 + (i % 3) * 9}l-3 9`).join('')} s="c" w={2} /> : <><O x={14} y={16} r={8} f="y" /><O x={106} y={16} r={8} f="y" /></>}{!!n && <P d="M66 45q3 5 0 7q-3 -2 0 -7Z" f="#8fd0ff" />}</>,
  courageux: n => (
    <>
      <Bust look={{ ...CAST.hugo, top: 'c' }} mood={n ? 'oh' : 'smile'} />
      {n ? <P d="M44 26Q43 4 60 4Q77 4 76 26L72 30V36H48V30Z" f="b" /> : <P d="M46 26Q43 6 60 6Q77 6 74 26L71 24H49Z" f="b" />}<P d="M60 5Q52 -8 60 -10Q68 -8 60 5Z" f="t" />
      {n ? <><P d="M24 44H96V70Q92 96 60 104Q28 96 24 70Z" f="t" /><P d="M54 44H66V102H54ZM24 60H96V71H24Z" f="w" /><O x={34} y={46} r={5} f="s1" /><O x={86} y={46} r={5} f="s1" /><L d="M12 30q-4 5 0 10t0 10M108 30q4 5 0 10t0 10" s="y" w={2} /></> : <><P d="M30 62V-4L34 -12L38 -4V62Z" f="w" /><P d="M24 60H44V65H24Z" f="y" /><P d="M82 62V-4L86 -12L90 -4V62Z" f="w" /><P d="M76 60H96V65H76Z" f="y" /><O x={34} y={71} r={6} f="s1" /><O x={86} y={71} r={6} f="s1" /></>}
    </>
  ),
  travailleuse: n => (n
    ? <><At y={22}><Bust look={CAST.lin} mood="sleep" /></At>{desk}<L d="M84 26h9l-9 10h9M98 10h11l-11 12h11" s="y" w={2.8} /></>
    : <><Bust look={CAST.lin} mood="calm" />{desk}<P d="M32 74L36 58Q48 54 60 60Q72 54 84 58L88 74Q72 70 60 76Q48 70 32 74Z" f="w" /><L d="M60 60V76M42 63l12 1M42 67l12 1M66 64l12 -1M66 68l12 -1" s="b" w={1.4} /><R x={96} y={56} w={12} h={18} f="t" /><R x={12} y={62} w={18} h={12} f="t" /><R x={10} y={56} w={18} h={6} f="c" /></>),
  calme: n => (
    <>
      <Bust look={CAST.paul} mood={n ? 'angry' : 'smile'} />
      <P d="M-60 -20H180V8H-60Z" f="d" /><P d="M60 98a30 30 0 1 1 .1 0ZM60 91a23 23 0 1 0 -.1 0Z" f="d" /><R x={37} y={65} w={46} h={6} f="d" /><O x={60} y={68} r={7} f="d" />
      {n ? <><O x={52} y={67} r={5.4} f="s3" /><O x={68} y={67} r={5.4} f="s3" /><L d="M60 34M18 60l-9 -6M16 70h-11M102 60l9 -6M104 70h11" s="t" w={3} /><P d="M74 30q3 5 0 7q-3 -2 0 -7Z" f="#8fd0ff" /></> : <><O x={33} y={58} r={5.4} f="s3" /><O x={87} y={58} r={5.4} f="s3" /></>}
    </>
  ),
};
