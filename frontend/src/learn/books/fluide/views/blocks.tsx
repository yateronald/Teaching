// What stands on the pages of the lessons: sentences to hear and to say, drawings, lines to write on.
import { Rich } from '../../inside/Text';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { useNote } from '../../store';
import { Draw } from '../art/Draw';
import type { ArtName } from '../art/lines';
import { trace } from '../art/trace';
import type { AloudData, MineData, PosterData, RowsData, SelfData } from '../types';
import { Recorder } from './Recorder';
import { Breath, classes, Head, Page, Say, voiced } from './ui';

/** Sentences, one under the other; in the margin, their register or who says them. */
export function Rows({ data, part }: Given) {
  const { rows } = data as RowsData;
  return <div className="fl-rows fl-wide">{(part === undefined ? rows : [rows[part]]).map(r => (
    <div key={r.fr} className="fl-row">
      {r.tag ? <small className="fl-tag"><Rich text={r.tag} /></small> : <i />}
      <div><p lang="fr"><Breath text={r.fr} /></p><p>{typo(r.en)}</p></div>
      <Say text={voiced(r)} voice={r.v} />
    </div>
  ))}</div>;
}

/** `arg`: the drawing; « wide »: over the margin too. */
export function ArtView({ arg }: Given) {
  const [name, wide] = arg.split(' ');
  return <div className={classes('fl-art', wide && 'fl-wide')}><Draw art={name as ArtName} self /></div>;
}

/** One sentence, as large as the page allows. */
export function Poster({ data }: Given) {
  const d = data as PosterData;
  return <div className="fl-poster fl-wide"><p lang="fr"><Breath text={d.fr} /></p><p>{typo(d.en)}</p></div>;
}

/** Sentences of one's own: they stay in the book. */
function OwnLine({ id, ask, start, eg, n }: { id: string; ask: string; start: string; eg: string; n: number }) {
  const [text, write] = useNote(id);
  return (
    <li><b aria-hidden="true">{n}</b><label><span><Rich text={ask} /></span><em lang="fr">{typo(start)}</em>
      <textarea rows={2} value={text} onChange={e => write(e.target.value)} lang="fr" spellCheck={false} maxLength={300} placeholder={typo(eg)} /></label></li>
  );
}
export function Mine({ arg, data }: Given) {
  const d = data as MineData;
  return <Page className="fl-mine" of={arg.split('-')[0]}><Head kicker="Yours" title={d.head} how={d.how} /><ol>{d.lines.map((l, i) => <OwnLine key={i} id={`mine:${arg}:${i}`} n={i + 1} {...l} />)}</ol></Page>;
}

/** A text to say aloud, and one's own voice to compare. */
export function Aloud({ arg, data }: Given) {
  const d = data as AloudData;
  return (
    <Page className="fl-aloud" of={arg}>
      <Head kicker="Out loud" title={d.head} how={d.how} />
      <div>{d.lines.map(l => <div key={l.fr}><p lang="fr"><Breath text={l.fr} /> <Say text={voiced(l)} voice={l.v} /></p><p>{typo(l.en)}</p></div>)}</div>
      <Recorder />
    </Page>
  );
}

const POINTS = [1, 2, 3, 4, 5];
/** Eight sentences, five places for each: the answers make a line down the page. `arg`: « lancer » at the beginning of the book, « trente » at its end, where the first line comes back in grey. */
export function Self({ arg, data }: Given) {
  const d = data as SelfData;
  const [text, write] = useNote(`self:${arg}`), [before] = useNote('self:lancer');
  const now = d.rows.map((_, i) => Number(text.split(' ')[i]) || 0), then = d.rows.map((_, i) => Number(before.split(' ')[i]) || 0);
  const set = (i: number, v: number) => write(now.map((x, k) => (k === i ? v : x)).join(' '));
  const line = (list: number[]) => { const p = list.flatMap((v, i) => (v ? [`${(v - 0.5) * 20},${(i + 0.5) * 20}`] : [])); return p.length > 1 ? trace(p.join(' ')) : ''; };
  const n = d.rows.length, gain = now.every(Boolean) && then.every(Boolean) ? now.reduce((a, v, i) => a + v - then[i], 0) : null;
  return (
    <Page className="fl-self" of={arg}>
      <Head kicker={arg === 'lancer' ? 'Today' : 'Thirty days later'} title={d.head} how={arg === 'lancer' ? 'One touch for each sentence. The last chapter will lay a second line over this one.' : 'The same eight sentences. In grey, the line you drew in the first chapter.'} />
      <p className="fl-self-ends"><span>{typo(d.from)}</span><span>{typo(d.to)}</span></p>
      <div className="fl-self-grid" style={{ gridTemplateRows: `repeat(${n}, minmax(0, 1fr))` }}>
        {d.rows.map((r, i) => (
          <div key={r.fr} role="group" aria-label={r.fr}><p><span lang="fr">{typo(r.fr)}</span><small>{typo(r.en)}</small></p>
            <div>{POINTS.map(v => <button key={v} type="button" aria-pressed={now[i] === v} aria-label={`${v} out of 5`} onClick={() => set(i, v)}><i /></button>)}</div></div>
        ))}
        <svg viewBox={`0 0 100 ${n * 20}`} preserveAspectRatio="none" aria-hidden="true">{arg !== 'lancer' && <path d={line(then)} className="is-then" />}<path d={line(now)} className="is-now" /></svg>
      </div>
      <p className="fl-soft">{arg === 'lancer' ? 'Do it quickly: nobody marks you.' : gain === null ? 'When both lines are complete, the book compares them.' : gain > 0 ? `Your line has moved ${gain} ${gain === 1 ? 'step' : 'steps'} to the right.` : 'The two lines are close. Look at the sentence that is still on the left: it tells you which key to open again.'}</p>
    </Page>
  );
}
