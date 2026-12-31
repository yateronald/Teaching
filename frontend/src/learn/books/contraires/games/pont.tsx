// 8. A bridge between the bank of the day and the bank of the night: each contrary that suits its noun is a plank.
import { useRounds } from '../../inside/rounds';
import { typo } from '../../inside/typo';
import { At, Cat, L, O, P, Pic, R } from '../art/kit';
import { Person } from '../art/people';
import type { Twin } from '../types';
import { cx, GameFrame } from '../ui';
import type { Play } from '.';
import { Options, Tell } from './parts';

interface Data { rounds: { fr: string; en: string; bEn: string; options: string[]; ok: number; no: string[]; say: Twin }[] }
const FROM = 74, TO = 226;
/** How far down the bridge hangs at `x`. */
const sag = (x: number) => 92 + 9 * Math.sin(((x - FROM) / (TO - FROM)) * Math.PI);

function Bridge({ laid, total, fell, over }: { laid: number; total: number; fell: number; over?: boolean }) {
  const w = (TO - FROM) / total, cat = over ? TO + 26 : laid ? FROM + w * (laid - 0.5) : FROM - 22;
  const cable = (dy: number) => `M${FROM} ${92 + dy}Q150 ${110 + dy} ${TO} ${92 + dy}`;
  return (
    <>
      <R x={-60} y={-60} w={210} h={260} f="#dff0fd" /><R x={150} y={-60} w={210} h={260} f="#10163a" /><O x={40} y={22} r={13} f="y" /><path d="M262 12A12 12 0 1 0 274 24A10 10 0 0 1 262 12Z" fill="#eef1ff" />{[[180, 18], [206, 34], [232, 12], [288, 44], [170, 46]].map(([x, y]) => <O key={x} x={x} y={y} r={1.3} f="w" />)}
      <P d="M-60 96Q0 70 70 92V130H-60Z" f="#8fd0a9" /><P d="M360 96Q300 70 230 92V130H360Z" f="#262f6b" />
      <R x={-60} y={132} w={210} h={80} f="#6fb7ec" /><R x={150} y={132} w={210} h={80} f="#2f3c86" />{[[92, 142], [118, 152], [164, 144], [196, 153]].map(([x, y]) => <L key={x} d={`M${x} ${y}q6 -4 12 0t12 0`} s="#ffffff88" w={1.8} />)}
      {fell > 0 && <g className="jn-g-splash" key={fell}><At x={FROM + w * (laid + 0.5)} y={140} r={-34}><R x={-w / 2} y={-3} w={w} h={6} r={1} f="r" /></At><L d={`M${FROM + w * (laid + 0.5) - 14} 136q-4 -10 -9 -12M${FROM + w * (laid + 0.5) + 14} 136q4 -10 9 -12`} s="w" w={2.6} /></g>}
      <P d={`M-60 92H${FROM}L${FROM - 8} 180H-60Z`} f="#46b483" /><P d={`M360 92H${TO}L${TO + 8} 180H360Z`} f="#1c2559" /><R x={-60} y={91} w={FROM + 60} h={5} f="#8fd0a9" /><R x={TO} y={91} w={140} h={5} f="#3a468f" />
      <L d={cable(0)} s="#8a5a2c" w={2} /><L d={cable(-22)} s="#8a5a2c" w={2} />
      {Array.from({ length: total }, (_, i) => { const x = FROM + w * i; return i < laid ? <g key={i}><L d={`M${x + w / 2} ${sag(x + w / 2)}V${sag(x + w / 2) - 21}`} s="#8a5a2c" w={1.4} /><R x={x + 0.8} y={sag(x + w / 2) - 2} w={w - 1.6} h={5.6} r={1} f="r" /></g> : null; })}
      <R x={FROM - 4} y={62} w={6} h={34} f="#8a5a2c" /><R x={TO - 2} y={62} w={6} h={34} f="#8a5a2c" />
      <Person who="aurore" x={18} y={94} s={0.6} mood="laugh" t={1} lh={[-14, -44]} rh={[20, -86]} re={1} /><g className="jn-night"><Person who="samir" x={284} y={94} s={0.58} flip mood="laugh" t={1} lh={[-13, -44]} rh={[20, -88]} re={1} /></g>
      <g className="jn-g-walk" style={{ transform: `translate(${cat.toFixed(1)}px, ${(laid && !over ? sag(cat) - 2 : 92).toFixed(1)}px)` }}><Cat s={0.62} /></g>
    </>
  );
}

export function Pont({ ex }: { ex: Play }) {
  const { rounds } = ex.data as Data, g = useRounds(ex.id, ex.total), i = Math.min(g.at, rounds.length - 1), r = rounds[i], bad = g.bad.length ? Number(g.bad[g.bad.length - 1]) : -1;
  return (
    <GameFrame g={g} title={ex.title} how={ex.how} className="jn-g-bridge" after={<div className="jn-g-wide"><Pic view="0 -30 300 200" at="xMidYMid slice"><Bridge laid={rounds.length} total={rounds.length} fell={0} over /></Pic></div>}>
      <div className="jn-g-wide"><Pic view="0 -30 300 200" at="xMidYMid slice"><Bridge laid={i + (g.won ? 1 : 0)} total={rounds.length} fell={g.won ? 0 : g.bad.length} /></Pic></div>
      <p className="jn-g-phrase"><b lang="fr">{typo(r.fr)}</b><span className={cx(g.won && 'is-in')}>{g.won ? `${r.en}, ${r.bEn}` : r.en}</span></p>
      <Options g={g} list={r.options} ok={r.ok} win={r.say} label="Which plank?" />
      <Tell text={g.won ? 'The plank holds.' : bad >= 0 ? r.no[bad] : 'And the contrary?'} />
    </GameFrame>
  );
}
