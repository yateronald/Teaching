// What several games share: a row of words to choose from, and the line that says why.
import type { ReactNode } from 'react';
import { Rich } from '../../inside/Text';
import type { useRounds } from '../../inside/rounds';
import { typo } from '../../inside/typo';
import type { Said } from '../types';
import { cx, Fr, voiceOf } from '../ui';
import { shuffled } from './play';

type Rounds = ReturnType<typeof useRounds>;
/** The words of a round; the first one written is the right one. */
export function Picks({ g, id, options, said, after, name = 'The words' }: { g: Rounds; id: string; options: [string, string][]; said: Said; after?: () => void; name?: string }) {
  return (
    <div className="nu-picks" role="group" aria-label={name}>
      {shuffled(options, `${id}${g.at}`).map(([[fr, en], k]) => (
        <button key={fr} type="button" className={cx('nu-pick', g.won && k === 0 && 'is-right', g.bad.includes(String(k)) && 'is-wrong')} disabled={g.won || g.bad.includes(String(k))} onClick={() => (k === 0 ? void g.win(voiceOf(said), after) : g.miss(k))}><b lang="fr">{typo(fr)}</b><small>{en}</small></button>
      ))}
    </div>
  );
}
/** Under the game: what to do, then what was wrong, then the whole sentence and why. */
export const Because = ({ g, said, why, hint, miss }: { g: Rounds; said: Said; why: string; hint: ReactNode; miss: ReactNode }) => (
  <div className="nu-because" role="status">{g.won ? <><Fr s={said} /><p><Rich text={why} /></p></> : g.bad.length ? miss : hint}</div>
);
export const asWord = (t: string) => <b lang="fr">{typo(t)}</b>;
