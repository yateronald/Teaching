// The first two pages of a chapter: the road through the windscreen, and the briefing.
import { useNav } from '../../inside/nav';
import { Rich } from '../../inside/Text';
import type { Chapter, Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { Opening } from '../art/plateList';
import { ROAD } from '../chapters';
import type { BriefData } from '../types';
import { Page } from '../ui';
import { Skids } from './blocks';

const two = (x: number) => String(x).padStart(2, '0');
/** The clock of the dashboard. */
function Clock({ h, m }: { h: number; m: number }) {
  return (
    <svg viewBox="-50 -50 100 100" className="cg-clock" aria-hidden="true">
      <circle r="48" fill="#17191d" stroke="#8a8e96" strokeWidth="4" />
      {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M-${i % 3 ? 1.3 : 2.2} -41H${i % 3 ? 1.3 : 2.2}V-${i % 3 ? 35 : 31}H-${i % 3 ? 1.3 : 2.2}Z`} transform={`rotate(${i * 30})`} fill="#fff" />)}
      <path d="M-3.200 6L-2 -22H2L3.200 6Z" transform={`rotate(${(h % 12) * 30 + m / 2})`} fill="#fff" /><path d="M-2.400 8L-1.400 -33H1.400L2.400 8Z" transform={`rotate(${m * 6})`} fill="#ffc400" /><circle r="5" fill="#fff" />
    </svg>
  );
}
export function PlatePage({ chapter, line, en }: { chapter: Chapter; line: string; en: string }) {
  const { hour: [h, m], km } = ROAD[chapter.id], exam = chapter.id === 'examen';
  return (
    <Page bleed className="cg-plate">
      <div className="cg-plate-art"><Opening id={chapter.id} /></div>
      <header className="cg-gantry"><p>{exam ? <span lang="fr">Arrivée</span> : <><span lang="fr">Point</span> {chapter.mark}</>}</p><h2 lang="fr">{typo(chapter.name)}</h2></header>
      <div className="cg-dash">
        <Clock h={h} m={m} />
        <div><p lang="fr">{typo(line)}</p><p>{typo(en)}</p></div>
        <p className="cg-odo" aria-label={`${two(h)}:${two(m)}, ${km} kilometres`}><span aria-hidden="true">{String(km).padStart(3, '0').split('').map((c, i) => <i key={i}>{c}</i>)}</span><small aria-hidden="true">km</small></p>
      </div>
    </Page>
  );
}

/** Where it skids, and the way through the chapter. */
export function Brief({ arg, data }: Given) {
  const d = data as BriefData, { go, pageOf } = useNav();
  return (
    <Page className="cg-brief">
      <p className="cg-story"><b>{d.time}</b> <Rich text={d.text} /></p>
      <section><h3 lang="fr">Ça dérape</h3><p className="cg-under">It skids: four mistakes that everybody makes</p><div className="cg-skids">{d.skids.map((_, i) => <Skids key={i} data={{ rows: d.skids }} arg={arg} part={i} />)}</div></section>
      <nav aria-label="In this chapter"><h3 lang="fr">Itinéraire</h3><ol>{d.stops.map(([no, name, sheet]) => <li key={sheet}><button type="button" onClick={() => go(sheet)}><i>{no}</i><span><Rich text={name} /></span><em>{pageOf(sheet)}</em></button></li>)}</ol></nav>
    </Page>
  );
}
