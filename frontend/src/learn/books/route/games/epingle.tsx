// Chapter 8: ten hairpins. The end of the participle turns the wheel.
import type { Given } from '../../inside/types';
import { CarSide } from '../art/car';
import { C, n } from '../art/ink';
import { Fir } from '../art/kit';
import { Peak } from '../art/mount';
import { Heavy, Rain, Valise } from '../art/storm';
import { cx, Game } from '../ui';
import { Lit, Panel, useTurns, wins, type Round } from './shared';

/** Five straights, two stops on each: the middle and the bend. */
const P: [number, number][] = [[44, 22], [150, 27], [252, 33], [150, 41], [48, 48], [150, 56], [252, 64], [150, 72], [48, 80], [150, 90], [262, 100]];
const Slope = () => (
  <>
    <path d="M0 0H300V124H0Z" fill="#8f9ab3" /><path d="M0 14H300V60H0Z" fill="#c3c8d4" /><Peak x={24} y={40} w={90} h={32} c="#7d89a3" snow={0.3} /><Peak x={280} y={44} w={120} h={40} c="#7d89a3" snow={0.3} />
    <path d="M0 40Q60 8 150 10T300 40V124H0Z" fill="#7fa94c" /><path d="M0 66Q100 52 300 68V124H0Z" fill="#658f42" /><path d="M0 98Q140 84 300 96V124H0Z" fill="#4d7638" />
    {[9, 11, 13].map((w, i) => <path key={w} d="M44 22L252 33Q274 36 252 39L48 48Q24 51 48 55L252 64Q276 67 252 71L48 80Q22 84 48 89L262 100L310 104" fill="none" stroke={['#35502a', '#dfe3e6', C.tar][i]} strokeWidth={[12, 11, 9][i]} transform={i ? undefined : 'translate(0 4)'} strokeLinejoin="round" />)}
    <path d="M44 22L252 33M48 55L252 64M252 39L48 48M252 71L48 80M48 89L262 100" stroke="#fff" strokeWidth=".9" strokeDasharray="6 5" fill="none" />
    {[[14, 74, 0.26], [26, 110, 0.36], [284, 60, 0.24], [288, 88, 0.3], [120, 112, 0.2], [176, 116, 0.26]].map(([x, y, s]) => <Fir key={x} x={x} y={y} s={s} c="#2f5a3a" />)}
  </>
);
export function Epingle({ data }: Given) {
  const { ex, g, r, take, mark, note } = useTurns<{ words: string[]; rounds: Round[] }>(data, 'The wheels touched the edge. *Être* or *avoir*? And where is the object?'), { words } = ex.data, k = wins(g), [x, y] = P[k], left = [2, 3, 6, 7].includes(k);
  return (
    <Game g={g} title={ex.title} how={ex.how} className="cg-epin" bravo="En bas, sans une rayure !" after={<div className="cg-stage"><svg viewBox="0 0 300 124" aria-hidden="true"><Slope /><CarSide x={262} y={104} s={0.2} /></svg></div>}>
      <div className="cg-stage"><svg viewBox="0 0 300 124" aria-hidden="true"><Slope /><g className="cg-roll" style={{ transform: `translate(${n(x)}px, ${n(y + 4)}px)` }}><CarSide s={0.2} flip={left} /><Valise x={left ? 2 : -2} y={-24} s={0.16} /></g><Heavy x={226} y={16} s={0.5} /><Rain x={0} y={8} w={310} h={100} o={0.34} step={22} /></svg></div>
      <Panel q={r.q} word={r.ok === '–' ? '' : String(r.ok)} won={g.won} en={r.en} />
      <div className="cg-plates cg-epin-words" role="group" aria-label="Endings">{words.map(w => <button key={w} type="button" lang="fr" data-c={w} aria-label={w === '–' ? 'nothing' : `ending -${w}`} className={cx(mark(w))} onClick={() => take(w)}>{w === '–' ? '–' : `-${w}`}</button>)}</div>
      <Lit note={note} idle="Nothing at all, -e, -s or -es? Slowly: there is no barrier." />
    </Game>
  );
}
