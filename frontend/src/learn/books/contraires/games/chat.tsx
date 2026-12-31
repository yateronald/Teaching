// 3. A cat that always does the contrary: to have it on the table, one must send it under the table.
import { useRounds } from '../../inside/rounds';
import { Cat, L, O, P, Pic, R } from '../art/kit';
import type { Said } from '../types';
import { GameFrame } from '../ui';
import type { Play } from '.';
import { Options, Tell } from './parts';

/** Where the cat can be: each place and, with the other figure, the contrary one. */
const AT: Record<string, [number, number, number]> = {
  table0: [58, 112, 0.8], table1: [58, 165, 0.8], carton0: [128, 150, 0.8], carton1: [152, 172, 0.8], echelle0: [190, 76, 0.7], echelle1: [190, 168, 0.8],
  rideau0: [240, 168, 0.8], rideau1: [240, 166, 0.8], feu0: [262, 168, 0.8], feu1: [16, 170, 0.8], porte0: [150, 172, 0.8], porte1: [120, 85, 0.72], vous0: [150, 196, 1.9], vous1: [12, 168, 0.6],
};
const twin = (at: string) => at.slice(0, -1) + (at.endsWith('0') ? '1' : '0');
interface Data { orders: Record<string, string>; rounds: { at: string; want: string; options: string[]; ok: number; say: Said }[] }

const Room = ({ at, wish }: { at: string; wish: string }) => {
  const cat = (k: string) => { const [x, y, s] = AT[k]; return k === 'rideau1' ? <><L d={`M${x + 17} ${y - 2}q14 2 13 -14`} s="d" w={4.4} /><P d={`M${x - 11} ${y + 1}q5 -7 10 0q5 -7 10 0Z`} f="w" /></> : <Cat x={x} y={y} s={s} tail={k !== 'carton0'} />; };
  const ghost = (k: string) => { const [x, y, s] = AT[k]; return <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M0 0H-14Q-17 -14 -9 -25Q-14 -30 -12 -46L-5 -40.5H5L12 -46Q14 -30 9 -25Q17 -14 14 0Z" fill="#ffffff70" stroke="#10163a" strokeWidth={2 / s} strokeDasharray="4 4" /></g>; };
  const show = (k: string) => <>{wish === k && at !== k && ghost(k)}{at === k && cat(k)}</>;
  return (
    <>
      <R x={0} y={0} w={300} h={156} f="u" /><R x={0} y={150} w={300} h={6} f="w" /><R x={0} y={156} w={300} h={50} f="r" />
      <R x={90} y={26} w={62} h={64} f="w" /><R x={95} y={31} w={52} h={54} f="#bfe0fb" /><O x={134} y={44} r={7} f="y" /><P d="M95 85V74Q108 64 122 74Q134 66 147 72V85Z" f="#46b483" />{show('porte1')}<L d="M121 31V85" s="w" w={3} /><R x={86} y={88} w={70} h={5} f="w" />
      <O x={150} y={184} r={74} ry={11} f="#ffffff66" />
      {show('table1')}<R x={20} y={112} w={78} h={6} f="v" /><R x={26} y={118} w={5} h={48} f="v" /><R x={87} y={118} w={5} h={48} f="v" />{show('table0')}
      <L d="M178 168V34M202 168V34" s="#8a5a2c" w={4.5} /><L d="M178 152h24M178 134h24M178 116h24M178 98h24M178 80h24M178 62h24M178 44h24" s="#8a5a2c" w={3.4} />{show('echelle0')}{show('echelle1')}
      {show('rideau1')}<P d="M214 32H266Q262 100 268 166H212Q218 100 214 32Z" f="t" /><L d="M226 36Q231 100 226 164M240 36V164M254 36Q250 100 254 164" s="v" w={2.4} /><R x={206} y={28} w={68} h={5} f="v" />{show('rideau0')}
      <R x={276} y={112} w={24} h={54} r={3} f="d" /><L d="M281 118V160M288 118V160M295 118V160" s="c" w={2.6} /><L d="M282 104q-4 -5 0 -10t0 -10M292 104q-4 -5 0 -10t0 -10" s="#f1573a" w={2} />{show('feu0')}{show('feu1')}
      {show('carton0')}<P d="M106 142H150L147 172H109Z" f="#c98f55" /><P d="M106 142L97 149L100 153L108 146ZM150 142L159 149L156 153L148 146Z" f="#e0ae78" />{show('carton1')}{show('porte0')}{show('vous0')}{show('vous1')}
    </>
  );
};

export function Contre({ ex }: { ex: Play }) {
  const { orders, rounds } = ex.data as Data, g = useRounds(ex.id, ex.total), i = Math.min(g.at, rounds.length - 1), r = rounds[i];
  const last = g.bad.length ? r.options[Number(g.bad[g.bad.length - 1])] : '', at = g.won ? r.at : last ? twin(last) : i ? rounds[i - 1].at : 'carton1';
  return (
    <GameFrame g={g} title={ex.title} how={ex.how} className="jn-g-cat" after={<div className="jn-g-wide"><Pic view="0 0 300 200"><Room at="vous0" wish="vous0" /></Pic></div>}>
      <div className="jn-g-wide"><Pic view="0 0 300 200"><Room at={at} wish={r.at} /></Pic></div>
      <p className="jn-g-want">{r.want}</p>
      <Options g={g} list={r.options.map(o => orders[o])} ok={r.ok} win={r.say} label="What do you tell the cat?" />
      <Tell text={g.won ? 'Well done: it did the contrary.' : last ? 'You see where it went: exactly the contrary of what you said.' : 'What do you tell it?'} />
    </GameFrame>
  );
}
