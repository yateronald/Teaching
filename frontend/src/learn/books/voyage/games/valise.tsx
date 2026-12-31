// Chapter 1: Joseph says what he will need, and what is on the bed goes into the suitcase.
import { useRounds } from '../../inside/rounds';
import type { Exercise, Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { Portrait } from '../art/people';
import { Thing, THINGS } from '../art/things';
import type { Said } from '../types';
import { cx, Rounded } from '../ui';

type Play<T> = Omit<Extract<Exercise, { kind: 'play' }>, 'data'> & { data: T };
interface Data { bed: string[]; rounds: (Said & { ok: string; word: string })[] }
/** Where each thing lies in the suitcase. */
const PLACE: [number, number, number][] = [[62, 32, -8], [104, 36, 6], [148, 30, -4], [192, 36, 8], [238, 32, -6], [84, 62, 10], [170, 64, -10], [214, 64, 4]];

export function Suitcase({ things }: { things: string[] }) {
  return (
    <svg viewBox="0 0 300 104" className="vy-suitcase" aria-hidden="true">
      <path d="M22 8H278L292 88Q292 98 282 98H18Q8 98 8 88Z" fill="#a9561b" /><path d="M30 14H270L282 86H18Z" fill="#5a2c33" /><path d="M30 14H270L272 26H28Z" fill="#451f2a" />
      {things.map((t, i) => <g key={t} className="vy-packed" transform={`translate(${PLACE[i][0]} ${PLACE[i][1]}) rotate(${PLACE[i][2]}) scale(.62)`}>{THINGS[t]}</g>)}
      <path d="M8 88Q8 80 14 80H286Q292 80 292 88Q292 100 282 100H18Q8 100 8 88Z" fill="#e9782d" /><path d="M52 80H68V100H52ZM232 80H248V100H232Z" fill="#8d4a24" /><path d="M134 86H166V94H134Z" fill="#12263a" />
    </svg>
  );
}
export function Valise({ data }: Given) {
  const ex = data as Play<Data>, { bed, rounds } = ex.data;
  const g = useRounds(ex.id, ex.total);
  const r = rounds[Math.min(g.at, ex.total - 1)], packed = rounds.slice(0, g.at + (g.won ? 1 : 0)).map(x => x.ok);
  return (
    <Rounded g={g} title={ex.title} how={ex.how} className="vy-pack" bravo="La valise est prête !" after={<Suitcase things={rounds.map(x => x.ok)} />}>
      <div className="vy-needs"><Portrait who="joseph" mood={g.won ? 'smile' : 'talk'} /><p><b lang="fr">{typo(`« ${r.fr} »`)}</b><small>{g.won ? <b lang="fr">{typo(r.word)}</b> : typo(r.en)}</small></p></div>
      <div className="vy-bed"><i aria-hidden="true" /><i aria-hidden="true" />{bed.map(t => {
        const gone = packed.includes(t), word = rounds.find(x => x.ok === t)?.word ?? t;
        return <button key={t} type="button" disabled={gone} className={cx(gone && 'is-gone', g.bad.includes(t) && 'is-bad')} aria-label={word} onClick={() => { if (g.won) return; if (t === r.ok) g.win({ fr: r.word }); else g.miss(t); }}><Thing id={t} /></button>;
      })}</div>
      <Suitcase things={packed} />
    </Rounded>
  );
}
