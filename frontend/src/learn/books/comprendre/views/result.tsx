// After a mock test: 39 lanterns, the estimate on its ruler, and what to do with it all.
import { useCallback, useRef } from 'react';
import { exercisesIn, useBook } from '../../inside/book';
import { useNav } from '../../inside/nav';
import { Rich } from '../../inside/Text';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { Picture } from '../art/kit';
import { Hill } from '../art/graphs';
import { Emblem, TRAPS } from '../art/traps';
import { CHAPTERS } from '../chapters';
import type { PaperData, Trap } from '../types';
import { cx, Head, Page } from '../ui';
import { estimate, LEVELS, LIMITS, useSitting, WORTH } from '../games/sitting';
import { along, level } from './lessons';
import { useCaught } from './wood';

export const bounds = (v: number) => [Math.max(100, v - 25), Math.min(699, v + 25)];
/** The ruler, with the place of the estimate on it. */
export function Mark({ v, side, goal }: { /** No estimate yet: the ruler alone. */ v?: number; side: 'ear' | 'eye'; /** The first score of the level one aims at: a flag. */ goal?: number }) {
  const list = LIMITS[side], n = v === undefined ? 0 : level(list, v), [a, b] = bounds(v ?? 100);
  return (
    <div className="eq-ruler is-fixed" role="img" aria-label={v === undefined ? 'The ruler of the NCLC levels' : `About ${v}`}>
      {v !== undefined && <output style={{ left: `${along(v)}%`, translate: goal !== undefined && Math.abs(along(goal) - along(v)) < 16 ? (v < goal ? '-96%' : '-4%') : undefined }}>≈ {v}</output>}
      <div className="eq-ruler-in">
        <div className={`eq-scale is-${side}`}>{list.map(([from, k], i) => <span key={k} className={k === n ? 'is-on' : ''} style={{ left: `${along(from)}%`, width: `${along(list[i + 1]?.[0] ?? 699) - along(from)}%` }}><b>{k === 10 ? '10+' : k}</b></span>)}</div>
        <div className="eq-ticks" aria-hidden="true">{Array.from({ length: 60 }, (_, i) => 100 + i * 10).map(k => <i key={k} className={k % 100 === 0 ? 'is-long' : k % 50 === 0 ? 'is-half' : ''} style={{ left: `${along(k)}%` }} />)}{[100, 400, 500, 699].map(k => <small key={k} style={{ left: `${along(k)}%` }}>{k}</small>)}</div>
        {v !== undefined && <><i className="eq-around" style={{ left: `${along(a)}%`, width: `${along(b) - along(a)}%` }} aria-hidden="true" /><i className="eq-cursor" style={{ left: `${along(v)}%` }} aria-hidden="true" /></>}{goal !== undefined && <svg className={cx('eq-flag', v !== undefined && v >= goal && 'is-past')} viewBox="0 0 24 52" style={{ left: `${along(goal)}%` }} aria-hidden="true"><path d="M2 52V3" /><path d="M2 3H22L17 10L22 17H2Z" /></svg>}
      </div>
    </div>
  );
}
interface ResultData { ex: string; side: 'ear' | 'eye'; title: string; lead: string }
export function ResultPage({ data, arg }: Given) {
  const d = data as ResultData, box = useRef<HTMLDivElement>(null), s = useSitting(`${arg}-${d.ex}`, box, false), { go } = useNav(), v = estimate(s), n = level(LIMITS[d.side], v);
  return (
    <Page at={box} side={d.side} className="eq-result" state={String(s.handed)}>
      <Head fr={d.title} en={s.handed ? `${s.right} right answers out of ${s.n}. Each lantern is a question: touch it to read its correction.` : d.lead} />
      <div className="eq-lanterns eq-wide">
        <Picture box="0 0 300 200" at="none" draw={Hill(d.side)} wavy={d.side === 'ear'} />
        <ol style={{ gridTemplateColumns: 'repeat(6, 1fr)' }}>{LEVELS.map(l => { const mine = s.items.map((q, i) => [q, i] as const).filter(([q]) => q.level === l), ok = mine.filter(([, i]) => s.handed && s.ok(i)).length; return (
          <li key={l}><ul>{mine.map(([q, i]) => <li key={i}><button type="button" disabled={!s.handed} className={cx(s.handed && (s.ok(i) ? 'is-right' : 'is-wrong'))} onClick={() => { s.go(i); go(`${arg}-q-${d.ex}`); }} aria-label={`Question ${q.n}${s.handed ? (s.ok(i) ? ', right' : ', wrong') : ''}`}>{q.n}</button></li>)}</ul><b>{l}</b><small>{s.handed ? `${ok} of ${mine.length}` : `${WORTH[l]} points`}</small></li>
        ); })}</ol>
      </div>
      {s.handed ? <><Mark v={v} side={d.side} /><p className="eq-advice">{n ? <>About <b>NCLC {n === 10 ? '10 or more' : n}</b>. </> : <>Under <b>NCLC 4</b> for the moment. </>}An estimate, from our own scale: harder questions weigh more. It is not an official score.</p></>
        : <p className="eq-advice">Under each level, what one right answer is worth on our own scale: the last four weigh a little more than the first fourteen.</p>}
    </Page>
  );
}

