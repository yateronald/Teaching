// « À l’heure »: seven decisions of the day itself, seven arches.
import { chime } from '../../../audio';
import { Rich } from '../../inside/Text';
import type { Exercise, Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { answer, startAgain } from '../../store';
import { Picture } from '../art/kit';
import { ARCH, Train, viaduc } from '../art/scenes';
import type { JourneyData } from '../types';
import { cx, Page, useSeries } from '../ui';

export function Viaduc({ data }: Given) {
  const ex = data as Extract<Exercise, { kind: 'play' }>, { rounds } = ex.data as JourneyData, s = useSeries(ex.id, rounds.length), r = rounds[s.at], picked = r ? s.picked(s.at) : -1;
  const choose = (k: number) => { if (picked >= 0) return; s.stay(); const ok = k === r.ok; chime(ok ? 'right' : 'wrong'); answer(ex.id, { [s.at]: ok ? 'right' : 'help', [`p${s.at}`]: String(k) }); };
  const x = s.done >= rounds.length ? 282 : 62 + s.done * ARCH;
  return (
    <Page ex={ex.id} className="eq-viaduc" state={`${s.at}.${picked >= 0}`}>
      <header><h3 lang="fr">{typo(ex.title)}</h3><p>{s.at >= rounds.length ? 'The train is in the station.' : ex.how}</p></header>
      <div className="eq-frame eq-wide"><Picture box="0 8 300 138" draw={viaduc}><g className="eq-train" style={{ transform: `translate(${x}px, 78px)` }}><TrainIn /></g></Picture></div>
      {r ? (
        <section>
          <p className={`eq-moment is-${r.side}`}><b>{r.at}</b><span>{r.side === 'ear' ? 'Listening' : 'Reading'}</span></p>
          <h4>{r.t}</h4>
          <ol className="eq-choices">{r.opts.map((o, k) => (picked < 0 || k === picked || k === r.ok) && <li key={o}><button type="button" aria-pressed={k === picked} className={cx(picked >= 0 && (k === r.ok ? 'is-right' : k === picked && 'is-wrong'))} onClick={() => choose(k)}>{o}</button></li>)}</ol>
          {picked >= 0 && <><p className="eq-verdict" role="status"><b>{picked === r.ok ? 'On time.' : 'A little late.'}</b> <Rich text={r.why} /></p><p className="eq-go"><button type="button" className="eq-btn" onClick={() => s.go(s.next < 0 ? rounds.length : s.next)}>{s.next < 0 ? 'Into the station' : 'Next arch'}</button></p></>}
        </section>
      ) : (
        <section className="eq-arrival"><p className="eq-sum-no"><b>{s.right}</b><span>of {rounds.length} on time</span></p><p>{s.right === rounds.length ? 'Not one minute lost. Do the same on the day.' : 'The train is here all the same. Read again the arches where it was late.'}</p><button type="button" className="eq-link" onClick={() => { startAgain(ex.id); s.go(0); }}>Start again</button></section>
      )}
    </Page>
  );
}
const TrainIn = () => <svg x="-66" y="-34" width="82" height="38" viewBox="-66 -34 82 38" overflow="visible">{Train(name => (name === 'n1' || name === 'e1' ? 'none' : 'none'))}</svg>;
