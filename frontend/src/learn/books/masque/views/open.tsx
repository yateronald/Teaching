// The double page that opens a chapter, and its last page.
import type { ReactNode } from 'react';
import { useBook } from '../../inside/book';
import { useNav } from '../../inside/nav';
import { stateOf } from '../../inside/results';
import { Rich } from '../../inside/Text';
import type { Chapter, Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { useKept } from '../../store';
import { DominoPic } from '../art/dominos';
import { L, Magpie, P } from '../art/kit';
import { Cut, Tag } from '../art/letters';
import { SCENES } from '../art/scenes';
import { Panorama, type Side } from '../art/stage';
import { NIGHT, ROOMS } from '../chapters';
import type { NightData } from '../types';
import { cx, Page } from '../ui';

const Stage = ({ id, side, top, children }: { id: string; side: Side; top: ReactNode; children: ReactNode }) => (
  <Page room={id} className={cx('mq-open', side ? 'is-b' : 'is-a')}>
    {SCENES[id] && <Panorama layers={SCENES[id]} side={side} />}
    <div className="mq-open-top">{top}</div><div className="mq-open-front">{children}</div>
  </Page>
);
export function PlatePage({ chapter, line, en }: { chapter: Chapter; line: string; en: string }) {
  return <Stage id={chapter.id} side={0} top={<h2 lang="fr" aria-label={chapter.name}><Cut text={chapter.name} fs={['#fff4e0', '#ffe3d2']} lift={5} /></h2>}><p lang="fr">{typo(line)}</p><small>{typo(en)}</small></Stage>;
}
export function NightPage({ data, arg }: Given) {
  const { can } = data as NightData, id = arg.replace(/-soir$/, '');
  return <Stage id={id} side={1} top={<Cut text={ROOMS[id]?.[1] ?? ''} f="#f6c964" lift={5} />}><ul aria-label="In this chapter">{can.map(t => <li key={t}><Rich text={t} /></li>)}</ul></Stage>;
}

/** Which feathers of the cover have their light. */
export function useLit() {
  const book = useBook(), answers = useKept(k => k.answers);
  return NIGHT.map(c => book.chapters.some(x => x.id === c.id) && stateOf(book, [c.id], answers).lit);
}
const TWELVE = 'LAPIEVOLEUSE';
/** The labels that the thief has dropped, one in each chapter, on their thread. */
export function Labels({ lit, here = -1 }: { lit: boolean[]; here?: number }) {
  return (
    <svg viewBox="0 0 400 144" className="mq-labels" role="img" aria-label={`${lit.filter(Boolean).length} of the 12 labels found`}>
      <path d="M-4 16Q100 42 204 26T404 14" fill="none" stroke="#d99a2b" strokeWidth="2" /><path d="M-4 82Q100 108 204 92T404 80" fill="none" stroke="#d99a2b" strokeWidth="2" />
      {Array.from({ length: 12 }, (_, i) => {
        const row = i > 5 ? 1 : 0, k = i % 6, x = 38 + k * 65, y = (row ? 66 : 0) + 27 + Math.sin(k * 1.1) * 5, on = lit[i], r = [-5, 4, -2, 6, -4, 3][k];
        return <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}><path d="M0 -6V4" stroke="#d99a2b" strokeWidth="1.600" /><path d="M-15 10L-6 0H6L15 10V46H-15Z" transform="translate(0 3)" fill="#160c1f" opacity=".5" /><path d="M-15 10L-6 0H6L15 10V46H-15Z" fill={on ? '#fff4e0' : i === here ? '#6b2f70' : '#3a2046'} /><circle cy="7" r="2.600" fill="#160c1f" />{on ? <Tag t={TWELVE[i]} x={0} y={16} h={23} f="#c2245f" /> : <Tag t={String(i + 1)} x={0} y={20} h={15} f={i === here ? '#ffc9cf' : '#8d6a99'} />}</g>;
      })}
    </svg>
  );
}
export function Done({ chapter }: { chapter: string }) {
  const book = useBook(), { go } = useNav();
  const answers = useKept(k => k.answers), found = useLit();
  const { list, done, total, lit } = stateOf(book, [chapter], answers);
  const i = book.chapters.findIndex(c => c.id === chapter), next = book.chapters[i + 1], left = total - done;
  return (
    <Page night room={chapter} className={cx('mq-done', lit && 'is-lit')}>
      <h3>{lit ? 'One label found.' : 'One label to find'}</h3>
      <p>{lit ? 'Its letter is on the thread. On the cover, one more feather has opened its eye.' : done ? `${left === 1 ? 'One exercise' : `${left} exercises`} left, and the label of this chapter shows its letter. A feather lights up on the cover too.` : `Finish the ${total} exercises: the label of this chapter shows its letter, and a feather lights up on the cover.`}</p>
      <div className="mq-done-thread"><Labels lit={found} here={i} /><svg viewBox="-62 -66 124 70" className="mq-done-pie" aria-hidden="true"><Magpie x={0} y={-2} holds={<><L d="M0 0L-3 8" s="x" w={1.6} /><P d="M-12 12L-8 7H2L6 12V30H-12Z" f="i" /></>} /></svg></div>
      <ul className="mq-done-list">{list.map(({ ex, sheet, result }) => {
        const ok = result.done === result.total;
        return <li key={ex.id}><button type="button" onClick={() => go(sheet)}><i className={ok ? 'is-won' : ''} aria-hidden="true" /><span>{typo(ex.title)}</span><small>{ok ? `${result.right}/${result.total}` : result.done ? `${result.done}/${result.total}` : 'to do'}</small></button></li>;
      })}</ul>
      {next && <button type="button" className="mq-btn" onClick={() => go(next.id)}>Next: <span lang="fr">{typo(next.name)}</span></button>}
    </Page>
  );
}
/** The mask that the reader has chosen at the door, and the note that keeps it. */
export const MASK = 'masque:mine';
export const Mine = ({ className }: { className?: string }) => { const mask = useKept(k => k.notes[MASK]); return <DominoPic id={mask || 'coeur'} className={className} />; };
