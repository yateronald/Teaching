// The street of the third game: every thing in it stays white until its word is found.
import type { ReactNode } from 'react';
import { F, tone } from './people';
import { House } from './s03';
import { At, L, Many, R } from './things';

const cat = <g><F t={6} d="M-14 0Q-18 -12 -6 -14Q4 -18 12 -12Q18 -6 14 0Z" /><circle cx="-9" cy="-13" r="7" fill={tone(6)} /><F t={6} d="M-15 -16L-14 -25L-8 -20ZM-9 -20L-3 -24L-3 -16Z" /><path d="M-13 -13q1.500 1.500 3 0M-8 -13q1.500 1.500 3 0" stroke={tone(1)} strokeWidth="1" fill="none" /><path d="M12 -4Q22 -4 18 -14" stroke={tone(6)} strokeWidth="4" strokeLinecap="round" fill="none" /></g>;
/** `on`: what is painted; `now`: what is asked. */
export function Street({ on, now }: { on: string[]; now?: string }) {
  const part = (id: string, art: ReactNode) => <g key={id} className={`nu-part${on.includes(id) ? ' is-on' : ''}${now === id ? ' is-now' : ''}`}>{art}</g>;
  return (
    <svg className="nu-street" viewBox="0 0 300 150" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <g className="nu-part is-on"><R x={-60} y={-60} w={420} h={260} t={1} /></g>
      {part('ciel', <><R x={-60} y={-60} w={420} h={192} t={3} /><circle cx="168" cy="26" r="15" fill="#fff" /><g stroke="#fff" strokeWidth="2.400" strokeLinecap="round"><Many n={10} make={(_a, _b, _c, i) => <path key={i} d="M0 -20V-27" transform={`translate(168 26) rotate(${i * 36})`} />} /></g></>)}
      {part('tour', <At x={92} y={128}><R x={0} y={-100} w={48} h={100} t={5} /><R x={0} y={-100} w={8} h={100} t={6} />{Array.from({ length: 20 }, (_, i) => <R key={i} x={12 + (i % 4) * 8.6} y={-92 + Math.floor(i / 4) * 17} w={5.4} h={10} t={2} />)}</At>)}
      {part('auberge', <g transform="translate(20 128) skewX(-4)"><House w={58} h={58} t={4} roof={7} cols={3} rows={1} /><g transform="translate(58 -44)"><L d="M0 0H14" t={8} w={2} /><R x={5} y={2} w={13} h={13} t={8} r={1} /><F t={2} d="M8 10V5H15V10Q11.500 13 8 10Z" /></g><path d="M8 -58V-86H18V-72" fill={tone(8)} /></g>)}
      {part('palais', <At x={196} y={128}><R x={0} y={-66} w={88} h={66} t={4} /><F t={7} d="M-7 -66L44 -98L95 -66Z" /><F t={2} d="M12 -69L44 -89L76 -69Z" /><circle cx="44" cy="-76" r="4.500" fill={tone(7)} /><R x={-5} y={-68} w={98} h={6} t={6} />{[4, 21, 38, 55, 72].map(x => <g key={x}><R x={x} y={-61} w={11} h={56} t={1} /><R x={x} y={-61} w={3.500} h={56} t={3} /></g>)}<R x={-6} y={-5} w={100} h={5} t={6} /><R x={38} y={-30} w={12} h={30} t={8} /><F t={7} d="M38 0H50L58 14H30Z" /><At x={44} y={-98}><circle cx="0" cy="-6" r="4" fill={tone(8)} /><path d="M0 0L-10 -14M0 0L10 -14" stroke={tone(8)} strokeWidth="2.400" /></At></At>)}
      <g className="nu-part is-on"><R x={-60} y={128} w={420} h={60} t={2} /><g stroke={tone(3)} strokeWidth="2" strokeLinecap="round"><path d="M10 140h24M70 146h30M130 139h20M190 146h34M250 140h26" /></g></g>
      {part('lampe', <At x={164} y={140}><L d="M0 0V-58Q0 -78 -14 -76Q-24 -72 -18 -62" t={6} w={4.4} /><F t={8} d="M-20 -62L-11 -62L-17 -52Z" /><circle cx="-15" cy="-70" r="7" fill={tone(6)} /><circle cx="-16" cy="-71" r="1.500" fill="#fff" /><path d="M0 -36Q18 -48 22 -26Q10 -18 0 -26Z" fill={tone(5)} /><R x={-8} y={-2} w={16} h={5} t={8} /></At>)}
      {part('chat', <At x={60} y={140} s={1.05}><F t={8} d="M-17 0H17L14 14H-14Z" /><g transform="translate(0 2)">{cat}</g></At>)}
    </svg>
  );
}
