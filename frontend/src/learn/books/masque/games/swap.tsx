// Changez de partenaire ! Four sentences, four verbs, and all the verbs have moved: two by two, they are exchanged.
import { useState } from 'react';
import { chime } from '../../../audio';
import { useRounds } from '../../inside/rounds';
import type { Exercise, Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { pleats, wheel } from '../art/above';
import { Verb } from '../art/rooms/bal';
import type { SwapRound } from '../types';
import { cx, GameFrame } from '../ui';
import { Tell } from './unmask';

type Play = Extract<Exercise, { kind: 'play' }>;
const EDGE = wheel(26, 14), PLEATS = pleats(24.5, 14, 0.5);
const Disc = ({ ok }: { ok: boolean }) => <svg viewBox="-28 -28 56 58" aria-hidden="true"><path d={EDGE} transform="translate(1 2)" opacity=".3" /><path d={EDGE} fill={ok ? '#b5efe0' : '#ff97b0'} /><circle r="24.500" fill={ok ? '#17b79c' : '#ee3f7f'} /><path d={PLEATS} fill={ok ? '#0b6a5f' : '#c2245f'} />{ok ? <path d="M-8 0L-2 6L9 -7" fill="none" stroke="#fff" strokeWidth="5" /> : <circle r="7" fill="#160c1f" />}</svg>;
function Floor({ r, say, win, won, miss }: { r: SwapRound; say: (t: string, bad?: boolean) => void; win: () => void; won: boolean; miss: (what: string) => void }) {
  const [now, set] = useState(r.start), [held, hold] = useState(-1);
  const touch = (i: number) => {
    if (won || now[i] === i) return;
    if (held < 0) return hold(i);
    hold(-1);
    if (held === i) return;
    const next = now.map((x, k) => (k === i ? now[held] : k === held ? now[i] : x)), found = [held, i].filter(k => next[k] === k);
    set(next);
    if (!found.length) { miss(`${next.join('')}`); return say(`Neither *${r.items[next[held]].verb}* nor *${r.items[next[i]].verb}* is happy there. Go on.`, true); }
    say(found.map(k => r.items[k].why).join(' '));
    if (next.every((x, k) => x === k)) win(); else chime('right');
  };
  return (
    <ul className="mq-swap-floor">
      {r.items.map((it, i) => { const ok = won || now[i] === i, [a, b] = it.fr.split('___'), verb = r.items[won ? i : now[i]].verb; return (
        <li key={i}><button type="button" aria-pressed={held === i} aria-disabled={ok || undefined} className={cx(ok && 'is-won', held === i && 'is-held')} onClick={() => touch(i)}><Disc ok={ok} /><span lang="fr">{typo(a)}<b key={verb}>{typo(verb)}</b>{typo(b)}</span></button></li>
      ); })}
    </ul>
  );
}
export function Swap({ data }: Given) {
  const ex = data as Play, { rounds } = ex.data as { rounds: SwapRound[] };
  const g = useRounds(ex.id, rounds.length), at = Math.min(g.at, rounds.length - 1), [told, tell] = useState<[string, boolean]>(['Touch one couple, then another.', false]);
  return (
    <GameFrame g={g} of={ex.id} title={ex.title} how={ex.how} bravo="Quel beau bal !" className="mq-swap" after={<div className="mq-swap-all">{['travailler', 'crier', 'supporter', 'quitter', 'pretendre', 'realiser', 'user', 'introduire'].map(id => <svg key={id} viewBox="0 0 120 120" aria-hidden="true"><Verb id={id} /></svg>)}</div>}>
      <Floor key={at} r={rounds[at]} won={g.won} miss={g.miss} win={() => g.win()} say={(t, bad = false) => tell([t, bad])} />
      <Tell bad={told[1]} text={told[0]} />
    </GameFrame>
  );
}
