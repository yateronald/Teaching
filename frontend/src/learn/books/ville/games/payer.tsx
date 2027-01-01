// « Ça fait combien ? »: one hears a price, and puts the money on the counter.
import type { Given } from '../../inside/types';
import { useRounds } from '../../inside/rounds';
import { typo } from '../../inside/typo';
import { useDraft } from '../../store';
import { bill, coin } from '../art/scenes/argent';
import type { Said } from '../types';
import { bareOf, GameFrame, Hear, speak } from '../ui';
import type { Play } from '.';

/** The money, in cents: its name, its drawing. */
const MONEY: [number, string][] = [[1000, '10 €'], [500, '5 €'], [200, '2 €'], [100, '1 €'], [50, '50 centimes'], [20, '20 centimes'], [10, '10 centimes'], [5, '5 centimes']];
const Piece = ({ c }: { c: number }) => <svg viewBox={c >= 500 ? '-56 -32 112 64' : '-34 -34 68 72'} className={c >= 500 ? 'mv-ax is-bill' : 'mv-ax'} style={c >= 500 ? undefined : { width: `${{ 200: 3.3, 100: 3, 50: 2.9, 20: 2.7, 10: 2.4, 5: 2.5 }[c]}em` }} aria-hidden="true">{c >= 500 ? bill(0, 0, 0, String(c / 100)) : coin(0, 0, 31, String(c >= 100 ? c / 100 : c), c < 100)}</svg>;
const price = (c: number) => `${(c / 100).toFixed(2).replace('.', ',')} €`;
export function Payer({ data }: Given) {
  const ex = data as Play, { asks } = ex.data as { asks: (Said & { cents: number })[] }, g = useRounds(ex.id, ex.total, i => speak(asks[i])), a = asks[Math.min(g.at, g.total - 1)];
  const [kept, keep] = useDraft(`${ex.id}/put`, ''), [round, list = ''] = kept.split(':'), put = +round === g.at && list ? list.split(',').map(Number) : [], sum = put.reduce((x, y) => x + y, 0), last = +g.bad[g.bad.length - 1];
  const set = (l: number[]) => keep(`${g.at}:${l.join()}`);
  return (
    <GameFrame g={g} title={ex.title} how={ex.how} className="mv-payer" after={<ul className="mv-colis-said">{asks.map(x => <li key={x.fr} lang="fr"><b>{price(x.cents)}</b> : {typo(bareOf(x))}</li>)}</ul>}>
      <Hear s={a} id={ex.id} open={g.won} />
      <div className="mv-counter">{put.map((c, i) => <button key={i} type="button" onClick={() => { if (!g.won) set(put.filter((_, k) => k !== i)); }} aria-label={`Take back ${MONEY.find(m => m[0] === c)![1]}`}><Piece c={c} /></button>)}{!put.length && <span>The counter is empty.</span>}</div>
      <p className="mv-sum"><b>{typo(price(sum))}</b><button type="button" className="mv-btn mv-voila" lang="fr" disabled={!put.length || g.won} onClick={() => { if (sum === a.cents) g.win(undefined, () => keep('')); else g.miss(String(sum)); }}>{typo('Voilà !')}</button></p>
      <ul className="mv-till">{MONEY.map(([c, name]) => <li key={c}><button type="button" disabled={g.won || put.length > 9} onClick={() => set([...put, c])} aria-label={name}><Piece c={c} /></button></li>)}</ul>
      <p className="mv-why" role="status">{g.won ? `${price(a.cents)}. ${typo(a.en)}` : last && last === sum ? (last > a.cents ? 'That is too much. Take something back.' : 'That is not enough. Listen again.') : `${g.at + 1} of ${g.total}. Touch a coin on the counter to take it back.`}</p>
    </GameFrame>
  );
}
