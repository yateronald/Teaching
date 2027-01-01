// One line, and the same few answers every time: yes, no, it depends… The thing that is drawn follows the hand.
import { chime } from '../../../audio';
import { Rich } from '../../inside/Text';
import type { Exercise, Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { answer } from '../../store';
import { DEVICES } from '../art/devices';
import { Picture } from '../art/kit';
import type { VerdictData } from '../types';
import { cx, held, Listen, Page, Restart, Say, usePlayer, useSeries } from '../ui';

type Play = Extract<Exercise, { kind: 'play' }>;
export function Verdict({ data }: Given) {
  const ex = data as Play, { art, labels: same, rounds } = ex.data as VerdictData, s = useSeries(ex.id, rounds.length), r = rounds[s.at], labels = r?.labels ?? same, given = r ? s.given(s.at) : undefined, player = usePlayer(r?.s.v ? [{ text: r.s.fr, voice: r.s.v }] : []), ear = !!rounds[0].s.v, end = rounds[rounds.length - 1];
  const choose = (k: number) => { if (given) return; s.stay(); chime(k === r.at ? 'right' : 'wrong'); answer(ex.id, { [s.at]: k === r.at ? 'right' : 'help', [`p${s.at}`]: String(k) }); };
  return (
    <Page side={ear ? 'ear' : 'eye'} ex={ex.id} className="eq-verdict" state={`${s.at}.${given ?? ''}`}>
      <header><p className="eq-no">Exercise <span>{s.done} of {rounds.length}</span></p><h3 lang="fr">{typo(ex.title)}</h3><p>{typo(ex.how)}</p></header>
      {r ? <>
        <div className="eq-device eq-wide" aria-hidden="true"><Picture box="0 0 300 110" wavy={ear} draw={t => DEVICES[art]({ t, at: given ? s.picked(s.at) : -1, n: labels.length, ok: given ? r.at : -1 })} /></div>
        {ear && <Listen player={player} text={r.s.fr} open={!!given} />}
        {r.see && <p className="eq-see" lang="fr">« {typo(r.see)} »</p>}
        {(given || !ear) && <p className={cx('eq-print', !ear && 'is-alone')} lang="fr"><Rich text={held(r.s.fr)} /><Say s={r.s} />{given && <> <small lang="en">{typo(r.s.en)}</small></>}</p>}
        <ul className={cx('eq-drawers', r.labels && 'is-said')} style={{ gridTemplateColumns: `repeat(${labels.length === 4 ? 2 : labels.length}, 1fr)` }}>{labels.map(([fr, en], k) => <li key={fr}><button type="button" disabled={!!given} onClick={() => choose(k)} className={cx(given && (k === r.at ? 'is-right' : s.picked(s.at) === k ? 'is-wrong' : 'is-out'))}><span lang="fr">{typo(fr)}</span><small>{typo(en)}</small></button></li>)}</ul>
        {given && <div className="eq-verdict-row"><p><b>{given === 'right' ? 'Exactly.' : 'No.'}</b> <Rich text={r.why} /></p><button type="button" className="eq-btn" onClick={() => s.go(s.next < 0 ? rounds.length : s.next)}>{s.next < 0 ? 'See the result' : 'Next'}</button></div>}
      </> : <><div className="eq-device eq-wide" aria-hidden="true"><Picture box="0 0 300 110" wavy={ear} draw={t => DEVICES[art]({ t, at: end.at, n: (end.labels ?? same).length, ok: end.at })} /></div><Restart id={ex.id} s={s} /></>}
    </Page>
  );
}
