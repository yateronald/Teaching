// 5. The bakery of the street: everything goes up in the morning, everything comes down at night.
import { At, Cat, Cloud, L, Letters, O, P, R, Sky, Stars, useNight } from '../kit';
import { Person } from '../people';

const Loaf = ({ x, y }: { x: number; y: number }) => <At x={x} y={y}><P d="M-13 0Q-14 -11 0 -11Q14 -11 13 0Z" f="r" /><L d="M-6 -8l3 4M0 -9l3 4M6 -8l3 4" s="w" w={1.3} o={0.7} /></At>;
const Stick = ({ x, y, r = 0 }: { x: number; y: number; r?: number }) => <At x={x} y={y} r={r}><R x={-3.2} y={-40} w={6.4} h={40} r={3.2} f="r" /><L d="M-1.5 -33l3 3M-1.5 -24l3 3M-1.5 -15l3 3" s="w" w={1.1} o={0.7} /></At>;

export function Boutique() {
  const n = !!useNight();
  return (
    <>
      <Stars /><Sky x={30} y={30} r={18} />{!n && <Cloud x={250} y={34} s={0.6} />}
      <P d="M-120 262V96H-40L-24 78H4V262Z" f="a" /><P d="M296 262V84L322 62H420V262Z" f="a" />
      {/* the shop */}
      <P d="M8 66L26 44H274L292 66Z" f="d" /><R x={14} y={64} w={272} h={198} f="t" /><R x={14} y={64} w={272} h={30} f="v" /><Letters x={150} y={85} size={18} f="w">BOULANGERIE</Letters>
      <R x={30} y={104} w={148} h={118} f="v" /><R x={36} y={110} w={136} h={106} f={n ? 'c' : 'y'} />
      {n
        ? <><L d={Array.from({ length: 12 }, (_, i) => `M36 ${118 + i * 8.6}H172`).join('')} s="b" w={2} cap="butt" /><R x={98} y={205} w={12} h={5} r={2} f="d" /></>
        : <><R x={36} y={150} w={136} h={4} f="r" /><R x={36} y={190} w={136} h={4} f="r" />{[54, 84, 114, 146].map(x => <Loaf key={x} x={x} y={150} />)}{[52, 74, 96].map(x => <P key={x} d={`M${x - 9} 190q0 -12 9 -12t9 12q-4 -5 -9 -5t-9 5Z`} f="#e08a3c" />)}<R x={120} y={176} w={40} h={14} f="w" /><P d="M118 176q22 -16 44 0Z" f="u" />{[128, 140, 152].map(x => <O key={x} x={x} y={169} r={2.6} f="#f1573a" />)}{[48, 60, 72].map(x => <Stick key={x} x={x} y={216} r={x === 60 ? 4 : -4} />)}<R x={40} y={202} w={42} h={14} f="v" />{[110, 134, 158].map(x => <Loaf key={x} x={x} y={216} />)}</>}
      <R x={30} y={222} w={148} h={40} f="v" /><L d="M46 230H162V254H46Z" s="t" w={2} />
      <R x={190} y={104} w={78} h={158} f="v" /><R x={197} y={111} w={64} h={151} f={n ? 't' : 'd'} />
      {n
        ? <><R x={205} y={120} w={48} h={70} f="d" /><R x={211} y={140} w={36} h={18} r={2} f="w" /><Letters x={229} y={153} size={9} f="v">FERMÉ</Letters><L d="M219 140L229 128L239 140" s="w" w={1.2} /><O x={250} y={204} r={3} f="y" /><R x={205} y={206} w={34} h={46} f="v" /></>
        : <><P d="M197 111L222 111V262H197Z" f="g" o={0.4} /><P d="M261 111L292 122V268L261 262Z" f="t" /><P d="M266 122L287 130V196L266 192Z" f="#bfe0fb" /><At x={276} y={152} r={8}><R x={-15} y={-7} w={30} h={14} r={1.5} f="w" /><Letters x={0} y={3.5} size={6.8} f="v">OUVERT</Letters></At></>}
      {/* the awning: out, or rolled */}
      {n ? <R x={24} y={94} w={250} h={7} r={3} f="w" /> : <>{Array.from({ length: 10 }, (_, i) => <P key={i} d={`M${24 + i * 25} 94h25l${(i - 4) * 1.6} 30h-${25 + 1.6}Z`} f={i % 2 ? 't' : 'w'} />)}<P d="M16 124H282V130H16Z" f="v" o={0.25} /></>}
      {/* the street */}
      <R x={-120} y={262} w={540} h={12} f="b" /><R x={-120} y={274} w={540} h={400} f={n ? 'd' : 'c'} /><L d="M-60 300H400" s="w" w={3} o={0.5} dash="26 20" cap="butt" />
      {n
        ? <><Person who="lin" x={186} y={270} s={0.86} flip mood="sleep" t={0.7} lh={[-13, -46]} rh={[20, -78]} re={1} held={<L d="M20 -78L34 -62" s="d" w={2.4} />} /><Cat x={62} y={271} s={0.7} side="d" /><P d="M104 262q4 -7 10 -2q6 -3 7 2Z" f="r" /></>
        : <><Person who="rose" x={226} y={272} s={0.92} mood="laugh" t={0.6} lh={[-14, -46]} rh={[13, -56]} lf={[-9, 0]} rf={[10, 0]} held={<At x={12} y={-52} r={18}><Stick x={0} y={8} /><Stick x={6} y={6} r={8} /></At>} /><Person who="lin" x={26} y={272} s={0.92} mood="smile" t={0.8} lh={[-12, -44]} rh={[20, -76]} re={1} held={<L d="M20 -76L22 -128" s="d" w={2.2} />} /><Person who="kid" x={104} y={276} s={0.98} mood="oh" t={0} lh={[-9, -62]} rh={[10, -80]} le={1} re={1} /><Cat x={150} y={276} s={0.62} side="w" flip /></>}
    </>
  );
}
