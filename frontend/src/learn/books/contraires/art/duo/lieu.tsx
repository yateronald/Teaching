// 3. The same cat, in two places.
import { At, Cat, L, O, P, R } from '../kit';
import type { Two } from '.';

const floor = (y = 80, f = 'b') => <R x={-60} y={y} w={240} h={40} f={f} />;
/** At night a black cat needs a light behind it. */
const Glow = ({ x, y, r }: { x: number; y: number; r: number }) => <O x={x} y={y} r={r} f="y" />;

export const LIEU: Record<string, Two> = {
  carton: n => <>{!!n && <Glow x={98} y={44} r={30} />}{floor()}{n ? null : <Cat x={60} y={60} s={1.05} tail={false} />}<P d="M28 38H92L88 84H32Z" f="r" /><P d="M28 38L14 48L18 54L30 44ZM92 38L106 48L102 54L90 44Z" f="#e0ae78" /><R x={54} y={38} w={12} h={14} f="#e9c79c" /><P d="M46 66h28v3h-28ZM50 72h20v3h-20Z" f="#00000022" />{n ? <Cat x={100} y={82} s={0.86} side="d" flip /> : null}</>,
  table: n => <>{!!n && <Glow x={74} y={62} r={26} />}{floor()}{n ? <Cat x={66} y={81} s={0.92} side="d" /> : null}<R x={20} y={38} w={80} h={6} f="r" /><R x={24} y={44} w={5} h={38} f="r" /><R x={91} y={44} w={5} h={38} f="r" />{n ? null : <Cat x={57} y={39} s={0.9} side="w" />}</>,
  rideau: n => {
    const cat = <Cat x={60} y={81} s={1.25} tail={false} />, drape = <><P d="M30 6H90Q86 50 92 82H28Q34 50 30 6Z" f="t" /><L d="M42 8Q46 50 41 81M54 8Q57 50 53 81M66 8Q63 50 67 81M78 8Q74 50 79 81" s="v" w={2.4} /></>;
    return <>{floor()}<R x={18} y={2} w={84} h={5} f="r" /><O x={18} y={4.5} r={4} f="r" /><O x={102} y={4.5} r={4} f="r" />{n ? <>{drape}<L d="M86 77Q104 80 103 62" s="d" w={6.4} /><L d="M86 77Q104 80 103 62" s="c" w={1.2} /><P d="M70 83q7 -7 13 0Z" f="d" /></> : <>{drape}{cat}</>}</>;
  },
  phare: n => (
    <>
      <R x={-60} y={66} w={240} h={50} f={n ? 'b' : '#7fb4e8'} /><L d="M-8 74q6 -4 12 0t12 0M88 78q6 -4 12 0t12 0" s="w" w={1.6} />
      <At x={60} y={n ? 67 : 96} s={n ? 0.28 : 0.98}><P d="M-20 0Q-14 -10 0 -10T20 0Z" f="d" /><P d="M-11 -8L-7 -62H7L11 -8Z" f="w" /><P d="M-9.5 -28L-8.3 -44H8.3L9.5 -28Z" f="t" /><R x={-10} y={-66} w={20} h={5} f="d" /><R x={-6} y={-78} w={12} h={12} f="y" /><P d="M-9 -78L0 -88L9 -78Z" f="t" />{!!n && <P d="M0 -72L160 -120V-24ZM0 -72L-160 -120V-24Z" f="g" />}</At>
    </>
  ),
  echelle: n => <>{!!n && <Glow x={82} y={62} r={24} />}{floor(82)}<L d="M46 84V4M74 84V4" s="r" w={5} /><L d="M46 72H74M46 60H74M46 48H74M46 36H74M46 24H74M46 12H74" s="r" w={3.6} />{n ? <Cat x={76} y={83} s={0.86} side="d" /> : <Cat x={60} y={37} s={0.66} />}</>,
  cadre: n => <At x={60} y={42} r={n ? 180 : 0}><R x={-46} y={-36} w={92} h={72} f="r" /><R x={-39} y={-29} w={78} h={58} f={n ? 'a' : '#bfe0fb'} /><P d="M-39 29V10Q-14 -6 6 8Q22 -2 39 6V29Z" f="#3fa877" /><O x={18} y={-14} r={7} f="y" /><At y={20} s={0.62}><P d="M-22 0V-30H22V0Z" f="w" /><P d="M-27 -29L0 -50L27 -29Z" f="t" /><R x={-6} y={-16} w={12} h={16} f="d" /></At></At>,
};
