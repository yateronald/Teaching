// Chapter 2: the pump. Six nozzles, one for each small word; the needle climbs.
import type { Given } from '../../inside/types';
import { CarSide } from '../art/car';
import { C, dark, n } from '../art/ink';
import { cx, Game } from '../ui';
import { Lit, Panel, useTurns, wins, type Round } from './shared';

const INKS = [C.red, C.green, C.blue, C.violet, '#a85a00', C.tar0];
/** The dial of the tank: empty on the left, full on the right. */
const Gauge = ({ k }: { k: number }) => (
  <g transform="translate(232 78)"><path d="M-46 0A46 46 0 0 1 46 0V10H-46Z" fill="#fff" /><path d="M-46 0A46 46 0 0 1 -39.800 -23L-29 -16.700A33.500 33.500 0 0 0 -33.500 0Z" fill={C.red} /><path d="M39.800 -23A46 46 0 0 1 46 0H33.500A33.500 33.500 0 0 0 29 -16.700Z" fill={C.green} />
    {Array.from({ length: 11 }, (_, i) => <path key={i} d="M-1 -44H1V-36H-1Z" transform={`rotate(${n(-90 + i * 18)})`} fill={C.ink} />)}
    <g className="cg-needle" style={{ transform: `rotate(${n(-90 + k * 180)}deg)` }}><path d="M-3 4L-1 -38H1L3 4Z" fill={C.red} /></g><circle r="6" fill={C.ink} /></g>
);
export function Pompe({ data }: Given) {
  const { ex, g, r, take, mark, note } = useTurns<{ words: string[]; rounds: Round[] }>(data, 'Another one. Look for a quantity, a *pas*, a verb of taste.'), { words } = ex.data, hose = INKS[words.indexOf(String(r.ok))];
  const sky = <><path d="M0 0H300V120H0Z" fill={C.sky} /><path d="M0 92H300V120H0Z" fill="#b6bbc0" /><path d="M0 0H300V14H0Z" fill="#fff" /><path d="M0 9H300V18H0Z" fill={C.yellow} /><path d="M12 18H20V92H12ZM150 18H158V92H150Z" fill="#e9ecee" /></>;
  return (
    <Game g={g} title={ex.title} how={ex.how} className="cg-pompe" bravo="Le plein est fait !" after={<div className="cg-stage"><svg viewBox="0 0 300 120" aria-hidden="true">{sky}<path d="M180 22H284V92H180Z" fill={C.green} /><Gauge k={1} /><CarSide x={92} y={110} s={0.72} riders={[{ who: 'ines', mood: 'smile' }, { who: 'nils', mood: 'proud' }]} lamp /></svg></div>}>
      <Panel q={r.q} word={String(r.ok)} won={g.won} en={r.en} />
      <div className="cg-stage"><svg viewBox="0 0 300 120" aria-hidden="true">{sky}<path d="M180 22H284V104H180Z" fill={C.green} /><path d="M274 22H284V104H274Z" fill={dark(C.green)} /><Gauge k={wins(g) / ex.total} /><CarSide x={86} y={110} s={0.76} flip riders={[{ who: 'nils', mood: g.won ? 'smile' : 'calm' }]} />{g.won && <path d="M190 66Q172 92 148 76" fill="none" stroke={hose} strokeWidth="5" strokeLinecap="round" />}</svg></div>
      <div className="cg-nozzles" role="group" aria-label="Nozzles">{words.map((w, i) => <button key={w} type="button" data-c={w} lang="fr" className={cx(mark(w))} onClick={() => take(w)}><svg viewBox="0 0 40 26" aria-hidden="true"><path d="M2 9L15 3H31Q36 3 36 9V26H26V14H16L4 14Z" fill={INKS[i]} /><path d="M0 9H6V14H0Z" fill="#8a919a" /></svg><span>{w}</span></button>)}</div>
      <Lit note={note} idle="The needle climbs with every right nozzle." />
    </Game>
  );
}
