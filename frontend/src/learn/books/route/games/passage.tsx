// Chapter 6: the level crossing. Six wagons, each with a word; the barrier opens on the right one.
import type { Given } from '../../inside/types';
import { CarSide } from '../art/car';
import { C } from '../art/ink';
import { Cloud, Cypress } from '../art/kit';
import { Barrier, Cross } from '../art/train';
import { cx, Game } from '../ui';
import { Lit, Panel, useTurns, type Round } from './shared';

const Fields = () => <><path d="M0 0H300V104H0Z" fill="#8fd0ee" /><Cloud x={70} y={26} s={0.4} /><path d="M0 52Q80 38 170 48T300 40V104H0Z" fill="#8fbd63" />{[238, 252, 266].map(x => <Cypress key={x} x={x} y={54} s={0.26} c="#3f7a4d" />)}<path d="M0 54H300V104H0Z" fill="#f0c65a" /><path d="M0 78H300V104H0Z" fill={C.tar} /><path d="M6 90H28V92H6ZM54 90H76V92H54ZM102 90H124V92H102ZM246 90H268V92H246Z" fill="#fff" /><path d="M184 54H200L226 104H206Z" fill="#b5aa92" /><path d="M186.500 54H188.500L212 104H209ZM195.500 54H197.500L224 104H221Z" fill="#6b7078" /></>;
export function Passage({ data }: Given) {
  const { ex, g, r, take, mark, note } = useTurns<{ words: string[]; rounds: Round[] }>(data, 'Still closed. Is it over, still running, or not begun?'), { words } = ex.data;
  return (
    <Game g={g} title={ex.title} how={ex.how} className="cg-pass" bravo="La voie est libre !" after={<div className="cg-stage"><svg viewBox="0 0 300 104" aria-hidden="true"><Fields /><Barrier x={166} y={86} s={0.62} len={70} up /><CarSide x={250} y={97} s={0.42} riders={[{ who: 'ines', mood: 'smile' }, { who: 'nils', mood: 'proud' }]} /></svg></div>}>
      <Panel q={r.q} word={String(r.ok)} won={g.won} en={r.en} />
      <div className="cg-stage"><svg viewBox="0 0 300 104" aria-hidden="true"><Fields /><Cross x={146} y={84} s={0.5} /><g className="cg-roll" style={{ transform: `translate(${g.won ? 262 : 92}px, 97px)` }}><CarSide s={0.42} riders={[{ who: 'nils', mood: g.won ? 'smile' : 'calm' }]} /></g><Barrier x={166} y={86} s={0.62} len={70} up={g.won} /></svg></div>
      <div className="cg-wagons" role="group" aria-label="Wagons">{words.map(w => <button key={w} type="button" lang="fr" data-c={w} className={cx(mark(w))} onClick={() => take(w)}><span>{w}</span></button>)}</div>
      <Lit note={note} idle="The train has six wagons. Touch the one your sentence is waiting for." />
    </Game>
  );
}
