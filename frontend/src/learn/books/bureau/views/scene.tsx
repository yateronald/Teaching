// The pages of a chapter that are drawn: its opening, a scene of the novel, the advert under the lamp, the page to write on.
import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { Rich, Sentences } from '../../inside/Text';
import type { Chapter, Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { useDraft, useNote } from '../../store';
import { Portrait } from '../art/people';
import { PICS } from '../art/pics';
import { PLATES } from '../art/plates';
import type { AdvertData, Clause, SceneData, WriteData } from '../types';
import { cx, Fr, Page, Say } from '../ui';

/** The opening of a chapter. The front layers follow the pointer, a little. */
export function PlatePage({ chapter, line, en }: { chapter: Chapter; line: string; en: string }) {
  const page = useRef<HTMLDivElement>(null), A = PLATES[chapter.id];
  const move = (x: number, y: number) => { page.current?.style.setProperty('--px', x.toFixed(3)); page.current?.style.setProperty('--py', y.toFixed(3)); };
  return (
    <Page bleed at={page} className={`bu-plate is-${chapter.id}`}>
      <div className="bu-plate-in" onPointerMove={e => { if (e.pointerType !== 'mouse') return; const el = e.currentTarget; move(e.nativeEvent.offsetX / (el.clientWidth || 1) - 0.5, 0); }} onPointerLeave={() => move(0, 0)}>
        {A && <svg viewBox="0 0 300 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><A /></svg>}
        <h2 lang="fr">{typo(chapter.name)}</h2>
        <div className="bu-plate-line"><p lang="fr">{typo(line)}</p><p>{typo(en)}</p></div>
      </div>
    </Page>
  );
}

/** A picture, the novel, then what they say. */
export function Scene({ arg, data }: Given) {
  const d = data as SceneData, A = PICS[d.art], id = `${arg}/${d.art}${d.half ? '-2' : ''}`, [open] = useDraft(`${id}/read`, ''), [hidden, hide] = useDraft(`${id}/en`, '');
  const n = open ? Number(open.split('.')[1]) : -1;
  return (
    <Page className={cx('bu-scene', d.half !== undefined && `is-half-${d.half}`)} of={arg}>
      <div className="bu-scene-art"><svg viewBox={`${d.half ? 300 : 0} 5 300 158`} preserveAspectRatio={d.half === undefined ? 'xMidYMid slice' : d.half ? 'xMinYMid slice' : 'xMaxYMid slice'} aria-hidden="true">{A && <A />}</svg></div>
      <header>{d.fr && <h3 lang="fr">{typo(d.fr)}</h3>}<button type="button" className="bk-link bu-cover-en" onClick={() => hide(hidden ? '' : '1')}>{hidden ? 'Show the English' : 'Hide the English'}</button></header>
      {d.story.length > 0 && <div className="bu-novel"><p lang="fr"><Sentences id={`${id}/read`} at="0" rows={d.story} /></p><p className="bu-novel-en" role="status">{d.story[n] ? typo(d.story[n][1]) : 'Touch a sentence to read it in English.'}</p></div>}
      <ol className={cx('bu-script', hidden && 'is-covered')}>{d.lines.map((x, i) => <li key={i}><Portrait who={x.who} mood={x.mood ?? 'talk'} flip={x.who !== 'priya'} /><p><Fr s={x} /></p></li>)}</ol>
    </Page>
  );
}

/** The advert, in the dark; a lamp slides along its rod, and lights the line that one touches. */
export function Advert({ arg, data }: Given) {
  const d = data as AdvertData, [at, set] = useDraft(`${arg}/lamp`, ''), sheet = useRef<HTMLDivElement>(null), [y, move] = useState(0);
  const all: Clause[] = [d.title, ...d.parts.flatMap(p => p.items), d.foot], now = at === '' ? null : all[Number(at)];
  let n = 0;
  useLayoutEffect(() => {
    const el = sheet.current;
    if (!el) return;
    const middle = (x: HTMLElement) => { let top = x.offsetHeight / 2; for (let k: HTMLElement | null = x; k && k !== el; k = k.offsetParent as HTMLElement | null) top += k.offsetTop; return top; };
    const place = () => move(middle(el.querySelector<HTMLElement>('[data-on]') ?? el.querySelector<HTMLElement>('h4')!));
    place();
    const watch = new ResizeObserver(place);
    watch.observe(el);
    return () => watch.disconnect();
  }, [at]);
  const Line = (x: { fr: string }) => { const k = n++, on = at === String(k); return <button key={x.fr} type="button" lang="fr" data-on={on || undefined} aria-pressed={on} onClick={() => set(String(k))}><span>{typo(x.fr)}</span></button>; };
  return (
    <Page bleed className="bu-advert">
      <p className="bu-advert-head"><Rich text={d.head} /></p>
      <div className="bu-notice" ref={sheet}>
        <span className="bu-beam" style={{ transform: `translateY(${y}px)` }} aria-hidden="true" />
        <p className="bu-notice-big" lang="fr">On recrute</p>
        <h4>{Line(d.title)}<Say s={d.title} /></h4>
        <p className="bu-notice-place" lang="fr">{typo(d.place)}</p>
        {d.parts.map(p => <section key={p.h}><h5 lang="fr">{typo(p.h)}</h5>{p.items.map(Line)}</section>)}
        <section className="bu-notice-foot">{Line(d.foot)}</section>
        <span className="bu-rod" aria-hidden="true" />
        <svg className="bu-lamp" viewBox="0 0 60 44" style={{ transform: `translateY(${y}px)` }} aria-hidden="true"><path d="M40 17H54V27H40Z" fill="#12302a" /><path d="M48 13H58V31H48Z" fill="#9b673f" /><path d="M10 5C28 4 40 10 42 22C40 34 28 40 10 39Z" fill="#ee6a4c" /><path d="M42 22C40 34 28 40 10 39C22 36 32 30 34 22Z" fill="#c3472d" /><path d="M10 5C13 12 13 32 10 39C6 32 6 12 10 5Z" fill="#fff3c4" /></svg>
      </div>
      <p className="bu-postit" role="status">{now ? <><b><Rich text={now.en ?? ''} /></b> <span><Rich text={now.means ?? ''} /></span></> : <span>{typo(d.hint)}</span>}</p>
    </Page>
  );
}

/** The reader's own notice. The model is folded until it is asked for. */
export function Write({ arg, data }: Given) {
  const d = data as WriteData & { head: string; how: string; room: string }, [open, ask] = useNote(`open:${d.key}`);
  return (
    <Page className="bu-write" of={arg} room={`${arg}-${d.room}`}>
      <header className="bk-head"><h3 lang="fr">{typo(d.head)}</h3></header>
      <p className="bu-lead">{typo(d.how)}</p>
      <div className="bu-own bk-write">{d.lines.map((x, i) => <Own key={x.ask} id={`${d.key}/${i}`} ask={x.ask} ph={x.ph} />)}</div>
      <section className={cx('bu-model', open && 'is-open')}>
        <button type="button" className="bk-link" aria-expanded={!!open} onClick={() => ask(open ? '' : '1')}>{open ? 'Fold the model' : 'When yours is written, unfold a model'}</button>
        {open && <>{d.model.map(([fr, en]) => <p key={fr}><span lang="fr">{typo(fr)}</span><small>{typo(en)}</small></p>)}<p className="bu-tip">{typo(d.tip)}</p></>}
      </section>
    </Page>
  );
}
function Own({ id, ask, ph }: { id: string; ask: string; ph: string }): ReactNode {
  const [text, set] = useNote(id);
  return <label><b lang="fr">{typo(ask)}</b><textarea value={text} onChange={e => set(e.target.value)} placeholder={ph} rows={2} maxLength={400} lang="fr" spellCheck={false} /></label>;
}
