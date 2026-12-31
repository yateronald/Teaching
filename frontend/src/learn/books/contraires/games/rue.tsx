// 1. The street by day, the street by night. One word: put the right light on, and touch what it describes.
import { useRounds } from '../../inside/rounds';
import { Rich } from '../../inside/Text';
import { typo } from '../../inside/typo';
import { useDraft } from '../../store';
import { Pic } from '../art/kit';
import { Rue as Street } from '../art/scenes/rue';
import type { Said } from '../types';
import { cx, GameFrame, Light } from '../ui';
import type { Play } from '.';

/** Where things are in the picture (300 by 300), by night it is seen from the other side. */
const AT: Record<string, [number, number]> = { volets: [169, 113], boulangerie: [82, 220], cafe: [262, 232], poubelle: [34, 256], lampadaire: [44, 150], mur: [262, 176], chat: [108, 273] };
interface Data { names: [string, string][]; rounds: { say: Said; at: string; n: 0 | 1 }[] }

export function Rue({ ex }: { ex: Play }) {
  const { names, rounds } = ex.data as Data, g = useRounds(ex.id, ex.total);
  const [light, setLight] = useDraft(`${ex.id}/light`, '0'), n = light === '1' ? 1 : 0, r = rounds[Math.min(g.at, rounds.length - 1)];
  const key = (at: string) => `${at}${n}`;
  return (
    <GameFrame g={g} title={ex.title} how={ex.how} className="jn-g-rue" after={<div className="jn-g-rue-art"><Pic n={1} flip at="xMidYMax slice" view="0 30 300 262"><Street /></Pic></div>}>
      <p className="jn-g-ask" lang="fr">{typo(r.say.fr)}</p>
      <Light n={n} set={x => setLight(String(x))} label="The light of the street" />
      <div className="jn-g-rue-art">
        <Pic n={n} flip={!!n} at="xMidYMid meet" view="0 30 300 262"><Street /></Pic>
        {names.map(([at, fr]) => {
          const [x, y] = AT[at];
          return <button key={at} type="button" lang="fr" data-at={at} style={{ left: `${((n ? 300 - x : x) / 300) * 100}%`, top: `${((y - 30) / 262) * 100}%` }} className={cx(g.bad.includes(key(at)) && 'is-bad', g.won && r.at === at && 'is-won')} onClick={() => (r.at === at && r.n === n ? g.win(r.say) : g.miss(key(at)))}>{fr}</button>;
        })}
      </div>
      <p className="jn-g-tell" role="status">{g.won ? <Rich text={r.say.en} /> : g.bad.length ? 'Not there, or not at this hour. Look at the ending of the word, and turn the light.' : 'Turn the light when you need to.'}</p>
    </GameFrame>
  );
}
