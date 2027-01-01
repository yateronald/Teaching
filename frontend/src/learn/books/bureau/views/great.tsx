// The pages that are pictures: a great one over two pages, with its lights to touch; a document on a desk; a strip across a lesson; a story in frames.
import { Rich } from '../../inside/Text';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { useDraft } from '../../store';
import { DeskTop } from '../art/desktop';
import { FRAMES, GREAT, STRIPS } from '../art/pics';
import type { ComicData, FresqueData, PaperData, SpotData } from '../types';
import { bare, cx, Fr, Page, Say } from '../ui';

export function Fresque({ arg, data }: Given) {
  const d = data as FresqueData & { art: string; half?: 0 | 1; hint?: string; spots: SpotData[] }, A = GREAT[d.art], [seen, set] = useDraft(`${arg}/${d.art}/${d.half ?? ''}`, '');
  const heard = seen.split(',').filter(Boolean), at = heard[heard.length - 1] ?? '', now = d.spots[Number(at || -1)];
  /** The last one touched is the last of the list. */
  const touch = (k: string) => set([...heard.filter(h => h !== k), k].join(','));
  return (
    <Page bleed className={cx('bu-fresque', d.half !== undefined && `is-half-${d.half}`)}>
      <header>{d.fr ? <h3 lang="fr">{typo(d.fr)}</h3> : <p><Rich text={d.hint ?? 'Touch a light: somebody speaks.'} /></p>}</header>
      <div className="bu-view"><div>
        <svg viewBox={`${(d.half ?? 0) * 300} 0 300 300`} aria-hidden="true">{A && <A half={d.half} />}</svg>
        {d.spots.map((s, i) => <button key={s.fr} type="button" className="bu-spot" style={{ left: `${s.x / 3}%`, top: `${s.y / 3}%` }} aria-label={bare(s.fr)} aria-pressed={at === String(i)} onClick={() => touch(String(i))}><i /></button>)}
      </div></div>
      <svg className="bu-found" viewBox={`0 0 ${d.spots.length * 22} 24`} style={{ aspectRatio: `${d.spots.length * 22} / 24` }} role="img" aria-label={`${heard.length} of ${d.spots.length}`}>{d.spots.map((s, i) => <g key={s.fr} className={heard.includes(String(i)) ? 'is-on' : undefined} transform={`translate(${i * 22 + 11} 0)`}><path d="M-1 0H1V8H-1Z" /><path className="bu-found-light" d="M-7 16H7L11 24H-11Z" /><path className="bu-found-lamp" d="M-8 16C-8 10 -4 7 0 7S8 10 8 16Z" /></g>)}</svg>
      <div className="bu-caption" role="status">{now ? <><p><Fr s={now} /></p>{now.d && <p className="bu-caption-d"><Rich text={now.d} /></p>}</> : <p className="bu-caption-en"><Rich text={d.fr ? d.en : d.line ?? d.en ?? ''} /></p>}</div>
    </Page>
  );
}

export function Paper({ arg, data }: Given) {
  const d = data as PaperData, [at, set] = useDraft(`${arg}/${d.look}`, ''), all = d.parts.flatMap(p => p.items), now = at === '' ? null : all[Number(at)];
  let n = 0;
  return (
    <Page bleed className={`bu-paper is-${d.look}`}>
      <DeskTop look={d.look} hour={arg} />
      <p className="bu-paper-head"><Rich text={d.head} /></p>
      <div className="bu-sheet">
        {d.parts.map((p, i) => <section key={i} className={p.cls && `is-${p.cls}`}>{p.h && <h4 lang="fr">{typo(p.h)}</h4>}{p.items.map(x => { const k = String(n++); return x.means || x.en ? <button key={k} type="button" lang="fr" data-on={at === k || undefined} aria-pressed={at === k} onClick={() => set(k)}><span><Rich text={x.fr} /></span></button> : <p key={k} lang="fr"><Rich text={x.fr} /></p>; })}</section>)}
      </div>
      <p className="bu-postit" role="status">{now ? <>{now.v && <Say s={{ fr: now.fr, en: '', v: now.v, read: now.read }} />}<b><Rich text={now.en ?? ''} /></b> <span><Rich text={now.means ?? ''} /></span></> : <span>{typo(d.hint)}</span>}</p>
    </Page>
  );
}
export function Strip({ arg }: Given) {
  const A = STRIPS[arg];
  return <svg className="bu-strip" viewBox="0 0 300 86" aria-hidden="true">{A && <A />}</svg>;
}
export function Comic({ arg, data }: Given) {
  const d = data as ComicData;
  return (
    <Page className="bu-comic" of={arg}>
      <header className="bk-head"><h3 lang="fr">{typo(d.fr)}</h3><p>{typo(d.en)}</p></header>
      <ol>{d.frames.map((f, i) => { const A = FRAMES[f.art]; return <li key={i}><svg viewBox="0 0 150 84" aria-hidden="true">{A && <A />}</svg>{f.lines.map(s => <p key={s.fr}><Fr s={s} /></p>)}</li>; })}</ol>
    </Page>
  );
}
