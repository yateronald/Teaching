// 2. Opposites attract: she is described, and he is found word by word; each word gives him some light.
import { useRounds } from '../../inside/rounds';
import { Rich } from '../../inside/Text';
import { typo } from '../../inside/typo';
import { Bust } from '../art/duo/gens';
import { Pic } from '../art/kit';
import { CAST, type Look, type Mood, type Who } from '../art/people';
import type { Twin } from '../types';
import { cx, GameFrame, wordOf } from '../ui';
import type { Play } from '.';

interface Data { sets: { she: Who; he: Who; moods: [Mood, Mood]; her: string[] }[]; rounds: { options: string[]; ok: number; no: string; say: Twin }[] }
const Shape = ({ who, mood, dark }: { who: Who; mood: Mood; dark?: boolean }) => {
  const k: Look = CAST[who];
  return <Bust look={dark ? { ...k, s: 'a', hc: 'b', top: 'b', beard: undefined, glasses: undefined } : k} mood={mood} />;
};

export function Couples({ ex }: { ex: Play }) {
  const { sets, rounds } = ex.data as Data, g = useRounds(ex.id, ex.total);
  const at = Math.min(g.at, rounds.length - 1), k = Math.floor(at / 3), step = (at % 3) + (g.won ? 1 : 0), set = sets[k], r = rounds[at];
  const his = (i: number) => rounds[k * 3 + i].options[rounds[k * 3 + i].ok];
  const pair = (x: Data['sets'][number], lit: number) => (
    <div className="jn-g-pair-art">
      <Pic n={0} view="0 0 120 92" at="xMidYMax slice"><Shape who={x.she} mood={x.moods[0]} /></Pic>
      <div><Pic n={1} view="0 0 120 92" at="xMidYMax slice"><Shape who={x.he} mood="calm" dark /></Pic><Pic n={1} view="0 0 120 92" at="xMidYMax slice" className={`is-lit-${lit}`}><Shape who={x.he} mood={lit === 3 ? x.moods[1] : 'calm'} /></Pic></div>
    </div>
  );
  return (
    <GameFrame g={g} title={ex.title} how={ex.how} className="jn-g-pair" after={<div className="jn-g-pairs">{sets.map(x => <div key={x.she}>{pair(x, 3)}</div>)}</div>}>
      {pair(set, step)}
      <div className="jn-g-pair-text" lang="fr">
        <p><span>Elle est</span>{set.her.map((w, i) => <b key={w} className={cx(i === at % 3 && 'is-now')}>{w}</b>)}</p>
        <p><span>Lui, il est</span>{set.her.map((w, i) => <b key={w} className={cx(i === at % 3 && 'is-now')}>{i < step ? his(i) : '…'}</b>)}</p>
      </div>
      <div className="jn-g-options" role="group" aria-label="His word">{r.options.map((o, i) => <button key={o} type="button" lang="fr" className={cx(g.bad.includes(String(i)) && 'is-bad', g.won && i === r.ok && 'is-won')} onClick={() => (i === r.ok ? g.win(wordOf(r.say)) : g.miss(i))}>{typo(o)}</button>)}</div>
      <p className="jn-g-tell" role="status">{g.bad.length && !g.won ? <Rich text={r.no} /> : `Couple ${k + 1} of ${sets.length}`}</p>
    </GameFrame>
  );
}
