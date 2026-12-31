// Things worth knowing, each with its drawing: papers, habits, what changes from a country to another.
import { Rich } from '../../inside/Text';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { Thing } from '../art/things';
import type { FactsData } from '../types';
import { cx, Head, Page, saidOf, Say } from '../ui';

export function Facts({ data }: Given) {
  const d = data as FactsData;
  return (
    <Page className={cx('vy-facts', `is-${d.look ?? 'list'}`)}>
      <Head fr={d.fr} en={d.en} />
      <ul>{d.items.map(it => (
        <li key={it.t.fr}><Thing id={it.pic} /><div><p className="vy-fact-t"><b lang="fr">{typo(it.t.fr)}</b><Say text={saidOf(it.t)} voice={it.t.v} /><small>{typo(it.t.en)}</small></p><p className="vy-fact-d"><Rich text={it.d} /></p></div></li>
      ))}</ul>
    </Page>
  );
}
