// Chapter 2: a street of Port-Avel, and the small words at work in it.
import { A, C, F, L, Rays, X } from '../ink';
import { Cat, Dog, Gull } from '../beasts';
import { Cloud, Lighthouse, Sea } from '../kit';
import { Worm } from '../worm';

const House = ({ w = 62, h = 60, f = 'w', door = 'b', roof = 34, win = true }: { w?: number; h?: number; f?: string; door?: string; roof?: number; win?: boolean }) => (
  <><X d={`M${w * 0.66} ${-h - roof * 0.5}V${-h - roof - 12}H${w * 0.66 + 11}V${-h - roof * 0.2}Z`} f="o" p="br" /><X d={`M0 0V${-h}H${w}V0Z`} f={f} /><F d={`M${w * 0.78} 0V${-h}H${w}V0Z`} p="h" /><X d={`M-5 ${-h}L7 ${-h - roof}H${w - 7}L${w + 5} ${-h}Z`} f="s" p="sc" /><X d={`M${w * 0.5 - 8} ${-h}V${-h - 15}L${w * 0.5} ${-h - 24}L${w * 0.5 + 8} ${-h - 15}V${-h}Z`} f={f} /><X d={`M${w * 0.5 - 4} ${-h - 2}V${-h - 13}H${w * 0.5 + 4}V${-h - 2}Z`} f="bl" /><X d={`M${w * 0.56} 0V-27H${w * 0.56 + 16}V0Z`} f={door} /><C x={w * 0.56 + 12.6} y={-13} r={1.2} f="y" w={0.7} />{win && <><X d={`M9 -17V-37H25V-17Z`} f="bl" /><L w={1} d="M17 -17V-37M9 -27H25" /><X d="M3.6 -16V-38H9V-16ZM25 -16V-38H30.4V-16Z" f={door} w={1} /><X d="M5 -12H29V-17H5Z" f="o" w={1} /><F d="M7 -17Q10 -24 13 -18Q16 -25 19 -18Q23 -24 27 -17Z" f="r" /></>}</>
);
export const SPOTS02: Record<string, [number, number, number, number]> = { a: [104, 148, 74, 140], b: [22, 132, 62, 92], c: [182, 176, 88, 62], d: [216, 34, 60, 92], e: [46, 38, 70, 28], f: [206, 238, 74, 56] };
export function S02() {
  return (
    <>
      <F d="M-200 -200H520V160H-200Z" f="bl" /><F d="M-200 -200H520V60H-200Z" p="hw" /><Cloud x={150} y={34} s={1.1} /><Cloud x={-40} y={70} s={1.4} /><Cloud x={350} y={64} s={1.2} />
      <Sea y={122} /><F d="M-200 122H520V126H-200Z" f="bl" /><X d="M196 128Q216 108 246 112Q280 112 310 128V136H196Z" f="o" p="h" />
      {/* The light is on */}
      <F d="M246 54L520 16V96Z" f="y" /><F d="M246 54L-10 30V92Z" f="yl" /><A x={246} y={118} s={1.16}><Lighthouse /></A><Rays x={246} y={56} r1={9} r2={15} n={8} />
      <A x={-60} y={186} s={1.2}><House door="r" /></A><A x={24} y={188} s={1.3}><House w={64} h={62} door="b" win={false} /></A>
      <A x={62} y={60.4} s={0.8}><Gull open /></A><A x={96} y={60.4} s={0.8} flip><Gull /></A>
      {/* The quay */}
      <F d="M-200 188H520V520H-200Z" f="gl" /><L d="M-200 188H520" /><F d="M-200 188H520V194H-200Z" f="w" p="br" /><F d="M-200 240Q60 214 200 236T520 226V520H-200Z" f="yl" p="st" />
      <X d="M176 240V218H520V240Z" f="s" p="br" /><X d="M172 218H520V212H172Z" f="w" />
      <A x={206} y={213} s={0.86}><Dog /></A><A x={244} y={213} s={0.88}><Cat /></A>
      {/* À la plage */}
      <A x={50} y={226}><X d="M-2.4 0V-86H2.4V0Z" f="o" /><X d="M-24 -84H18L32 -71L18 -58H-24Z" f="b" /><L l="w" w={2.6} d="M-14 -71H16M10 -77L16 -71L10 -65" /><F d="M-24 -62L-18 -66H24L18 -58H-24Z" p="h" /><X d="M-12 -52H12V-34H-12Z" f="w" /><X d="M0 -48V-38M-7 -44Q0 -52 7 -44Z" f="r" w={1.1} /></A>
      <F d="M110 288Q150 296 200 286Q180 276 130 280Z" p="hh" /><A x={134} y={286} s={2.02} thin={0.66}><Worm /></A>
      {/* The drum */}
      <A x={238} y={290}><X d="M-22 -30V-3Q0 7 22 -3V-30Z" f="r" /><L l="y" w={2.4} d="M-22 -25L-11 -1L0 -23L11 -1L22 -25" /><X d="M-22 -3Q0 7 22 -3V-8Q0 2 -22 -8Z" f="y" /><X d="M-22 -30Q0 -20 22 -30V-25Q0 -15 -22 -25Z" f="y" /><C y={-30} r={22} ry={6} f="w" /><A x={2} y={-34} r={-30}><X d="M-1.4 0H1.4V-24H-1.4Z" f="o" w={1} /><C y={1} r={3} f="o" /></A><L w={1.6} d="M28 -36Q33 -30 28 -24M34 -41Q42 -30 34 -19M-28 -36Q-33 -30 -28 -24" /></A>
    </>
  );
}
