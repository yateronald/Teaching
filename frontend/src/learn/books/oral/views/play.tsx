// A scene of Task 2: two minutes to prepare it, then three and a half to play it.
import { useNav } from '../../inside/nav';
import { Rich, Sentences } from '../../inside/Text';
import type { Given, Pair } from '../../inside/types';
import { typo } from '../../inside/typo';
import { Clock, PromptEnglish, Tabs } from '../../tcf/views/shared';
import { useDraft, useNote } from '../../store';
import type { Ask, PlayWords, Scene } from '../types';
import { promptsOf, registerOf, sceneOf } from './look';
import { Recorder } from './Recorder';
import { SAY } from './top';

/** How many questions to choose. */
const ENOUGH = 8;
const questionsOf = (s: Scene): Ask[] => [...s.asks, ...s.subj];
const numbers = (text: string) => text.split(' ').filter(Boolean).map(Number);

/** What the reader has decided for a scene, on its two pages. */
function useScene(id: string) {
  const [which, setWhich] = useNote(`which:${id}`);
  const [picked, pick] = useNote(`pick:${id}`);
  const [alone, setAlone] = useNote(`alone:${id}`);
  // Only the first prompt has its questions ready.
  return { which, setWhich, picked: numbers(picked), pick: (v: number[]) => pick([...v].sort((a, b) => a - b).join(' ')), alone: !!which || !!alone, setAlone };
}
const BLOCKS = ['The general side', 'The practical side', 'The conditions'];
function Keywords({ id, read }: { id: string; read?: true }) {
  const notes = [useNote(`keys:${id}:0`), useNote(`keys:${id}:1`), useNote(`keys:${id}:2`)];
  if (read) return notes.some(([v]) => v.trim()) ? <dl className="bk-keys is-read">{BLOCKS.map((b, i) => <div key={b}><dt>{b}</dt><dd lang="fr">{notes[i][0] || '–'}</dd></div>)}</dl> : <p className="bk-small">You have written no keywords. They are on the page on the left.</p>;
  return <div className="bk-keys">{BLOCKS.map((b, i) => <label key={b}><span>{b}</span><textarea rows={2} value={notes[i][0]} onChange={e => notes[i][1](e.target.value)} lang="fr" spellCheck={false} autoCapitalize="none" maxLength={160} placeholder={['quoi, où, qui…', 'quand, comment…', 'prix, délais, papiers…'][i]} /></label>)}</div>;
}

export function Prepare({ arg }: Given) {
  const s = sceneOf(arg)!;
  const { go } = useNav();
  const { which, setWhich, picked, pick, alone, setAlone } = useScene(arg);
  const [start, setStart] = useDraft(`prepare/${arg}`, '');
  const prompt = promptsOf(s)[Number(which) || 0];
  const toggle = (i: number) => pick(picked.includes(i) ? picked.filter(x => x !== i) : [...picked, i]);
  const list = questionsOf(s);
  /** The first ones, two in the middle, one in the subjunctive: a scene that holds. */
  const forMe = () => pick([0, 1, 2, 4, 6, 8, 11, 12]);
  return (
    <div className="bk-write bk-ready">
      <header><p className="bk-kicker">Prepare the scene</p><Clock minutes={2} short={30} start={start} set={setStart} /></header>
      <select value={which} onChange={e => setWhich(e.target.value)} aria-label="Which prompt?" lang="fr">
        <option value="">{typo(s.title[0])}</option>
        {promptsOf(s).slice(1).map(([p], i) => <option key={p[0]} value={String(i + 1)}>{typo(p[0])}</option>)}
      </select>
      <p className="bk-write-prompt" lang="fr"><Sentences id={`prepare-en/${arg}`} at="0.0" rows={prompt} /></p>
      <PromptEnglish id={`prepare-en/${arg}`} rows={prompt} />
      <p className="bk-ready-who"><b lang="fr">{SAY[registerOf(s, which)][0]}.</b> {which ? 'No list for this prompt: find your own questions, as on the day.' : <>The examiner is {s.who[1]}.</>}</p>
      {!which && <Tabs name="How" options={[['', 'With the questions'], ['1', 'With my notes only']]} at={alone ? '1' : ''} set={setAlone} />}
      {alone ? (
        <div className="bk-ready-alone"><Keywords id={arg} /><p className="bk-small">Keywords, not sentences. And three questions in reserve.</p></div>
      ) : (
        <>
          <ul className="bk-ready-list">{list.map((a, i) => (
            <li key={i}><button type="button" role="checkbox" aria-checked={picked.includes(i)} onClick={() => toggle(i)} lang="fr"><Rich text={a.ask[0]} /></button></li>
          ))}</ul>
          <footer>
            <p className={`bk-write-count${picked.length >= ENOUGH ? ' is-good' : ''}`}><b>{picked.length}</b> chosen, for {ENOUGH} or more</p>
            <button type="button" className="bk-link" onClick={picked.length ? () => pick([]) : forMe}>{picked.length ? 'Start again' : 'Choose for me'}</button>
          </footer>
        </>
      )}
      <button type="button" className="bk-link bk-ready-go" onClick={() => go(`${arg}-play`)}>Play the scene</button>
    </div>
  );
}

