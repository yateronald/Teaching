// Vingt masques, trois mensonges: a wall of words and of what they say. Three of them are lying.
import { useDraft } from '../../store';
import { useRounds } from '../../inside/rounds';
import type { Exercise, Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { O, P, S, star } from '../art/kit';
import type { LiarWall } from '../types';
import { cx, GameFrame } from '../ui';
import { Tell } from './unmask';

type Play = Extract<Exercise, { kind: 'play' }>;
const HALF = 'M-24 -4Q-24 -16 -10 -13Q0 -8 10 -13Q24 -16 24 -4Q22 11 9 9Q2 7 0 3Q-2 7 -9 9Q-22 11 -24 -4Z', EYES = 'M-17 -3Q-12 -9 -5 -3Q-11 3 -17 -3ZM17 -3Q12 -9 5 -3Q11 3 17 -3Z';
const COLORS = ['h', 'l', 'z', 'm', 'x', 'b', 'y'], TOP = ['l', 'h', 'i', 'l', 'i', 'r', 'b'];
const Small = ({ k }: { k: number }) => <svg viewBox="-28 -24 56 38" aria-hidden="true"><S d={HALF} f={COLORS[k % 7]} sh={3} /><P d={EYES} f="#431c33" />{k % 3 === 0 ? <P d={star(0, -14, 7, 5, 0.45)} f={TOP[k % 7]} /> : k % 3 === 1 ? <O x={0} y={-13} r={4} f={TOP[k % 7]} /> : <P d="M0 -24Q7 -16 0 -9Q-7 -16 0 -24Z" f={TOP[k % 7]} />}</svg>;
export function Liars({ data }: Given) {
  const ex = data as Play, { walls } = ex.data as { walls: LiarWall[] };
  const each = Object.keys(walls[0].lies).length, g = useRounds(ex.id, walls.length * each), w = Math.min(Math.floor(g.at / each), walls.length - 1), wall = walls[w], lies = Object.keys(wall.lies).map(Number);
  const [kept, keep] = useDraft(`${ex.id}/found`, '');
  // As many liars as rounds that are won on this wall: those that were touched, then, after a long absence, the first of the others.
  const stored = kept ? kept.split(',').filter(x => x.startsWith(`${w}.`)).map(x => Number(x.slice(2))) : [], n = Math.min(g.at + (g.won ? 1 : 0) - w * each, each), found = [...stored, ...lies.filter(i => !stored.includes(i))].slice(0, n);
  const last = found[found.length - 1], touch = (i: number) => {
    if (g.won || found.includes(i)) return;
    if (!lies.includes(i)) { g.miss(`${w}.${i}`); return; }
    keep([...stored.map(x => `${w}.${x}`), `${w}.${i}`].join()); void g.win({ fr: wall.cards[i][0] });
  };
  return (
    <GameFrame g={{ ...g, playAgain: () => { keep(''); g.playAgain(); } }} of={ex.id} title={ex.title} how={ex.how} bravo="On ne vous trompe plus !" className="mq-twenty" after={<ul className="mq-twenty-all">{walls.flatMap(x => Object.entries(x.lies).map(([i, t]) => <li key={`${x.cards[0][0]}${i}`}><Small k={Number(i)} /><b lang="fr">{typo(x.cards[Number(i)][0])}</b><s>{typo(x.cards[Number(i)][1])}</s><span>{typo(t)}</span></li>))}</ul>}>
      <div className="mq-twenty-wall" role="group" aria-label={`Twenty masks, wall ${w + 1} of ${walls.length}`}>
        {wall.cards.map(([fr, en], i) => { const out = found.includes(i); return (
          <button key={`${w}${fr}`} type="button" className={cx(out && 'is-won', g.bad.includes(`${w}.${i}`) && 'is-bad')} aria-disabled={out || undefined} onClick={() => touch(i)}><Small k={i + w * 3} /><b lang="fr">{typo(fr)}</b><i>{typo(out ? wall.lies[i] : en)}</i></button>
        ); })}
      </div>
      <Tell bad={!g.won && g.bad.length > 0} text={!g.won && g.bad.length ? 'That one is telling the truth. Look for another.' : last !== undefined ? `Well seen. It said “${wall.cards[last][1]}”: it means “${wall.lies[last]}”.${n < each ? ` ${each - n === 1 ? 'One liar' : `${each - n} liars`} left on this wall.` : ''}` : w ? 'A new wall, and three new liars.' : 'Seventeen are telling the truth.'} />
    </GameFrame>
  );
}
