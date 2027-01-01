// 6. Passer un examen: from the ceiling, nobody can say who will pass. 300 by 250.
import { At, C, O, P, rows, S, SKIN, star } from '../kit';
import { Alone } from '../above';
import { Tag } from '../letters';

const SPOTS: [number, number, number][] = [[96, 122, 0], [102, 97, 0], [120, 78, 0], [146, 70, 0], [172, 76, 0], [191, 94, 0], [193, 119, 0], [180, 142, 0], [160, 160, 0], [148, 184, 0], [148, 226, 0]];
const LOOKS: [string, string][] = [['n', 'h'], ['x', 'm'], ['d', 'l'], ['w', 'z'], ['n', 'i'], ['k', 'r'], ['n', 'y'], ['x', 'h'], ['d', 'm'], ['n', 'l'], ['r', 'z']];
export const Exam = () => (
  <>
    <P d="M-10 -160H310V262H-10Z" f="#d9b9c6" /><P d={rows(-10, -160, 320, 430, 22, 1.200)} f="#b98fa2" />
    <path d="M96 126Q92 72 146 70Q196 72 194 116Q192 142 164 156Q148 164 148 192" fill="none" stroke="#160c1f" strokeOpacity=".25" strokeWidth="50" transform="translate(4 7)" /><path d="M96 126Q92 72 146 70Q196 72 194 116Q192 142 164 156Q148 164 148 192" fill="none" stroke={C.r} strokeWidth="50" /><path d="M96 126Q92 72 146 70Q196 72 194 116Q192 142 164 156Q148 164 148 192" fill="none" stroke={C.w} strokeWidth="40" /><O x={148} y={226} r={24} f="r" /><O x={148} y={226} r={19} f="w" />
    {SPOTS.map(([x, y], i) => { const [hair, top] = LOOKS[i], asleep = i === 7, look = i === 4; return (
      <At key={i} x={x} y={y}><P d="M-12 -10H12V5H-12Z" f="n" o={0.35} t="translate(2 3)" /><P d="M-12 -10H12V5H-12Z" f="x" /><P d="M-5 -8H5V3H-5Z" f="#fff" t={asleep ? 'rotate(14)' : undefined} />{!asleep && <P d="M-3 -6H3V-5H-3ZM-3 -3.500H3V-2.500H-3ZM-3 -1H1V0H-3Z" f="k" />}<P d="M-10 9Q-9 4 0 4Q9 4 10 9Q9 13 0 13Q-9 13 -10 9Z" f={top} /><path d={asleep ? 'M-8 8Q-10 0 0 -2M8 8Q10 0 0 -2' : 'M8 8Q11 2 4 -1M-8 8Q-11 3 -5 1'} fill="none" stroke={C[top as 'h']} strokeWidth="3" strokeLinecap="round" /><O x={look ? 3 : 0} y={asleep ? 0 : 7} r={5} f={hair} /></At>
    ); })}
    <Alone x={248} y={150} r={-18} s={0.62} f="n" g="p" l={[[-30, 6], [-8, 12]]} h={[[30, 6], [8, 12]]} glove={SKIN.b[0]} />
    <g transform="translate(46 90) rotate(-8)"><S d="M-30 -30H30V52H-30Z" f="i" sh={3} /><Tag t="EXAMEN" x={0} y={-22} h={12} f={C.w} /><P d="M-22 -4H22V-2H-22ZM-22 5H18V7H-22ZM-22 14H20V16H-22Z" f="k" /><Tag t="?" x={-15} y={24} h={20} f={C.r} /><P d="M-4 46L3 22H6L-1 46Z" f="r" /><Tag t="20" x={15} y={24} h={20} f={C.r} /></g>
    <g transform="translate(252 214)"><O r={24} f="n" sh={3} /><O r={20} f="i" /><P d={Array.from({ length: 12 }, (_, i) => star(16 * Math.cos(i * 0.5236), 16 * Math.sin(i * 0.5236), 1.8, 4, 0.7)).join('')} f="n" /><path d="M0 0V-12M0 0L-9 5" stroke={C.r} strokeWidth="2.600" strokeLinecap="round" /><O r={2.400} f="n" /></g>
  </>
);
