// « Dix mots au hasard »: ten things drawn from the whole town, others each time. The name is on one of four plates.
import { useMemo } from 'react';
import { useBook } from '../../inside/book';
import { useRounds } from '../../inside/rounds';
import type { Given } from '../../inside/types';
import { useDraft } from '../../store';
import { seeded } from '../art/axo';
import { Thing } from '../art/things-of';
import { bareWord, entriesOf, type Entry } from '../dico';
import { cx, GameFrame, Plate } from '../ui';
import type { Play } from '.';

/** What nobody can name without its picture around it, or without the thing beside it: never asked here, nor proposed. */
const BLIND = new Set('chambre salon cave entrée couloir mur sol corbeille tablier soucoupe tasse volet visage front joue lèvre menton cou épaule coude poitrine ventre main ongle poignet cuisse genou jambe mollet cheville pied talon dos nuque taille hanche fesses eau peignoir chaussure fête femme homme garçon fille gardien voisine voisin invité amie oncle tante parents père mère cousin cousine frère fils sœur étage marche rampe place piéton rue trottoir avenue carrefour impasse pont marchande marchand abricot chou concombre courgette classe cour alphabet maîtresse élève collègue chef dossier casque point ligne question réponse phrase mot faute note fichier touche chirurgienne bouquet infirmière infirmier plâtre pharmacienne peau langue gorge sang foie terrasse cliente client serveur serveuse addition quai passerelle voyageuse contrôleuse conducteur destination mer océan port wagon capitale frontière campagne parc forêt hiver printemps été automne neige ombre orage année mois week-end semaine météo match filet lumière public scène'.split(' '));
/** For a number, always the same draw; no chapter twice as long as there are others. */
function draw(all: Entry[], seed: number, total: number) {
  const r = seeded(seed * 7919 + 13), pool = all.filter(e => !e.fig && (e.w.k === 'm' || e.w.k === 'f') && !BLIND.has(bareWord(e.w.fr))), out: { e: Entry; four: Entry[] }[] = [], had = new Set<string>();
  for (let i = 0; i < total && pool.length > 8; i++) {
    let e = pool[Math.floor(r() * pool.length)];
    for (let n = 0; n < 40 && (out.some(x => x.e === e) || had.has(e.chapter)); n++) e = pool[Math.floor(r() * pool.length)];
    had.add(e.chapter); if (had.size > 9) had.clear();
    const near = pool.filter(x => x !== e && x.at === e.at && x.w.en !== e.w.en), others = near.length > 5 ? near : pool.filter(x => x.chapter === e.chapter && x !== e && x.w.en !== e.w.en), four = [e];
    for (let n = 0; n < 60 && four.length < 4; n++) { const x = others[Math.floor(r() * others.length)]; if (x && !four.includes(x)) four.push(x); }
    for (let k = four.length - 1; k > 0; k--) { const j = Math.floor(r() * (k + 1)); [four[k], four[j]] = [four[j], four[k]]; }
    out.push({ e, four });
  }
  return out;
}
export function Hasard({ data }: Given) {
  const ex = data as Play, book = useBook(), [seed, again] = useDraft(`${ex.id}/draw`, '1'), all = useMemo(() => draw(entriesOf(book), Number(seed), ex.total), [book, seed, ex.total]);
  const g = useRounds(ex.id, ex.total), x = all[Math.min(g.at, g.total - 1)], more = { ...g, playAgain: () => { again(String(Number(seed) + 1)); g.playAgain(); } };
  if (!x) return <GameFrame g={more} title={ex.title} how="This draw needs a few open chapters." className="mv-hasard">{null}</GameFrame>;
  return (
    <GameFrame g={more} title={ex.title} how={ex.how} className="mv-hasard" after={<ul className="mv-hasard-all">{all.map(({ e }) => <li key={e.w.fr}><Thing scene={e.at} id={e.w.id} pad={3} /><Plate w={e.w} /></li>)}</ul>}>
      <div className="mv-hasard-pic" data-pic={`${x.e.at}/${x.e.w.id}`}><Thing key={g.at} scene={x.e.at} id={x.e.w.id} on={g.won} pad={4} /></div>
      <div className="mv-hasard-four">{x.four.map(o => <button key={o.w.fr} type="button" data-w={`${o.at}/${o.w.id}`} disabled={g.bad.includes(o.w.id)} className={cx(g.won && o === x.e && 'is-right')} onClick={() => { if (g.won) return; if (o === x.e) g.win(o.w); else g.miss(o.w.id); }}><Plate w={o.w} /></button>)}</div>
      <p className="mv-why" role="status">{g.won ? x.e.w.en : g.bad.length ? `${x.four.find(o => o.w.id === g.bad[g.bad.length - 1])?.w.en ?? ''}: not this one.` : `${g.at + 1} of ${g.total}`}</p>
    </GameFrame>
  );
}