export function Said({ pair, sub }: { pair: Pair; sub?: string }) {
  return <div className="bk-said">{sub && <small className="bk-said-who">{sub}</small>}<p lang="fr"><Rich text={pair[0]} /></p><small><Rich text={pair[1]} /></small></div>;
}
const whole = (rows: Pair[]): Pair => [rows.map(r => r[0]).join(' '), rows.map(r => r[1]).join(' ')];

/** Points to tick after having spoken. */
export function AfterCheck({ id, rows }: { id: string; rows: Pair[] }) {
  const [ticks, tick] = useDraft(`after/${id}`, '');
  const on = numbers(ticks);
  return (
    <div className="bk-checks"><ul>{rows.map(([fr, en], i) => (
      <li key={fr}><button type="button" role="checkbox" aria-checked={on.includes(i)} onClick={() => tick((on.includes(i) ? on.filter(x => x !== i) : [...on, i]).join(' '))}><span lang="fr">{typo(fr)}</span><small>{typo(en)}</small></button></li>
    ))}</ul></div>
  );
}

export function Play({ arg, data }: Given) {
  const s = sceneOf(arg)!;
  const { react, reserve, check } = data as PlayWords;
  const { go } = useNav();
  const { which, picked, alone } = useScene(arg);
  const [start, setStart] = useDraft(`play/${arg}`, '');
  const [at, setAt] = useDraft(`step/${arg}`, '0');
  const [shown, show] = useDraft(`shown/${arg}`, '');
  const [asked, setAsked] = useDraft(`asked/${arg}`, '0');
  const [, setPlayed] = useNote(`played:${arg}`);
  const list = questionsOf(s);
  const mine = alone ? [] : picked.length ? picked : [0, 1, 2, 4, 6, 8, 11, 12];
  const last = alone ? 2 : mine.length + 1;
  const step = Math.min(Number(at), last + 1);
  const move = (to: number) => { if (to === 1 && !start) setStart(String(Date.now())); if (to > last) setPlayed('1'); show(''); setAt(String(to)); };
  const again = () => { setStart(''); setAsked('0'); move(0); };
  const q = !alone && step > 0 && step < last ? list[mine[step - 1]] : null;
  const reg = registerOf(s, which);
  const says = react[step % react.length];
  return (
    <div className="bk-write bk-play">
      <header><p className="bk-kicker">Play the scene</p><Clock minutes={3.5} short={30} start={start} set={setStart} /></header>
      <div className="bk-scene-line" aria-hidden="true">{Array.from({ length: last + 1 }, (_, i) => <i key={i} className={i < step ? 'is-past' : i === step ? 'is-on' : ''} />)}</div>
      <div className="bk-scene-card">
        {step === 0 && <>
          <h4>Open the scene</h4>
          <p>Greet, say who you are, give your situation in one sentence, ask for permission. The examiner is waiting: <b lang="fr">{SAY[reg][0].toLowerCase()}</b>.</p>
          {shown && <Said pair={whole(s.opening)} sub={which ? 'The opening of the model, for its own prompt' : undefined} />}
        </>}
        {q && <>
          <h4>Question {step} of {mine.length}</h4>
          <p className="bk-scene-hint">{typo(q.ask[1].replace(/\*\*/g, ''))}</p>
          {shown ? <><Said pair={q.ask} sub="You" /><Said pair={q.says} sub="The examiner" /><p className="bk-small">React before you go on: <i lang="fr">{typo(says[0])}</i></p></> : <p>Ask it aloud, in French.</p>}
        </>}
        {alone && step === 1 && <>
          <h4>Your questions</h4>
          <Keywords id={arg} read />
          <p>Ask aloud, imagine the answer, react, go on. One touch for each question.</p>
          <p className="bk-scene-count"><button type="button" onClick={() => setAsked(String(Number(asked) + 1))} aria-label="One more question asked">{asked}</button><span>{Number(asked) < 10 ? 'Aim for 10 to 15.' : Number(asked) < 16 ? 'Ten or more: that is a strong candidate.' : 'Leave time for the answers too.'}</span></p>
          {shown && reserve.map(r => <Said key={r[0]} pair={r} />)}
        </>}
        {step === last && <>
          <h4>Close the scene</h4>
          <p>Sum up, thank, say goodbye, still with <i lang="fr">{reg}</i>.</p>
          {shown && <Said pair={whole(s.close)} sub={which ? 'The closing of the model, for its own prompt' : undefined} />}
        </>}
        {step > last && <>
          <h4>How was it?</h4>
          <AfterCheck id={arg} rows={check} />
          <p><button type="button" className="bk-link" onClick={again}>Play it again</button> <button type="button" className="bk-link" onClick={() => go('scenes-draw')}>Another scene, at random</button></p>
        </>}
      </div>
      {step <= last && (
        <footer className="bk-scene-go">
          <button type="button" className="bk-link" onClick={() => show(shown ? '' : '1')}>{shown ? 'Hide it' : q ? 'I have said it: show me' : alone && step === 1 ? 'I am stuck' : 'Show the model'}</button>
          <button type="button" className="bk-link is-next" onClick={() => move(step + 1)}>{step === 0 ? 'The first question' : step === last ? 'Finish' : step === last - 1 ? 'Close the scene' : 'Next question'}</button>
        </footer>
      )}
      <Recorder />
    </div>
  );
}
