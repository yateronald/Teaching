// The papers of the journey, one drawing for each kind. Every line of them can be touched:
// its English is written at the foot of the page.
import { Fragment, type ReactNode } from 'react';
import type { Given } from '../../inside/types';
import type { PaperData } from '../types';
import { Gloss, Head, Page, T, useTap } from '../ui';
import { Plane } from '../art/kit';
import { STAYS } from '../art/stays';
import { Thing } from '../art/things';
import { MEMORY } from '../art/things12';
import { Postmark } from '../games/carte';

/** `a('ref', 1)`: the second line of the part « ref ». `all('lines')`: all of them. */
interface Tools { a: (part: string, i?: number, className?: string) => ReactNode; all: (part: string, className?: string) => ReactNode[]; d: PaperData }

const Flight = ({ x, part }: { x: Tools; part: string }) => (
  <div className="vy-flight"><p>{x.a(part, 0)}{x.a(part, 1)}</p><b>{x.a(part, 2)}</b><svg viewBox="0 0 80 20" aria-hidden="true"><path d="M2 10H78" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 3" /><Plane x={40} y={9} s={0.26} turn={2} flip={part === 'back'} /></svg><b>{x.a(part, 3)}</b></div>
);
/** The other lines one can change to, by the place of the station. */
const LINES: Record<number, number[]> = { 4: [4, 7], 6: [2] };
const LOOKS: Record<string, (x: Tools) => ReactNode> = {
  confirmation: x => (
    <>
      <header>{x.a('subject')}</header>
      <div className="vy-booked"><p>{x.a('ref')}{x.a('ref', 1, 'is-code')}</p><p>{x.a('who')}{x.a('who', 1)}</p></div>
      <Flight x={x} part="out" /><Flight x={x} part="back" />
      <p className="vy-small">{x.a('local')}</p>
      <ul>{x.all('lines').map((e, i) => <li key={i}>{e}</li>)}</ul>
      <footer>{x.a('total')}{x.a('total', 1)}</footer>
    </>
  ),
  embarquement: x => (
    <>
      <div className="vy-pass">
        <header>{x.a('title')}</header>
        <div className="vy-pass-main">
          <p className="vy-pass-name">{x.a('name')}{x.a('name', 1)}</p>
          <p className="vy-pass-way">{x.a('from')}<svg viewBox="0 0 80 24" aria-hidden="true"><path d="M2 12H78" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 3" /><Plane x={40} y={11} s={0.3} turn={2} /></svg>{x.a('from', 1)}</p>
          <dl>{[0, 2, 4, 6].map(i => <div key={i}><dt>{x.a('cells', i)}</dt><dd>{x.a('cells', i + 1)}</dd></div>)}</dl>
          <p className="vy-small">{x.a('small')}</p>
        </div>
        <div className="vy-pass-stub">{[0, 2].map(i => <p key={i}>{x.a('big', i)}{x.a('big', i + 1)}</p>)}<i aria-hidden="true" /></div>
      </div>
      <div className="vy-board-sign"><h4>{x.a('sign')}</h4><div>{(['ordinateur', 'poche', 'ceinture', 'flacon'] as const).map((id, i) => <p key={id}><Thing id={id} />{x.a('sign', i + 1)}</p>)}</div></div>
    </>
  ),
  billet: x => (
    <>
      <div className="vy-coupon2">
        <p className="vy-pass-way">{x.a('way')}<svg viewBox="0 0 80 24" aria-hidden="true"><path d="M4 12H70M64 6L72 12L64 18" stroke="currentColor" strokeWidth="2.4" fill="none" /></svg>{x.a('way', 1)}</p>
        <p className="vy-coupon2-kind">{x.all('kind')}</p>
        <div><ul>{x.all('valid').map((e, i) => <li key={i}>{e}</li>)}</ul><p>{x.a('price')}{x.a('price', 1)}</p></div>
      </div>
      <div className="vy-times">
        <div className="is-head">{x.all('head')}</div>
        {['a', 'b', 'c'].map(k => <div key={k}>{x.a(k, 0, 'is-time')}{x.a(k, 1, 'is-voie')}<p>{x.a(k, 2)}{x.a(k, 3, 'is-soft')}</p></div>)}
        <p className="vy-small">{x.a('foot')}</p>
      </div>
    </>
  ),
  metro: x => (
    <>
      <div className="vy-metroline">{x.a('line')}<ol>{x.all('stops').map((e, i, l) => <li key={i} className={i === 0 || i === l.length - 1 ? 'is-end' : i === 3 ? 'is-shut' : undefined}>{e}{(LINES[i] ?? []).map(n => <i key={n} aria-label={`ligne ${n}`}>{n}</i>)}</li>)}</ol></div>
      <div className="vy-notices">{['works', 'ticket', 'hours'].map(k => <section key={k}>{x.all(k).map((e, i) => <p key={i}>{e}</p>)}</section>)}</div>
    </>
  ),
  sejours: x => (
    <>{['a', 'b', 'c'].map((k, n) => <div className="vy-stay" key={k}>{STAYS[n]}<div><h4>{x.a(k, 0)}</h4>{x.a(k, 1, 'is-price')}{x.a(k, 2, 'is-per')}<ul>{[3, 4, 5].map(i => <li key={i}>{x.a(k, i)}</li>)}</ul></div></div>)}</>
  ),
  carte: x => (
    <div className="vy-carte">
      <header>{x.a('nom', 0)}{x.a('nom', 1)}</header>
      {['entrees', 'plats', 'desserts'].map(k => <section key={k}><h4>{x.a(k, 0)}</h4>{[1, 3, 5].flatMap(i => [<span key={i}>{x.a(k, i)}</span>, <span key={i + 1}>{x.a(k, i + 1, 'is-num')}</span>])}</section>)}
      <div className="is-deal">{x.a('menu', 0)}{x.a('menu', 1)}{x.a('menu', 2)}</div>
      {x.a('notes', 0, 'is-note')}
    </div>
  ),
  etiquettes: x => (
    <>
      <div className="vy-door">{x.a('porte', 0)}{x.a('porte', 1, 'is-big')}{x.a('porte', 2)}{x.a('porte', 3)}</div>
      {['a', 'b', 'c', 'd'].map(k => <div key={k} className={`vy-label${k === 'd' ? ' is-sale' : ''}`}>{x.a(k, 0)}{x.a(k, 1, 'is-big')}{x.a(k, 2)}{x.a(k, 3)}</div>)}
    </>
  ),
  bulletin: x => (
    <>
      <header>{x.a('d')}</header>
      <div className="vy-days">{([['j0', 'soleil', '#bfe3ea'], ['j1', 'nuageux', '#cfdfe4'], ['j2', 'pluie', '#b7c6d0'], ['j3', 'soleil', '#c6e8e2']] as const).map(([k, pic, c]) => <div key={k} style={{ background: c }}>{x.a(k, 0)}<Thing id={pic} />{x.a(k, 1)}{x.a(k, 2)}</div>)}</div>
      {([['mer', 'vague'], ['mont', 'brouillard'], ['sol', 'jumelles']] as const).map(([k, pic]) => <div className="vy-warn" key={k}><Thing id={pic} />{x.a(k, 0)}{x.a(k, 1)}</div>)}
    </>
  ),
  declaration: x => (
    <div className="vy-form">
      <header>{x.a('top', 0)}{x.a('top', 1)}</header>
      <dl>
        {[['nom', 0], ['nom', 2], ['ne', 0], ['ne', 2]].map(([k, i]) => <div className="is-half" key={`${k}${i}`}>{x.a(k as string, i as number, 'is-label')}{x.a(k as string, i as number + 1, 'is-pen')}</div>)}
        {['objet', 'ou', 'des'].map(k => <div key={k}>{x.a(k, 0, 'is-label')}{x.a(k, 1, 'is-pen')}</div>)}
        <div className="vy-ticks">{[0, 1, 2].map(i => <span key={i}><i className={i === 2 ? 'is-on' : undefined} />{x.a('cas', i)}</span>)}</div>
        <div>{x.a('sig', 0, 'is-label')}{x.a('sig', 1, 'is-pen')}</div>
      </dl>
    </div>
  ),
  ordonnance: x => (
    <div className="vy-rx">
      <header><svg viewBox="-16 -16 32 32" aria-hidden="true"><path d="M-5.500 -15H5.500V-5.500H15V5.500H5.500V15H-5.500V5.500H-15V-5.500H-5.500Z" fill="var(--tone)" /></svg>{x.a('top', 0)}{x.a('top', 1)}</header>
      <p className="is-who">{x.a('who', 0)}{x.a('who', 1)}</p>
      <ol>{['a', 'b', 'c', 'd'].map((k, i) => <li key={k}><i>{i + 1}</i>{x.a(k, 0)}{x.a(k, 1)}</li>)}</ol>
      <footer>{x.a('sig', 0)}<svg viewBox="0 0 90 36" aria-hidden="true"><path d="M4 26Q16 -6 20 8T12 30Q26 14 32 20T40 24Q46 14 50 20T60 22Q66 14 72 20T88 14M2 32Q44 24 80 31" fill="none" stroke="#1c4f8f" strokeWidth="2" strokeLinecap="round" /></svg></footer>
    </div>
  ),
  invitation: x => (
    <div className="vy-invite"><div>
      {x.a('names', 0, 'is-names')}{x.a('top', 0)}{x.a('date', 0, 'is-date')}
      <dl>{['p0', 'p1', 'p2'].map(k => <div key={k}>{x.a(k, 0)}{x.a(k, 1)}</div>)}</dl>
      {x.a('lieu', 0)}{x.a('ps', 0, 'is-ps')}{x.a('rep', 0)}
    </div></div>
  ),
  postale: x => (
    <div className="vy-back">
      <div>{['d', 'a', 'b', 'c', 'e', 'f', 'g'].map(k => <Fragment key={k}>{x.a(k, 0)}</Fragment>)}</div>
      <div><i><svg viewBox="-26 -32 52 64" aria-hidden="true">{MEMORY.timbre}</svg><Postmark town="PAPEETE" date="5 AVR" /></i>{[0, 1, 2, 3, 4].map(i => <Fragment key={i}>{x.a('to', i)}</Fragment>)}</div>
    </div>
  ),
};

export function Paper({ data, arg }: Given) {
  const d = data as PaperData, t = useTap(arg);
  const a: Tools['a'] = (part, i = 0, className) => <T key={`${part}.${i}`} t={t} id={`${part}.${i}`} row={d.parts[part]?.[i]} className={className} />;
  const all: Tools['all'] = (part, className) => (d.parts[part] ?? []).map((_, i) => a(part, i, className));
  const [part, i] = t.open.split('.');
  return (
    <Page className={`vy-paper is-${d.look}`}>
      <Head fr={d.fr} en={d.en} />
      <div className="vy-doc">{LOOKS[d.look]({ a, all, d })}</div>
      <Gloss text={t.open ? d.parts[part]?.[Number(i)]?.[1] : undefined} />
    </Page>
  );
}
