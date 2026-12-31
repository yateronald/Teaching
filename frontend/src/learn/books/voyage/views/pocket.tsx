// The phrase book: a table of situations with their drawings, the phrases on pages with a
// thumb index, the emergency numbers of twelve places, and a poster that waits for a name.
import { useNav } from '../../inside/nav';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { useDraft, useKept, useNote } from '../../store';
import { Affiche, DECORS, type Decor } from '../art/pocket';
import { Thing } from '../art/things';
import { TROUBLE } from '../art/things9';
import type { PhrasesData, PocketData, Said, SosData } from '../types';
import { cx, Head, Page, saidOf, Say } from '../ui';

/** The first page: touch a situation to open it. */
export function Pocket({ data }: Given) {
  const d = data as PocketData, { go, pageOf } = useNav();
  return (
    <Page className="vy-pocket">
      <Head fr={d.fr} en={d.en} />
      <ol>{d.items.map(([sheet, pic, fr, en]) => <li key={sheet}><button type="button" onClick={() => go(sheet)}><Thing id={pic} /><b lang="fr">{typo(fr)}</b><small>{typo(en)}</small><em>{pageOf(sheet)}</em></button></li>)}</ol>
    </Page>
  );
}

export function Phrases({ data, arg }: Given) {
  const d = data as PhrasesData, { go } = useNav();
  const [hide, setHide] = useDraft(`${arg}/hide`, ''), [seen, setSeen] = useDraft(`${arg}/seen`, '');
  const open = seen.split(',');
  const row = (s: Said, id: string) => (
    <li key={id}>
      <Say text={saidOf(s)} voice={s.v} /><b lang="fr">{typo(s.fr)}</b>
      {hide && !open.includes(id) ? <button type="button" className="vy-veil" onClick={() => setSeen([...open, id].join())} aria-label={`Show the English of: ${s.fr}`}><i /></button> : <small>{typo(s.en)}</small>}
    </li>
  );
  return (
    <Page className={cx('vy-phrases', !!hide && 'is-bare')}>
      <nav className="vy-thumbs" aria-label="Situations">{d.tabs.map(([sheet, name], i) => <button key={sheet} type="button" className={sheet === arg ? 'is-here' : undefined} aria-current={sheet === arg ? 'page' : undefined} aria-label={name} title={name} onClick={() => go(sheet)}>{i + 1}</button>)}</nav>
      <header className="vy-head"><div><h3 lang="fr">{typo(d.fr)}</h3><p>{typo(d.en)}</p></div><span>{d.pics.map(id => <Thing key={id} id={id} />)}</span></header>
      <section><h4>You say</h4><ul>{d.say.map((s, i) => row(s, `s${i}`))}</ul></section>
      <section className="is-heard"><h4>You hear</h4><ul>{d.hear.map((s, i) => row(s, `h${i}`))}</ul></section>
      <div className="vy-buttons"><button type="button" className="vy-link" aria-pressed={!!hide} onClick={() => { setHide(hide ? '' : '1'); setSeen(''); }}>{hide ? 'Show the English' : 'Cover the English, and touch to check'}</button></div>
    </Page>
  );
}

/** Whom to call, and in what order to speak. */
export function Sos({ data }: Given) {
  const d = data as SosData;
  return (
    <Page className="vy-sos">
      <Head fr={d.fr} en={d.en} />
      <table>
        <thead><tr><td />{([['police', 'police'], ['ambulance', 'ambulance'], ['pompiers', 'fire']] as const).map(([id, en]) => <th key={id} scope="col"><svg viewBox="-32 -32 64 64" aria-hidden="true">{TROUBLE[id]}</svg><b lang="fr">{id}</b><small>{en}</small></th>)}</tr></thead>
        <tbody>{d.rows.map(([place, ...numbers]) => <tr key={place}><th scope="row" lang="fr">{place}</th>{numbers.map((x, i) => <td key={i}>{x}</td>)}</tr>)}</tbody>
      </table>
      <ol>{d.steps.map(s => <li key={s.fr}><span lang="fr">{typo(s.fr)}</span><small>{typo(s.en)}</small><Say text={saidOf(s)} voice={s.v} /></li>)}</ol>
      <p className="vy-small">{typo(d.note)}</p>
    </Page>
  );
}

const LANDS: Record<Decor, [string, string]> = { mer: ['la mer', 'the sea'], montagne: ['la montagne', 'the mountains'], ville: ['la ville', 'the city'], campagne: ['la campagne', 'the countryside'] };
/** The thirteenth poster: the reader writes the name on it, and chooses the land. */
export function Treizieme({ data }: Given) {
  const d = data as { fr: string; en: string; note: [string, string] };
  const [place, setPlace] = useNote('affiche:lieu'), [land, setLand] = useNote('affiche:decor'), name = useKept(k => k.name);
  const decor = (DECORS as readonly string[]).includes(land) ? land as Decor : 'mer';
  return (
    <Page className="vy-treize">
      <Head fr={d.fr} en={d.en} />
      <div className="vy-treize-art"><Affiche place={place} decor={decor} mark={(name.trim()[0] ?? '?').toLocaleUpperCase('fr')} /></div>
      <label><span>Your next place</span><input value={place} maxLength={20} onChange={e => setPlace(e.target.value)} lang="fr" spellCheck={false} autoComplete="off" placeholder="Bruges, Montréal, la Corse…" /></label>
      <div className="vy-lands" role="group" aria-label="What one sees there">{DECORS.map(k => <button key={k} type="button" aria-pressed={k === decor} onClick={() => setLand(k)}><b lang="fr">{LANDS[k][0]}</b><small>{LANDS[k][1]}</small></button>)}</div>
      <p className="vy-joseph"><span lang="fr">{typo(d.note[0])}</span><small>{typo(d.note[1])}</small></p>
    </Page>
  );
}
