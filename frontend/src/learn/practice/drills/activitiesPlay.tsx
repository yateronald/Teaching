// Exercises where the learner moves, ranks or chooses fast: put the word in its
// place, put in order, quick round, odd one out, conversation.
import React, { forwardRef, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react';
import { CheckOutlined, CloseOutlined, PlusOutlined, ThunderboltOutlined } from '@ant-design/icons';
import { chime } from '../../audio';
import { AudioButton, FrT, Rich, seededShuffle } from '../../player/common';
import { gloss, tx } from '../../types';
import type { ActivityHandle, ActivityProps, Miss } from './activity';
import { Prompt } from './activityParts';
import { useDigits } from './useDigits';
import { DRILL_COPY } from './copy';
import type { FlashStep, OddStep, PlaceStep, RankStep, TalkStep } from './types';

// ── Put the word in its place ──

interface LineItem { w: string; tile: number }
const bare = (words: string[]): LineItem[] => words.map(w => ({ w, tile: -1 }));

export const Place = forwardRef<ActivityHandle, ActivityProps<PlaceStep>>(function Place({ step, lang, seed, locked, onReady }, ref) {
  const c = DRILL_COPY[lang];
  const [r, setR] = useState(0);
  const round = step.rounds[r];
  const right = useMemo(() => {
    const out: string[] = [];
    for (let i = 0; i <= round.words.length; i++) {
      round.tiles.filter(t => t.at === i).forEach(t => out.push(t.w));
      if (i < round.words.length) out.push(round.words[i]);
    }
    return out.join('|');
  }, [round]);
  const [line, setLine] = useState<LineItem[]>(() => bare(step.rounds[0].words));
  const [sel, setSel] = useState<number | null>(null);
  const [ok, setOk] = useState(false);
  const order = useMemo(() => seededShuffle(round.tiles.map((_, i) => i), `${seed}-${r}`), [round, seed, r]);
  const waiting = order.filter(i => !line.some(x => x.tile === i));
  const active = sel !== null && waiting.includes(sel) ? sel : waiting[0] ?? null;

  useEffect(() => { onReady(waiting.length === 0); }, [waiting.length, r, onReady]);
  useImperativeHandle(ref, () => ({
    check: () => {
      if (waiting.length) return null;
      const good = line.map(x => x.w).join('|') === right;
      setOk(good);
      return {
        got: good ? 1 : 0, of: 1, answer: round.full, explain: tx(round.why, lang),
        misses: good ? [] : [{ q: round.from ?? round.full, yours: line.map(x => x.w).join(' ').replace(/([’'-]) /g, '$1').replace(/ -/g, '-'), answer: round.full, why: round.why }],
      };
    },
    next: () => {
      if (r + 1 >= step.rounds.length) return false;
      setR(r + 1); setLine(bare(step.rounds[r + 1].words)); setSel(null); setOk(false);
      return true;
    },
  }));
  const drop = (i: number) => {
    if (active === null || locked) return;
    setLine(l => [...l.slice(0, i), { w: round.tiles[active].w, tile: active }, ...l.slice(i)]);
    setSel(null);
  };
  const slot = (i: number) => (!locked && active !== null
    ? <button type="button" className="dr-slot" onClick={() => drop(i)} aria-label={c.placeHere}><PlusOutlined aria-hidden /></button>
    : null);
  return (
    <div className="dr-place">
      <Prompt text={step.prompt} help={c.placeHelp} lang={lang} />
      {step.rounds.length > 1 && <p className="dr-round">{c.rounds(r + 1, step.rounds.length)}</p>}
      {round.from && <p className="dr-from" lang="fr"><Rich text={round.from} /></p>}
      <div className={`dr-line${locked ? (ok ? ' is-ok' : ' is-no') : ''}`} lang="fr">
        {slot(0)}
        {line.map((x, i) => (
          <React.Fragment key={`${x.tile}-${x.w}-${i}`}>
            {x.tile >= 0
              ? <button type="button" className="lx-word is-selected" disabled={locked} onClick={() => setLine(l => l.filter((_, k) => k !== i))}>{x.w}</button>
              : <span className="dr-line-w">{x.w}</span>}
            {slot(i + 1)}
          </React.Fragment>
        ))}
      </div>
      <div className="dr-tiles" lang="fr">
        {waiting.map(i => <button key={i} type="button" className={`lx-word${active === i ? ' is-selected' : ''}`} onClick={() => setSel(i)} aria-pressed={active === i}>{round.tiles[i].w}</button>)}
      </div>
    </div>
  );
});

// ── Put in order ──

export const Rank = forwardRef<ActivityHandle, ActivityProps<RankStep>>(function Rank({ step, lang, seed, locked, onReady }, ref) {
  const c = DRILL_COPY[lang];
  const total = step.items.length;
  const pool = useMemo(() => {
    const s = seededShuffle(step.items.map((_, i) => i), seed);
    return s.every((x, i) => x === i) ? [...s.slice(1), s[0]] : s;
  }, [step, seed]);
  const [line, setLine] = useState<number[]>([]);
  useEffect(() => { onReady(line.length === total); }, [line, total, onReady]);
  useImperativeHandle(ref, () => ({
    check: () => {
      if (line.length < total) return null;
      const got = line.filter((x, i) => x === i).length;
      const told = (ids: number[]) => ids.map(i => step.items[i].fr).join(' → ');
      const answer = told(step.items.map((_, i) => i));
      return {
        got, of: total, explain: tx(step.why, lang), answer,
        misses: got === total ? [] : [{ q: `${tx(step.ends[0], 'fr')} → ${tx(step.ends[1], 'fr')}`, yours: told(line), answer, why: step.why }],
      };
    },
  }));
  return (
    <div className="dr-rank">
      <Prompt text={step.prompt} help={c.rankHelp} lang={lang} />
      <p className="dr-rank-end"><FrT t={step.ends[0]} lang={lang} /></p>
      <ol className="dr-rank-line">
        {step.items.map((_, i) => {
          const x = line[i];
          if (x === undefined) return <li key={i} className="is-empty"><span className="dr-rank-n">{i + 1}</span></li>;
          const tr = locked ? gloss(step.items[x].tr, lang, step.items[x].fr) : '';
          return (
            <li key={i} className={locked ? (x === i ? 'is-ok' : 'is-no') : ''}>
              <span className="dr-rank-n">{i + 1}</span>
              <button type="button" disabled={locked} onClick={() => setLine(l => l.filter(y => y !== x))}><span lang="fr">{step.items[x].fr}</span>{tr && <small>{tr}</small>}</button>
              {locked && (x === i ? <CheckOutlined aria-hidden /> : <CloseOutlined aria-hidden />)}
            </li>
          );
        })}
      </ol>
      <p className="dr-rank-end"><FrT t={step.ends[1]} lang={lang} /></p>
      <div className="dr-tiles" lang="fr">
        {pool.filter(i => !line.includes(i)).map(i => <button key={i} type="button" className="lx-word" onClick={() => setLine(l => [...l, i])}>{step.items[i].fr}</button>)}
      </div>
    </div>
  );
});

// ── Quick round ──

export const Flash = forwardRef<ActivityHandle, ActivityProps<FlashStep>>(function Flash({ step, lang, seed, locked, onDone }, ref) {
  const c = DRILL_COPY[lang];
  const items = useMemo(() => seededShuffle(step.items, seed), [step, seed]);
  const [mode, setMode] = useState<'ready' | 'timed' | 'calm'>('ready');
  const [i, setI] = useState(0);
  /** null: waiting · -1: too late. */
  const [pick, setPick] = useState<number | null>(null);
  const [log, setLog] = useState<number[]>([]);
  useImperativeHandle(ref, () => ({ check: () => null }), []);
  const item = items[i];
  const running = mode !== 'ready' && !locked;

  const answer = (k: number) => {
    if (!running || pick !== null) return;
    chime(k === item.a ? 'right' : 'wrong');
    setPick(k);
    setLog(l => [...l, k]);
  };
  const next = () => {
    if (i + 1 < items.length) { setPick(null); setI(i + 1); return; }
    const misses = items.flatMap((it, k): Miss[] => (log[k] === it.a ? [] : [{ q: it.fr, yours: log[k] >= 0 ? tx(step.choices[log[k]], 'fr') : '', answer: tx(step.choices[it.a], 'fr'), why: it.why }]));
    let run = 0; let longest = 0;
    items.forEach((it, k) => { run = log[k] === it.a ? run + 1 : 0; longest = Math.max(longest, run); });
    onDone({ got: items.length - misses.length, of: items.length, misses, explain: c.flashDone(items.length - misses.length, items.length, longest) });
  };
  const act = useRef({ answer, next });
  useEffect(() => { act.current = { answer, next }; });
  useEffect(() => {
    if (mode !== 'timed' || pick !== null || locked) return;
    const t = window.setTimeout(() => act.current.answer(-1), step.seconds * 1000);
    return () => window.clearTimeout(t);
  }, [mode, i, pick, locked, step.seconds]);
  useEffect(() => {
    // Without the clock, the learner reads why, then continues.
    if (pick === null || locked || (mode === 'calm' && pick !== item.a)) return;
    const t = window.setTimeout(() => act.current.next(), pick === item.a ? 600 : 1700);
    return () => window.clearTimeout(t);
  }, [pick, mode, locked, item]);
  useDigits(step.choices.length, answer, running);

  if (mode === 'ready') {
    return (
      <div className="dr-flash">
        <Prompt text={step.prompt} lang={lang} />
        <p className="dr-flash-rule">{c.flashReady(items.length, step.seconds)}</p>
        <div className="dr-flash-start">
          <button type="button" className="lp-btn lp-btn-primary" onClick={() => setMode('timed')}><ThunderboltOutlined aria-hidden /> {c.flashGo}</button>
          <button type="button" className="lp-btn lp-btn-ghost" onClick={() => setMode('calm')}>{c.flashCalm}</button>
        </div>
      </div>
    );
  }
  if (locked) {
    return (
      <div className="dr-flash">
        <Prompt text={step.prompt} lang={lang} />
        <ul className="dr-flash-list">
          {items.map((it, k) => {
            const good = log[k] === it.a;
            return (
              <li key={it.fr} className={good ? 'is-ok' : 'is-no'}>
                {good ? <CheckOutlined aria-hidden /> : <CloseOutlined aria-hidden />}
                <div><span lang="fr"><Rich text={it.fr} /></span> <b><FrT t={step.choices[it.a]} lang={lang} /></b>{!good && it.why && <small><Rich text={tx(it.why, lang)} /></small>}</div>
              </li>
            );
          })}
        </ul>
      </div>
    );
  }
  const missed = pick !== null && pick !== item.a;
  return (
    <div className="dr-flash">
      <Prompt text={step.prompt} lang={lang} />
      <p className="dr-round">{c.rounds(i + 1, items.length)}</p>
      <div className={`dr-flash-card${pick === null ? '' : missed ? ' is-no' : ' is-ok'}`}>
        {mode === 'timed' && <span key={i} className={`dr-flash-clock${pick !== null ? ' is-stopped' : ''}`} style={{ animationDuration: `${step.seconds}s` }} aria-hidden />}
        <p lang="fr"><Rich text={item.fr} /></p>
        {pick === -1 && <small role="status">{c.flashLate}</small>}
        {missed && mode === 'calm' && item.why && <small role="status"><Rich text={tx(item.why, lang)} /></small>}
      </div>
      <div className={`dr-flash-choices is-${step.choices.length}`}>
        {step.choices.map((ch, k) => (
          <button key={k} type="button" disabled={pick !== null} className={pick === null ? '' : k === item.a ? 'is-ok' : k === pick ? 'is-no' : 'is-dim'} onClick={() => answer(k)}><FrT t={ch} lang={lang} /></button>
        ))}
      </div>
      {mode === 'calm' && missed && <button type="button" className="lp-btn lp-btn-ghost dr-flash-next" onClick={next}>{c.next}</button>}
    </div>
  );
});

// ── Odd one out ──

export const Odd = forwardRef<ActivityHandle, ActivityProps<OddStep>>(function Odd({ step, lang, seed, locked, onReady }, ref) {
  const c = DRILL_COPY[lang];
  const [r, setR] = useState(0);
  const [pick, setPick] = useState<string | null>(null);
  const round = step.rounds[r];
  const words = useMemo(() => seededShuffle(round.words, `${seed}-${r}`), [round, seed, r]);
  useEffect(() => { onReady(pick !== null); }, [pick, onReady]);
  useDigits(words.length, k => setPick(words[k]), !locked);
  useImperativeHandle(ref, () => ({
    check: () => {
      if (pick === null) return null;
      const good = pick === round.words[0];
      return { got: good ? 1 : 0, of: 1, answer: round.words[0], explain: tx(round.why, lang), misses: good ? [] : [{ q: words.join(', '), yours: pick, answer: round.words[0], why: round.why }] };
    },
    next: () => { if (r + 1 >= step.rounds.length) return false; setR(r + 1); setPick(null); return true; },
  }));
  return (
    <div className="dr-odd">
      <Prompt text={step.prompt} lang={lang} />
      <p className="dr-round">{c.rounds(r + 1, step.rounds.length)}</p>
      <div className="dr-odd-grid" role="radiogroup" lang="fr">
        {words.map(w => {
          const state = locked ? (w === round.words[0] ? 'is-ok' : w === pick ? 'is-no' : 'is-dim') : pick === w ? 'is-on' : '';
          return <button key={w} type="button" role="radio" aria-checked={pick === w} disabled={locked} className={state} onClick={() => setPick(w)}>{w}</button>;
        })}
      </div>
    </div>
  );
});

// ── Conversation ──

export const Talk = forwardRef<ActivityHandle, ActivityProps<TalkStep>>(function Talk({ step, lang, seed, locked, onReady }, ref) {
  const c = DRILL_COPY[lang];
  const mine = useMemo(() => step.turns.flatMap((t, i) => ('say' in t ? [{ i, say: t.say, why: t.why }] : [])), [step]);
  const [k, setK] = useState(0);
  const [pick, setPick] = useState<string | null>(null);
  const turn = mine[k];
  const options = useMemo(() => seededShuffle(turn.say, `${seed}-${k}`), [turn, seed, k]);
  const foot = useRef<HTMLDivElement>(null);
  useEffect(() => { onReady(pick !== null); }, [pick, onReady]);
  useEffect(() => { if (k > 0) foot.current?.scrollIntoView({ block: 'center', behavior: 'smooth' }); }, [k]);
  useDigits(options.length, i => setPick(options[i]), !locked);
  useImperativeHandle(ref, () => ({
    check: () => {
      if (pick === null) return null;
      const good = pick === turn.say[0];
      const heard = step.turns.slice(0, turn.i).flatMap(t => ('them' in t ? [t.them] : [])).pop();
      return { got: good ? 1 : 0, of: 1, answer: turn.say[0], explain: tx(turn.why, lang), misses: good ? [] : [{ q: heard ?? tx(step.scene, 'fr'), yours: pick, answer: turn.say[0], why: turn.why }] };
    },
    next: () => { if (k + 1 >= mine.length) return false; setK(k + 1); setPick(null); return true; },
  }));
  return (
    <div className="dr-talk">
      <Prompt text={step.prompt} lang={lang} />
      <p className="lx-sub">{tx(step.scene, lang)}</p>
      <dl className="dr-talk-lines">
        {step.turns.slice(0, turn.i).map((t, i) => {
          const fr = 'say' in t ? t.say[0] : t.them;
          return (
            <div key={i} className={'say' in t ? 'is-you' : ''}>
              <dt>{'say' in t ? c.you : step.who}</dt>
              <dd lang="fr">{fr} <AudioButton text={fr} lang={lang} size="sm" /></dd>
            </div>
          );
        })}
      </dl>
      <div ref={foot}>
        <p className="dr-talk-ask">{c.say}</p>
        <div className="lx-options" role="radiogroup" lang="fr">
          {options.map((o, i) => {
            const state = locked ? (o === turn.say[0] ? 'is-right' : o === pick ? 'is-wrong' : 'is-dim') : pick === o ? 'is-picked' : '';
            return (
              <button key={o} type="button" role="radio" aria-checked={pick === o} disabled={locked} className={`lx-option ${state}`} onClick={() => setPick(o)}>
                <kbd aria-hidden>{i + 1}</kbd><span>{o}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
});
