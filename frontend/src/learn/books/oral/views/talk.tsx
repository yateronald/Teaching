// A theme of Task 3: the page where one makes a plan, then the page where one
// speaks. And the pages that draw a subject.
import { useNav } from '../../inside/nav';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { Clock, Tabs, useElapsed } from '../../tcf/views/shared';
import { useDraft, useNote } from '../../store';
import type { ChoiceRow, DrawWords, Idea, SpeakWords, Stage } from '../types';
import { Icon } from '../art/Icons';
import { promptsOf, registerOf, sceneOf, scenes, STRUCTURE_PAGE, themeOf, themes } from './look';
import { AfterCheck } from './play';
import { Recorder } from './Recorder';
import { SAY } from './top';

const list = (s: string | undefined) => (s ?? '').split(' ').filter(Boolean).map(Number);
/** The plan of a theme, kept as question|structure|arguments|words. */
function usePlan(id: string) {
  const t = themeOf(id)!;
  const [kept, keep] = useNote(`plan:${id}`);
  const [own, setOwn] = useNote(`own:${id}`);
  const [q, s, ideas, words] = kept.split('|');
  const plan = { q: Number(q) || 0, s: s || t.asks[Number(q) || 0].best, ideas: list(ideas), words: list(words) };
  const change = (next: Partial<typeof plan>) => { const p = { ...plan, ...next }; keep([p.q, p.s, p.ideas.join(' '), p.words.join(' ')].join('|')); };
  return { t, plan, change, own, setOwn, made: !!ideas };
}
const HEADS: [Idea['side'], string][] = [['+', 'For'], ['-', 'Against'], ['~', 'Nuance']];

export function PlanPage({ arg, data }: Given) {
  const { t, plan, change, own, setOwn } = usePlan(arg);
  const { go, pageOf } = useNav();
  const row = (data as ChoiceRow[]).find(r => r.id === plan.s)!;
  const best = t.asks[plan.q].best;
  // Two arguments and one nuance: one more takes the place of the oldest.
  const take = (i: number) => {
    if (plan.ideas.includes(i)) return change({ ideas: plan.ideas.filter(x => x !== i) });
    const nuance = (x: number) => t.ideas[x].side === '~';
    const same = plan.ideas.filter(x => nuance(x) === nuance(i)), others = plan.ideas.filter(x => nuance(x) !== nuance(i));
    change({ ideas: [...others, ...same.slice(nuance(i) ? 1 : -1), i] });
  };
  const word = (i: number) => change({ words: plan.words.includes(i) ? plan.words.filter(x => x !== i) : [...plan.words, i] });
  return (
    <div className="bk-write bk-ready is-plan">
      <header><p className="bk-kicker">Make your plan</p><small className="bk-small">On the day, you start at once.</small></header>
      <select value={String(plan.q)} onChange={e => { const q = Number(e.target.value); change({ q, s: t.asks[q].best }); }} aria-label="Which question?" lang="fr">{t.asks.map((a, i) => <option key={i} value={String(i)}>{typo(a.ask[0])}</option>)}</select>
      <p className="bk-small">{typo(t.asks[plan.q].ask[1])}</p>
      <div className="bk-ready-scroll">
        <h4>A structure</h4>
        <Tabs name="Structure" options={(data as ChoiceRow[]).map(r => [r.id, r.id])} at={plan.s} set={s => change({ s })} />
        <p className="bk-small"><b lang="fr">{typo(row.name[0])}</b>{plan.s === best ? ', the one that suits this question' : ''}. <button type="button" className="bk-link is-inline" onClick={() => go(STRUCTURE_PAGE[plan.s])}>See it, p. {pageOf(STRUCTURE_PAGE[plan.s]) ?? '…'}</button></p>
        <h4>Two arguments and one nuance</h4>
        <ul className="bk-ready-list is-two">{t.ideas.map((x, i) => (
          <li key={i}><button type="button" role="checkbox" aria-checked={plan.ideas.includes(i)} title={x.idea[1]} onClick={() => take(i)}><small>{HEADS.find(h => h[0] === x.side)![1]}</small> <span lang="fr">{typo(x.idea[0])}</span></button></li>
        ))}</ul>
        <h4>Three words of the theme</h4>
        <ul className="bk-ready-list is-two">{t.vocab.map((v, i) => <li key={i}><button type="button" role="checkbox" aria-checked={plan.words.includes(i)} title={v[1]} onClick={() => word(i)} lang="fr">{typo(v[0])}</button></li>)}</ul>
        <h4>An example from your own life</h4>
        <textarea className="bk-ready-own" rows={2} value={own} onChange={e => setOwn(e.target.value)} lang="fr" spellCheck={false} maxLength={240} aria-label="Your own example, in a few words" placeholder="mon frère, depuis deux ans, deux heures par jour…" />
      </div>
      <button type="button" className="bk-link bk-ready-go" onClick={() => go(`${arg}-speak`)}>Speak</button>
    </div>
  );
}

