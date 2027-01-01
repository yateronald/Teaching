// A figure is said, and one writes it: the keys of a ticket machine, and the ticket that comes out.
import { chime } from '../../../audio';
import { Rich } from '../../inside/Text';
import type { Exercise, Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { answer, useDraft } from '../../store';
import type { FigureData } from '../types';
import { cx, held, Listen, Page, Restart, Say, usePlayer, useSeries } from '../ui';

type Play = Extract<Exercise, { kind: 'play' }>;
/** The figures in their places: « 17 h __ ». */
const filled = (mask: string, figures: string) => { let i = 0; return mask.replace(/_/g, () => figures[i++] ?? '_'); };
export function Figures({ data }: Given) {
  const ex = data as Play, { rounds } = ex.data as FigureData, s = useSeries(ex.id, rounds.length), r = rounds[s.at], given = r ? s.given(s.at) : undefined;
  const [typed, set] = useDraft(`${ex.id}/${s.at}/typed`, ''), player = usePlayer(r?.s.v ? [{ text: r.s.fr, voice: r.s.v }] : []), room = r ? r.figures.length : 0;
  const press = (k: string) => { if (given) return; if (k === '<') set(typed.slice(0, -1)); else if (typed.length < room) set(typed + k); };
  const check = () => { if (given || typed.length < room) return; s.stay(); const ok = typed === r.figures; chime(ok ? 'right' : 'wrong'); answer(ex.id, { [s.at]: ok ? 'right' : 'help' }); };
  return (
    <Page side="ear" ex={ex.id} className="eq-figures" state={`${s.at}.${given ?? ''}`}>
      <header><p className="eq-no">Exercise <span>{s.done} of {rounds.length}</span></p><h3 lang="fr">{typo(ex.title)}</h3><p>{typo(ex.how)}</p></header>
      {r ? <>
        <Listen player={player} text={r.s.fr} open={!!given} />
        <div className="eq-machine" onKeyDown={e => { if (/^\d$/.test(e.key)) press(e.key); else if (e.key === 'Backspace') press('<'); else return; e.preventDefault(); }}>
          <output className={cx(given === 'help' && 'is-wrong')} aria-label="What you have written">{[...filled(r.mask, typed)].map((c, i) => <span key={i} className={/[\d_]/.test(c) ? 'is-figure' : ''}>{c === '_' ? '\u2013' : c}</span>)}</output>
          <div className="eq-keys">{['1', '2', '3', '4', '5', '6', '7', '8', '9', '<', '0'].map(k => <button key={k} type="button" disabled={!!given} onClick={() => press(k)} aria-label={k === '<' ? 'Rub out' : k}>{k === '<' ? '\u2190' : k}</button>)}<button type="button" className="is-ok" disabled={!!given || typed.length < room} onClick={check}>OK</button></div>
          <div className="eq-slot" aria-hidden="true" />
          {given && <div className="eq-ticket" key={s.at}><b>{filled(r.mask, r.figures)}</b><p lang="fr">{held(r.s.fr)}<Say s={r.s} /></p><small>{typo(r.s.en)}</small></div>}
        </div>
        {given && <div className="eq-verdict-row"><p><b>{given === 'right' ? 'Right.' : `It was ${filled(r.mask, r.figures)}.`}</b> <Rich text={r.why} /></p><button type="button" className="eq-btn" onClick={() => s.go(s.next < 0 ? rounds.length : s.next)}>{s.next < 0 ? 'See the result' : 'Next'}</button></div>}
      </> : <><div className="eq-machine is-end"><output>{[...`${s.right}/${rounds.length}`].map((c, i) => <span key={i} className="is-figure">{c}</span>)}</output><div className="eq-slot" aria-hidden="true" /><div className="eq-ticket"><b lang="fr">Bon voyage !</b><p lang="fr">Ce billet n’est ni échangé ni remboursé.</p><small>This ticket cannot be exchanged or refunded.</small></div></div><Restart id={ex.id} s={s} /></>}
    </Page>
  );
}
