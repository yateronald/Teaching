// A picture that answers the finger, and the label one takes away at the end of a chapter.
import { useDraft } from '../../store';
import { Rich } from '../../inside/Text';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { SCENES } from '../art';
import { Picture } from '../art/kit';
import { ABOUT } from '../chapters';
import type { ContrastData, LookData, TagData } from '../types';
import { cx, Fr, Head, Page } from '../ui';

export function Look({ data, arg }: Given) {
  const d = data as LookData, side = ABOUT[arg].side === 'eye' ? 'eye' : 'ear', [at, set] = useDraft(`${arg}/${d.art}/look`, ''), now = at ? d.spots[Number(at)] : undefined, s = SCENES[d.art], [, , w, h] = s.box.split(' ').map(Number);
  return (
    <Page side={side} className="eq-look">
      <Head fr={d.title} en={d.lead} />
      <div className="eq-look-art eq-wide" style={{ aspectRatio: `${w} / ${h}` }}>
        <Picture box={s.box} draw={s.draw} wavy={s.wavy} />
        {d.spots.map((x, i) => <button key={x.s.fr} type="button" aria-pressed={String(i) === at} aria-label={`Look here: ${i + 1} of ${d.spots.length}`} onClick={() => set(String(i))} style={{ left: `${x.at[0]}%`, top: `${x.at[1]}%`, width: `${x.at[2]}%`, height: `${x.at[3]}%` }} />)}
      </div>
      <section aria-live="polite" className={cx(!now && 'is-empty')}>
        {now ? <><p className="eq-look-line"><Fr s={now.s} /></p><dl>{now.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd lang="fr"><Rich text={v} /></dd></div>)}</dl></> : <p>{typo(d.hint)}</p>}
      </section>
    </Page>
  );
}

/** Two columns that say almost the same thing. */
export function Contrast({ data, arg }: Given) {
  const d = data as ContrastData;
  return (
    <Page side={ABOUT[arg].side === 'eye' ? 'eye' : 'ear'} className="eq-contrast">
      <Head fr={d.title} en={d.lead} />
      <ol>{d.rows.map(r => <li key={r.label}><h4>{typo(r.label)}</h4><div><p><Fr s={r.a} /></p><p><Fr s={r.b} /></p></div>{r.note && <p className="eq-small"><Rich text={r.note} /></p>}</li>)}</ol>
      {d.foot && <p className="eq-advice"><Rich text={d.foot} /></p>}
    </Page>
  );
}

/** A luggage label: the four or five things worth taking to the exam room. */
export function Tag({ data, arg }: Given) {
  const d = data as TagData, s = SCENES[d.art], side = ABOUT[arg].side;
  return (
    <Page side={side === 'ear' ? 'ear' : 'eye'} className="eq-tag">
      <div className="eq-tag-art eq-wide"><Picture box={s.box} draw={s.draw} wavy={s.wavy} /></div>
      <div className="eq-label-tag">
        <svg viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true"><path d="M50 26C44 6 24 14 8 -6" /></svg>
        <h3 lang="fr">À emporter</h3>
        <ol>{d.items.map(([t, more]) => <li key={t}><b><Rich text={t} /></b> <Rich text={more} /></li>)}</ol>
        <p><Fr s={d.line} /></p>
      </div>
    </Page>
  );
}