/** Where one should be by now. */
export function StageLine({ stages, start, total }: { stages: Stage[]; start: string; total: number }) {
  const secs = useElapsed(start);
  const all = stages.reduce((n, s) => n + s.secs, 0);
  let from = 0;
  const parts = stages.map(s => { const a = from; from += (s.secs / all) * total; return { a, b: from }; });
  const at = start ? parts.findIndex(p => secs < p.b) : -1;
  const now = at >= 0 ? stages[at] : null;
  return (
    <div className="bk-stage-line">
      <div aria-hidden="true">{stages.map((s, i) => <span key={i} style={{ flexGrow: s.secs }} className={i === at ? 'is-on' : ''}><i style={{ width: `${Math.max(0, Math.min(1, (secs - parts[i].a) / (parts[i].b - parts[i].a))) * 100}%` }} /></span>)}</div>
      <p className="bk-small" role="status">{now ? <><b lang="fr">{now.name[0]}.</b> {typo(now.what[1])[0].toUpperCase() + typo(now.what[1]).slice(1)}.</> : start ? 'Time is up. How was it?' : 'Start the clock, and speak. The line tells you where you should be.'}</p>
    </div>
  );
}

export function Speak({ arg, data }: Given) {
  const { t, plan, own, made } = usePlan(arg);
  const { stages, check, names } = data as SpeakWords;
  const { go, pageOf } = useNav();
  const [start, setStart] = useDraft(`speak/${arg}`, '');
  const [tab, setTab] = useDraft(`speak-tab/${arg}`, 'plan');
  const [open, setOpen] = useDraft(`speak-idea/${arg}`, '');
  const [said, say] = useDraft(`speak-words/${arg}`, '');
  const [heard, hear] = useDraft(`speak-back/${arg}`, '0');
  const [, setPlayed] = useNote(`played:${arg}`);
  const q = t.asks[plan.q];
  const chosen = [...plan.ideas].sort((a, b) => a - b).map(i => ({ i, x: t.ideas[i] }));
  const words = list(said);
  return (
    <div className="bk-write bk-play">
      <header><p className="bk-kicker">Speak</p><Clock minutes={4.5} short={30} start={start} set={setStart} /></header>
      <p className="bk-write-prompt" lang="fr"><b>{typo(q.ask[0])}</b></p>
      <StageLine stages={stages} start={start} total={270} />
      <Tabs name="What to see" options={[['plan', 'My plan'], ['back', 'The examiner'], ['check', 'How was it?']]} at={tab} set={v => { setTab(v); if (v === 'check' && start) setPlayed('1'); }} />
      <div className="bk-scene-card">
        {tab === 'plan' && <>
          <p className="bk-small">Structure {plan.s}, <span lang="fr">{typo(names.find(r => r.id === plan.s)!.name[0])}</span>, p. {pageOf(STRUCTURE_PAGE[plan.s]) ?? '…'}</p>
          {made ? <ol className="bk-speak-ideas">{chosen.map(({ i, x }) => (
            <li key={i}><button type="button" aria-expanded={open === String(i)} onClick={() => setOpen(open === String(i) ? '' : String(i))}><small>{x.side === '~' ? 'Nuance' : 'Argument'}</small><b lang="fr">{typo(x.idea[0])}</b></button>
              {open === String(i) && <p lang="fr">{x.why.map(w => w[0]).join(' ')} <i>{typo(x.eg[0])}</i></p>}</li>
          ))}</ol> : <p>You have no plan yet. <button type="button" className="bk-link" onClick={() => go(`${arg}-prepare`)}>Make one on the page before</button></p>}
          {own.trim() && <p className="bk-speak-own" lang="fr">{own}</p>}
          {plan.words.length > 0 && <p className="bk-speak-words">{plan.words.map(i => <button key={i} type="button" lang="fr" aria-pressed={words.includes(i)} onClick={() => say((words.includes(i) ? words.filter(x => x !== i) : [...words, i]).join(' '))}>{typo(t.vocab[i][0])}</button>)}</p>}
          <p className="bk-small">Touch an idea if you need its explanation and its example. Touch a word once you have said it.</p>
        </>}
        {tab === 'back' && <>
          <p>You have concluded. The examiner asks more: answer each question in two or three sentences, before you look at the next one.</p>
          <ol className="bk-speak-back">{t.back.slice(0, Number(heard)).map(b => <li key={b[0]}><p lang="fr">{typo(b[0])}</p><small>{typo(b[1])}</small></li>)}</ol>
          {Number(heard) < t.back.length ? <button type="button" className="bk-link" onClick={() => hear(String(Number(heard) + 1))}>{heard === '0' ? 'The first question' : 'The next question'}</button> : <p className="bk-small">Three questions, about a minute. <button type="button" className="bk-link is-inline" onClick={() => go('argue-back')}>What to say when you hesitate, p. {pageOf('argue-back') ?? '…'}</button></p>}
        </>}
        {tab === 'check' && <><AfterCheck id={arg} rows={check} /><p><button type="button" className="bk-link" onClick={() => { setStart(''); hear('0'); say(''); setTab('plan'); }}>Speak again</button> <button type="button" className="bk-link" onClick={() => go('themes-draw')}>Another question, at random</button></p></>}
      </div>
      <Recorder />
    </div>
  );
}

