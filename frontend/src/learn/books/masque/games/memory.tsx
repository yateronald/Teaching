// Miroir, miroir: twelve mirrors with their backs to us. A word, and what it means in France: they go together.
import { useDraft } from '../../store';
import { useRounds } from '../../inside/rounds';
import type { Exercise, Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { C, O, P, S, star } from '../art/kit';
import { FRANCAIS } from '../art/rooms/miroir';
import type { MemoryPair } from '../types';
import { cx, GameFrame } from '../ui';
import { Tell } from './unmask';

type Play = Extract<Exercise, { kind: 'play' }>;
const RIM = 'M50 3C78 3 97 24 97 50S78 97 50 97S3 76 3 50S22 3 50 3Z', GLASS = 'M50 10C74 10 90 28 90 50S74 90 50 90S10 72 10 50S26 10 50 10Z';
const Back = ({ k }: { k: number }) => <><S d={RIM} f={['h', 'z', 'i', 'b'][k % 4]} sh={2} /><P d={GLASS} f="#1b5872" /><P d={star(50, 50, 30, 12, 0.55, k)} f="#2f7391" /><O x={50} y={50} r={8} f="b" /><O x={50} y={50} r={4} f="h" /></>;
const Face = ({ id }: { id: string }) => { const D = FRANCAIS[id]; return <><S d={RIM} f="x" sh={2} /><P d={GLASS} f="ml" /><g transform="translate(50 51) scale(.8)"><D /></g></>; };
const ORDER = [3, 0, 4, 1, 5, 2, 1, 5, 3, 4, 2, 0];
export function Memory({ data }: Given) {
  const ex = data as Play, { pairs } = ex.data as { pairs: MemoryPair[] };
  const g = useRounds(ex.id, pairs.length);
  const [kept, keep] = useDraft(`${ex.id}/found`, ''), [up, turn] = useDraft(`${ex.id}/up`, ''), [seen, see] = useDraft(`${ex.id}/seen`, '');
  // As many pairs as rounds that are won: the ones that were found, then, after a long absence, the first of the others.
  const stored = kept ? kept.split(',') : [], n = Math.min(g.at + (g.won ? 1 : 0), pairs.length), found = [...stored, ...pairs.map(p => p.id).filter(id => !stored.includes(id))].slice(0, n);
  const open = up ? up.split(',').map(Number) : [], old = seen ? seen.split(',').map(Number) : [];
  const last = pairs.find(p => p.id === found[found.length - 1]), wrong = open.length === 2 && !g.won;
  /** The first of the two places of a pair holds its word, the second its picture. */
  const word = (i: number) => ORDER.indexOf(ORDER[i]) === i;
  const touch = (i: number) => {
    const p = pairs[ORDER[i]];
    if (g.won || found.includes(p.id) || (open.length === 1 && open[0] === i)) return;
    if (open.length !== 1) { turn(String(i)); if (!old.includes(i)) see([...old, i].join()); return; }
    if (ORDER[open[0]] === ORDER[i]) { keep([...found, p.id].join()); turn(''); void g.win({ fr: p.fr }); return; }
    // Only what one has already seen can be a mistake.
    if (old.includes(i)) g.miss(`${open[0]}-${i}`);
    turn([open[0], i].join()); if (!old.includes(i)) see([...old, i].join());
  };
  return (
    <GameFrame g={{ ...g, playAgain: () => { keep(''); turn(''); see(''); g.playAgain(); } }} of={ex.id} title={ex.title} how={ex.how} bravo="Aucun reflet ne vous échappe !" className="mq-memory" after={<div className="mq-memory-all">{pairs.map(p => <figure key={p.id}><svg viewBox="0 0 100 102" aria-hidden="true"><Face id={p.id} /></svg><figcaption lang="fr">{typo(p.fr)}</figcaption></figure>)}</div>}>
      <div className="mq-memory-wall" role="group" aria-label="Twelve mirrors">
        {ORDER.map((q, i) => {
          const p = pairs[q], done = found.includes(p.id), on = done || open.includes(i), text = word(i);
          return (
            <button key={i} type="button" className={cx(on && 'is-up', done && 'is-won', wrong && open.includes(i) && 'is-bad')} aria-label={on ? (text ? p.fr : `picture: ${p.why}`) : `Mirror ${i + 1}, its back to you`} onClick={() => touch(i)}>
              <svg viewBox="0 0 100 102" aria-hidden="true">{!on ? <Back k={i} /> : text ? <><S d={RIM} f={done ? 'x' : 'h'} sh={2} /><path d={GLASS} fill={C.i} /></> : <Face id={p.id} />}</svg>
              {on && text && <b lang="fr">{typo(p.fr)}</b>}
            </button>
          );
        })}
      </div>
      <Tell bad={wrong} text={wrong ? 'Those two do not go together. Turn two others.' : last ? last.why : open.length ? 'And now, its other half.' : 'Take your time: nobody is counting the mirrors that you turn for the first time.'} />
    </GameFrame>
  );
}
