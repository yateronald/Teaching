// Chapter 11: three glasses of tea, and the conversation that goes with them.
import { useRounds } from '../../inside/rounds';
import type { Exercise, Given } from '../../inside/types';
import { Rich } from '../../inside/Text';
import { typo } from '../../inside/typo';
import { dark, P } from '../art/ink';
import type { Voice } from '../../../types';
import type { Who } from '../art/people';
import { SOUK } from '../art/things7';
import type { Said } from '../types';
import { cx, Rounded } from '../ui';
import { Ask } from './ask';

type Play<T> = Omit<Extract<Exercise, { kind: 'play' }>, 'data'> & { data: T };
interface Data { glasses: string[]; tastes: string[]; rounds: (Said & { who: Who; note?: string; ok: number; pick: [string, string][]; word: string; /** Who says the word, when it is not Maya. */ by?: Voice })[] }
const X = [86, 160, 234];

export function Thes({ data }: Given) {
  const ex = data as Play<Data>, { glasses, tastes, rounds } = ex.data;
  const g = useRounds(ex.id, ex.total);
  const r = rounds[Math.min(g.at, ex.total - 1)], poured = g.over ? ex.total : g.at + (g.won ? 1 : 0), now = Math.min(2, Math.floor((g.over ? 8 : g.at) / 3));
  const last = g.bad[g.bad.length - 1];
  const tray = (
    <div className="vy-tea">
      <svg viewBox="0 0 300 118" aria-hidden="true">
        <path d="M0 0H300V118H0Z" fill="#f3b699" /><path d="M0 88H300V118H0Z" fill="#cf4029" /><path d="M0 88l12 15l12 -15l12 15l12 -15l12 15l12 -15l12 15l12 -15l12 15l12 -15l12 15l12 -15l12 15l12 -15l12 15l12 -15l12 15l12 -15l12 15l12 -15l12 15l12 -15l12 15l12 -15l12 15V118H0Z" fill="#f7bb3f" />
        <ellipse cx="160" cy="101" rx="122" ry="12" fill={dark(P.slate, 0.3)} /><ellipse cx="160" cy="98" rx="122" ry="11.500" fill={P.stone} /><ellipse cx="160" cy="97" rx="112" ry="8.500" fill="#e8dcc6" />
        <g className="vy-pot" transform={`translate(${X[now] - 37} ${g.won ? 24 : 32}) rotate(${g.won ? 24 : 0})`}>{SOUK.theiere}</g>
        {g.won && <path d={`M${X[now] - 1} 26Q${X[now] + 2} 50 ${X[now]} 84`} stroke={P.brick} strokeWidth="3" fill="none" />}
        {X.map((x, i) => { const f = Math.max(0, Math.min(3, poured - i * 3)), y = 96 - f * 9; return <g key={x}><path d={`M${x - 14} 58H${x + 14}L${x + 10.500} 98H${x - 10.500}Z`} fill="#ffffffb8" />{f > 0 && <><path d={`M${x - 10.500 - f * 0.8} ${y}H${x + 10.500 + f * 0.8}L${x + 10.500} 98H${x - 10.500}Z`} fill={['#7a2f1c', '#96451f', '#b8662b'][i]} /><path d={`M${x - 10.500 - f * 0.8} ${y}Q${x} ${y - 6} ${x + 10.500 + f * 0.8} ${y}V${y + 4}H${x - 10.500 - f * 0.8}Z`} fill={P.cream} /></>}</g>; })}
      </svg>
      <ol>{glasses.map((x, i) => <li key={x} style={{ left: `${X[i] / 3}%` }} className={cx(i === now && !g.over && 'is-now', poured >= i * 3 + 3 && 'is-full')}><b lang="fr">{x}</b> <span lang="fr">{tastes[i]}</span></li>)}</ol>
    </div>
  );
  return (
    <Rounded g={g} title={ex.title} how={ex.how} className="vy-teas" bravo="Vous êtes de la famille !" after={tray}>
      <Ask who={r.who} line={r} g={g} word={r.word} />
      <div className="vy-replies">
        {r.note && <p>{r.note}</p>}
        {r.pick.map(([fr], i) => <button key={fr} type="button" data-c={i} className={cx(g.won && i === r.ok && 'is-ok', g.bad.includes(String(i)) && 'is-bad')} onClick={() => { if (g.won) return; if (i === r.ok) g.win({ fr: r.word, v: r.by }); else g.miss(i); }} lang="fr">{typo(fr)}</button>)}
        <small>{!g.won && last !== undefined ? <Rich text={r.pick[Number(last)][1]} /> : ' '}</small>
      </div>
      {tray}
    </Rounded>
  );
}
