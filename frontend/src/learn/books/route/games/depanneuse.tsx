// Chapter 4: the tow truck. First the word that is missing, then its place in the sentence.
import { Fragment } from 'react';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { C, dark } from '../art/ink';
import { Fir } from '../art/kit';
import { cx, Game } from '../ui';
import { Lit, useTurns, type Round } from './shared';

type Tow = Round & { row: string[] };
const wheel = (x: number, r = 11) => <g key={x} transform={`translate(${x} ${-r})`}><circle r={r} fill={C.tar0} /><circle r={r * 0.5} fill="#d5d9dd" /></g>;
/** The truck, going to the right; what it carries is behind. 0 0: the ground under its middle. */
const Truck = ({ x, y, load }: { x: number; y: number; load?: string }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-92 0H78V4H-92Z" fill="#000" opacity=".2" />
    <path d="M22 -62H48Q56 -62 60 -54L70 -34Q76 -32 76 -26V-9H-88V-20H14V-54Q14 -62 22 -62Z" fill={C.yellow} /><path d="M-88 -20H14V-9H-88Z" fill="#d5d9dd" /><path d="M26 -55H46Q51 -55 53 -50L60 -35H26Z" fill="#cfe7f2" /><path d="M14 -28H76V-20H14Z" fill={dark(C.yellow, 0.14)} /><path d="M70 -29H76V-21H70Z" fill={C.cream} /><path d="M28 -70H42V-62H28Z" fill={C.amber} />
    <path d="M6 -20L-10 -74L-3 -77L14 -26Z" fill={C.red} /><path d="M-6 -75V-52" stroke={C.ink} strokeWidth="1.800" /><path d="M-10 -52H-2V-46Q-6 -42 -10 -46" fill="none" stroke={C.ink} strokeWidth="2.400" />
    {load && <g transform="translate(-48 -20)"><path d="M-34 0V-28Q-34 -34 -28 -34H28Q34 -34 34 -28V0Z" fill={C.blue} /><path d="M-30.500 -3V-27Q-30.500 -30.500 -27 -30.500H27Q30.500 -30.500 30.500 -27V-3Z" fill="none" stroke="#fff" strokeWidth="2" /><text y="-9.500" textAnchor="middle" fontSize="22" className="cg-sign-t" fill="#fff">{load}</text></g>}
    {wheel(-62)}{wheel(-36)}{wheel(48, 12)}
  </g>
);
const Forest = () => <><path d="M0 0H300V110H0Z" fill="#dbe88d" /><path d="M0 70Q80 52 160 64T300 56V110H0Z" fill="#8fbd63" />{[14, 44, 82, 214, 246, 282].map((x, i) => <Fir key={x} x={x} y={78 + (i % 3) * 3} s={0.46 + (i % 2) * 0.12} c={i % 2 ? '#2f6b3d' : C.forest} />)}<path d="M0 82H300V110H0Z" fill={C.tar} /><path d="M8 95H32V97H8ZM56 95H80V97H56ZM104 95H128V97H104ZM152 95H176V97H152ZM200 95H224V97H200ZM248 95H272V97H248Z" fill="#fff" /></>;
export function Depanneuse({ data }: Given) {
  const { ex, g, r, got, take, mark, note } = useTurns<{ words: string[]; rounds: Tow[] }>(data, 'Look at the verb: does it bring *à*, or *de*? And is there a number?'), { words } = ex.data, [word] = r.ok as string[];
  return (
    <Game g={g} title={ex.title} how={ex.how} className="cg-tow" bravo="Tout est réparé !" after={<div className="cg-stage"><svg viewBox="0 0 300 110" aria-hidden="true"><Forest /><Truck x={160} y={104} load="y en" /></svg></div>}>
      <div className="cg-stage"><svg viewBox="0 0 300 110" aria-hidden="true"><Forest /><Truck x={g.won ? 214 : 136} y={104} load={got > 0 && !g.won ? word : undefined} /></svg></div>
      <p className="cg-ask" lang="fr">– {typo(r.q)}</p>
      {g.won ? <p className="cg-lane-road cg-tow-row is-won" lang="fr">{typo(r.fr)}</p> : (
        <div className="cg-lane-road cg-tow-row" lang="fr">{r.row.map((w, i) => <Fragment key={i}>{i > 0 && <button type="button" data-c={`s${i}`} disabled={got === 0} className={cx(mark(`s${i}`, 1))} aria-label={`Between ${r.row[i - 1]} and ${w}`} onClick={() => take(`s${i}`)} />}<span>{typo(w)}</span></Fragment>)}</div>
      )}
      <div className="cg-plates cg-tow-words" role="group" aria-label="Words">{words.map(w => <button key={w} type="button" lang="fr" data-c={w} disabled={got > 0} className={cx(mark(w))} onClick={() => take(w)}>{w}</button>)}</div>
      <Lit note={note} idle={got > 0 ? 'Loaded. Now touch the place where it goes.' : 'First, the word: y or en?'} />
    </Game>
  );
}
