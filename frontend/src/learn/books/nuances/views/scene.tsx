// A scene of the shop: its picture, and what is said, as in a play.
import { Rich } from '../../inside/Text';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { useDraft } from '../../store';
import { Bust, type Who } from '../art/people';
import { Scene as Art } from '../art/scenes';
import type { SceneData } from '../types';
import { cx, Fr, Head, Page } from '../ui';

export const NAMES: Record<Who, string> = { garance: 'Madame Garance', basile: 'Basile', ines: 'Inès', diallo: 'Monsieur Diallo', haddad: 'Maître Haddad', rachid: 'Rachid', rosa: 'Rosa', mei: 'Mei', tom: 'Tom', lou: 'Lou', paul: 'Paul', awa: 'Awa', leo: 'Léo', jeanne: 'Jeanne' };
/** Everybody has a colour of their own; Basile is grey. */
const TINT: Record<Who, string> = { garance: 'nu-c1', basile: 'nu-grey', ines: 'nu-c4', diallo: 'nu-c8', haddad: 'nu-c6', rachid: 'nu-c7', rosa: 'nu-c3', mei: 'nu-c9', tom: 'nu-c5', lou: 'nu-c10', paul: 'nu-c11', awa: 'nu-c5', leo: 'nu-c2', jeanne: 'nu-c7' };
/** In the last chapter, somebody else is grey. */
const LAST: Partial<Record<Who, string>> = { basile: 'nu-c4', paul: 'nu-grey' };
export const Face = ({ who, mood, flip, last }: { who: Who; mood?: SceneData['lines'][number]['mood']; flip?: boolean; last?: boolean }) => <span className={cx('nu-face', (last && LAST[who]) || TINT[who])}><Bust who={who} mood={mood} flip={flip} /></span>;

export function SceneView({ data, arg }: Given) {
  const d = data as SceneData;
  const [plain, setPlain] = useDraft(`${arg}/fr`, '');
  return (
    <Page c={d.c} className={cx('nu-scene', !!plain && 'is-fr')}>
      <div className="nu-scene-art"><Art id={d.art} /></div>
      <Head fr={d.fr} en={d.en} />
      <ol>{d.lines.map((l, i) => {
        const same = i > 0 && d.lines[i - 1].who === l.who;
        return <li key={i} className={same ? 'is-same' : undefined}>{same ? <span /> : <Face who={l.who} mood={l.mood ?? 'talk'} last={d.c === 13} />}<div>{!same && <b className="nu-who" lang="fr">{NAMES[l.who]}</b>}<Fr s={l} /></div></li>;
      })}</ol>
      <div className="nu-buttons"><button type="button" className="nu-link" aria-pressed={!!plain} onClick={() => setPlain(plain ? '' : '1')}>{plain ? 'Show the English' : 'Hide the English'}</button></div>
    </Page>
  );
}
export const Quote = ({ text }: { text: string }) => <Rich text={typo(text)} />;
