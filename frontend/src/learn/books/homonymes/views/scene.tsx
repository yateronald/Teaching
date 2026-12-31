// A Sunday with the Vernets, written as in a play. Their picture is above it.
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { Rich } from '../../inside/Text';
import { useDraft } from '../../store';
import { SUNDAYS } from '../art/sundays';
import type { SceneData, Who } from '../types';
import { cx, Head, Held, Page, Say } from '../ui';

export const NAMES: Record<Who, string> = { odette: 'Odette', bruno: 'Bruno', nadia: 'Nadia', sami: 'Sami' };
export function Scene({ data, arg }: Given) {
  const d = data as SceneData, Art = SUNDAYS[d.art];
  const [bare, setBare] = useDraft(`${arg}/bare`, '');
  return (
    <Page className={cx('hm-scene', !!bare && 'is-bare')}>
      <div className="hm-scene-art">{Art && <Art />}</div>
      <Head fr={d.fr} en={d.en} />
      <ol>{d.lines.map((l, i) => (
        <li key={i} className={`is-${l.who}`}><i lang="fr">{NAMES[l.who]}</i><p><b lang="fr"><Held text={l.fr}><Say text={l.fr} voice={l.v} /></Held></b><small>{typo(l.en)}</small></p></li>
      ))}</ol>
      {d.end && <p className="hm-end"><Rich text={d.end} /></p>}
      <button type="button" className="hm-link" aria-pressed={!!bare} onClick={() => setBare(bare ? '' : '1')}>{bare ? 'Show the English' : 'Hide the English'}</button>
    </Page>
  );
}
