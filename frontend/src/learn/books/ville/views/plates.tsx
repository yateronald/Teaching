// The two plates, on one page: straight and blue for le, oval and white for la.
import { typo } from '../../inside/typo';
import type { Given } from '../../inside/types';
import { Thing } from '../art/things-of';
import { useFound } from '../found';
import type { Placed } from '../types';
import { cx, Page, Plate, speak } from '../ui';

export function Plates({ data, arg }: Given) {
  const { words } = data as { words: Placed[] }, found = useFound(arg);
  return (
    <Page className="mv-two">
      {(['m', 'f'] as const).map(k => (
        <section key={k} className={`is-${k}`}>
          <header><Plate w={{ k, fr: k === 'm' ? 'le' : 'la' }} /><p>{k === 'm' ? <><b>The straight plate.</b> <b lang="fr">Le</b> or <b lang="fr">un</b>: a masculine word, a man’s voice.</> : <><b>The oval plate.</b> <b lang="fr">La</b> or <b lang="fr">une</b>: a feminine word, a woman’s voice.</>}</p></header>
          <ul>{words.filter(w => w.k === k).map(w => <li key={w.id}><button type="button" className={cx(found.has(w.id) && 'is-found')} onClick={() => { found.add(w.id); speak(w); }} aria-label={`${w.fr}, ${w.en}`}><Thing scene={w.at} id={w.id} on={found.has(w.id)} pad={3} /><Plate w={w} /></button><small>{typo(w.en)}</small></li>)}</ul>
        </section>
      ))}
      <p className="mv-two-note">Before a vowel, <b lang="fr">le</b> and <b lang="fr">la</b> both shrink to <b lang="fr">l’</b>. Then only the shape of the plate, and the voice, tell you which it is.</p>
    </Page>
  );
}
