// The pieces of a lesson: sentences to hear, what is written between the lines, the corridors, the goods, the documents.
import { Rich } from '../../inside/Text';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { Corridor } from '../art/corridors';
import { Fourchette, Net } from '../art/fourchette';
import { Good } from '../art/goods';
import { Montreal } from '../art/pics1';
import type { Clause, CorridorData, GoodsData, Said } from '../types';
import { cx, Fr, Say } from '../ui';

/** A sentence, its English, and what there is to know about the word in it. */
export function SaidRow({ data, part = 0 }: Given) {
  const d = data as { rows: Said[]; two?: boolean }, s = d.rows[part];
  return <div className={cx('bu-said', d.two && s.d && 'is-two')}><p><Fr s={s} />{s.reg && <small className="bu-reg">{s.reg}</small>}</p>{s.d && <p className="bu-more"><Rich text={s.d} /></p>}</div>;
}
/** Initials on the plate of a door; the sentence; how they are said. */
export function Sigles({ data, part = 0 }: Given) {
  const { plate, s } = (data as { rows: { plate: string; s: Said }[] }).rows[part];
  return <div className="bu-sigle"><b aria-hidden="true">{plate}</b><p><Fr s={s} />{s.d && <span className="bu-sigle-d"><Rich text={s.d} /></span>}</p></div>;
}
/** On the left, what the advert says; under the lamp, what it means. */
export function Between({ data, part = 0 }: Given) {
  const { s, means } = (data as { rows: { s: Said; means: string }[] }).rows[part];
  return <div className="bu-between"><p><Fr s={s} /></p><p className="bu-means"><Rich text={means} /></p></div>;
}
export function Corridors({ data, part = 0 }: Given) {
  const d = data as CorridorData, r = d.rows[part];
  return (
    <section className="bu-corridor">
      <Corridor id={r.id} />
      <p className="bu-corridor-name"><span lang="fr" className="bu-fr"><Rich text={r.name.fr} /><Say s={r.name} /></span><span>{typo(r.name.en)}</span></p>
      <p className="bu-corridor-d"><Rich text={r.d} /></p>
    </section>
  );
}
export function Goods({ data, part = 0 }: Given) {
  return <ul className="bu-goods">{(data as GoodsData).rows.slice(part * 2, part * 2 + 2).map(r => <li key={r.id}><Good id={r.id} /><p><Fr s={r} />{r.d && <span className="bu-goods-d"><Rich text={r.d} /></span>}</p></li>)}</ul>;
}
/** A document of work. `look`: what it is pinned on. */
export function Doc({ data }: Given) {
  const { look, lines } = data as { look: string; lines: Clause[] };
  return (
    <figure className={`bu-doc is-${look}`}>
      {look === 'montreal' && <svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><Montreal /></svg>}
      <div>{lines.map((x, i) => <p key={x.fr} className={i ? undefined : 'is-title'}><span lang="fr">{typo(x.fr)}</span>{x.en && <small>{typo(x.en)}</small>}</p>)}</div>
    </figure>
  );
}
/** A drawing between two lines. */
export function Art({ arg }: Given) {
  if (arg === 'fourchette') return <svg className="bu-art" viewBox="0 0 300 142" aria-hidden="true"><Fourchette /></svg>;
  return <figure className="bu-net"><Net /><figcaption><b>2 283 € brut</b> The rest: <em lang="fr">les cotisations</em>, for health and pensions.</figcaption></figure>;
}
