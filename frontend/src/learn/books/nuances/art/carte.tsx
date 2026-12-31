// Rosa's postcard: six parts, each with its own colour once its word is found.
import { F, P, tone } from './people';
import { At, Cloud, L, Many, O, R } from './things';

/** The colour of each part, in the order of the rounds: hotel, sky, sea, table, dolphin, people. */
const C = [1, 4, 5, 7, 8, 3];
export function Postcard({ on }: { on: number }) {
  const g = (k: number) => (on > k ? `nu-c${C[k]}` : 'nu-grey');
  return (
    <svg className="nu-postcard" viewBox="0 0 300 170" aria-hidden="true">
      <g className={g(1)}><R x={0} y={0} w={300} h={110} t={on > 1 ? 2 : 1} /><circle cx="78" cy="38" r="20" fill={tone(on > 1 ? 5 : 2)} /><circle cx="78" cy="38" r="30" fill={tone(on > 1 ? 4 : 2)} opacity=".45" /><At x={150} y={34} s={0.7}><Cloud t={0} /></At><At x={34} y={64} s={0.5}><Cloud t={0} /></At></g>
      <g className={g(2)}><F t={5} d="M0 84H300V170H0Z" /><F t={6} d="M0 84H300V96Q150 104 0 94Z" /><F t={3} d="M0 128Q80 112 150 130T300 126V150H0Z" /><g stroke="#fff" strokeWidth="1.800" strokeLinecap="round"><Many n={18} make={(a, b, c, i) => <path key={i} d={`M${a * 220} ${98 + b * 30}h${6 + c * 12}`} />} /></g></g>
      <g className={g(4)}><F t={7} d="M60 104Q64 78 92 74Q96 64 104 66Q104 74 108 80Q118 88 120 96L112 94Q104 92 98 94Q82 96 74 110Z" /><F t={3} d="M66 104Q74 90 98 90Q106 90 112 93Q104 92 98 94Q82 96 74 110Z" /><circle cx="107" cy="87" r="1.500" fill="#fff" /><g fill="#fff"><circle cx="54" cy="108" r="3" /><circle cx="62" cy="112" r="4" /><circle cx="78" cy="112" r="3.500" /><circle cx="50" cy="100" r="2" /></g></g>
      <g className={g(0)}><F t={3} d="M206 170V50H292V170Z" /><F t={4} d="M206 170V50H218V170Z" /><F t={7} d="M200 50L214 34H298V50Z" />{[[228, 66], [252, 66], [276, 66], [228, 94], [252, 94], [276, 94]].map(([x, y]) => <g key={`${x}${y}`}><R x={x - 6} y={y - 8} w={12} h={17} t={8} /><R x={x - 11} y={y - 8} w={5} h={17} t={6} /><R x={x + 6} y={y - 8} w={5} h={17} t={6} /></g>)}<text x="250" y="46.500" textAnchor="middle" fontSize="10" fill="#fff" style={{ fontFamily: 'var(--bk-display)' }}>Hôtel</text></g>
      <g className={g(2)}><F t={1} d="M0 142Q90 132 180 144T300 142V170H0Z" /></g>
      <g className={g(3)}><F t={6} d="M176 112Q180 90 212 88Q244 90 248 112Q236 106 224 112Q212 106 200 112Q188 106 176 112Z" /><F t={3} d="M200 112Q200 96 212 88Q224 96 224 112Q212 106 200 112Z" /><L d="M212 90V154" t={8} w={2.4} /><O x={212} y={136} rx={30} ry={6} t={2} /><O x={212} y={134} rx={30} ry={6} t={0} /><F t={6} d="M192 133Q194 124 204 126L208 133ZM216 134Q214 126 226 125Q230 130 226 134Z" /><L d="M190 140L186 162M234 140L238 162" t={8} w={2.4} /></g>
      <g className={g(5)}><P who="rosa" x={138} y={166} s={0.44} mood={on > 5 ? 'joy' : 'meh'} pose={on > 5 ? { near: [-150, -168], far: [146, 160] } : undefined} more={{ wear: 'dress', top: 6, skin: 5, hatT: 7 }} /><P who="mei" x={166} y={166} s={0.44} flip mood={on > 5 ? 'joy' : 'meh'} pose={on > 5 ? { near: [-150, -168], far: [146, 160] } : undefined} more={{ wear: 'dress', top: 4, skin: 2 }} /></g>
      <rect x="0" y="0" width="300" height="170" fill="none" stroke="#fff" strokeWidth="9" />
    </svg>
  );
}
