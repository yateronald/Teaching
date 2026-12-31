// A game of memory: each little word, and the word that is used to test it. Two cards are turned
// over; when they go together they stay, and the two sentences are given.
import { useEffect, useRef, useState } from 'react';
import { isHere } from '../../inside/rounds';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { say } from '../../inside/voice';
import { chime } from '../../../audio';
import { answer, useAnswers, useDraft } from '../../store';
import { mixed } from '../../inside/results';
import { BigWord, Card } from '../art/card';
import type { Said } from '../types';
import { cx, GameFrame, Held, Say, Turn } from '../ui';
import type { Play } from './ask';

interface Data { pairs: { a: string; b: string; said: Said; tried: string }[] }
export function Paires({ data }: Given) {
  const ex = data as Play<Data>, { pairs } = ex.data, page = useRef<HTMLDivElement>(null);
  const kept = useAnswers(ex.id);
  const [again, setAgain] = useDraft(`${ex.id}/again`, ''), [turns, setTurns] = useDraft(`${ex.id}/turns`, '0');
  const found = again ? again.split(',').filter(x => x && x !== '-') : pairs.map((_, k) => String(k)).filter(k => kept[k] !== undefined);
  const [open, setOpen] = useState<string[]>([]), [last, setLast] = useState(-1), [over, setOver] = useState(found.length === pairs.length);
  const order = mixed(pairs.length * 2, ex.id + (again ? 'b' : 'a')).map(n => `${n >> 1}${n % 2 ? 'b' : 'a'}`);
  useEffect(() => {
    if (open.length < 2) return;
    const t = setTimeout(() => setOpen([]), 1150);
    return () => clearTimeout(t);
  }, [open]);
  const turn = (c: string) => {
    if (open.includes(c)) return;
    const now = open.length > 1 ? [c] : [...open, c];
    setOpen(now);
    if (now.length < 2) return;
    setTurns(String(Number(turns) + 1));
    const [x, y] = now.map(q => q.slice(0, -1));
    if (x !== y) { chime('wrong'); return; }
    const all = [...found, x], end = all.length === pairs.length;
    if (kept[x] === undefined) answer(ex.id, { [x]: 'right' });
    if (again) setAgain(['-', ...all].join());
    setLast(Number(x));
    setOpen([]);
    chime(end ? 'done' : 'right');
    if (isHere(page)) void say(pairs[Number(x)].said.fr, pairs[Number(x)].said.v);
    if (end) setTimeout(() => setOver(true), 1500);
  };
  const p = pairs[last];
  return (
    <GameFrame at={page} title={ex.title} how={ex.how} over={over} right={pairs.length} done={found.length} total={pairs.length} again={() => { setOver(false); setAgain('-'); setTurns('0'); setLast(-1); setOpen([]); }} className="hm-memory" bravo="Quelle mémoire !"
      after={<><dl className="hm-pairs">{pairs.map(q => <div key={q.a}><dt lang="fr">{typo(q.a)}</dt><dd lang="fr">{typo(q.b)}</dd></div>)}</dl>{Number(turns) > 0 && <p>You found them in {turns} turns.</p>}</>}>
      <p className="hm-found" role="status">{p ? <><b lang="fr"><Held text={p.said.fr}><Say text={p.said.fr} voice={p.said.v} /></Held></b><small lang="fr">{typo(p.tried)}</small></> : <span>Sixteen cards, eight pairs. Turn over any two.</span>}</p>
      <ul className="hm-cards">{order.map(c => { const k = Number(c.slice(0, -1)), w = c.endsWith('a') ? pairs[k].a : pairs[k].b, done = found.includes(String(k)), up = done || open.includes(c); return (
        <li key={c}><button type="button" data-c={c} disabled={done} className={cx(done && 'is-done')} aria-label={up ? w : 'A card face down'} onClick={() => turn(c)}><Turn up={up} front={<Card word="" tone={c.endsWith('a') ? 'b' : 'r'}><BigWord word={w} tone={c.endsWith('a') ? 'b' : 'r'} /></Card>} /></button></li>
      ); })}</ul>
    </GameFrame>
  );
}
