// A scene of the journey, written as in a play; its picture is on the page before. The reader can take
// Maya’s part: her lines are then in English only, to say in French before uncovering them.
import { typo } from '../../inside/typo';
import type { Given } from '../../inside/types';
import { useDraft } from '../../store';
import { Rich } from '../../inside/Text';
import { Portrait, type Who } from '../art/people';
import type { SceneData } from '../types';
import { cx, Head, Page, saidOf, Say } from '../ui';

const NAMES: Partial<Record<Who, string>> = {
  maya: 'Maya', joseph: 'Joseph', agent: 'L’agente', douane: 'Le douanier', controleur: 'Le contrôleur', cycliste: 'Un cycliste', dame: 'Une passante', hotel: 'La réceptionniste', serveur: 'Le serveur',
  marchand: 'Le marchand', guide: 'La guide', policier: 'Le policier', medecin: 'La médecin', pharmacien: 'Le pharmacien', awa: 'Awa', mame: 'Mame Fatou', moussa: 'Moussa', hina: 'Hina', enfant: 'Un enfant', voyageur: 'Un voyageur', touriste: 'Une touriste',
};
export function Scene({ data, arg }: Given) {
  const d = data as SceneData;
  const [mine, setMine] = useDraft(`${arg}/mine`, '');
  const [seen, setSeen] = useDraft(`${arg}/seen`, '');
  const [bare, setBare] = useDraft(`${arg}/bare`, '');
  const open = seen.split(',');
  return (
    <Page className={cx('vy-scene', !!mine && 'is-mine', !!bare && 'is-bare')}>
      <Head fr={d.fr} en={d.en} />
      <ol>{d.lines.map((l, i) => {
        const hidden = !!mine && l.who === 'maya' && !open.includes(String(i)), same = i > 0 && d.lines[i - 1].who === l.who;
        return (
          <li key={i} className={cx(l.who === 'maya' && 'is-maya', same && 'is-same')}>
            <Portrait who={l.who} flip={l.who !== 'maya' && l.who !== 'joseph'} />
            <div>
              {!same && <i lang="fr">{NAMES[l.who]}</i>}
              {hidden ? <button type="button" className="vy-hidden" aria-label={`Say it in French, then uncover it: ${l.en}`} onClick={() => setSeen([...open, i].join())}><span aria-hidden="true">{typo(l.fr)}</span></button> : <b lang="fr"><Rich text={l.fr} /></b>}
              <small>{typo(l.en)}</small>
            </div>
            <Say text={saidOf(l)} voice={l.v} />
          </li>
        );
      })}</ol>
      <div className="vy-buttons">
        <button type="button" className="vy-link" aria-pressed={!!mine} onClick={() => { setMine(mine ? '' : '1'); setSeen(''); setBare(''); }}>{mine ? 'Show all the lines' : 'Be Maya: say her lines yourself'}</button>
        <button type="button" className="vy-link" aria-pressed={!!bare} onClick={() => { setBare(bare ? '' : '1'); setMine(''); }}>{bare ? 'Show the English' : 'Hide the English'}</button>
      </div>
    </Page>
  );
}
