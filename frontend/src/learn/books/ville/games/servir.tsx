// « Garçon ! »: three people order, one after the other. One listens, then takes each dish to the right person.
import { useState } from 'react';
import type { Given } from '../../inside/types';
import { useRounds } from '../../inside/rounds';
import { typo } from '../../inside/typo';
import { useDraft } from '../../store';
import { Thing } from '../art/things-of';
import type { Placed, Said } from '../types';
import { bareOf, cx, Ear, GameFrame, Plate, speak } from '../ui';
import type { Play } from '.';

/** `pic`: scene and name of the picture; `id`: what this person asks for. */
export interface ServirData { shelf: Placed[]; tables: (Said & { name: string; pic: [string, string]; id: string })[][] }
export function Servir({ data }: Given) {
  const ex = data as Play, { shelf, tables } = ex.data as ServirData, g = useRounds(ex.id, ex.total, i => speak(tables[i][0])), now = tables[Math.min(g.at, g.total - 1)];
  const [kept, keep] = useDraft(`${ex.id}/got`, ''), [round, list = ''] = kept.split(':'), got = g.won ? now.map(x => x.name) : +round === g.at && list ? list.split(',') : [];
  const [read, show] = useDraft(`${ex.id}/read`, ''), [hand, take] = useState(''), [note, tell] = useState(''), dish = shelf.find(w => w.id === hand);
  const touch = (x: ServirData['tables'][number][number]) => {
    if (g.won || g.over || got.includes(x.name) || !dish) { speak(x); return; }
    if (x.id !== hand) { g.miss(`${x.name}-${hand}`); tell(`${x.name}: “That is not for me!” Listen to ${x.name} again.`); take(''); return; }
    const all = [...got, x.name]; keep(`${g.at}:${all.join()}`); take(''); tell('');
    if (all.length === now.length) g.win(undefined, () => keep(''));
  };
  return (
    <GameFrame g={g} title={ex.title} how={ex.how} className="mv-servir" after={<ul className="mv-colis-said">{tables.flat().map(x => <li key={x.fr} lang="fr">{typo(bareOf(x))}<small>{typo(x.en)}</small></li>)}</ul>}>
      <ul className="mv-guests">{now.map(x => { const has = got.includes(x.name); return <li key={x.name}><button type="button" onClick={() => touch(x)} className={cx(has && 'is-served', !!dish && !has && 'is-wait')} aria-label={dish && !has ? `Serve ${x.name}` : `Listen to ${x.name}`}><Thing scene={x.pic[0]} id={x.pic[1]} pad={1} on={has} />{has ? <Thing scene={shelf.find(w => w.id === x.id)!.at} id={x.id} pad={2} className="is-given" /> : <span className="mv-hear-go"><Ear /></span>}</button>{(read || has) && <p lang="fr">{typo(bareOf(x))}</p>}</li>; })}</ul>
      <ul className="mv-shelf">{shelf.map(w => <li key={w.id}><button type="button" aria-pressed={hand === w.id} className={cx(hand === w.id && 'is-held')} disabled={g.won} onClick={() => { take(hand === w.id ? '' : w.id); tell(''); }} aria-label={w.en}><Thing scene={w.at} id={w.id} pad={2} /></button></li>)}</ul>
      <p className="mv-why" role="status">{g.won ? 'Everybody is served. Enjoy your meal!' : dish ? <><Plate w={dish} />: for whom? Touch the person.</> : note || <>{`Table ${g.at + 1} of ${g.total}. Touch the three people to hear them, then take a dish. `}{!read && <button type="button" className="mv-link" onClick={() => show('1')}>Read it</button>}</>}</p>
    </GameFrame>
  );
}
