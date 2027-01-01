// The rooms of the house. A wall, a rail, a table: each thing in it wears an English name. A
// touch turns it round, and the label under the picture says who it is.
import { useDraft } from '../../store';
import { Rich } from '../../inside/Text';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { Cut } from '../art/letters';
import { POSTERS } from '../art/posters';
import { ROOM_ART } from '../art/rooms';
import { Sign } from '../art/words';
import type { ListData, PosterData, RoomData, Said, Word } from '../types';
import { cx, Head, Page, Say, Spoken } from '../ui';
import { Bust } from './pages';

const Line = ({ s }: { s: Said }) => <p className="mq-line"><span lang="fr"><Spoken s={s} /></span><small>{typo(s.en)}</small></p>;
/** The two halves of a word, side by side: the friend and the mask, or the two banks. */
const Two = ({ w }: { w: Word }) => w.twin ? (
  <div className={cx('mq-two', w.banks && 'is-banks')}>
    <div><p className="mq-two-h" lang={w.banks && 'fr'}>{w.banks ? 'En France' : 'In silver, a friend'}</p><p className="mq-word-means">{typo(w.twin.means)}</p><Line s={w.twin.ex} /></div>
    <div className="is-mask"><p className="mq-two-h" lang={w.banks && 'fr'}>{w.banks ? 'Au Québec' : 'In pink, a mask'}</p><p className="mq-word-means">{typo(w.means)}</p><Line s={w.ex} /></div>
  </div>
) : null;
/** What is said of a word: the label of a museum. */
export function Label({ w }: { w: Word }) {
  return (
    <section className="mq-label" key={w.id}>
      <h4 lang="fr">{typo(w.fr)}<Say s={{ fr: w.fr, en: '', v: w.v }} /></h4>
      {w.twin ? <Two w={w} /> : <>
      <p className="mq-word-like"><Sign kind={w.kind} /><span>{w.kind === 'twin' ? <>It looks like <i>{typo(w.like)}</i>. It means, quite simply,</> : <>It looks like <i>{typo(w.like)}</i>. It means</>}</span></p>
      <p className="mq-word-means">{typo(w.means)}</p>
      <Line s={w.ex} />
      {w.other.fr && <div className="mq-label-other"><p className="mq-word-other"><i>{typo(w.other.en)}</i><b lang="fr">{typo(w.other.fr)}</b></p>{w.other.ex && <Line s={w.other.ex} />}</div>}</>}
      <p className="mq-word-note"><Rich text={w.n} /></p>
    </section>
  );
}
export function Room({ data, arg }: Given) {
  const d = data as RoomData, art = ROOM_ART[d.kind], [at, set] = useDraft(`${arg}/at`, ''), [seen, see] = useDraft(`${arg}/seen`, '');
  const open = seen ? seen.split(',') : [], w = d.list.find(x => x.id === at);
  const touch = (id: string) => { if (id === at && open.includes(id)) { see(open.filter(x => x !== id).join()); set(''); return; } if (!open.includes(id)) see([...open, id].join()); set(id); };
  const [W, H] = art.box, side = d.side;
  return (
    <Page of={arg} className={cx('mq-room', `is-${d.kind}`)}>
      <div className="mq-room-art" style={{ aspectRatio: `${W} / ${H}` }}>
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true">{art.back(side)}</svg>
        {d.list.map((x, i) => {
          const T = art.things[x.id], [l, t, bw, bh] = (art.at[side] ?? art.at[0])[i], on = open.includes(x.id);
          return (
            <button key={x.id} type="button" className={cx('mq-thing', on && 'is-turned', at === x.id && 'is-here', x.fr.length > 10 && l + bw / 2 < W * .16 && 'is-edge-l', x.fr.length > 10 && l + bw / 2 > W * .84 && 'is-edge-r')} aria-pressed={on} aria-label={on ? `${x.fr}: ${x.means}` : `${x.fr}: turn it round`} style={{ left: `${(l / W) * 100}%`, top: `${(t / H) * 100}%`, width: `${(bw / W) * 100}%`, height: `${(bh / H) * 100}%` }} onClick={() => touch(x.id)}>
              {T && <svg viewBox={art.view} aria-hidden="true">{art.lift ? <><g className="mq-side is-b">{T.b()}</g><g className="mq-side is-a">{T.a()}</g></> : <><g className="mq-side is-a">{T.a()}</g><g className="mq-side is-b">{T.b()}</g></>}{art.front?.(on, i)}</svg>}
              <span lang="fr">{typo(x.fr)}</span>
            </button>
          );
        })}
      </div>
      <div className="mq-room-foot" role="status">{w ? <Label w={w} /> : <div className="mq-room-ask">{d.fr && <h3 lang="fr">{typo(d.fr)}</h3>}{d.en && <p className="mq-room-en"><Rich text={d.en} /></p>}<Bust who={d.who} mood="doubt" /><p className="mq-room-touch">{typo(d.ask)}</p></div>}</div>
    </Page>
  );
}
/** A page for one word: its picture up to the edges, and what it says at the foot. */
export function Poster({ data, arg }: Given) {
  const { big, word: w, line } = data as PosterData, art = POSTERS[w.id];
  return (
    <Page of={arg} className="mq-poster">
      <div className="mq-poster-art"><svg viewBox="0 0 300 250" preserveAspectRatio="xMidYMax slice" aria-hidden="true">{art?.draw()}</svg></div>
      {big && <div className="mq-poster-big"><Cut text={big} f={art?.ink ?? '#fff4e0'} lift={5} /></div>}
      <div className="mq-poster-text">
        <h4 lang="fr">{typo(w.fr)}<Say s={{ fr: w.fr, en: '', v: w.v }} /></h4>
        {w.twin ? <Two w={w} /> : <>
        <p className="mq-word-like"><Sign kind={w.kind} /><span>It looks like <i>{typo(w.like)}</i>. It means</span></p>
        <p className="mq-word-means">{typo(w.means)}</p>
        <Line s={w.ex} />{line && <Line s={line} />}
        <p className="mq-word-other"><i>{typo(w.other.en)}</i><b lang="fr">{typo(w.other.fr)}</b></p>{w.other.ex && <Line s={w.other.ex} />}</>}
        <p className="mq-word-note"><Rich text={w.n} /></p>
      </div>
    </Page>
  );
}
export function List({ data, arg }: Given) {
  const d = data as ListData;
  return (
    <Page of={arg} className="mq-list">
      <Head fr={d.fr} en={d.en} />
      <ul>{d.list.map(w => (
        <li key={w.id}>
          <Sign kind={w.kind} />
          <div><h4 lang="fr">{typo(w.fr)}<Say s={{ fr: w.fr, en: '', v: w.v }} /></h4><p className="mq-list-means">{typo(w.means)}</p><p className="mq-list-ex"><i lang="fr"><Rich text={w.ex.fr} /></i> {typo(w.ex.en)}</p></div>
          <div className="mq-list-other"><i>{typo(w.other.en)}</i><b lang="fr">{typo(w.other.fr)}</b>{w.n && <small><Rich text={w.n} /></small>}</div>
        </li>
      ))}</ul>
    </Page>
  );
}
