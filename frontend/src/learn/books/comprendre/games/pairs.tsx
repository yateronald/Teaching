// Two sentences that sound almost alike. One of them is said: which one?
import { chime } from '../../../audio';
import { Rich } from '../../inside/Text';
import type { Exercise, Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { answer } from '../../store';
import { FRIEZES, type St } from '../art/friezes';
import { Picture } from '../art/kit';
import type { PairsData } from '../types';
import { cx, held, Listen, Page, Restart, Say, usePlayer, useSeries } from '../ui';

type Play = Extract<Exercise, { kind: 'play' }>;
export function Pairs({ data }: Given) {
  const ex = data as Play, { rounds } = ex.data as PairsData, s = useSeries(ex.id, rounds.length), r = rounds[s.at], given = r ? s.given(s.at) : undefined;
  const first = s.at % 3 !== 1, lines = r ? (first ? [[r.s.fr, r.s.en], r.other] : [r.other, [r.s.fr, r.s.en]]) : [], ok = first ? 0 : 1;
  const player = usePlayer(r?.s.v ? [{ text: r.s.fr, voice: r.s.v }] : []);
  const choose = (k: number) => { if (given) return; s.stay(); chime(k === ok ? 'right' : 'wrong'); answer(ex.id, { [s.at]: k === ok ? 'right' : 'help', [`p${s.at}`]: String(k) }); };
  const st = rounds.map((_, i): St => s.given(i) as St);
  return (
    <Page side="ear" ex={ex.id} className="eq-pairs" state={`${s.at}.${given ?? ''}`}>
      <header><p className="eq-no">Exercise <span>{s.done} of {rounds.length}</span></p><h3 lang="fr">{typo(ex.title)}</h3><p>{typo(ex.how)}</p></header>
      <div className="eq-frise eq-wide" aria-hidden="true"><Picture box="0 0 300 56" draw={FRIEZES.fenetres.draw(st)} wavy /></div>
      {r ? <>
        <Listen player={player} text={r.s.fr} open={!!given} />
        <ul className="eq-two">{lines.map(([fr, en], k) => <li key={fr}><button type="button" disabled={!!given} onClick={() => choose(k)} className={cx(given && (k === ok ? 'is-right' : s.picked(s.at) === k ? 'is-wrong' : 'is-out'))}><span lang="fr">{held(fr)}</span>{given && <small>{typo(en)}</small>}</button></li>)}</ul>
        {given && <div className="eq-verdict-row"><p><b>{given === 'right' ? 'Well heard.' : 'It was the other one.'}</b> <Rich text={r.why} /> <Say s={r.s} /></p><button type="button" className="eq-btn" onClick={() => s.go(s.next < 0 ? rounds.length : s.next)}>{s.next < 0 ? 'See the result' : 'Next'}</button></div>}
      </> : <Restart id={ex.id} s={s} />}
    </Page>
  );
}
