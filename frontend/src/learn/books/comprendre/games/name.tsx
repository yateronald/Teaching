// A wrong answer, and four seals: which trap is it?
import { chime } from '../../../audio';
import { Rich } from '../../inside/Text';
import type { Exercise, Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { answer } from '../../store';
import { FRIEZES_EYE } from '../art/friezes2';
import { Picture } from '../art/kit';
import { Emblem, TRAPS } from '../art/traps';
import type { TrapData } from '../types';
import { cx, held, Page, Restart, useSeries } from '../ui';

type Play = Extract<Exercise, { kind: 'play' }>;
export function NameIt({ data }: Given) {
  const ex = data as Play, { rounds } = ex.data as TrapData, s = useSeries(ex.id, rounds.length), r = rounds[s.at], given = r ? s.given(s.at) : undefined;
  const choose = (k: number) => { if (given) return; s.stay(); const ok = r.opts[k] === r.at; chime(ok ? 'right' : 'wrong'); answer(ex.id, { [s.at]: ok ? 'right' : 'help', [`p${s.at}`]: String(k) }); };
  return (
    <Page side="eye" ex={ex.id} className="eq-verdict eq-name" state={`${s.at}.${given ?? ''}`}>
      <header><p className="eq-no">Exercise <span>{s.done} of {rounds.length}</span></p><h3 lang="fr">{typo(ex.title)}</h3><p>{typo(ex.how)}</p></header>
      <div className="eq-device eq-wide" aria-hidden="true"><Picture box="0 0 300 56" draw={FRIEZES_EYE.renard.draw(rounds.map((_, i) => s.given(i) as 'right' | 'help' | undefined))} /></div>
      {r ? <>
        <div className="eq-case"><p lang="fr">{typo(r.doc[0])}</p>{given && <p className="eq-en">{typo(r.doc[1])}</p>}<h4 lang="fr">{held(r.q[0])}</h4><p className="eq-bad" lang="fr"><s>{typo(r.bad)}</s></p></div>
        <ul>{r.opts.map((k, i) => <li key={k}><button type="button" disabled={!!given} onClick={() => choose(i)} className={cx(given && (k === r.at ? 'is-right' : s.picked(s.at) === i ? 'is-wrong' : 'is-out'))}><Emblem trap={k} /><span lang="fr">{typo(TRAPS[k].fr)}</span><small>{TRAPS[k].en}</small></button></li>)}</ul>
        {given && <div className="eq-verdict-row"><p><b>{given === 'right' ? 'Exactly.' : 'No.'}</b> <Rich text={r.why} /></p><button type="button" className="eq-btn" onClick={() => s.go(s.next < 0 ? rounds.length : s.next)}>{s.next < 0 ? 'See the result' : 'Next'}</button></div>}
      </> : <Restart id={ex.id} s={s} />}
    </Page>
  );
}
