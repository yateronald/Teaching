// What was said in a recording, shown with the correction: a script, one line per person.
import type { Lang } from '../../types';
import { SERIES_COPY } from './copy';
import type { Transcript } from './types';

export function Heard({ heard, lang }: { heard: Transcript; lang: Lang }) {
  const c = SERIES_COPY[lang];
  // « ex »: the examiner, who announces each dialogue.
  const voices = [...new Set(heard.lines.map(l => l.v))].filter(v => v !== 'ex');
  return (
    <details className="sx-heard">
      <summary>{c.transcript}</summary>
      <div lang="fr">
        {heard.lines.map((l, i) => (
          l.v === 'ex' ? <p key={i} className="sx-cue">{l.t.replace(/\.$/, '')}</p> : <p key={i}>{voices.length > 1 && <b aria-hidden className={`is-v${voices.indexOf(l.v) % 3}`}>–</b>} {l.t}</p>
        ))}
      </div>
    </details>
  );
}
