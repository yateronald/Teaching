// 5. What one does, and what undoes it.
import { At, L, Letters, O, P, R } from '../kit';
import { CAST, Person } from '../people';
import { Bust } from './gens';
import type { Two } from '.';

const floor = <R x={-60} y={78} w={240} h={30} f="b" />;
export const OUVRIR: Record<string, Two> = {
  porte: n => <>{floor}<R x={30} y={2} w={60} h={78} f="v" />{n ? <><R x={35} y={7} w={50} h={73} f="t" /><R x={42} y={14} w={15} h={24} f="v" /><R x={63} y={14} w={15} h={24} f="v" /><R x={42} y={46} w={15} h={26} f="v" /><R x={63} y={46} w={15} h={26} f="v" /><O x={79} y={43} r={2.4} f="y" /></> : <><R x={35} y={7} w={50} h={73} f="y" /><O x={62} y={30} r={10} f="w" /><P d="M35 66Q50 54 66 64T85 60V80H35Z" f="#46b483" /><P d="M35 7L12 0V88L35 80Z" f="t" /><P d="M31 14L17 10V38L31 38Z" f="v" /><P d="M31 46L17 48V78L31 73Z" f="v" /><O x={16} y={44} r={2.2} f="y" /></>}</>,
  lampe: n => <>{floor}{!n && <P d="M42 34L8 80H112L78 34Z" f="#fff" o={0.75} />}<R x={57} y={34} w={6} h={42} f="d" /><P d="M42 78Q42 70 60 70T78 78Z" f="d" /><P d="M46 8H74L84 38H36Z" f={n ? 't' : 'y'} />{!n && <L d="M60 0v-6M34 6l-5 -5M86 6l5 -5" s="y" w={3} />}<L d="M72 38V52" s="k" w={1.3} /><O x={72} y={54} r={2.2} f="t" /></>,
  chapeau: n => (
    <><At y={9}>
      <Bust look={{ ...CAST.awa, h: 'curls', hc: 'd', top: 'a' }} mood="smile" />
      {n ? <><At x={98} y={52} r={24}><P d="M-26 6H26V0H15L12 -20H-12L-15 0H-26Z" f="t" /><R x={-14.5} y={-6} w={29} h={6} f="y" /></At><O x={78} y={64} r={6} f="s4" /><L d="M72 94Q86 84 79 68" s="a" w={9} /><O x={78} y={64} r={6} f="s4" /></> : <><P d="M28 20H92V14H78L75 -8H45L42 14H28Z" f="t" /><R x={42.5} y={7} w={35} h={7} f="y" /><L d="M40 90Q20 66 34 24" s="a" w={9} /><O x={34} y={20} r={6} f="s4" /></>}
    </At></>
  ),
  escalier: n => <><At y={13}><P d="M-60 90V82H10V70H30V58H50V46H70V34H90V22H180V100H-60Z" f="r" /><P d="M10 82H-60V84H10ZM10 70h20v2h-20ZM30 58h20v2h-20ZM50 46h20v2h-20ZM70 34h20v2h-20ZM90 22h90v2h-90Z" f="#00000026" />{n ? <Person who="hugo" x={82} y={34} s={0.48} flip mood="smile" t={1} lean={4} lf={[-9, 0]} rf={[8, 24]} lh={[-13, -46]} rh={[14, -48]} /> : <Person who="hugo" x={36} y={58} s={0.5} mood="smile" t={1} lean={8} lf={[-11, 14]} rf={[8, 0]} lh={[-13, -46]} rh={[16, -52]} />}</At></>,
  gateau: n => (
    <>
      <R x={-60} y={76} w={240} h={30} f="r" /><P d="M22 70H98L90 76H30Z" f="w" />
      {n
        ? <><P d="M32 70Q30 58 44 60Q52 68 62 62Q74 54 84 62Q92 64 88 70Z" f="#6b4226" /><P d="M40 62q8 5 14 3M66 60q8 -3 14 3" f="n" s="#3c2414" w={2} /><L d="M48 50q-5 -6 0 -12t0 -12M72 48q-5 -6 0 -12t0 -12" s="c" w={3} /><O x={60} y={67} r={3} f="#f1573a" /></>
        : <><R x={32} y={44} w={56} h={26} f="#e9b277" /><R x={32} y={54} w={56} h={5} f="w" /><P d="M30 46Q30 34 40 34H80Q90 34 90 46Q86 54 82 46Q78 56 72 46Q66 54 60 46Q54 56 48 46Q42 54 38 46Q34 54 30 46Z" f="t" />{[42, 60, 78].map(x => <g key={x}><R x={x - 1.6} y={18} w={3.2} h={16} f="w" /><P d={`M${x} 8q4 5 0 9q-4 -4 0 -9Z`} f="#ff8a2b" /></g>)}</>}
    </>
  ),
  pousser: n => <>{floor}<R x={16} y={-10} w={88} h={90} f="v" /><R x={21} y={-6} w={78} h={86} f="#bfe0fb" /><P d="M21 40L52 -6H70L21 66Z" f="#ffffff70" /><R x={56} y={-10} w={8} h={90} f="v" />{n ? <><R x={68} y={10} w={28} h={15} r={2} f="t" /><Letters x={82} y={20.5} size={8} f="w">TIREZ</Letters><L d="M70 38V64" s="d" w={4} /><O x={74} y={50} r={5} f="s3" /><L d="M76 50Q96 48 112 60" s="y" w={7} /></> : <><R x={23} y={10} w={31} h={15} r={2} f="t" /><Letters x={38.5} y={20} size={6.6} f="w">POUSSEZ</Letters><R x={44} y={36} w={6} h={30} f="d" /><O x={42} y={48} r={5.5} f="s1" /><L d="M39 49Q20 50 2 64" s="t" w={7} /></>}</>,
};
