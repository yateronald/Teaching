// Somebody asks something, in a game: a face, and what is said. The English comes with the
// first mistake, or when the answer has been found.
import type { Rounds } from '../../inside/rounds';
import { typo } from '../../inside/typo';
import { Portrait, type Mood, type Who } from '../art/people';
import type { Said } from '../types';
import { cx, Say, saidOf } from '../ui';

export function Ask({ who, line, g, word, mood }: { who: Who; line: Said; g: Rounds; /** The answer, once it is found. */ word?: string; mood?: Mood }) {
  return (
    <div className={cx('vy-needs', g.won && 'is-won')}>
      <Portrait who={who} mood={mood ?? (g.won ? 'smile' : 'talk')} flip={who !== 'joseph'} />
      <p><b lang="fr">{typo(`« ${line.fr} »`)}</b><Say text={saidOf(line)} voice={line.v} /><small>{g.won && word ? <b lang="fr">{typo(word)}</b> : g.won || g.bad.length ? typo(line.en) : ' '}</small></p>
    </div>
  );
}
