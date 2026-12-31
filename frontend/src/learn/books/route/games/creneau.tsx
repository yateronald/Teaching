// Chapter 11: three bays seen from above. The noun is parked; the adjective is driving round.
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { C } from '../art/ink';
import { cx, Game } from '../ui';
import { Lit, useTurns, type Round } from './shared';

type Bay = Round & { un: string; nom: string };
const Car = ({ w, c, t = '#fff' }: { w: string; c: string; t?: string }) => <><path d="M-42 -17H46V25H-42Z" fill="#000" opacity=".18" /><path d="M-31 -23H-16V-18H-31ZM17 -23H31V-18H17ZM-31 18H-16V23H-31ZM17 18H31V23H17Z" fill={C.tar0} /><path d="M-34 -21H32Q45 -21 45 -8V8Q45 21 32 21H-34Q-45 21 -45 10V-10Q-45 -21 -34 -21Z" fill={c} /><path d="M39 -18Q45 -14 45 -8V8Q45 14 39 18Q35 0 39 -18Z" fill="#cfe2ec" /><text y="5" textAnchor="middle" fontSize="15" className="cg-sign-t" fill={t}>{w}</text></>;
const Road = () => <><path d="M0 0H300V132H0Z" fill="#7d6f66" /><path d="M0 0H300V10H0Z" fill="#e9cf9f" /><path d="M0 10H300V12H0Z" fill="#f4e6c4" /><path d="M101 12H103V66H101ZM197 12H199V66H197Z" fill="#fff" /><path d="M14 99H40V101H14ZM66 99H92V101H66ZM208 99H234V101H208ZM260 99H286V101H260Z" fill="#fff" opacity=".7" /></>;
export function Creneau({ data }: Given) {
  const { ex, g, r, take, mark, note } = useTurns<{ rounds: Bay[] }>(data, 'You touched the bumper. Read the English again: which sense is it?'), go = !g.won ? 'translate(150px, 100px)' : `translate(${r.ok === 'av' ? 51 : 249}px, 38px)`;
  return (
    <Game g={g} title={ex.title} how={ex.how} className="cg-cren" bravo="Garé, et sans une égratignure !" after={<div className="cg-stage"><svg viewBox="0 0 300 76" aria-hidden="true"><Road /><g transform="translate(51 38)"><Car w="beau" c={C.yellow} t={C.ink} /></g><g transform="translate(150 38)"><Car w="travail" c={C.blue} /></g><g transform="translate(249 38)"><Car w="soigné" c={C.car} t={C.ink} /></g></svg></div>}>
      <div className="cg-stage">
        <svg viewBox="0 0 300 132" aria-hidden="true"><Road /><g transform="translate(150 38)"><Car w={r.nom} c={C.blue} /></g><g key={g.at} className="cg-roll" style={{ transform: go }}><Car w={r.q} c={C.yellow} t={C.ink} /></g></svg>
        {(['av', 'ap'] as const).map(k => <button key={k} type="button" data-c={k} className={cx('cg-bay', `is-${k}`, mark(k))} aria-label={`${k === 'av' ? 'Before' : 'After'} the noun ${r.nom}`} onClick={() => take(k)}><span aria-hidden="true">{!g.won && 'P'}</span></button>)}
      </div>
      <div className={cx('cg-board', g.won && 'is-won')}><p lang="fr">{g.won ? <b>{typo(r.fr)}</b> : typo(`${r.un} … ${r.nom} …`)}</p><small>{r.en}</small></div>
      <Lit note={note} idle="Touch the space before the noun, or the one after it." />
    </Game>
  );
}
