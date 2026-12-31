// Chapter 10: ten veils of fog in front of a landscape. Every right verb lifts one.
import type { Given } from '../../inside/types';
import { CarBack } from '../art/car';
import { C } from '../art/ink';
import { Cloud, Cypress, Fir, Tree } from '../art/kit';
import { Peak, Sheep } from '../art/mount';
import { cx, Game } from '../ui';
import { Lit, Panel, useTurns, wins, type Round } from './shared';

type Mist = Round & { opts: string[] };
/** The castle at the bottom of the valley: nobody had seen it. */
const View = () => (
  <>
    <path d="M0 0H300V116H0Z" fill="#8fd0ee" /><Cloud x={60} y={24} s={0.4} /><Peak x={40} y={66} w={120} h={42} /><Peak x={272} y={68} w={150} h={52} /><path d="M0 58Q80 44 160 56T300 50V116H0Z" fill="#8fbd63" /><path d="M96 62Q150 34 212 60V80H96Z" fill="#6ea450" />
    <g fill="#f4e6c4"><path d="M130 50V28H140V50ZM170 50V24H181V50ZM140 50V34H170V50Z" /></g><path d="M176 24H181V50H176ZM137 28H140V50H137Z" fill="#cdb98e" /><path d="M128 28L135 14L142 28ZM168 24L175.500 8L183 24ZM138 34L155 26L172 34Z" fill={C.blue} /><path d="M151 50V42A4 4 0 0 1 159 42V50ZM133.500 34h3v5h-3ZM174 31h3.500v5h-3.500ZM145 38h3v4h-3ZM162 38h3v4h-3Z" fill={C.ink} /><path d="M175.500 8V1L184 3.500L175.500 6Z" fill={C.red} />
    <path d="M0 76Q90 62 180 74T300 70V116H0Z" fill="#7aa94f" /><path d="M118 76Q170 84 158 92T120 116H196Q198 98 176 90T140 76Z" fill={C.tar} /><path d="M148 116L152 106H155L152 116ZM162 98L165 94H167L164.500 98Z" fill="#fff" /><Tree x={30} y={92} s={0.4} /><Tree x={58} y={98} s={0.3} /><Cypress x={232} y={92} s={0.34} /><Cypress x={246} y={96} s={0.4} /><Fir x={286} y={104} s={0.6} /><Sheep x={84} y={100} s={0.4} /><Sheep x={214} y={106} s={0.46} flip /><CarBack x={166} y={113} s={0.2} />
  </>
);
const Scene = ({ k }: { k: number }) => <svg viewBox="0 0 300 116" aria-hidden="true"><View />{Array.from({ length: 10 }, (_, i) => <path key={i} className={cx('cg-veil', i < k && 'is-up')} d={`M-20 ${i % 2 ? -8 : 0}H320V124H-20Z`} fill={i % 2 ? '#c5d2d8' : '#d6dfe3'} opacity={0.36} />)}</svg>;
export function Brouillard({ data }: Given) {
  const { ex, g, r, take, mark, note } = useTurns<{ rounds: Mist[] }>(data, 'Still nothing to be seen. Is it a fact, some fog, or one person only?');
  return (
    <Game g={g} title={ex.title} how={ex.how} className="cg-mist" bravo="Oh, un château !" after={<div className="cg-stage"><svg viewBox="0 0 300 116" aria-hidden="true"><View /></svg></div>}>
      <div className="cg-stage"><Scene k={wins(g)} /></div>
      <Panel q={r.q} word={String(r.ok)} won={g.won} en={r.en} />
      <div className="cg-plates cg-mist-words" role="group" aria-label="Verbs">{r.opts.map(w => <button key={w} type="button" lang="fr" data-c={w} className={cx(mark(w))} onClick={() => take(w)}>{w}</button>)}</div>
      <Lit note={note} idle="The indicative, the subjunctive, or the infinitive." />
    </Game>
  );
}
