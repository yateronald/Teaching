// The other pages: the drawings cut in two, the notes of the neighbours, the big words.
import { Rich } from '../../inside/Text';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { useDraft } from '../../store';
import { DUO } from '../art/duo';
import { Pic } from '../art/kit';
import { NOTES } from '../art/notes';
import { POSTERS } from '../art/posters';
import type { DuetData, DuoData, NoteData, PosterData, Said } from '../types';
import { cx, Duets, Head, Page, Say, SayTwin, Spoken } from '../ui';

/** One drawing, two states. Touch one side, and the fold moves. */
export function Duo({ data, arg }: Given) {
  const d = data as DuoData;
  const [turned, turn] = useDraft(`${arg}/turned`, '');
  const at = (i: number) => turned.split(',').find(x => x.startsWith(`${i}`) && x.slice(1).length === 1)?.[1];
  const set = (i: number, side: string) => turn([...turned.split(',').filter(x => x && !(x[0] === String(i))), ...(at(i) === side ? [] : [`${i}${side}`])].join());
  return (
    <Page className={cx('jn-duo', d.items.length > 6 && 'is-many')}>
      <Head fr={d.fr} en={d.en} />
      <ul>{d.items.map((it, i) => {
        const Draw = DUO[it.pic], now = at(i);
        return (
          <li key={it.pic} className={now === 'a' ? 'is-a' : now === 'b' ? 'is-b' : ''}>
            <div className="jn-duo-art" aria-hidden="true">
              <Pic n={0} view="0 2 120 86" at="xMidYMid meet" className="is-a">{Draw?.(0)}</Pic><Pic n={1} view="0 2 120 86" at="xMidYMid meet" className="is-b">{Draw?.(1)}</Pic><i />
            </div>
            <div className="jn-duo-text">
              <button type="button" aria-pressed={now === 'a'} onClick={() => set(i, 'a')}><b lang="fr"><Rich text={it.a.fr} /></b><small>{typo(it.a.en)}</small></button>
              <button type="button" aria-pressed={now === 'b'} onClick={() => set(i, 'b')}><b lang="fr"><Rich text={it.b.fr} /></b><small>{typo(it.b.en)}</small></button>
              <SayTwin t={it} />
            </div>
          </li>
        );
      })}</ul>
    </Page>
  );
}

export const DuetRows = ({ data }: Given) => { const d = data as DuetData; return <Duets rows={d.rows} heads={d.heads} />; };
/** The examples of a page of explanations. */
export function SaidRows({ data }: Given) {
  const { rows } = data as { rows: Said[] };
  return <dl className="jn-said">{rows.map((r, i) => <div key={i}><dt lang="fr"><Spoken s={r} /></dt><dd>{typo(r.en)}</dd></div>)}</dl>;
}

/** A line of a note: touched, it is given in English under the paper. The loudspeaker holds to its last word. */
function Line({ l, on, touch }: { l: Said; on: boolean; touch: () => void }) {
  const last = l.fr.lastIndexOf(' ', l.fr.length - 3) + 1, before = l.fr.slice(0, last);
  // Bold words are never cut in two.
  const at = before.split('**').length % 2 ? last : before.lastIndexOf('**');
  return (
    <p lang="fr" className={cx(on && 'is-on')}>
      <span role="button" tabIndex={0} aria-pressed={on} onClick={touch} onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); touch(); } }}><Rich text={l.fr.slice(0, at)} /></span>
      <span className="jn-hold"><span onClick={touch} className="jn-note-end"><Rich text={l.fr.slice(at)} /></span><Say s={l} /></span>
    </p>
  );
}
/** A note left on the stairs: Aurore writes by day, Samir by night. */
export function Note({ data, arg }: Given) {
  const d = data as NoteData, n = d.who === 'samir' ? 1 : 0, Draw = NOTES[d.pic];
  const [open, setOpen] = useDraft(`${arg}/tap`, '');
  const row = open === '' ? undefined : d.lines[Number(open)];
  return (
    <Page n={n} className={cx('jn-note', n ? 'is-samir' : 'is-aurore')}>
      <div className="jn-note-art"><Pic n={n} view="0 0 300 130" at="xMidYMax slice">{Draw}</Pic></div>
      <div className="jn-note-paper">
        <p className="jn-note-head"><span lang="fr">{typo(d.fr)}</span><small>{typo(d.en)}</small></p>
        {d.lines.map((l, i) => (
          <Line key={i} l={l} on={open === String(i)} touch={() => setOpen(open === String(i) ? '' : String(i))} />
        ))}
        <p className="jn-note-sign" lang="fr">{d.sign}</p>
      </div>
      <p className={cx('jn-gloss', !!row && 'is-on')} role="status">{row ? <Rich text={row.en} /> : <Rich text={d.ask} />}</p>
    </Page>
  );
}

/** Two big words, one above the other: the page is cut across. */
export function Poster({ data }: Given) {
  const d = data as PosterData;
  const Part = ({ n }: { n: 0 | 1 }) => {
    const s = n ? d.low : d.top, Draw = d.pic ? POSTERS[d.pic] : undefined;
    return <section className={cx(n ? 'jn-night' : 'jn-day', Draw && 'has-art')}>{Draw && <div className="jn-poster-art"><Pic n={n} view="0 0 90 100" at="xMidYMax meet">{Draw(n)}</Pic></div>}<div><h3 lang="fr"><Rich text={d.big[n]} /></h3><p className="jn-poster-en"><span>{typo(s.en)}</span><Say s={s} /></p><p className="jn-poster-more"><Rich text={d.more[n]} /></p></div></section>;
  };
  return <Page className="jn-poster"><Part n={0} /><Part n={1} /></Page>;
}
