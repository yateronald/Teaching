// 12. A memory of the words that never part: eight cards of the sun, eight cards of the moon.
import { useRounds } from '../../inside/rounds';
import { typo } from '../../inside/typo';
import { useDraft } from '../../store';
import { seeded } from '../art/kit';
import type { Twin } from '../types';
import { cx, GameFrame, wordOf } from '../ui';
import type { Play } from '.';
import { Tell } from './parts';

interface Data { rounds: { a: string; b: string; en: string; say: Twin }[] }
const shuffled = (n: number, seed: number) => { const rnd = seeded(seed), list = Array.from({ length: n }, (_, i) => i); for (let i = 0; i < 4; i++) rnd(); for (let i = n - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [list[i], list[j]] = [list[j], list[i]]; } return list; };
const Sign = ({ n }: { n: 0 | 1 }) => <svg viewBox="0 0 40 40" aria-hidden="true">{n ? <path d="M23 8A13 13 0 1 0 33 25A10.4 10.4 0 0 1 23 8Z" fill="var(--sun)" /> : <circle cx="20" cy="20" r="11" fill="var(--sun)" />}</svg>;

export function Memoire({ ex }: { ex: Play }) {
  const { rounds } = ex.data as Data, n = rounds.length, g = useRounds(ex.id, ex.total);
  const [deal, setDeal] = useDraft(`${ex.id}/deal`, '1');
  // What has been found, in its order. (On another day, only their number is known.)
  const [kept, keep] = useDraft(`${ex.id}/found`, '');
  const [open, setOpen] = useDraft(`${ex.id}/open`, ',');
  const [seen, setSeen] = useDraft(`${ex.id}/seen`, '');
  const count = Math.min(n, g.at + (g.won ? 1 : 0)), listed = kept ? kept.split(',').map(Number) : [];
  const found = listed.length === count ? listed : Array.from({ length: count }, (_, i) => i);
  const now = open.split(',').map(x => (x === '' ? -1 : Number(x))), last = found[found.length - 1];
  const touch = (side: 0 | 1, i: number) => {
    if (g.won || found.includes(i)) return;
    // Two cards that do not go together stay in sight until the next one is touched.
    const next = now[0] >= 0 && now[1] >= 0 ? [-1, -1] : [...now];
    next[side] = i;
    setOpen(next.map(x => (x < 0 ? '' : x)).join());
    const known = new Set(seen.split(','));
    if (next[0] >= 0 && next[1] >= 0) {
      if (next[0] === next[1]) { keep([...found, i].join()); void g.win(wordOf(rounds[i].say), () => setOpen(',')); }
      // It is a mistake only if the right card had already been seen.
      else if (known.has(`${side}${next[side ? 0 : 1]}`)) g.miss(`${next[0]}-${next[1]}`);
    }
    known.add(`${side}${i}`); setSeen([...known].filter(Boolean).join());
  };
  const again = { ...g, playAgain: () => { keep(''); setOpen(','); setSeen(''); setDeal(String(Number(deal) + 1)); g.playAgain(); } };
  const wrong = !g.won && now[0] >= 0 && now[1] >= 0;
  return (
    <GameFrame g={again} title={ex.title} how={ex.how} className="jn-g-memory" after={<ul className="jn-g-made is-couples">{rounds.map(x => <li key={x.a} lang="fr"><span>{typo(x.a)}</span><b>{typo(x.b)}</b></li>)}</ul>}>
      <div className="jn-g-cards">{([0, 1] as const).map(side => (
        <div key={side} className={side ? 'jn-night' : 'jn-day'} role="group" aria-label={side ? 'The cards of the moon' : 'The cards of the sun'}>
          {shuffled(n, Number(deal) * 97 + side * 31).map((i, at) => {
            const done = found.includes(i), up = done || now[side] === i, word = side ? rounds[i].b : rounds[i].a;
            return <button key={i} type="button" data-card={i} disabled={done} className={cx(up && 'is-up', done && 'is-found', g.won && i === last && 'is-won', wrong && now[side] === i && 'is-off')} aria-label={up ? word : `Card ${at + 1}`} onClick={() => touch(side, i)}>{up ? <span lang="fr">{typo(word)}</span> : <Sign n={side} />}</button>;
          })}
        </div>
      ))}</div>
      <Tell text={g.won && last !== undefined ? `*${rounds[last].a} ${rounds[last].b}*: ${rounds[last].en}` : wrong ? 'Not these two. Remember where they are.' : now[0] >= 0 || now[1] >= 0 ? 'And the other half?' : count ? `${count} of ${n} together again.` : 'You have met them all in « Pairs that never part ».'} />
    </GameFrame>
  );
}
