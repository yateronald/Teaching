// 10. A needle that says what the guests really think of the soup.
import { useRounds } from '../../inside/rounds';
import { typo } from '../../inside/typo';
import { At, L, O, P, Pic, R } from '../art/kit';
import { CAST, HeadOf } from '../art/people';
import type { Said } from '../types';
import { GameFrame } from '../ui';
import type { Play } from '.';
import { Options, Tell } from './parts';

interface Data { rounds: { fr: string; en: string; ok: 0 | 1 | 2; why: string; options: string[]; say: Said }[] }
const GUESTS = ['paul', 'samir', 'hugo'] as const;
const FACES = [['#f1573a', 'sad'], ['#ffd15c', 'smile'], ['#35b27a', 'laugh']] as const;
const at = (a: number, r: number) => `${(150 + r * Math.cos((a * Math.PI) / 180)).toFixed(1)} ${(128 + r * Math.sin((a * Math.PI) / 180)).toFixed(1)}`;
/** The dial of a gauge: three fields, three faces; the needle points to `on` (nothing yet: straight down on the left). */
const Dial = ({ on, who }: { on: number; who: number }) => (
  <>
    <R x={-60} y={-60} w={420} h={280} f="#fff6d9" /><R x={-60} y={134} w={420} h={60} f="r" /><R x={-60} y={130} w={420} h={7} f="#e0ae78" />
    <O x={150} y={128} r={112} f="#10163a" /><R x={20} y={130} w={260} h={60} f="r" /><R x={20} y={130} w={260} h={7} f="#e0ae78" />
    {FACES.map(([f, mood], i) => {
      const a = 180 + i * 60, m = ((a + 30) * Math.PI) / 180, x = 150 + 78 * Math.cos(m), y = 128 + 78 * Math.sin(m);
      return <g key={f}><path d={`M${at(a + 1.4, 104)}A104 104 0 0 1 ${at(a + 58.6, 104)}L${at(a + 56, 44)}A44 44 0 0 0 ${at(a + 4, 44)}Z`} fill={f} /><g stroke="#10163a" strokeWidth="3" strokeLinecap="round" fill="none"><path d={`M${(x - 7).toFixed(1)} ${(y - 5).toFixed(1)}v3M${(x + 7).toFixed(1)} ${(y - 5).toFixed(1)}v3`} />{mood === 'sad' ? <path d={`M${(x - 8).toFixed(1)} ${(y + 10).toFixed(1)}q8 -8 16 0`} /> : mood === 'smile' ? <path d={`M${(x - 7).toFixed(1)} ${(y + 5).toFixed(1)}q7 5 14 0`} /> : <path d={`M${(x - 9).toFixed(1)} ${(y + 3).toFixed(1)}q9 14 18 0Z`} fill="#10163a" />}</g></g>;
    })}
    <g className="jn-g-needle" style={{ transform: `translate(150px, 128px) rotate(${on < 0 ? -90 : on * 60 - 60}deg)` }}><P d="M-5 6L-1.6 -92Q0 -96 1.6 -92L5 6Z" f="w" /></g><O x={150} y={128} r={13} f="w" /><O x={150} y={128} r={6} f="t" />
    <P d="M10 134H62L54 152H18Z" f="t" /><O x={36} y={134} r={26} ry={4.6} f="#f08a3c" /><L d="M28 124q-4 -5 0 -10M38 122q4 -5 0 -10" s="c" w={2} />
    <At x={264} y={262} s={1.5}><P d="M-17 -56Q-17 -72 -5 -74H5Q17 -72 17 -56V-40H-17Z" f={CAST[GUESTS[who]].top} /><HeadOf look={CAST[GUESTS[who]]} mood={on < 0 ? 'calm' : on === 0 ? 'sad' : on === 1 ? 'smile' : 'laugh'} t={-0.6} /></At>
  </>
);
export function Aiguille({ ex }: { ex: Play }) {
  const { rounds } = ex.data as Data, g = useRounds(ex.id, ex.total), i = Math.min(g.at, rounds.length - 1), r = rounds[i], bad = g.bad.length ? Number(g.bad[g.bad.length - 1]) : -1;
  return (
    <GameFrame g={g} title={ex.title} how={ex.how} className="jn-g-gauge" after={<div className="jn-g-wide"><Pic view="0 4 300 172" at="xMidYMid slice"><Dial on={2} who={0} /></Pic></div>}>
      <div className="jn-g-wide"><Pic view="0 4 300 172" at="xMidYMid slice"><Dial on={g.won ? r.ok : bad} who={i % 3} /></Pic></div>
      <p className="jn-g-phrase"><b lang="fr">« {typo(r.fr)} »</b><span>{g.won ? r.en : ' '}</span></p>
      <Options g={g} list={r.options} ok={r.ok} win={r.say} label="What does he think?" />
      <Tell text={g.won ? r.why : bad >= 0 ? 'Read it again: what does he hide behind his words?' : 'What does he really think?'} />
    </GameFrame>
  );
}
