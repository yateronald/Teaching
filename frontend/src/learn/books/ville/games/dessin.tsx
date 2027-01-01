// « La dictée de dessin »: one hears what to draw, takes a chalk and a shape, and puts it in its place on the board.
import { useState } from 'react';
import type { Given } from '../../inside/types';
import { useRounds } from '../../inside/rounds';
import { typo } from '../../inside/typo';
import { useDraft } from '../../store';
import type { Said } from '../types';
import { bareOf, cx, GameFrame, Hear, speak } from '../ui';
import type { Play } from '.';

const FORMS: [string, string, string][] = [['rond', 'a circle', 'M50 14C27 13 13 30 14 51C15 73 31 87 52 86C73 85 87 70 86 49C85 28 70 13 47 15'], ['carre', 'a square', 'M17 18L83 16L84 83L18 84L17 15'], ['triangle', 'a triangle', 'M50 14L88 84L12 85L52 12'], ['fleche', 'an arrow', 'M12 52Q48 46 86 51M66 30L88 51L68 73']];
const CHALK: [string, string, string][] = [['rouge', 'red', '#ff8a75'], ['bleu', 'blue', '#7cc9ff'], ['jaune', 'yellow', '#ffd95c'], ['vert', 'green', '#93dd78'], ['blanc', 'white', '#ffffff']];
const PLACES = ['on the left', 'in the middle', 'on the right'];
const Shape = ({ is, c }: { is: string; c: string }) => <svg viewBox="0 0 100 100" className="mv-ax" aria-hidden="true"><path d={FORMS.find(f => f[0] === is)![2]} className="ch" style={{ stroke: c, strokeWidth: 7 }} /></svg>;
/** `want`: what must be on the left, in the middle, on the right: « rond rouge », or nothing. */
export function Dessin({ data }: Given) {
  const ex = data as Play, { asks } = ex.data as { asks: (Said & { want: string[] })[] }, g = useRounds(ex.id, ex.total, i => speak(asks[i])), a = asks[Math.min(g.at, g.total - 1)];
  const [kept, keep] = useDraft(`${ex.id}/board`, ''), [round, drawn = ',,'] = kept.split(':'), now = +round === g.at && kept ? drawn.split(',') : ['', '', ''], [form, setForm] = useState('rond'), [chalk, setChalk] = useState('rouge'), [note, tell] = useState('');
  const board = g.won ? a.want : now, set = (l: string[]) => { keep(`${g.at}:${l.join()}`); tell(''); };
  const check = () => {
    const i = [0, 1, 2].find(k => now[k] !== a.want[k]);
    if (i === undefined) { tell(''); g.win(undefined, () => keep('')); return; }
    const [f, c] = now[i].split(' '), [wf, wc] = a.want[i].split(' ');
    tell(!now[i] ? `Something is missing ${PLACES[i]}.` : !a.want[i] ? `Nothing goes ${PLACES[i]}. Touch it to rub it out.` : f === wf ? `The shape ${PLACES[i]} is right, but not its colour.` : c === wc ? `The colour ${PLACES[i]} is right, but not the shape.` : `Not that one ${PLACES[i]}. Listen again.`);
    g.miss(now.join());
  };
  return (
    <GameFrame g={g} title={ex.title} how={ex.how} className="mv-dessin" after={<ul className="mv-colis-said">{asks.map(x => <li key={x.fr} lang="fr">{typo(bareOf(x))}<small>{typo(x.en)}</small></li>)}</ul>}>
      <Hear s={a} id={ex.id} open={g.won} />
      <div className="mv-board">{board.map((w, i) => { const [f, c] = w.split(' '), k = CHALK.find(q => q[0] === c); return <button key={i} type="button" disabled={g.won} onClick={() => set(now.map((q, j) => (j === i ? (q === `${form} ${chalk}` ? '' : `${form} ${chalk}`) : q)))} aria-label={`${PLACES[i][0].toUpperCase()}${PLACES[i].slice(1)}: ${k ? `${FORMS.find(q => q[0] === f)![1]}, ${k[1]}` : 'nothing'}`}>{k && <Shape is={f} c={k[2]} />}</button>; })}</div>
      <div className="mv-tools"><div className="mv-chalks" role="group" aria-label="Chalk">{CHALK.map(([id, en, c]) => <button key={id} type="button" aria-label={en} aria-pressed={chalk === id} onClick={() => setChalk(id)}><span style={{ background: c }} /></button>)}</div>
        <div className="mv-forms" role="group" aria-label="Shape">{FORMS.map(([id, en]) => <button key={id} type="button" className={cx(form === id && 'is-on')} aria-label={en} aria-pressed={form === id} onClick={() => setForm(id)}><Shape is={id} c={CHALK.find(q => q[0] === chalk)![2]} /></button>)}</div></div>
      <p className="mv-sum"><span className="mv-why" role="status">{g.won ? typo(a.en) : note || `${g.at + 1} of ${g.total}. Touch a drawing to rub it out.`}</span><button type="button" className="mv-btn mv-voila" lang="fr" disabled={g.won || now.every(q => !q)} onClick={check}>{typo('Voilà !')}</button></p>
    </GameFrame>
  );
}
