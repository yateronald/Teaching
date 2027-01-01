// The salary range is a fork, in French. 300 × 150, on the paper itself.
import { Figure } from './figures';
import { C, mix } from './ink';
import { P, Pendant, T } from './kit';
import { space } from './space';

const S = space(150, 30, 400), TINES: [number, string][] = [[88, '30 000 €'], [104, '29 000 €'], [120, '28 000 €'], [136, '27 000 €']];
export function Fourchette() {
  const steel = C.cel, dark = C.deep, light = mix(C.cel1, '#ffffff', 0.3);
  return (
    <>
      <P d="M193 19L166 84H242L217 19Z" f={C.lampL} o={0.75} />
      <Pendant s={S} l={{ x: 205, y: 18, z: 0, r: 13, a: 40 }} top={-4} on />
      {/* the handle, the neck, the four teeth */}
      <P d="M0 100Q0 94 8 94L88 101Q112 103 122 92Q128 84 142 84H232Q240 84 246 88Q240 92 232 92H150Q143 92 143 96T150 100H232Q240 100 246 104Q240 108 232 108H150Q143 108 143 112T150 116H232Q240 116 246 120Q240 124 232 124H150Q143 124 143 128T150 132H232Q240 132 246 136Q240 140 232 140H142Q128 140 122 132Q112 121 88 123L8 130Q0 130 0 124Z" f={dark} />
      <P d="M0 100Q0 94 8 94L88 101Q112 103 122 92Q128 84 142 84H232Q240 84 246 88H150Q136 88 133 100V122Q124 113 100 113L0 112Z" f={steel} /><P d="M8 94L88 101Q112 103 122 92Q128 84 142 84H232Q238 84 243 86.500H142Q130 86.500 125 94Q114 106 88 104L4 96.500Q5 94 8 94Z" f={light} />
      {TINES.map(([y, t], i) => <g key={t}>{i > 0 && <P d={`M150 ${y - 4}H232Q238 ${y - 4} 243 ${y - 1.500}H150Z`} f={steel} />}<T x={300} y={y + 4.500} size={11.500} at="end" f={i === 0 || i === 3 ? C.ink : C.night}>{t}</T></g>)}
      <Figure who="helene" pose="carry" x={44} y={98.500} s={0.44} mood="calm" hold={<path d="M4 -120L36 -126L40 -98L8 -92Z" fill={C.coral} />} />
      <Figure who="priya" pose="point" x={206} y={85} s={0.35} mood="talk" flip />
    </>
  );
}
/** The month's pay, cut in two: what is written on the contract, what arrives in the bank. */
export const Net = () => (
  <svg viewBox="0 0 300 40" aria-hidden="true">
    <P d="M0 0H300V26H0Z" f={C.ink} /><P d="M2 2H234V24H2Z" f={C.lamp} /><P d="M236 2H298V24H236Z" f={C.cel} /><T x={10} y={17.500} size={13} at="start">1 780 € net</T><T x={290} y={17} size={10} at="end">503 €</T>
    <P d="M1 30V34H299V30H298V33H2V30Z" f={C.ink} />
  </svg>
);
