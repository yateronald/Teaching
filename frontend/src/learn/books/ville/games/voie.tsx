// « Votre train part voie… »: an announcement; one finds the train on the board, then its platform.
import { useState } from 'react';
import type { Given } from '../../inside/types';
import { useRounds } from '../../inside/rounds';
import { typo } from '../../inside/typo';
import type { Said } from '../types';
import { bareOf, cx, GameFrame, Hear, speak } from '../ui';
import type { Play } from '.';

export interface VoieData { trains: { to: string; at: string }[]; asks: (Said & { to: string; n: number })[] }
export function Voie({ data }: Given) {
  const ex = data as Play, { trains, asks } = ex.data as VoieData, g = useRounds(ex.id, ex.total, i => speak(asks[i])), a = asks[Math.min(g.at, g.total - 1)];
  const [row, pick] = useState(''), [note, tell] = useState(''), done = asks.slice(0, g.won || g.over ? g.at + 1 : g.at);
  const number = (n: number) => {
    if (g.won || g.over) return;
    if (!row) { tell('First, touch the train on the board.'); return; }
    if (row === a.to && n === a.n) { g.win(); tell(''); pick(''); return; }
    g.miss(`${row}-${n}`); tell(row !== a.to ? `Not the train to ${row}. Which town do you hear?` : `The right train, but not platform ${n}. Listen to the number.`); if (row !== a.to) pick('');
  };
  return (
    <GameFrame g={g} title={ex.title} how={ex.how} className="mv-voie" after={<ul className="mv-colis-said">{asks.map(x => <li key={x.fr} lang="fr">{typo(bareOf(x))}<small>{typo(x.en)}</small></li>)}</ul>}>
      <Hear s={a} id={ex.id} open={g.won} />
      <div className="mv-dep"><p lang="fr"><span>Départ</span><span>Destination</span><span>Voie</span></p><ul>{trains.map(t => { const n = done.find(x => x.to === t.to)?.n; return <li key={t.to}><button type="button" data-to={t.to} aria-pressed={row === t.to} disabled={g.won || !!n} onClick={() => { pick(row === t.to ? '' : t.to); tell(''); }} className={cx(row === t.to && 'is-held')}><span>{t.at}</span><span lang="fr">{t.to}</span><span>{n ?? ''}</span></button></li>; })}</ul></div>
      <ul className="mv-nums" aria-label="Platforms">{Array.from({ length: 12 }, (_, i) => <li key={i}><button type="button" disabled={g.won} onClick={() => number(i + 1)} aria-label={`Platform ${i + 1}`}>{i + 1}</button></li>)}</ul>
      <p className="mv-why" role="status">{g.won ? typo(a.en) : note || (row ? `Train to ${row}: now touch its platform.` : `${g.at + 1} of ${g.total}. Touch the train, then its platform.`)}</p>
    </GameFrame>
  );
}
