// Two words, two articles each: the card turns over when the other meaning is touched.
import { useNote } from '../../store';
import { Rich } from '../../inside/Text';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { FlipCard } from '../art/flip';
import { Sign } from '../art/signs';
import type { FamilyData } from '../types';
import { cx, Line, Page } from '../ui';

function Word({ d, arg }: { d: FamilyData; arg: string }) {
  const [at, setAt] = useNote(`flip:${arg}`), up = at === '1' ? 1 : 0;
  return (
    <section className={`t-${d.tone}`}>
      <header className="hm-fam-head"><Sign k={d.sign} /><div><small>Le ou la ?</small><h3 lang="fr">{typo(d.name)}</h3></div><span className="hm-ipa" aria-label={`Sound: ${d.ipa}`}>[{d.ipa}]</span></header>
      <div className="hm-two">
        <button type="button" className={cx('hm-turning', up === 1 && 'is-la')} onClick={() => setAt(up ? '0' : '1')} aria-label="Turn the card over"><FlipCard ends={d.members} sign={d.sign} tone={d.tone} /></button>
        <ul className="hm-members">{d.members.map((m, i) => <li key={i} className={cx(i === up && 'is-up')}><h4 lang="fr"><span>{m.art} </span>{typo(m.w)}</h4><p className="hm-gram"><Rich text={m.en} /></p><Line s={m.ex} /></li>)}</ul>
      </div>
      <p className="hm-tip"><b lang="fr">Le truc</b> <Rich text={d.trick} /></p>
    </section>
  );
}
export function Flip({ data, arg }: Given) {
  const { list } = data as { list: FamilyData[] };
  return <Page className="hm-fam hm-duo hm-flips">{list.map(d => <Word key={d.id} d={d} arg={`${arg}-${d.id}`} />)}</Page>;
}
