// After the forty questions: the result, the licence, and the whole code, one line for each article.
import { useNav } from '../../inside/nav';
import { Rich } from '../../inside/Text';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { useKept } from '../../store';
import { CarBack } from '../art/car';
import { NightSea } from '../art/tower';
import { Own, Sign } from '../art/signs';
import { CHAPTERS } from '../chapters';
import type { CodeData, ResultData } from '../types';
import { cx, Head, Page } from '../ui';
import { Points, useWon } from './road';

const PASS = 35;
/** What has been answered on each floor. */
function useMarks(ids: string[]) {
  const answers = useKept(k => k.answers), marks = ids.map(id => Array.from({ length: 10 }, (_, i) => answers[id]?.[i])), all = marks.flat();
  const done = all.filter(x => x !== undefined).length, right = all.filter(x => x === 'right').length;
  return { marks, done, right, passed: done === 40 && right >= PASS };
}
export function Bilan({ data }: Given) {
  const { papers } = data as ResultData, { go, pageOf } = useNav(), { marks, done, right, passed } = useMarks(papers.map(p => p.id));
  const lost = CHAPTERS.slice(0, 12).map(c => ({ c, n: papers.reduce((s, p, i) => s + p.of.filter((of, k) => of === c.id && marks[i][k] !== undefined && marks[i][k] !== 'right').length, 0) })).filter(x => x.n).sort((x, y) => y.n - x.n);
  return (
    <Page className="cg-done cg-bilan is-top">
      <div className="cg-done-art"><svg viewBox="0 0 300 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><NightSea on={passed} /></svg></div>
      <header><h3 lang="fr">{typo(done < 40 ? 'Le résultat' : passed ? 'Reçu !' : 'Pas ce soir')}</h3><p>{done < 40 ? done ? `${40 - done} questions to go. The keeper is waiting, and so is the kettle.` : 'Four floors, forty questions. Your marks will be written here.' : passed ? 'The lamp is lit, and it is for you. Your licence is on the next page.' : `${PASS - right} more, and it was yours. The road below shows where to go back, and the lamp stays lit.`}</p></header>
      <div className="cg-gauge" role="img" aria-label={`${right} right answers out of 40, ${PASS} needed`}><i style={{ width: `${right * 2.5}%` }} /><u style={{ left: `${PASS * 2.5}%` }} /><b>{right} / 40</b><small style={{ left: `${PASS * 2.5}%` }}>{PASS}</small></div>
      <ul className="cg-floors">{papers.map((p, i) => { const n = marks[i].filter(x => x !== undefined).length; return <li key={p.id}><button type="button" onClick={() => go(p.id)}><span lang="fr">{typo(p.name)}</span><small>{n === 10 ? `${marks[i].filter(x => x === 'right').length} / 10` : n ? `${n} of 10` : 'to do'}</small><em>{pageOf(p.id)}</em></button></li>; })}</ul>
      {!!lost.length && <section className="cg-lost"><h4>To read again</h4><ul>{lost.map(({ c, n }) => <li key={c.id}><button type="button" onClick={() => go(c.id)}><Own id={c.id} /><span lang="fr">{typo(c.name)}</span><small>{n === 1 ? '1 lost' : `${n} lost`}</small></button></li>)}</ul></section>}
    </Page>
  );
}

/** The licence: invented from one end to the other. */
export function Permis({ data }: Given) {
  const { papers } = data as { papers: string[] }, { done, right, passed } = useMarks(papers), name = useKept(k => k.name), won = useWon(), { go } = useNav();
  return (
    <Page bleed className={cx('cg-permis', passed && 'is-passed')}>
      <svg viewBox="0 0 300 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="cg-permis-bg"><path d="M0 0H300V420H0Z" fill="#10213f" /><path d="M0 0L300 96V210L0 40ZM0 210L300 330V420H210L0 300Z" fill="#17305a" /></svg>
      <div className="cg-card">
        <header><p lang="fr">Permis de grammaire</p><svg viewBox="-68 -122 136 130" aria-hidden="true"><CarBack /></svg></header>
        <dl>
          <div className="is-wide"><dt lang="fr">Nom</dt><dd>{name || <button type="button" className="bk-link" onClick={() => go('bookplate')}>your name</button>}</dd></div>
          <div><dt lang="fr">Examen</dt><dd>{done === 40 ? `${right} / 40` : '… / 40'}</dd></div>
          <div><dt lang="fr">Fait à</dt><dd lang="fr">la mer, de nuit</dd></div>
          <div className="is-wide"><dt lang="fr">Points</dt><dd><Points won={won} /></dd></div>
        </dl>
        <footer><p lang="fr">Le gardien du phare</p><svg viewBox="0 0 120 40" aria-hidden="true"><path d={passed ? 'M4 28Q14 4 20 22T34 20Q40 8 44 24T58 20Q66 2 68 24T86 18Q96 16 116 10' : 'M4 32H116'} fill="none" stroke={passed ? '#0b4ea2' : '#8a8e96'} strokeWidth={passed ? 2.6 : 1.4} strokeDasharray={passed ? undefined : '3 4'} strokeLinecap="round" /></svg></footer>
        {passed && <p className="cg-stamp" lang="fr"><b>Reçu</b><small>{right} / 40</small></p>}
      </div>
      <p className="cg-permis-say">{passed ? 'Drawn for this book, and worth nothing on a real road. In a conversation, it is worth a great deal.' : done === 40 ? `${right} out of 40 tonight. Thirty-five, and the keeper signs.` : 'Thirty-five right answers, and the keeper signs. The twelve points are those of the twelve chapters.'}</p>
    </Page>
  );
}

/** Every article in one line: the book on six pages. */
export function Code({ data }: Given) {
  const { first, chapters } = data as CodeData, { go, pageOf } = useNav();
  return (
    <Page className="cg-code">
      {first ? <Head fr="Tout le code" en="Touch an article: the book opens there." /> : null}
      {chapters.map(({ id, rows }) => { const c = CHAPTERS.find(x => x.id === id)!; return (
        <section key={id} className={`is-${c.ink}`}><h3><Own id={id} /><span lang="fr">{typo(c.name)}</span></h3>
          <ul>{rows.map(([no, to, k, title, rule]) => <li key={no}><button type="button" onClick={() => go(to)}><Sign k={k} pic={PIC[k]} /><span><i>{no}</i><b lang="fr">{typo(title)}</b><em>{pageOf(to)}</em><small><Rich text={rule} /></small></span></button></li>)}</ul>
        </section>
      ); })}
    </Page>
  );
}
const PIC: Record<string, string> = { danger: 'bang', must: 'tout', info: 'i' };
