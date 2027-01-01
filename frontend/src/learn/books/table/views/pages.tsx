// The drawn pages of a chapter: the ingredients, whole and part, the call, the pictures with their
// words, the recipe, the customs.
import { useState } from 'react';
import { useBook } from '../../inside/book';
import { useNav } from '../../inside/nav';
import { stateOf } from '../../inside/results';
import { Rich } from '../../inside/Text';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { useKept } from '../../store';
import { SCENES, TALKS } from '../art/large';
import { Pic } from '../art/pics';
import { Crayons } from '../art/crayons';
import { placeOf } from '../chapters';
import type { CustomData, LayData, PartData, PicsData, RecipeData, SaidData, SceneData, StockData, TalkData, TornData } from '../types';
import { Cloth, cx, Edge, Head, Line, Page, Say, Spoken } from '../ui';

/** `arg` begins with the name of the chapter. */
const clothOf = (arg: string) => placeOf(arg.split('-')[0]);

/** The strip of cloth along the pages of the common engine. */
export const EdgeView = ({ arg }: Given) => <Edge n={clothOf(arg)} />;

/** What lies on the page of an exercise. It is not only an ornament: with each answer, one more thing is eaten, cooked or ticked. */
export function Lay({ data, arg }: Given) {
  const { kind, items, ex } = data as LayData, book = useBook(), answers = useKept(k => k.answers), n = clothOf(arg);
  const one = stateOf(book, [arg], answers).list.find(e => e.ex.id === ex)?.result, part = one && one.total ? one.done / one.total : 0, count = Math.floor(part * items.length + 1e-6);
  return (
    <div className={`rc-lay is-${kind}`} aria-hidden="true">
      {kind !== 'corner' && <div className="rc-lay-cloth"><Cloth n={n} w={kind === 'side' ? 70 : 300} h={kind === 'band' || kind === 'foot' ? 110 : 420} s={kind === 'desk' ? 1 : 0.8} /></div>}
      {items.map((it, i) => { const [a, b] = it.split('>'); return <div key={i} className={cx('rc-lay-one', b && i < count && 'is-after')}><Pic name={b && i < count ? b : a} /></div>; })}
    </div>
  );
}

/** What is needed, for the number of guests that is set. */
export function Stock({ data, arg }: Given) {
  const { fr, en, steps, items, foot } = data as StockData, [at, set] = useState(1), now = steps[at], { reduced } = useNav();
  return (
    <Page bare cloth={clothOf(arg)} className={cx("rc-stock", items.length > 6 && "is-many", items.length < 5 && "is-few")}>
      <div className="rc-card rc-stock-top">
        <h3 lang="fr">{typo(fr)}</h3><p>{en}</p>
        <div className="rc-guests" role="group" aria-label="How many guests">
          <button type="button" onClick={() => set(at - 1)} disabled={!at} aria-label="Fewer guests">–</button>
          <p aria-live="polite"><b lang="fr">{typo(now.who.fr)}<Say s={now.who} label={`Listen to the list, ${now.who.fr}`} /></b><small>{now.who.en}</small></p>
          <button type="button" onClick={() => set(at + 1)} disabled={at === steps.length - 1} aria-label="More guests">+</button>
        </div>
      </div>
      <ul className="rc-stock-list">{items.map(({ pic, amounts }) => <li key={pic}><Pic name={pic} box={34} /><div className="rc-tag" key={reduced ? 0 : at}><b lang="fr"><Rich text={amounts[at].fr} /></b><small>{amounts[at].en}</small></div></li>)}</ul>
      {foot && <p className="rc-card rc-stock-foot"><Rich text={foot} /></p>}
    </Page>
  );
}

/** A whole thing on the left, some of it on the right. */
export const Parts = ({ data }: Given) => (
  <div className="rc-parts">{(data as PartData).rows.map(({ pic, whole, some }) => {
    const [a, b] = pic.split('|');
    return <div key={pic}><figure><Pic name={a} /><figcaption><span lang="fr"><Rich text={whole.fr} /></span><small>{whole.en}</small></figcaption></figure><figure><Pic name={b} /><figcaption><span lang="fr"><Rich text={some.fr} /></span><small>{some.en}</small></figcaption></figure><Say s={{ ...some, say: some.say ?? some.fr }} /></div>;
  })}</div>
);

/** A conversation. The picture takes all the room that the words leave. */
export function Talk({ data, arg }: Given) {
  const { fr, en, look, where, lines } = data as TalkData, id = arg.split('-')[0], n = clothOf(arg), Art = TALKS[id], names = [...new Set(lines.map(l => l.who))];
  const art = <svg key="art" className="rc-talk-art" viewBox="0 0 300 200" preserveAspectRatio="xMidYMin slice" role="img" aria-label={where}><g className="rc-talk-in">{Art && <Art />}</g></svg>;
  const words = <div key="words" className="rc-lines">{lines.map((l, i) => <div key={i} className={`is-p${names.indexOf(l.who)}`}>{l.day && <h4 lang="fr">{typo(l.day)}</h4>}{look !== 'letter' && <b lang="fr">{l.who}</b>}<Line s={l} /></div>)}</div>;
  return (
    <Page cloth={n} bare={look === 'letter'} className={cx('rc-talk', look && `is-${look}`)}>
      {look === 'letter' ? <>{art}<div className="rc-letter"><Head fr={fr} en={en} text />{words}</div></> : <>{look !== 'low' && art}<Head fr={fr} en={en} text />{words}{look === 'low' && art}</>}
    </Page>
  );
}

