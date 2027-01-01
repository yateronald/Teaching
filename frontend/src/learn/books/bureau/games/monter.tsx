// 8. Build the lamp: Karim asks, the piece goes to its place.
import { typo } from '../../inside/typo';
import type { Given } from '../../inside/types';
import { PIECE } from '../art/c08';
import { HOUR } from '../art/hours';
import { C } from '../art/ink';
import { L, P } from '../art/kit';
import { Bust } from '../art/people';
import { Fr, Game } from '../ui';
import { Note, useTurns, type Round } from './shared';

interface Data { rounds: Round[] }
const H = HOUR.expliquer, NAME: Record<string, string> = { pied: 'le pied', tige: 'la tige', cable: 'le câble', bouton: 'l’interrupteur', douille: 'la douille', ampoule: 'l’ampoule', abat: 'l’abat-jour' };
const BENCH = ['ampoule', 'tige', 'abat', 'cable', 'pied', 'douille'];
/** The bench, and the lamp as far as it goes. 300 × 138. */
function Bench({ n, bad, on }: { n: number; bad: boolean; on: boolean }) {
  return (
    <svg viewBox="0 0 300 138" aria-hidden="true">
      <P d="M0 0H300V138H0Z" f={on ? '#fbe0a0' : '#8f3d1c'} /><P d="M0 62H300V138H0Z" f={on ? H.dado![0] : '#6b2a16'} /><P d="M10 30H112V34H10ZM10 58H112V62H10Z" f={C.woodD} />{[18, 40, 62, 84].map((x, i) => <g key={x}><path d={`M${x} 30C${x} 18 ${x + 4} 14 ${x + 8} 14S${x + 16} 18 ${x + 16} 30Z`} fill={[C.coral, C.cel1, C.lamp, C.cel][i]} opacity={on ? 1 : 0.55} /><path d={`M${x} 58C${x} 46 ${x + 4} 42 ${x + 8} 42S${x + 16} 46 ${x + 16} 58Z`} fill={[C.cel, C.lamp, C.coralL, C.deep][i]} opacity={on ? 1 : 0.55} /></g>)}
      {on && <><path d="M150 56L96 122H280L226 56Z" fill="#fff1bd" opacity=".62" /><ellipse cx="188" cy="122" rx="104" ry="12" fill="#fff4c9" opacity=".7" /></>}
      <P d="M0 120H300V138H0Z" f={on ? '#c98650' : '#8a4b2b'} /><P d="M0 130H300V138H0Z" f={C.woodD} />
      <g transform="translate(262 96) scale(-1 1)"><Bust who="karim" mood={bad ? 'stern' : on ? 'laugh' : 'talk'} /></g><P d="M214 126H300V138H214Z" f={C.woodD} />
      {n > 0 && <g className="bu-drop" transform="translate(188 112) scale(1.05)">{PIECE.pied}</g>}
      {n > 2 && <g className="bu-drop"><path d="M170 120C150 124 146 116 128 122S96 126 84 122" fill="none" stroke={C.ink} strokeWidth="3" /><P d="M74 116H86V128H74Z" f="#fff" /><P d="M68 118H74V120H68ZM68 124H74V126H68Z" f="#8b9a97" /></g>}
      {n > 1 && <g className="bu-drop" transform="translate(188 78) scale(.95)">{PIECE.tige}</g>}
      {n > 3 && <g className="bu-drop" transform="translate(188 44) scale(.8)">{PIECE.douille}</g>}
      {n > 4 && <g className="bu-drop"><g transform="translate(188 34) scale(.72)">{PIECE.ampoule}</g></g>}
      {n > 5 && <g className="bu-drop"><g transform="translate(188 36) scale(1.35)">{PIECE.abat}</g>{on && <><ellipse cx="188" cy="55" rx="40" ry="5" fill="#fff4c9" /><L d="M140 26L124 18M150 10L140 -2M236 26L252 18M226 10L236 -2" s={C.lamp} w={3} /></>}</g>}
    </svg>
  );
}
export function Monter({ data }: Given) {
  const { ex, g, r, take, mark, note } = useTurns<Data>(data, 'Karim looks at the piece, and gives it back to you.');
  return (
    <Game g={g} title={ex.title} how={ex.how} className="bu-monter" of="expliquer" bravo="Elle s’allume !" after={<div className="bu-scenery"><Bench n={6} bad={false} on /></div>}>
      <div className="bu-scenery"><Bench n={g.at + (g.won ? 1 : 0)} bad={!g.won && g.bad.length > 0} on={g.won && g.at === ex.total - 1} /></div>
      <p className="bu-ask"><Fr s={r} /></p>
      <div className="bu-pieces">{BENCH.map(k => <button key={k} type="button" data-c={k} className={mark(k)} disabled={g.won || g.bad.includes(k)} onClick={() => take(k)}><svg viewBox="-38 -38 76 76" aria-hidden="true">{PIECE[k]}</svg><span lang="fr">{typo(NAME[k])}</span></button>)}</div>
      <Note note={note} idle="Listen, then touch a piece on the bench." />
    </Game>
  );
}
