// The first pages of a chapter: its poster, and the card of the place.
import { Rich } from '../../inside/Text';
import type { Chapter, Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { coords, Locator } from '../art/map';
import { POSTERS } from '../art/posterList';
import { PLACES } from '../chapters';
import type { StageData } from '../types';
import { Page } from '../ui';

export function PlatePage({ chapter, line, en }: { chapter: Chapter; line: string; en: string }) {
  const Art = POSTERS[chapter.id];
  return (
    <Page className="vy-plate">
      <div className="vy-plate-art"><Art /></div>
      <div className="vy-plate-text">
        <span className="vy-plate-n">{chapter.id === 'poche' ? '+' : chapter.mark}</span>
        <div><h2 lang="fr">{typo(chapter.name)}</h2><p lang="fr" className="vy-plate-line">{typo(line)}</p><p className="vy-plate-en">{typo(en)}</p></div>
      </div>
    </Page>
  );
}

/** Where one is: the map, what one pays with, what one hears there, and what the chapter teaches. */
export function Stage({ arg, data }: Given) {
  const d = data as StageData;
  return (
    <Page className="vy-stage">
      <div className="vy-stage-map"><Locator id={arg} /><p><b lang="fr">{PLACES[arg].place}</b><span>{coords(arg)}</span></p></div>
      <dl className="vy-cells">{d.cells.map(([k, v, en]) => <div key={k}><dt>{k}</dt><dd><b lang="fr">{typo(v)}</b><small>{typo(en)}</small></dd></div>)}</dl>
      <section className="vy-stage-can"><h4>What you will be able to do</h4><ul>{d.can.map(c => <li key={c}><Rich text={c} /></li>)}</ul></section>
      <section className="vy-stage-here"><h4>What you hear in this place</h4><dl>{d.here.map(([fr, en, more]) => <div key={fr}><dt lang="fr"><Rich text={fr} /></dt><dd>{typo(en)}{more && <small><Rich text={more} /></small>}</dd></div>)}</dl></section>
      <p className="vy-joseph"><span lang="fr">{typo(d.note[0])}</span><small>{typo(d.note[1])}</small></p>
    </Page>
  );
}