/* ── Drawing a subject ────────────────────────────────────────────────────── */

const any = (n: number) => Math.floor(Math.random() * n);

/** A scene, with one of its four prompts. */
function DrawScene() {
  const { go } = useNav();
  const [drawn, draw] = useNote('draw:scenes');
  const [id, which = ''] = drawn.split(':');
  const s = id ? sceneOf(id) : undefined;
  const [, setWhich] = useNote(`which:${id || 's-1'}`);
  const next = () => { const others = scenes().filter(x => x.id !== id); const x = others[any(others.length)]; const n = any(x.similar.length + 1); draw(`${x.id}:${n || ''}`); };
  return (
    <div className="bk-write bk-draw">
      <p className="bk-kicker">In real conditions</p>
      <h3>A scene at random</h3>
      <p>In the last week, draw two scenes a day. Two minutes to prepare, then three and a half to speak.</p>
      {s ? <div className="bk-draw-card"><Icon id={s.id} /><div><h4 lang="fr">{typo(s.title[0])}</h4><p lang="fr">{typo(promptsOf(s)[Number(which) || 0].map(p => p[0]).join(' '))}</p><p className="bk-small"><span lang="fr">{SAY[registerOf(s, which)][0]}</span>. {promptsOf(s)[Number(which) || 0].map(p => p[1]).join(' ')}</p></div></div> : <div className="bk-draw-card is-empty"><span aria-hidden="true">?</span></div>}
      <footer className="bk-scene-go"><button type="button" className="bk-link" onClick={next} disabled={!scenes().length}>{s ? 'Draw another one' : 'Draw a scene'}</button>{s && <button type="button" className="bk-link is-next" onClick={() => { setWhich(which); go(`${s.id}-prepare`); }}>Prepare it</button>}</footer>
    </div>
  );
}

/** A question of the ten themes, or a subject that is in none of them, with the eight angles. */
function DrawTheme({ angles, strange }: DrawWords) {
  const { go } = useNav();
  const [drawn, draw] = useNote('draw:themes');
  const [open, show] = useDraft('draw-angle', '');
  const [start, setStart] = useDraft('draw-start', '');
  const [id, at = '0'] = drawn.split(':');
  const t = id && id !== 'x' ? themeOf(id) : undefined;
  const { change } = usePlan(t ? t.id : themes()[0].id);
  const odd = id === 'x' ? strange[Number(at)] : null;
  const reset = () => { setStart(''); show(''); };
  const known = () => { const others = themes().filter(x => x.id !== id); const x = others[any(others.length)]; draw(`${x.id}:${any(x.asks.length)}`); reset(); };
  const unknown = () => { let n = any(strange.length - 1); if (odd && n >= Number(at)) n++; draw(`x:${n}`); reset(); };
  return (
    <div className="bk-write bk-draw">
      <header><p className="bk-kicker">In real conditions</p>{odd && <Clock minutes={4.5} short={30} start={start} set={setStart} />}</header>
      <h3>A question at random</h3>
      {!drawn && <p>One of the fifty questions of the ten themes, or a subject that you have never seen: then the eight angles come to help.</p>}
      {t && <div className="bk-draw-card"><Icon id={t.id} /><div><h4 lang="fr">{typo(t.title[0])}</h4><p lang="fr">{typo(t.asks[Number(at)].ask[0])}</p><p className="bk-small">{typo(t.asks[Number(at)].ask[1])}</p></div></div>}
      {odd && <>
        <p className="bk-draw-odd" lang="fr">{typo(odd[0])}</p><p className="bk-small">{typo(odd[1])}</p>
        <ul className="bk-angles">{angles.map((a, i) => <li key={i}><button type="button" aria-pressed={open === String(i)} onClick={() => show(open === String(i) ? '' : String(i))} lang="fr">{a.name[0]}</button></li>)}</ul>
        {open ? <div className="bk-said"><p lang="fr">{typo(angles[Number(open)].ask[0])}</p><small>{typo(angles[Number(open)].ask[1])}</small><p lang="fr"><b>{typo(angles[Number(open)].say[0])}</b></p></div> : <p>Go through the angles, keep two for your arguments and one for your nuance. Then start the clock.</p>}
      </>}
      {!drawn && <div className="bk-draw-card is-empty"><span aria-hidden="true">?</span></div>}
      <footer className="bk-scene-go"><span><button type="button" className="bk-link" onClick={known}>A question of the ten themes</button> <button type="button" className="bk-link" onClick={unknown}>An unknown subject</button></span>{t && <button type="button" className="bk-link is-next" onClick={() => { change({ q: Number(at), s: t.asks[Number(at)].best }); go(`${t.id}-prepare`); }}>Make a plan</button>}</footer>
      {odd && <Recorder />}
    </div>
  );
}
export const Draw = ({ arg, data }: Given) => (arg === 'scenes' ? <DrawScene /> : <DrawTheme {...(data as DrawWords)} />);
