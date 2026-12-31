// 11. A seesaw: the right word holds the two halves of a sentence in balance.
import { useRounds } from '../../inside/rounds';
import { typo } from '../../inside/typo';
import { At, Cat, L, O, P, Pic, R } from '../art/kit';
import { Person } from '../art/people';
import type { Said } from '../types';
import { cx, GameFrame } from '../ui';
import type { Play } from '.';
import { Options, Tell } from './parts';

interface Data { rounds: { a: string; b: string; en: string; why: string; options: string[]; ok: number; no: string[]; say: Said }[] }
const PAIRS = [['rose', 'paul'], ['aurore', 'samir'], ['lin', 'hugo'], ['awa', 'marcel']] as const;
const Seesaw = ({ tilt, who, still }: { tilt: number; who: number; still?: boolean }) => (
  <>
    <R x={-60} y={-60} w={210} h={280} f="#dff0fd" /><R x={150} y={-60} w={210} h={280} f="#10163a" /><O x={34} y={22} r={12} f="y" /><path d="M264 12A12 12 0 1 0 276 24A10 10 0 0 1 264 12Z" fill="#eef1ff" />{[[190, 14], [220, 30], [244, 10], [286, 46]].map(([x, y]) => <O key={x} x={x} y={y} r={1.3} f="w" />)}
    <R x={-60} y={146} w={210} h={60} f="#46b483" /><R x={150} y={146} w={210} h={60} f="#1f6b4c" /><P d="M150 106L126 150H174Z" f="#8a5a2c" />
    <g className="jn-g-plank" style={{ transform: `translate(150px, 108px) rotate(${tilt}deg)` }}>
      <R x={-122} y={-5} w={244} h={8} r={3} f="r" /><Person who={PAIRS[who][0]} x={-100} y={14} s={0.74} sit={20} mood={still ? 'laugh' : tilt < 0 ? 'smile' : 'oh'} t={0.7} lh={[4, -50]} rh={[16, -40]} /><g className="jn-night"><Person who={PAIRS[who][1]} x={100} y={14} s={0.74} sit={20} flip mood={still ? 'laugh' : tilt < 0 ? 'oh' : 'smile'} t={0.7} lh={[4, -50]} rh={[16, -40]} /></g>
      <L d="M-82 -5V-20M82 -5V-20" s="t" w={4} />
    </g>
    <O x={150} y={108} r={6} f="y" />{still && <At x={150} y={102}><Cat s={0.7} /></At>}
  </>
);
export function Balance({ ex }: { ex: Play }) {
  const { rounds } = ex.data as Data, g = useRounds(ex.id, ex.total), i = Math.min(g.at, rounds.length - 1), r = rounds[i], bad = g.bad.length ? Number(g.bad[g.bad.length - 1]) : -1;
  return (
    <GameFrame g={g} title={ex.title} how={ex.how} className="jn-g-seesaw" after={<div className="jn-g-wide"><Pic view="0 0 300 172" at="xMidYMid slice"><Seesaw tilt={0} who={1} still /></Pic></div>}>
      <div className="jn-g-wide"><Pic view="0 0 300 172" at="xMidYMid slice"><Seesaw tilt={g.won ? 0 : g.bad.length % 2 ? 11 : -11} who={i % 4} still={g.won} /></Pic></div>
      <p className="jn-g-halves" lang="fr"><span>{typo(r.a)}</span><b className={cx(g.won && 'is-in')}>{g.won ? typo(r.options[r.ok]) : '?'}</b><span>{typo(r.b)}</span></p>
      <Options g={g} list={r.options} ok={r.ok} win={r.say} label="Which word?" />
      <p className="jn-g-tell">{g.won ? r.en : ' '}</p>
      <Tell text={g.won ? r.why : bad >= 0 ? r.no[bad] : 'Look at what follows: a noun, a verb?'} />
    </GameFrame>
  );
}