interface NextData { ex: string; title: string; lead: string; wait: string[]; cure: Record<Trap, string>; to: Record<Trap, string>; back: { levels: string[]; chapter: string; why: string }[]; foot: string }
export function NextPage({ data, arg }: Given) {
  const d = data as NextData, box = useRef<HTMLDivElement>(null), s = useSitting(`${arg}-${d.ex}`, box, false), { go, pageOf } = useNav(), book = useBook(), only = useCallback((c: string) => c === arg, [arg]), { list } = useCaught(only), top = list.filter(x => x[1]).slice(0, 3);
  const side = (exercisesIn(book).find(e => e.ex.id === s.id)!.ex as { data?: PaperData }).data!.side;
  const weak = d.back.map(b => { const mine = s.items.map((q, i) => [q, i] as const).filter(([q]) => b.levels.includes(q.level)); return { ...b, share: mine.filter(([, i]) => s.ok(i)).length / mine.length, lost: mine.filter(([, i]) => !s.ok(i)).length }; }).filter(b => b.lost).sort((a, b) => a.share - b.share).slice(0, 2);
  return (
    <Page at={box} side={side} className="eq-after" state={String(s.handed)}>
      <Head fr={d.title} en={s.handed ? (s.empty.length ? `${s.empty.length} empty line${s.empty.length > 1 ? 's' : ''}: next time, fill them all, even by chance.` : 'Two things to look at: which traps, and which kind of document.') : d.lead} />
      {!s.handed ? <>
        <ul className="eq-seals" aria-hidden="true">{(Object.keys(TRAPS) as Trap[]).map(k => <li key={k}><Emblem trap={k} /></li>)}</ul>
        <ol className="eq-steps3">{d.wait.map(w => <li key={w}><p><Rich text={w} /></p></li>)}</ol>
        <button type="button" className="eq-btn" onClick={() => go(`${arg}-q-${d.ex}`)}>To the test</button>
      </> : <>
        {top.length ? <ol className="eq-top3">{top.map(([k, n]) => <li key={k}><Emblem trap={k} /><div><h4><span lang="fr">{typo(TRAPS[k].fr)}</span><small>{n} time{n > 1 ? 's' : ''}</small></h4><p><Rich text={d.cure[k]} /></p></div><button type="button" onClick={() => go(d.to[k])} aria-label={`${TRAPS[k].en}, page ${pageOf(d.to[k])}`}>{pageOf(d.to[k])}</button></li>)}</ol> : <p className="eq-advice">No trap has caught you. The fox takes her hat off, or would if she had one.</p>}
        {!!weak.length && <><h4 className="eq-after-h">Where to go back</h4><ul className="eq-goback">{weak.map(b => <li key={b.chapter}><button type="button" onClick={() => go(b.chapter)}><span lang="fr">{typo(CHAPTERS.find(c => c.id === b.chapter)!.name)}</span><em>{pageOf(b.chapter)}</em></button><p>{typo(b.why)}</p></li>)}</ul></>}
        <p className="eq-advice"><Rich text={d.foot} /></p>
      </>}
    </Page>
  );
}
