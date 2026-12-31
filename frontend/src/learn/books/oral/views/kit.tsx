// The last chapters: ten words at random, the four weeks, the mock test.
import { useEffect } from 'react';
import { useNav } from '../../inside/nav';
import { Sentences } from '../../inside/Text';
import type { Given, Pair } from '../../inside/types';
import { typo } from '../../inside/typo';
import { two, useElapsed } from '../../tcf/views/shared';
import { useDraft, useNote } from '../../store';
import type { Week } from '../types';
import { lists, promptsOf, registerOf, sceneOf, scenes, themeOf, themes } from './look';
import { Recorder } from './Recorder';
import { SAY } from './top';

const any = (n: number) => Math.floor(Math.random() * n);

/** Ten words of the thirteen lists: the English first. A word that did not come goes back under the others. */
export function Ten() {
  const [run, setRun] = useDraft('ten', '');
  const [shown, show] = useDraft('ten/shown', '');
  const [known, setKnown] = useDraft('ten/known', '0');
  const cards = run.split(' ').filter(Boolean);
  const words = lists().flatMap((l, a) => l.rows.map((r, b) => ({ id: `${a}.${b}`, r })));
  const draw = () => {
    const left = words.map(w => w.id), out: string[] = [];
    while (out.length < 10 && left.length) out.push(left.splice(any(left.length), 1)[0]);
    setRun(out.join(' ')); setKnown('0'); show('');
  };
  const word = words.find(w => w.id === cards[0])?.r;
  const next = (ok: boolean) => { setRun([...cards.slice(1), ...(ok ? [] : [cards[0]])].join(' ')); if (ok) setKnown(String(Number(known) + 1)); show(''); };
  return (
    <div className="bk-write bk-draw">
      <header><p className="bk-kicker">Every day</p>{(word || known !== '0') && <small className="bk-small">{known} of 10</small>}</header>
      <h3>Ten words at random</h3>
      {word ? (
        <div className="bk-ten">
          <p className="bk-ten-en">{typo(word[1])}</p>
          {shown ? <div className="bk-said"><p lang="fr"><b>{typo(word[0])}</b></p><p lang="fr">{typo(word[2].replace(/[[\]]/g, ''))}</p></div> : <p>Say it in French, aloud.</p>}
        </div>
      ) : known !== '0' ? <p className="bk-ten-end">Ten words, all found. Use three of them today.</p> : <p>From the thirteen lists of this chapter. You read the English, you say the French. A word that does not come goes back under the others.</p>}
      <footer className="bk-scene-go">{!word ? <button type="button" className="bk-link is-next" onClick={draw}>{known === '0' ? 'Draw ten words' : 'Ten others'}</button> : shown ? <><button type="button" className="bk-link" onClick={() => next(false)}>Not yet</button><button type="button" className="bk-link is-next" onClick={() => next(true)}>I had it</button></> : <button type="button" className="bk-link is-next" onClick={() => show('1')}>Show the French</button>}</footer>
    </div>
  );
}

export function Weeks({ data }: Given) {
  const { go, pageOf } = useNav();
  const link = ([text, to]: [string, string]) => <button key={to} type="button" className="bk-link" onClick={() => go(to)}>{text} <small>p. {pageOf(to) ?? '…'}</small></button>;
  return (
    <table className="bk-plan">
      <thead><tr><th scope="col">Week</th><th scope="col" className="is-t2">Task 2</th><th scope="col" className="is-t3">Task 3</th></tr></thead>
      <tbody>{(data as Week[]).map(w => <tr key={w.n}><th scope="row">{w.n}</th><td className="is-t2">{w.t2.map(link)}</td><td className="is-t3">{w.t3.map(link)}</td></tr>)}</tbody>
    </table>
  );
}

