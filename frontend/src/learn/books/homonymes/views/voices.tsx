// Two words, two sounds each: the same letters, and one has to know who is speaking.
import { Rich } from '../../inside/Text';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { Sign } from '../art/signs';
import type { FamilyData } from '../types';
import { Line, Page } from '../ui';
import { CardOf } from './family';

export function Voices({ data }: Given) {
  const { list, kicker = 'Un mot, deux voix' } = data as { list: FamilyData[]; kicker?: string };
  return (
    <Page className="hm-fam hm-duo hm-voices">{list.map(d => (
      <section key={d.id} className={`is-rows t-${d.tone}`}>
        <header className="hm-fam-head"><Sign k={d.sign} /><div>{kicker && <small>{kicker}</small>}<h3 lang="fr">{typo(d.name)}</h3></div></header>
        <ul className="hm-members">{d.members.map((m, i) => <li key={i}><CardOf m={m} d={d} /><span className="hm-ipa">[{m.ipa}]</span><div><h4 lang="fr">{m.art && <span>{typo(m.art)}{/['’]$/.test(m.art) ? '' : ' '}</span>}{typo(m.w)}</h4><p className="hm-gram"><Rich text={m.en} /></p><Line s={m.ex} /></div></li>)}</ul>
        <p className="hm-tip"><b lang="fr">Le truc</b> <Rich text={d.trick} /></p>
      </section>
    ))}</Page>
  );
}
