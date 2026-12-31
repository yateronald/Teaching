// 5. A film that runs backwards: what was done is undone.
import { useRounds } from '../../inside/rounds';
import { typo } from '../../inside/typo';
import { DUO } from '../art/duo';
import { Pic } from '../art/kit';
import type { Said } from '../types';
import { GameFrame } from '../ui';
import type { Play } from '.';
import { Options, Tell } from './parts';

/** `from`: what the first picture shows, in the drawings cut in two. */
interface Data { rounds: { pic: string; from: 0 | 1; was: string; options: string[]; ok: number; say: Said }[] }

export function Film({ ex }: { ex: Play }) {
  const { rounds } = ex.data as Data, g = useRounds(ex.id, ex.total), i = Math.min(g.at, rounds.length - 1), r = rounds[i];
  const frame = (pic: string, k: 0 | 1, no?: number) => <li key={`${pic}${k}`}><Pic view="0 -2 120 90" at="xMidYMid slice">{DUO[pic](k)}</Pic>{no && <b>{no}</b>}</li>;
  return (
    <GameFrame g={g} title={ex.title} how={ex.how} className="jn-g-film" bravo="Fin !" after={<ol className="jn-g-strip is-all">{rounds.map(x => frame(x.pic, x.from ? 0 : 1))}</ol>}>
      <ol className="jn-g-strip" aria-label="Two pictures of the film">{frame(r.pic, r.from, 1)}{frame(r.pic, r.from ? 0 : 1, 2)}</ol>
      <p className="jn-g-was"><span>When it was made:</span> <b lang="fr">{typo(r.was)}</b></p>
      <Options g={g} list={r.options} ok={r.ok} win={r.say} long label="What do you see now?" />
      <Tell text={g.won ? 'That is what it shows, backwards.' : g.bad.length ? 'Look at picture 1, then at picture 2.' : 'And backwards?'} />
    </GameFrame>
  );
}
