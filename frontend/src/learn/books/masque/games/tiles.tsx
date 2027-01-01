// Un mot, deux langues: a picture in French, a sentence in English, and the letters of the one word that fits both.
import { useState } from 'react';
import { chime } from '../../../audio';
import { useRounds } from '../../inside/rounds';
import type { Exercise, Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { Twin } from '../art/rooms/temps';
import type { TileRound } from '../types';
import { cx, GameFrame } from '../ui';
import { Tell } from './unmask';

type Play = Extract<Exercise, { kind: 'play' }>;
/** Always the same mess for the same word. */
const mix = (r: TileRound) => { const l = [...r.word, ...r.extra]; return l.map((c, i) => ({ c, i, k: (i * 7 + 3 + r.word.charCodeAt(0)) % 11 })).sort((a, b) => a.k - b.k || a.i - b.i); };
const Pic = ({ of }: { of: string }) => <svg viewBox="-34 -34 68 68" aria-hidden="true"><circle r="33" fill="#d99a2b" /><circle r="30" fill="#b5efe0" /><g transform="scale(.82)"><Twin of={of} /></g></svg>;
function Bench({ r, won, first, win, miss }: { r: TileRound; won: boolean; first?: string; win: () => void; miss: (w: string) => void }) {
  const letters = mix(r), [put, set] = useState<number[]>([]), [no, wrong] = useState(false), n = r.word.length, [a, b] = r.en.split('___');
  const slots = won ? [...r.word] : Array.from({ length: n }, (_, k) => (put[k] === undefined ? '' : letters[put[k]].c));
  const add = (i: number) => {
    if (won || put.includes(i)) return;
    const next = [...(put.length === n ? [] : put), i];
    set(next); wrong(false);
    if (next.length < n) return;
    const w = next.map(k => letters[k].c).join('');
    if (w === r.word) return win();
    chime('wrong'); miss(w); wrong(true);
  };
  return (
    <>
      <div className="mq-tiles-ask"><Pic of={r.word.toLowerCase()} /><p><span>{a}</span><b className="mq-tiles-gap">{won ? r.word.toLowerCase() : ' '}</b><span>{b}</span></p></div>
      <div className={cx('mq-tiles-slots', no && 'is-bad', won && 'is-won')} role="group" aria-label="The word">
        {slots.map((c, k) => <button key={k} type="button" disabled={!c || won} aria-label={c ? `${c}, take it back` : 'empty'} onClick={() => { set(put.filter((_, q) => q !== k)); wrong(false); }}>{c}</button>)}
      </div>
      <div className="mq-tiles-box" role="group" aria-label="The letters">
        {letters.map((l, i) => <button key={i} type="button" aria-disabled={won || put.includes(i) || undefined} className={cx((won || put.includes(i)) && 'is-used')} onClick={() => add(i)}>{l.c}</button>)}
      </div>
      <Tell bad={!won && no} text={won ? r.why : no ? 'That word does not fit both. Take a letter back, or begin again.' : first ?? 'One letter is not needed.'} />
    </>
  );
}
export function Tiles({ data }: Given) {
  const ex = data as Play, { rounds } = ex.data as { rounds: TileRound[] };
  const g = useRounds(ex.id, rounds.length), at = Math.min(g.at, rounds.length - 1);
  return (
    <GameFrame g={g} of={ex.id} title={ex.title} how={ex.how} bravo="Deux langues, un mot !" className="mq-tiles" after={<div className="mq-tiles-all">{rounds.map(x => <figure key={x.word}><Pic of={x.word.toLowerCase()} /><figcaption lang="fr">{typo(x.fr)}</figcaption></figure>)}</div>}>
      <Bench key={at} r={rounds[at]} won={g.won} first={rounds[g.at - 1]?.why} win={() => g.win({ fr: rounds[at].fr })} miss={g.miss} />
    </GameFrame>
  );
}