/** One picture over two pages, with its words on it. A label near the edge leans towards the middle, and stays on the page when a telephone cuts the sides of the picture. */
export function Scene({ data, arg }: Given) {
  const { side, fr, en, low, items } = data as SceneData, Art = SCENES[arg.split('-')[0]];
  return (
    <div className={cx('rc-sheet', 'rc-scene', low && 'is-low')}>
      <div className="rc-scene-pic"><div>
        <svg viewBox={`${side * 300} 0 300 420`} aria-hidden="true">{Art && <Art side={side} />}</svg>
        <ul>{items.map(s => <li key={s.fr} style={{ left: `clamp(50% - 50cqw + 1em, ${s.x}%, 50% + 50cqw - 1em)`, top: `${s.y}%`, translate: `${-Math.min(100, Math.max(0, 50 + (s.x - 50) * 1.35)).toFixed(0)}% -50%` }}><b lang="fr"><Rich text={s.fr} /><Say s={s} /></b><small>{s.en}</small></li>)}</ul>
      </div></div>
      <div className="rc-card rc-scene-card">{fr && <h3 lang="fr">{typo(fr)}</h3>}<p><Rich text={en} /></p></div>
    </div>
  );
}

/** Pictures and their words. */
export function Pics({ data, arg }: Given) {
  const { fr, en, items, foot, cols = 3 } = data as PicsData, n = clothOf(arg);
  return (
    <Page cloth={n} className="rc-pics">
      <Head fr={fr} en={en} />
      <ul className={`is-${cols}`}>{items.map(s => <li key={s.pic}><Pic name={s.pic} cloth={n} /><Line s={s} /></li>)}</ul>
      {foot && <p className="rc-foot"><Rich text={foot} /></p>}
    </Page>
  );
}

/** The recipe, step by step. */
export function Recipe({ data, arg }: Given) {
  const { fr, en, steps, from, time, tip } = data as RecipeData, n = clothOf(arg);
  return (
    <Page cloth={n} className="rc-recipe">
      {fr && <Head fr={fr} en={en} />}
      {time && <dl className="rc-recipe-time">{time.map(([a, b]) => <div key={a}><dt lang="fr">{typo(a)}</dt><dd lang="fr">{typo(b)}</dd></div>)}</dl>}
      <ol start={from}>{steps.map((s, i) => <li key={s.pic}><Pic name={s.pic} cloth={n} /><b aria-hidden="true">{from + i}</b><Line s={s} /></li>)}</ol>
      {tip && <p className="rc-hand"><span lang="fr">{typo(tip.fr)}<Say s={tip} /></span><small>{typo(tip.en)}</small></p>}
    </Page>
  );
}

/** What one says at the table, by occasion. */
export function Phrases({ data, arg }: Given) {
  const { fr, en, groups, foot } = data as SaidData, n = clothOf(arg);
  return (
    <Page cloth={n} className="rc-phrases">
      <Head fr={fr} en={en} />
      <ul>{groups.map(({ pic, title, lines }) => <li key={title}><Pic name={pic} cloth={n} /><div><h4>{title}</h4>{lines.map(s => <Line key={s.fr} s={s} />)}</div></li>)}</ul>
      {foot && <p className="rc-foot"><Rich text={foot} /></p>}
    </Page>
  );
}

/** What people do there, and why. */
export function Custom({ data, arg }: Given) {
  const { fr, en, items, text, foot } = data as CustomData, n = clothOf(arg);
  return (
    <Page cloth={n} className="rc-custom">
      <Head fr={fr} en={en} />
      <p className="rc-custom-text"><Rich text={text} /></p>
      <ul>{items.map(s => <li key={s.pic}><Pic name={s.pic} cloth={n} /><div><h4 lang="fr"><Spoken s={s.name} /></h4><p><Rich text={s.en} /></p></div></li>)}</ul>
      {foot && <p className="rc-hand"><span lang="fr">{typo(foot.fr)}<Say s={foot} /></span><small>{typo(foot.en)}</small></p>}
    </Page>
  );
}

/** What a child wrote, and what somebody corrected in red. */
const Mended = ({ text }: { text: string }) => <>{text.split(/(\{[^}]*\})/).map((t, i) => { const m = /^\{(.*)>(.*)\}$/.exec(t); return m ? <span key={i} className="rc-mend"><s>{m[1]}</s> <ins>{m[2]}</ins></span> : <span key={i}>{typo(t)}</span>; })}</>;
/** The page that was torn out of the notebook, on the table. */
export function Torn({ data, arg }: Given) {
  const { fr, en, by, say, lines, note } = data as TornData;
  return (
    <Page bare cloth={clothOf(arg)} className="rc-torn">
      <p className="rc-card rc-torn-top">{en}</p>
      <div className="rc-torn-leaf">
        <Crayons />
        <h3 lang="fr">{typo(fr)}<Say s={say} /></h3><p className="rc-torn-by"><span lang="fr">{typo(by.fr)}</span><small>{by.en}</small></p>
        <ol>{lines.map(([a, b]) => <li key={a}><span lang="fr"><Mended text={a} /></span><small>{b}</small></li>)}</ol>
        <p className="rc-torn-note"><span lang="fr">{typo(note.fr)}</span><small>{note.en}</small></p>
      </div>
    </Page>
  );
}
