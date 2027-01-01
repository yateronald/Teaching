// Conversations: an opinion that moves from line to line, and the small words that announce it.
import { useDraft } from '../../store';
import { Rich } from '../../inside/Text';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { n1, smooth } from '../art/engrave';
import { PANELS } from '../art/ironie';
import { MATIN } from '../art/matin';
import { Picture } from '../art/kit';
import type { ComicData, CurveData, SeesawData, SmallData } from '../types';
import { cx, Fr, Head, held, Page, Say, usePlayer } from '../ui';

export function Curve({ data, arg }: Given) {
  const d = data as CurveData, [at, set] = useDraft(`${arg}/curve`, '0'), voices = [...new Set(d.lines.map(l => l.s.v!))], all = usePlayer(d.lines.map(l => ({ text: l.s.fr, voice: l.s.v! }))), i = all.at >= 0 ? all.at : Number(at);
  const X = (k: number) => 14 + (k * 272) / (d.lines.length - 1), Y = (v: number) => 56 - v * 19;
  /** Each of them keeps his opinion while the other one speaks. */
  const track = (w: number) => { let v = d.lines.find(l => l.s.v === voices[w])!.at; return d.lines.map((l, k): [number, number] => { if (l.s.v === voices[w]) v = l.at; return [X(k), Y(v) + (w ? 1.6 : -1.6)]; }); };
  return (
    <Page side="ear" className="eq-curve">
      <Head fr={d.title} en={d.lead} />
      <div className="eq-curve-art" ref={all.box}>
        <span className="is-top" lang="fr">{typo(d.poles[0])}</span><span className="is-low" lang="fr">{typo(d.poles[1])}</span>
        <svg viewBox="0 0 300 112" aria-hidden="true">
          <path d="M8 56H292" stroke="#0d2240" strokeWidth=".8" strokeDasharray="2 3" /><path d={d.lines.map((_, k) => `M${n1(X(k))} 10V102`).join('')} stroke="#86aecf" strokeWidth=".6" />
          {[0, 1].map(w => <path key={w} d={smooth(track(w))} fill="none" stroke={w ? '#c8402c' : '#1d4e86'} strokeWidth="3.400" strokeLinecap="round" />)}
          {d.lines.map((l, k) => { const w = voices.indexOf(l.s.v!); return <circle key={k} cx={n1(X(k))} cy={n1(track(w)[k][1])} r={k === i ? 7 : 4.200} fill={k === i ? '#f4d48c' : '#f7f4ec'} stroke={w ? '#c8402c' : '#1d4e86'} strokeWidth="2.400" />; })}
        </svg>
        <p className="eq-curve-who">{d.who.map((n, w) => <span key={n} className={w ? 'is-b' : 'is-a'}>{n}</span>)}<button type="button" className="eq-link" disabled={!all.can} onClick={all.at >= 0 ? all.stop : all.play}>{all.at >= 0 ? 'Stop' : 'Play it all'}</button></p>
      </div>
      <ol>{d.lines.map((l, k) => <li key={l.s.fr} className={cx(k === i && 'is-now', voices.indexOf(l.s.v!) ? 'is-b' : 'is-a')} onClick={() => set(String(k))}><Fr s={l.s} en={k === i} /></li>)}</ol>
      <p className="eq-advice"><Rich text={d.foot} /></p>
    </Page>
  );
}
/** One word in large letters, what it does, and a line where it is used. */
export function Small({ data }: Given) {
  const d = data as SmallData;
  return (
    <Page side="ear" className="eq-smallwords">
      <Head fr={d.title} en={d.lead} />
      <ol>{d.rows.map(r => <li key={r.word}><b lang="fr">{typo(r.word)}</b><div><small>{typo(r.job)}</small><Fr s={r.s} /></div></li>)}</ol>
    </Page>
  );
}
/** « Certes…, mais… »: the sentence leans towards its end. */
export function Seesaw({ data }: Given) {
  const d = data as SeesawData;
  return (
    <Page side="ear" className="eq-seesaw">
      <Head fr={d.title} en={d.lead} />
      <ol>{d.rows.map(r => <li key={r.s.fr}><div lang="fr"><span>{held(r.cut[0])}</span><b>{held(r.cut[1])}</b><span>{held(r.cut[2])}<Say s={r.s} /></span></div><svg viewBox="0 0 300 16" preserveAspectRatio="none" aria-hidden="true"><path d="M4 2L296 9" /></svg><i aria-hidden="true" /><small><Rich text={r.s.en} /></small></li>)}</ol>
      <p className="eq-advice"><Rich text={d.foot} /></p>
    </Page>
  );
}
/** The words say one thing, the picture says the other. */
export function Comic({ data }: Given) {
  const d = data as ComicData;
  return (
    <Page side="ear" className="eq-comic">
      <Head fr={d.title} en={d.lead} />
      <ol>{d.panels.map(p => <li key={p.art}><Picture box="0 0 150 84" draw={PANELS[p.art] ?? MATIN[p.art]} wavy /><p><Fr s={p.s} en={false} /></p><small><i lang="fr">{typo(p.means.fr)}</i> {typo(p.means.en)}</small></li>)}</ol>
      <p className="eq-advice"><Rich text={d.foot} /></p>
    </Page>
  );
}