/** Twelve minutes: about you, two minutes to prepare, the scene, the point of view. */
const TIMES = [120, 120, 210, 270];
const NAMES = ['Task 1: about you', 'Task 2: prepare', 'Task 2: the scene', 'Task 3: your opinion'];
const INKS = ['t1', 't2', 't2', 't3'];
export function Mock({ data }: Given) {
  const about = data as Pair[];
  const { go } = useNav();
  const [drawn, draw] = useNote('mock');
  const [at, setAt] = useDraft('mock/at', '');
  const [start, setStart] = useDraft('mock/start', '');
  const [keys, setKeys] = useDraft('mock/keys', '');
  const [s, which, t, q] = drawn.split(' ');
  const scene = s ? sceneOf(s) : undefined, theme = t ? themeOf(t) : undefined;
  const i = at === '' ? -1 : Number(at);
  const secs = useElapsed(start);
  const running = i >= 0 && i < TIMES.length;
  const left = running ? Math.max(0, TIMES[i] - secs) : 0;
  const over = running && !!start && secs >= TIMES[i];
  // The examiner does not wait. The next part starts at the second when this one ends, whoever says it.
  useEffect(() => { if (over) { setStart(String(Number(start) + TIMES[i] * 1000)); setAt(String(i + 1)); } });
  const begin = () => {
    const a = scenes().filter(x => x.id !== s), b = themes().filter(x => x.id !== t);
    const x = a[any(a.length)], y = b[any(b.length)];
    draw([x.id, any(x.similar.length + 1), y.id, any(y.asks.length)].join(' '));
    setKeys(''); setAt('0'); setStart(String(Date.now()));
  };
  const skip = () => { setAt(String(i + 1)); setStart(String(Date.now())); };
  const w = which === '0' ? '' : which;
  const prompt = scene ? promptsOf(scene)[Number(which)] : [];
  const more = i === 3 && secs >= 210;
  return (
    <div className={`bk-write bk-mock-oral is-${running ? INKS[i] : 'ref'}`}>
      <header><p className="bk-kicker">Épreuve blanche</p>{running && <span className={`bk-clock${left < 30 ? ' is-short' : ''}`}><b role="timer">{Math.floor(left / 60)}:{two(left % 60)}</b></span>}</header>
      <div className="bk-stage-line"><div aria-hidden="true">{TIMES.map((n, k) => <span key={k} className={`is-${INKS[k]}${k === i ? ' is-on' : ''}`} style={{ flexGrow: n }}><i style={{ width: `${k < i ? 100 : k === i ? Math.min(100, (secs / n) * 100) : 0}%` }} /></span>)}</div></div>
      {!running ? (
        <div className="bk-scene-card">
          <h3>{i < 0 ? 'Twelve minutes, as on the day' : 'It is over. Breathe.'}</h3>
          {i < 0 ? <><p>Two minutes about yourself, two to prepare a scene, three and a half to play it, four and a half to defend an opinion. The book draws the subjects, and shows each one only when its time comes.</p><p>Stand up or sit straight, speak aloud, and do not stop before the clock does. If you can, record yourself.</p></>
            : <><p>Listen to yourself, then mark yourself with the grid of this chapter.</p><p className="bk-mock-links"><button type="button" className="bk-link" onClick={() => go('day-self')}>The grid</button>{scene && <button type="button" className="bk-link" onClick={() => go(scene.id)}>The scene: <span lang="fr">{typo(scene.title[0])}</span></button>}{theme && <button type="button" className="bk-link" onClick={() => go(theme.id)}>The theme: <span lang="fr">{typo(theme.title[0])}</span></button>}</p></>}
        </div>
      ) : (
        <div className="bk-scene-card">
          <h4>{NAMES[i]}</h4>
          {i === 0 && <ol className="bk-speak-back">{about.slice(0, 1 + Math.floor(secs / 40)).map(a => <li key={a[0]}><p lang="fr">{typo(a[0])}</p><small>{typo(a[1])}</small></li>)}</ol>}
          {(i === 1 || i === 2) && scene && <>
            <p className="bk-write-prompt" lang="fr"><Sentences id="mock/en" at="0.0" rows={prompt} /></p>
            {i === 1 ? <textarea className="bk-ready-own is-tall" value={keys} onChange={e => setKeys(e.target.value)} lang="fr" spellCheck={false} aria-label="Your keywords" placeholder="Keywords, not sentences" maxLength={600} />
              : <><p><b lang="fr">{SAY[registerOf(scene, w)][0]}.</b> Ask aloud, leave a few seconds for each answer, react, go on.</p>{keys && <p className="bk-speak-own" lang="fr">{keys}</p>}</>}
          </>}
          {i === 3 && theme && <><p className="bk-draw-odd" lang="fr">{typo(theme.asks[Number(q)].ask[0])}</p>
            {more ? <div className="bk-said"><small className="bk-said-who">The examiner</small><p lang="fr">{typo(theme.back[Math.min(2, Math.floor((secs - 210) / 20))][0])}</p></div> : <p>You start at once. In a minute or two, think of your nuance. The examiner will ask more in the last minute.</p>}</>}
        </div>
      )}
      <footer className="bk-scene-go">{running ? <><button type="button" className="bk-link" onClick={() => { setAt(''); setStart(''); }}>Stop the test</button><button type="button" className="bk-link is-next" onClick={skip}>{i === 3 ? 'I have finished' : 'Go on now'}</button></> : <button type="button" className="bk-link is-next" onClick={begin} disabled={!scenes().length || !themes().length}>{i < 0 ? 'Start the test' : 'Another test'}</button>}</footer>
      <Recorder />
    </div>
  );
}
