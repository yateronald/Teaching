// Figures, two in a row, and what they do or say. A few have their colour from the start; the
// others take it when one listens to them.
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { useArt } from '../art';
import { useFound } from '../found';
import type { ActsData, Said, Word } from '../types';
import { cx, Page, phraseOf, speak, Spoken, voiced } from '../ui';

const Line = ({ s: l }: { s: Said }) => <p><span lang="fr"><Spoken s={l} /></span><small>{typo(l.en)}</small></p>;
export function Acts({ data, arg }: Given) {
  const { title, look, words, talks, lit = [] } = data as ActsData, found = useFound(arg), figs = useArt(arg)?.figs;
  const Figure = ({ id, on }: { id: string; on: boolean }) => { const Draw = figs?.[id]; return <svg viewBox="-6 -4 134 108" className="mv-ax mv-fig" aria-hidden="true"><g className={on ? undefined : 'w'}>{Draw && <Draw />}</g></svg>; };
  // The title is the first cell; two cells in a row.
  const title0 = title && <li className="mv-acts-head"><h3 lang="fr">{typo(title[0])}</h3><p>{typo(title[1])}</p></li>;
  if (talks) return (
    <Page><ul className="mv-acts is-talk">{title0}{talks.map(t => {
      const on = t.words.every(w => found.has(w.id));
      return <li key={t.id} className={cx(on && 'is-found')}><button type="button" onClick={() => { found.add(...t.words.map(w => w.id)); speak(t.lines[0]); }} aria-label={`Listen: ${t.lines[0].fr}`}><Figure id={t.id} on={on || lit.includes(t.id)} /></button>{t.lines.map((l, i) => <Line key={i} s={l} />)}</li>;
    })}</ul></Page>
  );
  return (
    <Page><ul className={cx('mv-acts', `is-${look}`)}>{title0}{words.map((w: Word) => {
      const ph = phraseOf(w), on = found.has(w.id);
      return <li key={w.id} className={cx(on && 'is-found')}><button type="button" onClick={() => { found.add(w.id); speak(w); }} aria-label={`Listen: ${voiced(w).fr}`}><Figure id={w.id} on={on || lit.includes(w.id)} /></button><h4><span lang="fr">{typo(w.fr)}</span> <small>{typo(w.en)}</small></h4>{ph && <Line s={ph} />}</li>;
    })}</ul></Page>
  );
}
