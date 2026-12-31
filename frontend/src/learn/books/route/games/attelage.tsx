// Chapter 5: the car and its caravan. The hitch between them is a small word.
import type { Given } from '../../inside/types';
import { CarSide } from '../art/car';
import { C } from '../art/ink';
import { Cloud } from '../art/kit';
import { Caravan, Viaduct } from '../art/tow';
import { cx, Game } from '../ui';
import { Lit, Panel, useTurns, type Round } from './shared';

const Sky = () => <><path d="M0 0H300V112H0Z" fill="#8fd0ee" /><Cloud x={52} y={36} s={0.44} /><Cloud x={262} y={28} s={0.34} flip /><path d="M0 66L50 50L110 64L180 44L240 62L300 48V112H0Z" fill="#8fc0a8" /><Viaduct x0={14} x1={294} y={52} step={28} w={5} deck={3} foot={() => 84} /><path d="M0 80Q90 70 160 78T300 74V112H0Z" fill="#8fbd63" /><path d="M0 92H300V112H0Z" fill={C.tar} /><path d="M10 101H34V103H10ZM62 101H86V103H62ZM114 101H138V103H114ZM166 101H190V103H166ZM218 101H242V103H218ZM270 101H294V103H270Z" fill="#fff" /></>;
export function Attelage({ data }: Given) {
  const { ex, g, r, take, mark, note } = useTurns<{ words: string[]; rounds: Round[] }>(data, 'It comes loose at the first bend. Look at what follows: a verb, somebody, a place, a hidden *de*?'), { words } = ex.data;
  return (
    <Game g={g} title={ex.title} how={ex.how} className="cg-attel" bravo="Tout tient !" after={<div className="cg-stage"><svg viewBox="0 0 300 112" aria-hidden="true"><Sky /><Caravan x={92} y={106} s={0.62} /><CarSide x={203} y={106} s={0.62} riders={[{ who: 'ines', mood: 'smile' }, { who: 'nils', mood: 'proud' }]} /></svg></div>}>
      <div className="cg-stage"><svg viewBox="0 0 300 112" aria-hidden="true"><Sky /><g className="cg-wagon" style={{ transform: `translate(${g.won ? 92 : 52}px, 106px)` }}><Caravan s={0.62} band={[C.blue2, C.green, C.violet, C.red][g.at % 4]} /></g><CarSide x={203} y={106} s={0.62} riders={[{ who: 'nils', mood: g.won ? 'smile' : 'calm' }]} /></svg></div>
      <Panel q={r.q} word={String(r.ok)} won={g.won} en={r.en} />
      <div className="cg-plates cg-attel-words" role="group" aria-label="Hitches">{words.map(w => <button key={w} type="button" lang="fr" data-c={w} className={cx(mark(w))} onClick={() => take(w)}>{w}</button>)}</div>
      <Lit note={note} idle="The caravan carries the second sentence. Which hitch will hold?" />
    </Game>
  );
}
