// One line is said, somewhere. Where? The picture answers.
import { chime } from '../../../audio';
import { Rich } from '../../inside/Text';
import type { Exercise, Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { answer } from '../../store';
import { cast } from '../art/cast';
import { Picture } from '../art/kit';
import type { WhereData } from '../types';
import { cx, held, Listen, Page, Restart, Say, usePlayer, useSeries } from '../ui';

type Play = Extract<Exercise, { kind: 'play' }>;
export function Where({ data }: Given) {
  const ex = data as Play, { rounds } = ex.data as WhereData, s = useSeries(ex.id, rounds.length), r = rounds[s.at], end = rounds[rounds.length - 1], given = r ? s.given(s.at) : undefined, player = usePlayer(r?.s.v ? [{ text: r.s.fr, voice: r.s.v }] : []);
  const choose = (k: number) => { if (given) return; s.stay(); chime(k === r.ok ? 'right' : 'wrong'); answer(ex.id, { [s.at]: k === r.ok ? 'right' : 'help', [`p${s.at}`]: String(k) }); };
  return (
    <Page side="ear" ex={ex.id} className="eq-where eq-verdict" state={`${s.at}.${given ?? ''}`}>
      <header><p className="eq-no">Exercise <span>{s.done} of {rounds.length}</span></p><h3 lang="fr">{typo(ex.title)}</h3><p>{typo(ex.how)}</p></header>
      {r ? <>
        <div className={cx('eq-window eq-wide', given && 'is-open')} aria-hidden="true"><Picture box="0 0 300 84" wavy draw={cast([r.s.v!], r.place, given ? 0 : -1)} /><i /><i /></div>
        <Listen player={player} text={r.s.fr} open={!!given} />
        {given && <p className="eq-print" lang="fr"><Rich text={held(r.s.fr)} /><Say s={r.s} /> <small lang="en">{typo(r.s.en)}</small></p>}
        <ul className="eq-choices">{r.opts.map((o, k) => <li key={o}><button type="button" lang="fr" disabled={!!given} onClick={() => choose(k)} className={cx(given && (k === r.ok ? 'is-right' : s.picked(s.at) === k ? 'is-wrong' : 'is-out'))}>{typo(o)}</button></li>)}</ul>
        {given && <div className="eq-verdict-row"><p><b>{given === 'right' ? 'That’s the place.' : 'Not there.'}</b> <Rich text={r.why} /></p><button type="button" className="eq-btn" onClick={() => s.go(s.next < 0 ? rounds.length : s.next)}>{s.next < 0 ? 'See the result' : 'Next'}</button></div>}
      </> : <><div className="eq-window eq-wide is-open" aria-hidden="true"><Picture box="0 0 300 84" wavy draw={cast([end.s.v!], end.place, 0)} /><i /><i /></div><Restart id={ex.id} s={s} /></>}
    </Page>
  );
}
