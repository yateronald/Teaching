// Chapter 12: the mirror. Somebody speaks at the back; one reports it, one step behind.
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { CarBack } from '../art/car';
import { Glitter, Lighthouse } from '../art/coast';
import { C } from '../art/ink';
import { Chest, Head, type Who } from '../art/people';
import { cx, Game } from '../ui';
import { Lit, Panel, useTurns, type Round } from './shared';

type Echo = Round & { who: Who; d: string; opts: string[] };
const Evening = () => <><path d="M0 0H300V120H0Z" fill="#f08a4c" /><path d="M0 40H300V120H0Z" fill="#f8b35c" /><path d="M0 62H300V120H0Z" fill="#fdd583" /><circle cx="56" cy="84" r="24" fill="#fff6d9" /><path d="M0 84H300V120H0Z" fill="#8a3c5c" /><Glitter x={56} y={86} to={118} w={44} /><Lighthouse x={262} y={86} s={0.44} /><path d="M232 86Q250 78 300 80V120H210Z" fill="#4c5a3e" /></>;
export function Retroviseur({ data }: Given) {
  const { ex, g, r, take, mark, note } = useTurns<{ rounds: Echo[] }>(data, 'Look in the mirror again. What did they say, word for word?');
  return (
    <Game g={g} title={ex.title} how={ex.how} className="cg-mir" bravo="Rien ne se perd, tout se rapporte." after={<div className="cg-stage"><svg viewBox="0 0 300 120" aria-hidden="true"><Evening /><path d="M116 120L142 86H152L200 120Z" fill="#4a3b48" /><CarBack x={164} y={116} s={0.36} lit /></svg></div>}>
      <div className="cg-stage">
        <svg viewBox="0 0 300 120" aria-hidden="true"><Evening /><path d="M0 104Q150 92 300 104V120H0Z" fill={C.tar0} /><path d="M146 0H154V14H146Z" fill={C.tar0} /><rect x="22" y="10" width="256" height="84" rx="26" fill={C.tar0} /><clipPath id="cg-mirror"><rect x="29" y="17" width="242" height="70" rx="20" /></clipPath>
          <g clipPath="url(#cg-mirror)"><path d="M29 17H271V87H29Z" fill="#dbe9ef" /><path d="M29 17H110V87H29Z" fill="#b7cdd8" /><g key={r.who} transform="translate(70 56) scale(.86)"><Chest who={r.who} /><Head who={r.who} mood={g.won ? 'smile' : 'talk'} /></g><path d="M230 10H246L206 94H190ZM252 10H258L218 94H212Z" fill="#fff" opacity=".5" /></g></svg>
        <p className="cg-mir-say" lang="fr">{typo(r.d)}</p>
      </div>
      <Panel q={r.q} word={String(r.ok)} won={g.won} en={r.en} />
      <div className="cg-plates cg-mist-words" role="group" aria-label="Words">{r.opts.map(w => <button key={w} type="button" lang="fr" data-c={w} className={cx(mark(w))} onClick={() => take(w)}>{typo(w)}</button>)}</div>
      <Lit note={note} idle="Four people have things to say. Report them, one step back." />
    </Game>
  );
}
