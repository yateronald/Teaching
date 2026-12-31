// Chapter 9: the road works. Two barriers to put down in the sentence, one after the other.
import { Fragment } from 'react';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { CarSide } from '../art/car';
import { Cone, Fir } from '../art/kit';
import { Heavy, Rain } from '../art/storm';
import { Digger, Puddle, Stand } from '../art/works';
import { cx, Game } from '../ui';
import { Lit, useTurns, type Round } from './shared';

type Shut = Round & { row: string[]; b: string };
/** A barrier comes down from the sky, or is not there yet. */
const Drop = ({ x, on, w }: { x: number; on: boolean; w: number }) => <g className="cg-roll" style={{ transform: `translate(${x}px, ${on ? 96 : -20}px)` }}><Stand x={0} y={0} s={0.66} w={w} lamps={on} /></g>;
const Site = ({ a, b, up = 0 }: { a: boolean; b: boolean; up?: number }) => (
  <svg viewBox="0 0 300 108" aria-hidden="true"><path d="M0 0H300V108H0Z" fill="#a5adb9" /><Heavy x={86} y={20} s={0.5} c="#6a7287" /><Heavy x={240} y={14} s={0.5} c="#5b6275" flip /><path d="M0 52Q90 40 170 50T300 44V108H0Z" fill="#6f915c" /><Fir x={20} y={62} s={0.36} c="#33554a" /><Fir x={286} y={60} s={0.4} c="#33554a" /><path d="M0 70H300V108H0Z" fill="#464b57" /><path d="M104 74H220L212 90H96Z" fill="#8a6a45" /><Digger x={166} y={82} s={0.5} up={up} /><Puddle x={250} y={102} s={0.4} />
    <CarSide x={42} y={100} s={0.36} riders={[{ who: 'nils', mood: b ? 'smile' : 'calm' }]} /><Drop x={106} on={a} w={64} /><Drop x={222} on={b} w={64} /><Cone x={74} y={104} s={0.34} /><Cone x={262} y={104} s={0.34} /><Rain x={0} y={0} w={310} h={104} o={0.36} step={24} /></svg>
);
export function Barrieres({ data }: Given) {
  const { ex, g, r, got, take, mark, note } = useTurns<{ rounds: Shut[] }>(data, 'The road is still open there. Where is the verb, and has it one part or two?'), [first] = r.ok as string[], slot = (i: number) => <button type="button" data-c={`s${i}`} className={cx(got === 1 && first === `s${i}` && 'is-ok', mark(`s${i}`, got))} aria-label={i < r.row.length ? `Between ${r.row[i - 1]} and ${r.row[i]}` : 'At the end'} onClick={() => take(`s${i}`)}>{got === 1 && first === `s${i}` ? 'ne' : ''}</button>;
  return (
    <Game g={g} title={ex.title} how={ex.how} className="cg-shut" bravo="Route barrée, et bien barrée !" after={<div className="cg-stage"><Site a b up={14} /></div>}>
      <div className="cg-stage"><Site a={got > 0} b={g.won} up={(g.at % 3) * 8} /></div>
      <p className="cg-ask cg-shut-ask"><span lang="fr" className={cx(got > 0 && 'is-down')}>ne</span><span lang="fr" className={cx(g.won && 'is-down')}>{r.b}</span><small>{r.en}</small></p>
      {g.won ? <p className="cg-lane-road cg-tow-row is-won" lang="fr">{typo(r.fr)}</p> : (
        <div className="cg-lane-road cg-tow-row" lang="fr">{r.row.map((w, i) => <Fragment key={i}><span>{typo(w)}</span>{slot(i + 1)}</Fragment>)}</div>
      )}
      <Lit note={note} idle={got > 0 ? 'One end is closed. Now the other one.' : 'Two barriers are waiting. Begin with ne.'} />
    </Game>
  );
}
