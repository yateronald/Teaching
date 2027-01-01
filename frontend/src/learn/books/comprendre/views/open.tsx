// The first pages and the last page of a chapter.
import { useEffect, useRef, type ReactNode, type RefObject } from 'react';
import { useNav } from '../../inside/nav';
import { isHere } from '../../inside/rounds';
import { Rich } from '../../inside/Text';
import type { Chapter, Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { Picture, type Drawing } from '../art/kit';
import { Hand, Listener, Outside, Poles, Reader, Table, Woods } from '../art/plates/train';
import { ABOUT } from '../chapters';
import { PLATES } from '../art/plates';
import { FLAKES } from '../art/plates/facade';
import type { NewsData } from '../types';
import { cx, Page } from '../ui';

/** What goes past the window. The place is written on the layers themselves: a leaf that turns takes them as they are. */
function useJourney(box: RefObject<HTMLDivElement | null>) {
  const { reduced } = useNav();
  useEffect(() => {
    if (reduced) return;
    let id = 0, last = 0;
    const step = (now: number) => {
      id = requestAnimationFrame(step);
      if (now - last < 32 || !isHere(box)) return;
      last = now;
      box.current!.querySelectorAll<HTMLElement>('[data-speed]').forEach(el => { el.style.transform = `translateX(${(-((now / Number(el.dataset.speed)) % 1) * 50).toFixed(3)}%)`; });
    };
    id = requestAnimationFrame(step);
    return () => cancelAnimationFrame(id);
  }, [box, reduced]);
}
const Layer = ({ side, draw, wide, speed }: { side: 0 | 1; draw: Drawing; wide?: boolean; speed?: number }) => (
  <div className={wide ? 'is-wide' : undefined} data-speed={speed}><Picture box={`${side * 300} 0 ${wide ? 1200 : 300} 420`} draw={draw} wavy={!side} /></div>
);
/** One half of the carriage. */
export function Carriage({ side, children }: { side: 0 | 1; children?: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  useJourney(box);
  return (
    <div ref={box} className="eq-carriage">
      <div className="eq-carriage-in">
        <Layer side={side} draw={Outside(side)} />
        <Layer side={side} draw={Woods(side)} wide speed={150000} />
        <Layer side={side} draw={Poles(side)} wide speed={64000} />
        <Layer side={side} draw={side ? Reader : Listener} />
        <Layer side={side} draw={Table(side)} />
      </div>
      {children}
    </div>
  );
}

/** Snow, in front of a picture: two sheets of flakes, one under the other, that come down together. */
const Snow = () => <div className="eq-snow" aria-hidden="true"><svg viewBox="0 0 300 840" preserveAspectRatio="xMidYMin slice">{[0, 420].map(y => <g key={y} fill="#f7f4ec">{FLAKES.map(([x, v, r], i) => <circle key={i} cx={Number(x) % 300} cy={y + (Number(v) * 420) / 330} r={r} />)}</g>)}</svg></div>;
/** One half of the plate of a chapter. */
function Half({ id, side }: { id: string; side: 0 | 1 }) {
  const p = PLATES[id];
  return p ? <><div className="eq-half"><Picture box={`${side * 300} 0 300 420`} draw={p.draw(side)} wavy={p.wavy} /></div>{p.snow && <Snow />}</> : null;
}

export function PlatePage({ chapter, line, en }: { chapter: Chapter; line: string; en: string }) {
  return (
    <Page bleed className={`eq-plate is-${chapter.id}`}>
      {chapter.id === 'epreuves' ? <Carriage side={0} /> : <Half id={chapter.id} side={0} />}
      <header><p className="eq-plate-no" lang="fr">Chapitre {chapter.mark}</p><h2 lang="fr" className={chapter.name.length > 24 ? 'is-long' : chapter.name.length > 16 ? 'is-mid' : undefined}>{typo(chapter.name)}</h2><p lang="fr">{typo(line)}</p><p className="eq-plate-en">{typo(en)}</p></header>
    </Page>
  );
}

/** On the other side of the fold: the contents of the chapter, on something that belongs to the picture. */
export function Board({ data, arg }: Given) {
  const d = data as NewsData, { go, pageOf } = useNav();
  return (
    <Page bleed side={ABOUT[arg].side === 'eye' ? 'eye' : 'ear'} className={cx('eq-prog', `is-of-${arg}`)}>
      <Half id={arg} side={1} />
      <nav className="eq-board" aria-label="In this chapter">
        <div className="eq-board-top"><h3 lang="fr">{typo(d.head)}</h3><p className="eq-board-lead"><Rich text={d.lead} /></p></div>
        <ol>{d.items.map(x => <li key={x.to}><button type="button" onClick={() => go(x.to)}><span>{typo(x.t)}</span><i>{pageOf(x.to)}</i></button></li>)}</ol>
      </nav>
    </Page>
  );
}

/** On the other side of the fold: the newspaper is the programme of the chapter. */
export function News({ data }: Given) {
  const d = data as NewsData, { go, pageOf } = useNav();
  return (
    <Page bleed side="eye" className="eq-news">
      <Carriage side={1}>
        <div className="eq-paperboy">
          <svg viewBox="0 0 240 270" preserveAspectRatio="none" className="eq-paperboy-sheet" aria-hidden="true"><path d="M4 9Q62 1 120 7Q178 0 236 8L240 270H0Z" fill="#191b22" /><path d="M3 7Q62 -1 120 5Q178 -2 237 6L239 270H1Z" fill="#fdfbf3" stroke="#191b22" strokeWidth="1.100" vectorEffect="non-scaling-stroke" /><path d="M120 5V270" stroke="#ebe5d6" strokeWidth="1.600" /></svg>
          <nav aria-label="In this chapter">
            <p className="eq-news-name" lang="fr">Le Quotidien du candidat</p>
            <h3 lang="fr">{typo(d.head)}</h3>
            <p className="eq-news-lead"><Rich text={d.lead} /></p>
            <ol>{d.items.map(x => <li key={x.to}><button type="button" onClick={() => go(x.to)}><span>{typo(x.t)}</span><i>{pageOf(x.to)}</i></button></li>)}</ol>
          </nav>
          <Picture box="-26 0 60 120" draw={Hand} className="eq-hand" over /><Picture box="-26 0 60 120" draw={Hand} className="eq-hand is-mirror" over />
        </div>
      </Carriage>
    </Page>
  );
}
