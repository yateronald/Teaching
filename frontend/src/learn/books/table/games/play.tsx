// The two games of a chapter: at the stove, and at the table. Somebody speaks French, and there is
// one way to answer: take the right thing, say the right words, wait for the right moment, put
// something in its place, count, pay. What has been done is seen on the stove or on the table.
import { useState } from 'react';
import { useRounds } from '../../inside/rounds';
import { Rich } from '../../inside/Text';
import type { Given } from '../../inside/types';
import { say } from '../../inside/voice';
import { Lou } from '../art/crepes';
import { Coin, COINS, money } from '../art/coins';
import { TABLES } from '../art/large';
import { Pic, PICS, STAGES } from '../art/pics';
import { placeOf } from '../chapters';
import { bareOf } from '../said';
import type { GameData, Round } from '../types';
import { cx, GameFrame, Line, Say } from '../ui';

interface Seen { name: string; id: string; table: boolean; stolen?: boolean; /** Rounds that are left, for what gets eaten. */ left: number; heap?: { pic: string; n: number } | null; spots?: Round['spots']; bad: string[]; won: boolean; tap?: (i: number) => void }
/** What is on the stove or on the table, and the places that can be touched. */
function Stage({ name, id, table, stolen, left, heap, spots, bad, won, tap }: Seen) {
  const Table = TABLES[id], One = STAGES[name], [w, h] = table ? [300, 190] : [200, 184];
  return (
    <div className={cx('rc-stage', table && 'is-wide')}><div style={{ aspectRatio: `${w} / ${h}`, width: `min(100cqw, ${((100 * w) / h).toFixed(1)}cqh)` }}>
      <svg viewBox={table ? '0 0 300 190' : '-100 -92 200 184'} aria-hidden="true">
        {table ? Table && <Table state={name} left={left} won={won} /> : One && <One />}
        {heap && Array.from({ length: heap.n }, (_, i) => { const a = i * 2.4 + 0.5, q = 13.5 * Math.sqrt(i + 0.35), Item = PICS[heap.pic]; return <g key={i} transform={`translate(${((table ? 150 : 0) + Math.cos(a) * q).toFixed(1)} ${((table ? 95 : 0) + Math.sin(a) * q).toFixed(1)}) rotate(${(i * 47) % 360}) scale(.32)`}><g className="rc-drop">{Item && <Item />}</g></g>; })}
        {stolen && <Lou x={96} y={88} turn={-44} s={0.72} />}
      </svg>
      {spots?.map((s, i) => <button key={i} type="button" data-c={`s${i}`} className={cx('rc-spot', bad.includes(`s${i}`) && 'is-bad', won && s.ok && 'is-good')} style={{ left: `${s.x}%`, top: `${s.y}%` }} disabled={won || bad.includes(`s${i}`)} onClick={() => tap?.(i)} aria-label={s.name} />)}
    </div></div>
  );
}

