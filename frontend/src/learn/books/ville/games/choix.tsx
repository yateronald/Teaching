// A picture, a question, three things that one could say.
import type { Given } from '../../inside/types';
import { useRounds } from '../../inside/rounds';
import { Rich } from '../../inside/Text';
import { typo } from '../../inside/typo';
import { useDraft } from '../../store';
import type { PickData } from '../types';
import { cx, GameFrame } from '../ui';
import { Pict } from '../views/pict';
import type { Play } from '.';

export function Choix({ data }: Given) {
  const ex = data as Play, { items } = ex.data as { items: PickData[] }, g = useRounds(ex.id, ex.total), it = items[g.at], chapter = ex.id.split('-')[0];
  // What was learnt stays on the page until the next try.
  const [said, setSaid] = useDraft(`${ex.id}/said`, '');
  const pick = (i: number) => { if (g.won) return; const o = it.options[i]; setSaid(`${o.ok ? '+' : '-'}${g.at}|**${o.text}** ${o.why}`); if (o.ok) g.win(); else g.miss(i); };
  const text = said.slice(said.indexOf('|') + 1), right = said[0] === '+';
  return (
    <GameFrame g={g} title={ex.title} how={ex.how} className="mv-choix" after={<ul className="mv-choix-all">{items.map((x, i) => <li key={i}>{x.pic.includes(':') ? <p className="mv-choix-was">{typo(x.q)}</p> : <Pict pic={x.pic} chapter={chapter} />}<p lang="fr">{typo(x.options.find(o => o.ok)!.text)}</p></li>)}</ul>}>
      {it && <>
        <Pict key={g.at} pic={it.pic} chapter={chapter} />
        <p className="mv-choix-q">{typo(it.q)}</p>
        <div className="mv-choix-list" lang="fr">{it.options.map((o, i) => <button key={i} type="button" className={cx(g.won && o.ok && 'is-right')} disabled={g.bad.includes(String(i))} onClick={() => pick(i)}>{typo(o.text)}</button>)}</div>
        <p className={cx('mv-choix-why', right && 'is-right')} role="status">{text ? <Rich text={text} /> : null}</p>
      </>}
    </GameFrame>
  );
}
