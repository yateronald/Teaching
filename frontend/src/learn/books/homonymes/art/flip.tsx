// A word with two articles is a card with two ends: turn it over, and it means something else.
import { Art } from './card';
import { signOf } from './signs';
import { TONES, sizeOf } from './card';
import { L, X } from './ink';

export interface End { w: string; art?: string; pic?: string }
/** `ends`: the masculine at the top, the feminine at the foot. */
export function FlipCard({ ends, sign, tone, className = '' }: { ends: End[]; sign: string; tone: string; className?: string }) {
  const [line] = TONES[tone] ?? TONES.g;
  const half = (e: End) => { const size = Math.min(17, sizeOf(`${e.art} ${e.w}`)); return (
    <>
      <text x="10.5" y={9.5 + size * 0.79} fontSize={size} stroke="none" style={{ fontFamily: 'var(--bk-display)' }}><tspan fill={line}>{e.art} </tspan><tspan fill="#15171c">{e.w}</tspan></text>
      <path d={signOf(sign)} transform="translate(80.6 11.6) scale(.8)" fill="none" stroke={line} strokeWidth="1.25" />
      <svg x="29" y="24" width="42" height="42" viewBox="0 0 100 100" overflow="visible"><Art pic={e.pic!} /></svg>
    </>
  ); };
  return (
    <svg viewBox="0 0 100 140" className={`hm-card hm-flip ${className}`} aria-hidden="true" strokeLinecap="round" strokeLinejoin="round">
      <rect x=".5" y=".5" width="99" height="139" rx="7.5" fill="#fff" stroke="#15171c" strokeOpacity=".34" strokeWidth=".7" />
      <path d="M11 6H89A5 5 0 0 0 94 11V129A5 5 0 0 0 89 134H11A5 5 0 0 0 6 129V11A5 5 0 0 0 11 6Z" fill="none" stroke={line} strokeWidth=".9" />
      {half(ends[0])}<g transform="rotate(180 50 70)">{half(ends[1])}</g>
      <X d="M6 70.8L94 66.4V69.2L6 73.6Z" f={line} w={0.7} /><L w={0.1} d="M6 70H6.1" />
    </svg>
  );
}