export function Play({ data }: Given) {
  const { id, title, how, data: d } = data as { id: string; title: string; how: string; data: GameData };
  const { rounds, look, end, served, bravo } = d, table = look === 'table', chapter = id.split('-')[0];
  const g = useRounds(id, rounds.length, i => { void say(bareOf(rounds[i].say), rounds[i].say.v); setLast(''); setWait(0); setMany(0); setPurse([]); });
  const [last, setLast] = useState(''), [wait, setWait] = useState(0), [english, show] = useState(false), [many, setMany] = useState(0), [purse, setPurse] = useState<number[]>([]);
  const r = rounds[Math.min(g.at, rounds.length - 1)], { clock, count, pay, says, opts, spots } = r, sum = purse.reduce((a, b) => a + b, 0);
  const pick = (key: string, ok: boolean | undefined, why: string, word?: { fr: string; v?: Said1 }) => { if (g.won) return; setLast(why); if (ok) g.win(word); else g.miss(key); };
  const name = g.won ? r.after ?? r.stage : clock ? clock.stages[wait] : r.stage;
  const seen = { id: chapter, table, left: Math.max(0, rounds.length - g.at - (g.won ? 1 : 0)), bad: g.bad, won: g.won };
  return (
    <GameFrame g={g} title={title} how={how} cloth={placeOf(chapter)} className={table ? 'rc-seat' : 'rc-cook'} bravo={bravo} after={<><Stage {...seen} left={0} bad={[]} name={end} stolen={!table} />{served && <div className="rc-card rc-served"><Line s={served} /></div>}</>}>
      {table && <Stage {...seen} name={name} spots={spots} heap={count && !g.won ? { pic: count.pic, n: many } : null} tap={i => pick(`s${i}`, spots![i].ok, spots![i].why)} />}
      <div className="rc-order" key={g.at}>
        <p lang="fr">{r.who && <b>{r.who}</b>}<Rich text={r.say.fr} /><Say s={r.say} /></p>
        {r.want ? <><small>{r.say.en}</small><p className="rc-want"><Rich text={r.want} /></p></> : <p className={cx('rc-order-en', !last && !english && 'is-off')} aria-live="polite">{last ? <Rich text={last} /> : english ? r.say.en : <button type="button" className="rc-link" onClick={() => show(true)}>In English</button>}</p>}
      </div>
      {!table && <Stage {...seen} name={name} spots={spots} heap={count && !g.won ? { pic: count.pic, n: many } : null} tap={i => pick(`s${i}`, spots![i].ok, spots![i].why)} />}
      {opts && <div className="rc-choices">{opts.map((o, i) => <button key={o.pic} type="button" data-c={`o${i}`} disabled={g.won || g.bad.includes(`o${i}`)} className={cx(g.bad.includes(`o${i}`) && 'is-bad', g.won && o.ok && 'is-good')} onClick={() => pick(`o${i}`, o.ok, o.why)} aria-label={o.name}><Pic name={o.pic} /></button>)}</div>}
      {says && <div className="rc-answers">{says.map((o, i) => <button key={o.fr} type="button" data-c={`o${i}`} disabled={g.won || g.bad.includes(`o${i}`)} className={cx(g.bad.includes(`o${i}`) && 'is-bad', g.won && o.ok && 'is-good')} onClick={() => pick(`o${i}`, o.ok, o.ok ? `“${o.en}” ${o.why}` : o.why, o.v ? { fr: o.fr, v: o.v } : undefined)}><span lang="fr"><Rich text={o.fr} /></span></button>)}</div>}
      {clock && (
        <div className="rc-choices is-two">
          <button type="button" data-c="wait" className="rc-btn is-light" disabled={g.won} onClick={() => { const n = wait + 1; if (n > clock.right) { setLast(clock.late); g.miss('late'); setWait(0); } else { setWait(n); setLast(clock.says[n]); } }}><span lang="fr">Attendre un peu</span><small>Wait a little</small></button>
          <button type="button" data-c="turn" className="rc-btn" disabled={g.won} onClick={() => { if (wait === clock.right) pick('turn', true, clock.good); else { setLast(clock.early); g.miss(`early${wait}`); } }}><span lang="fr">{clock.act[0]}</span><small>{clock.act[1]}</small></button>
        </div>
      )}
      {count && (
        <div className="rc-count" role="group" aria-label="How many">
          <button type="button" data-c="less" onClick={() => setMany(Math.max(0, many - 1))} disabled={g.won || !many} aria-label="One less">–</button><output aria-live="polite">{many}</output><button type="button" data-c="more" onClick={() => setMany(Math.min(16, many + 1))} disabled={g.won} aria-label="One more">+</button><small>{count.unit}</small>
          <button type="button" data-c="ok" className="rc-btn" disabled={g.won || !many} onClick={() => pick(`n${many}`, many === count.n, many === count.n ? count.good : many < count.n ? count.less : count.more)}><span lang="fr">Voilà !</span></button>
        </div>
      )}
      {pay && (
        <div className="rc-pay">
          <div className="rc-purse">{pay.coins.map(c => <button key={c} type="button" data-c={`c${c}`} disabled={g.won || purse.length > 9} onClick={() => setPurse([...purse, c])} aria-label={COINS[c][1]}><Coin v={c} /></button>)}</div>
          <div className="rc-till"><output aria-live="polite">{purse.length ? purse.map((c, i) => <Coin key={i} v={c} small />) : <span>Touch a coin or a note.</span>}</output><b>{money(sum)}</b>
            <button type="button" data-c="back" className="rc-link" disabled={g.won || !purse.length} onClick={() => setPurse([])}>Take it back</button><button type="button" data-c="ok" className="rc-btn" disabled={g.won || !purse.length} onClick={() => pick(`p${sum}`, sum === pay.sum, sum === pay.sum ? pay.good : sum < pay.sum ? pay.less : pay.more)}><span lang="fr">Voilà !</span></button></div>
        </div>
      )}
      {r.want && <p className="rc-why" aria-live="polite">{last && <Rich text={last} />}</p>}
    </GameFrame>
  );
}
type Said1 = Round['say']['v'];
