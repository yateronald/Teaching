// Who is it? Twelve neighbours, and clues that come one by one.
import { useState } from 'react';
import type { Given } from '../../inside/types';
import { useRounds } from '../../inside/rounds';
import { typo } from '../../inside/typo';
import { useDraft } from '../../store';
import { Thing } from '../art/things-of';
import type { Said } from '../types';
import { bareOf, cx, GameFrame, Hear, speak } from '../ui';
import type { Play } from '.';

/** `t`: what the clue is about; « !barbe » is true of whoever has none. */
export interface QuiData { scene: string; people: { id: string; name: string; is: string }[]; rounds: { id: string; clues: (Said & { t: string })[] }[] }
const fits = (is: string, t: string) => (t[0] === '!' ? !is.split(' ').includes(t.slice(1)) : is.split(' ').includes(t));
export function Qui({ data }: Given) {
  const ex = data as Play, d = ex.data as QuiData, g = useRounds(ex.id, ex.total, i => speak(d.rounds[i].clues[0])), r = d.rounds[Math.min(g.at, g.total - 1)];
  const [kept, keep] = useDraft(`${ex.id}/clues`, ''), [round, count] = kept.split(':'), n = g.won ? r.clues.length : +round === g.at ? +count || 1 : 1, shown = r.clues.slice(0, n), [note, tell] = useState('');
  const more = () => { keep(`${g.at}:${n + 1}`); tell(''); speak(r.clues[n]); };
  const touch = (p: QuiData['people'][number]) => {
    if (g.won || g.over) return;
    if (p.id === r.id) { tell(''); g.win(undefined, () => keep('')); return; }
    const no = shown.find(c => !fits(p.is, c.t));
    if (no) { g.miss(p.id); tell(`${p.name}? No: « ${bareOf(no)} »`); } else tell(`${p.name}? Perhaps… but it is somebody else. Ask for another clue.`);
  };
  const Board = <ul className="mv-faces">{d.people.map(p => <li key={p.id}><button type="button" onClick={() => touch(p)} disabled={!g.won && g.bad.includes(p.id)} className={cx(g.won && p.id === r.id && 'is-it', g.won && p.id !== r.id && 'is-out')} aria-label={p.name}><Thing scene={d.scene} id={p.id} pad={1} /><span lang="fr">{p.name}</span></button></li>)}</ul>;
  return (
    <GameFrame g={g} title={ex.title} how={ex.how} className="mv-qui" after={<ul className="mv-colis-said">{d.rounds.map(x => <li key={x.id} lang="fr"><b>{d.people.find(p => p.id === x.id)!.name}</b> : {typo(x.clues.map(bareOf).join(' '))}</li>)}</ul>}>
      <Hear s={shown[shown.length - 1]} id={ex.id} open={g.won} />
      {Board}
      <p className="mv-why" role="status">{g.won ? <>Yes, <b lang="fr">{d.people.find(p => p.id === r.id)!.name}</b>! {typo(r.clues.map(c => c.en).join(' '))}</> : note ? typo(note) : `Clue ${n} of ${r.clues.length}. ${g.at + 1} of ${g.total}`}</p>
      {!g.won && n < r.clues.length && <button type="button" className="mv-btn mv-more" onClick={more}>Another clue</button>}
    </GameFrame>
  );
}
