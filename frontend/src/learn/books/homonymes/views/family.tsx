// A family: its cards, what each member means, a sentence for each, and what settles the doubt.
import { useNote } from '../../store';
import { say } from '../../inside/voice';
import { Rich } from '../../inside/Text';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { BigWord, Card } from '../art/card';
import { Sign } from '../art/signs';
import type { FamilyData, Member } from '../types';
import { bareOf, cx, Line, Page } from '../ui';

export const CardOf = ({ m, d, big }: { m: Member; d: Pick<FamilyData, 'sign' | 'tone'>; big?: boolean }) => (
  <Card word={m.w} pic={m.pic} sign={d.sign} tone={d.tone} big={big}>{m.pic ? undefined : <BigWord word={m.w} tone={d.tone} />}</Card>
);
/** An article and its noun: « l’ » holds to the word. */
const Name = ({ m }: { m: Member }) => <h4 lang="fr">{m.art && <span>{typo(m.art)}{/['’]$/.test(m.art) ? '' : ' '}</span>}{typo(m.w)}</h4>;

/** A large family: its cards are on the cloth, and the one that is touched comes forward. */
function Table({ d, arg }: { d: FamilyData; arg: string }) {
  const [at, setAt] = useNote(`card:${arg}`), i = Math.min(Number(at) || 0, d.members.length - 1), m = d.members[i];
  return (
    <>
      <ul className="hm-cloth">{d.members.map((x, k) => (
        <li key={k}><button type="button" aria-pressed={k === i} onClick={() => { setAt(String(k)); void say(bareOf(x.ex.fr), x.ex.v); }}><CardOf m={x} d={d} /><span lang="fr">{x.art ? `${typo(x.art)}${/['’]$/.test(x.art) ? '' : ' '}` : ''}{typo(x.w)}</span><small>{typo(x.en.replace(/\*/g, ''))}</small></button></li>
      ))}</ul>
      <div className="hm-tells" key={i}><Name m={m} /><p className="hm-gram"><i><Rich text={m.g} /></i> <Rich text={m.en} /></p><Line s={m.ex} />{m.more && <Line s={m.more} />}</div>
    </>
  );
}
export function Family({ data, arg }: Given) {
  const d = data as FamilyData, n = d.members.length, band = d.look === 'duel' || d.look === 'words';
  const text = (m: Member) => <><Name m={m} /><p className="hm-gram"><i><Rich text={m.g} /></i> <Rich text={m.en} /></p><Line s={m.ex} />{m.more && <Line s={m.more} />}</>;
  return (
    <Page on={d.look === 'felt' ? 'felt' : 'paper'} className={cx('hm-fam', `is-${d.look}`, `n-${n}`, `t-${d.tone}`)}>
      <header className="hm-fam-head"><Sign k={d.sign} /><div><small>La famille</small><h3 lang="fr">{typo(d.name)}</h3></div><span className="hm-ipa" aria-label={`Sound: ${d.ipa}`}>[{d.ipa}]</span></header>
      {d.intro && <p className="hm-intro"><Rich text={d.intro} /></p>}
      {band && <div className="hm-band" aria-hidden="true">{d.members.map((m, i) => <CardOf key={i} m={m} d={d} />)}</div>}
      {d.look === 'felt' ? <Table d={d} arg={arg} /> : <ol className="hm-members">{d.members.map((m, i) => (
        <li key={i}>{!band && <CardOf m={m} d={d} />}<div>{text(m)}</div></li>
      ))}</ol>}
      <aside className="hm-trick"><b lang="fr">Le truc</b><p><Rich text={d.trick} /></p>{d.note && <p className="hm-soft"><Rich text={d.note} /></p>}</aside>
    </Page>
  );
}

/** Two small families on one page. */
export function Duo({ data }: Given) {
  const { list } = data as { list: FamilyData[] };
  return (
    <Page className="hm-fam hm-duo">{list.map(d => (
      <section key={d.id} className={`is-rows t-${d.tone} n-${d.members.length}`}>
        <header className="hm-fam-head"><Sign k={d.sign} /><div><small>La famille</small><h3 lang="fr">{typo(d.name)}</h3></div><span className="hm-ipa" aria-label={`Sound: ${d.ipa}`}>[{d.ipa}]</span></header>
        <ol className="hm-members">{d.members.map((m, i) => <li key={i}><CardOf m={m} d={d} /><div><Name m={m} /><p className="hm-gram"><i><Rich text={m.g} /></i> <Rich text={m.en} /></p><Line s={m.ex} />{m.more && <Line s={m.more} />}</div></li>)}</ol>
        <p className="hm-tip"><b lang="fr">Le truc</b> <Rich text={d.trick} />{d.note && <span className="hm-soft"> <Rich text={d.note} /></span>}</p>
      </section>
    ))}</Page>
  );
}
