// Le dernier traversier: somebody speaks in the fog, and the ferry goes to the bank where one says so.
import { useRounds } from '../../inside/rounds';
import type { Exercise, Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { dots, O, P, S, star } from '../art/kit';
import { Paris, Quebec } from '../art/rooms/rive';
import type { FerryRound } from '../types';
import { cx, GameFrame } from '../ui';
import { Tell } from './unmask';

type Play = Extract<Exercise, { kind: 'play' }>;
const SIDES = [['fr', 'En France'], ['both', 'Des deux côtés'], ['qc', 'Au Québec']] as const;
const X = { fr: -178, both: 0, qc: 178 };
/** The river at midnight. `at`: where the ferry is; `lit`: who has heard it. */
function River({ at, lit }: { at?: FerryRound['k']; lit?: boolean }) {
  return (
    <svg viewBox="0 0 600 236" aria-hidden="true">
      <P d="M0 0H600V236H0Z" f="#0c2658" /><P d={dots(0, 0, 610, 90, 46, 1.500)} f="#dbe6fa" /><O x={300} y={46} r={20} f="#ffe9b0" />
      <g transform="translate(-34 66) scale(.44 .9)"><Paris f="#27589f" /></g><g transform="translate(374 74) scale(.44 .9)"><Quebec f="#27589f" /></g>
      <P d="M0 154H600V236H0Z" f="#184a98" /><path d={[176, 200, 222].map((y, j) => Array.from({ length: 9 }, (_, i) => `M${8 + i * 70 + j * 24} ${y}q8 -5 16 0q8 5 16 0`).join('')).join('')} fill="none" stroke="#4a7fcb" strokeWidth="2.400" strokeLinecap="round" />
      <P d="M286 154H314V158H286ZM290 164H310V167H290ZM294 173H306V176H294Z" f="#ffe9b0" />
      <P d="M0 158H52Q60 160 58 168H0ZM600 158H548Q540 160 542 168H600Z" f="#0a1f44" />
      <g className={cx('mq-ferry-boat', at && 'is-off')} style={{ transform: `translateX(${at ? X[at] : 0}px)` }}>
        <S d="M232 172H368L352 204H248Z" f="i" sh={3} /><P d="M235 178H365L362.500 184H238Z" f="r" /><S d="M252 146H348V172H252Z" f="#dbe6fa" sh={0} /><P d="M260 152H274V164H260ZM282 152H296V164H282ZM304 152H318V164H304ZM326 152H340V164H326Z" f={lit ? '#ffcf7d' : '#ffb454'} /><S d="M272 132H328V146H272Z" f="i" sh={0} /><P d="M278 135H322V142H278Z" f="#ffb454" /><S d="M294 108H308V132H294Z" f="r" sh={0} /><P d="M294 112H308V118H294Z" f="i" /><P d="M299 86H301V108H299Z" f="n" />{lit && <P d={star(300, 84, 9, 5)} f="#ffcf7d" />}
        <P d="M228 204H372V207H228Z" f="#8fb4ea" />
      </g>
    </svg>
  );
}
export function Ferry({ data }: Given) {
  const ex = data as Play, { rounds } = ex.data as { rounds: FerryRound[] };
  const g = useRounds(ex.id, rounds.length), at = Math.min(g.at, rounds.length - 1), r = rounds[at], last = rounds[g.at - 1];
  return (
    <GameFrame g={g} of={ex.id} title={ex.title} how={ex.how} bravo="Tout le monde est arrivé !" className="mq-ferry" after={<ul className="mq-ferry-all">{rounds.map(x => <li key={x.fr} className={`is-${x.k}`}><b lang="fr">{SIDES.find(z => z[0] === x.k)![1]}</b><span lang="fr">{typo(x.fr)}</span></li>)}</ul>}>
      <div className="mq-ferry-river"><River at={g.won ? r.k : undefined} lit={g.won} /></div>
      <p className="mq-ferry-q"><b lang="fr">{typo(r.fr)}</b><small>{g.won ? typo(r.en) : '\u00a0'}</small></p>
      <div className="mq-ferry-banks" role="group" aria-label="Where does the ferry go?">
        {SIDES.map(([k, name]) => <button key={`${at}${k}`} type="button" lang="fr" className={cx(g.bad.includes(k) && 'is-bad', g.won && k === r.k && 'is-won')} onClick={() => (k === r.k ? void g.win({ fr: r.fr }) : g.miss(k))}>{name}</button>)}
      </div>
      <Tell bad={!g.won && g.bad.length > 0} text={g.won ? r.why : g.bad.length ? 'The ferry has come back. Listen again: which word gives them away?' : last ? last.why : 'One word is often enough.'} />
    </GameFrame>
  );
}
