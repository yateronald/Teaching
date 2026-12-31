// Chapter 4: on the platform of Port-Avel, two brothers who look alike.
import { A, C, F, L, Ty, X } from '../ink';
import { Clock, Nest } from '../cards/c04';
import { Cloud } from '../kit';
import { Suitcase } from '../things';
import { Worm } from '../worm';

export const SPOTS04: Record<string, [number, number, number, number]> = { a: [118, 22, 60, 66], b: [178, 126, 70, 150], c: [108, 208, 60, 66], d: [204, 24, 68, 40], e: [24, 96, 80, 60], f: [28, 28, 58, 50] };
export function S04() {
  const wins = (x: number) => <X key={x} d={`M${x} 112H${x + 34}V138H${x}Z`} f="bl" />;
  return (
    <>
      <F d="M-200 -200H520V170H-200Z" f="vl" /><F d="M-200 -200H520V170H-200Z" p="dw" /><Cloud x={-40} y={80} s={1.2} />
      {/* The roof of the platform */}
      <X d="M-200 -30H520V8H-200Z" f="g" p="hv" /><X d={`M-200 8${Array.from({ length: 48 }, (_, i) => `Q${-196 + i * 15 + 3.5} 20 ${-185 + i * 15} 8`).join('')}`} f="g" /><X d="M196 16H208V200H196ZM-60 16H-48V200H-60Z" f="gd" /><X d="M208 58H276V64H208Z" f="gd" /><L w={3} d="M208 88Q212 66 244 64" />
      <A x={240} y={54} s={0.98}><Nest /></A>
      {/* The train goes */}
      <X d="M-200 92H92Q112 94 118 126L120 158H-200Z" f="w" /><F d="M-200 144H119.4L120 158H-200Z" f="b" /><F d="M-200 92H92Q100 93 105 100H-200Z" f="b" />{[-90, -48, -6].map(wins)}<X d="M42 108H64V152H42Z" f="r" /><X d="M46 112H60V130H46Z" f="bl" /><X d="M78 108H96Q106 112 109 132H78Z" f="bl" /><C x={112} y={148} r={3.4} f="y" /><X d="M-200 158H122V166H-200Z" f="k" /><L w={2.2} l="w" d="M-120 100H34" /><L w={1.8} d="M130 110H154M126 124H146M132 138H160" />
      <F d="M-200 166H520V186H-200Z" f="s" p="dk" /><L w={3} d="M-200 176H520" />
      {/* The clock, the poster */}
      <L w={3} d="M148 12V26" /><A x={148} y={54}><Clock r={28} /></A>
      <X d="M30 30H84V76H30Z" f="y" /><X d="M34 34H80V72H34Z" f="n" w={0.9} /><Ty x={57} y={58} s={20}>100 €</Ty><L w={2} l="r" d="M42 65H72" />
      {/* The platform */}
      <F d="M-200 186H520V520H-200Z" f="yl" p="ck" /><F d="M-200 200H520V520H-200Z" f="yl" /><F d="M-200 186H520V198H-200Z" f="w" /><L d="M-200 186H520M-200 198H520" /><F d="M-200 206H520V210H-200Z" f="y" />
      <F d="M20 276Q60 284 110 274Q80 268 40 268ZM180 276Q220 284 270 274Q240 268 200 268Z" p="hh" />
      <A x={56} y={274} s={1.96} thin={0.66}><Worm tail /></A><A x={214} y={274} s={1.96} thin={0.66}><Worm hat={false} tail f="g" mouth="o" eyes="wide" /></A>
      <A x={128} y={270} s={1.06}><Suitcase f="r" p="ck" /></A><A x={156} y={276} s={0.86}><Suitcase f="b" /></A>
    </>
  );
}
