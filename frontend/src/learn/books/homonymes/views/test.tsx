// The word that settles the doubt. The reader puts it in the place of the little word: either the
// sentence still stands, or it falls down.
import { Rich } from '../../inside/Text';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { useDraft } from '../../store';
import { Worm } from '../art/worm';
import type { TestData } from '../types';
import { cx, Head, Page } from '../ui';

export function Test({ data, arg }: Given) {
  const d = data as TestData;
  const [seen, setSeen] = useDraft(`${arg}/seen`, '');
  const open = seen.split(',');
  return (
    <Page className={cx('hm-test', `t-${d.tone}`)}>
      <Head fr={d.fr} en={d.en} />
      <ol>{d.rows.map((r, i) => {
        const on = open.includes(String(i));
        return (
          <li key={i} className={cx(on && 'is-on', on && (r.works ? 'is-yes' : 'is-no'))}>
            <p lang="fr"><Rich text={r.before} /><span className="hm-held">{on ? <b>{typo(r.pick[r.ok])}</b> : <button type="button" className="hm-slot" aria-label={`Put « ${r.tried} » here`} onClick={() => setSeen([...open.filter(Boolean), i].join())}>{typo(r.pick.join(' / '))}</button>}<Rich text={r.after.match(/^[.,?!…]|^\s[?!:;]/)?.[0].replace(' ', '\u202f') ?? ''} /></span><Rich text={r.after.replace(/^[.,?!…]|^\s[?!:;]/, '')} /></p>
            {on ? <p className="hm-tried"><span lang="fr">{r.works ? typo(r.alt ?? `${r.before}${r.tried}${r.after}`) : <s>{typo(r.alt ?? `${r.before}${r.tried}${r.after}`)}</s>}</span> <em><Rich text={r.why} /></em></p> : <p className="hm-soft">{typo(r.said.en)}</p>}
          </li>
        );
      })}</ol>
      <div className="hm-host"><svg viewBox="-22 -72 56 76" aria-hidden="true" strokeLinecap="round" strokeLinejoin="round"><Worm /></svg><p>{open.filter(Boolean).length >= d.rows.length ? <Rich text={d.word} /> : 'Touch the two spellings: the test word takes their place, and you see what happens to the sentence.'}</p></div>
    </Page>
  );
}
