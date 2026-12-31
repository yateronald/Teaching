// A page to write on: one question, what speaks for it, what speaks against it, and what one thinks in the end.
import { Rich } from '../../inside/Text';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { useDraft, useNote } from '../../store';
import type { DebateData } from '../types';
import { cx, Head, Page } from '../ui';
import { CUT, noteKey } from '../written';

const FIELDS = ['Pour', 'Contre', 'Tout compte fait…'];
export function Debate({ data, arg }: Given) {
  const { fr, en, list } = data as DebateData;
  const [at, setAt] = useDraft(`${arg}/at`, '0'), [shown, show] = useDraft(`${arg}/model`, '');
  const now = list[Number(at)], [text, write] = useNote(noteKey(at)), parts = text.split(CUT);
  return (
    <Page className="jn-debate">
      <Head fr={fr} en={en} />
      <div className="jn-debate-ask" role="group" aria-label="The question">{list.map((x, i) => (
        <button key={x.q} type="button" aria-pressed={at === String(i)} className={cx(at === String(i) && 'is-on')} onClick={() => { setAt(String(i)); show(''); }}><b lang="fr">{typo(x.q)}</b><small>{typo(x.en)}</small></button>
      ))}</div>
      <div className="jn-debate-sides">{FIELDS.map((name, i) => (
        <label key={name} className={i === 1 ? 'jn-night' : 'jn-day'}>
          <span><b lang="fr">{typo(name)}</b>{i < 2 && <small lang="fr">{typo(now.ideas[i])}</small>}</span>
          {shown ? <p lang="fr">{typo(now.model[i])}</p> : <textarea value={parts[i] ?? ''} onChange={e => { const next = [0, 1, 2].map(k => parts[k] ?? ''); next[i] = e.target.value.replaceAll(CUT, ''); write(next.some(x => x.trim()) ? next.join(CUT) : ''); }} lang="fr" spellCheck={false} autoCorrect="off" maxLength={600} placeholder={['D’une part…', 'D’autre part…', 'Je suis…'][i]} />}
        </label>
      ))}</div>
      <p className="jn-debate-foot"><span><Rich text={shown ? 'One way to say it.' : 'What you write stays in your book.'} /></span><button type="button" className="jn-link" aria-pressed={!!shown} onClick={() => show(shown ? '' : '1')}>{shown ? 'Back to my text' : 'See an example'}</button></p>
    </Page>
  );
}
