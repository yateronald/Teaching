// The games of the chapters, one page each.
import { useEffect, useState } from 'react';
import { chime } from '../../../audio';
import { useNav } from '../../inside/nav';
import { mixed } from '../../inside/results';
import { Rich } from '../../inside/Text';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { canSay, say } from '../../inside/voice';
import { answer, useAnswers, useDraft } from '../../store';
import { Draw } from '../art/Draw';
import type { ArtName } from '../art/lines';
import type { Games } from '../types';
import { Choices, Frame, useGame, type Play } from './game';
import { Recorder } from './Recorder';
import { Breath, chapterIn, classes, clock, Head, Page, Say, Track, useElapsed, voiced } from './ui';

const read = <K extends keyof Games>({ data }: Given) => { const ex = data as Play; return { ex, d: ex.data as Games[K] }; };

/* ── Penser en blocs: hook the blocks, then say them with the beat ────────── */
/** The needle goes from one side to the other, one group at a time. */
function Beat({ groups }: { groups: string[] }) {
  const { reduced } = useNav();
  const [ms, setMs] = useState(0), [at, setAt] = useState(-1);
  useEffect(() => {
    if (!ms) return;
    const id = window.setInterval(() => setAt(n => (n + 1) % (groups.length + 1)), ms);
    return () => window.clearInterval(id);
  }, [ms, groups.length]);
  const start = (t: number) => { setAt(ms === t ? -1 : 0); setMs(ms === t ? 0 : t); };
  return (
    <>
      <p className="fl-big" lang="fr"><Breath text={groups.join(' / ')} at={ms ? at : groups.length} /></p>
      <div className="fl-beat">
        <svg viewBox="0 0 120 74" aria-hidden="true"><path d="M20 70H100" /><g style={{ transform: `rotate(${ms ? (at % 2 ? 24 : -24) : 0}deg)`, transition: reduced ? 'none' : `transform ${ms * 0.9}ms cubic-bezier(.45,0,.55,1)` }}><path d="M60 70V14M60 30C52 30 52 18 60 18C68 18 68 30 60 30" /></g></svg>
        <div role="group" aria-label="The beat">{([['Slow', 1900], ['Natural', 1150]] as const).map(([name, t]) => <button key={t} type="button" className="fl-btn is-plain" aria-pressed={ms === t} onClick={() => start(t)}>{ms === t ? 'Stop' : name}</button>)}</div>
        <p className="fl-soft">One group for each beat. Say it aloud, three times round.</p>
      </div>
    </>
  );
}
export function Chain(given: Given) {
  const { ex, d } = read<'chain'>(given), g = useGame(ex), r = d.rounds[g.at];
  const all = r ? [...r.blocks, ...(r.more ?? [])] : [];
  const touch = (i: number) => { if (all[i] !== r.blocks[g.step]) { g.miss(i); return; } g.setStep(g.step + 1); if (g.step + 1 === r.blocks.length) { g.win(); const t = r.say ?? r.blocks.join(' '); if (canSay(t, r.v)) void say(t, r.v); } else chime('right'); };
  const last = g.bad.length ? all[Number(g.bad[g.bad.length - 1])] : '';
  return (
    <Frame ex={ex} g={g} className="fl-chain" said={g.won ? undefined : last && (r.more?.includes(last) ? `*${last}* does not belong to this sentence.` : `*${last}* comes later. What is said first?`)} next="Next sentence">
      {r && <>
        <p className="fl-ask">{typo(r.en)}</p>
        {g.won ? <Beat key={g.at} groups={r.blocks} /> : <>
          <p className="fl-big" lang="fr">{g.step ? <Breath text={r.blocks.slice(0, g.step).join(' / ')} at={g.step} /> : <i>…</i>}</p>
          <div className="fl-blocks" role="group" aria-label="The blocks">{mixed(all.length, r.en).map(i => <button key={i} type="button" lang="fr" disabled={i < g.step} className={g.bad.includes(String(i)) && i >= g.step ? 'is-late' : ''} onClick={() => touch(i)}>{typo(all[i])}</button>)}</div>
        </>}
      </>}
    </Frame>
  );
}

/* ── Gagner du temps: which hesitations does one keep? ────────────────────── */
export function Euh(given: Given) {
  const { ex, d } = read<'euh'>(given);
  const answers = useAnswers(ex.id);
  const [said, tell] = useDraft(`${ex.id}/said`, '');
  const holes = d.parts.flat().filter(p => p.pause === 'in');
  const done = holes.filter((_, i) => answers[i]).length, over = done === holes.length;
  const now = d.parts.flat().find(p => p.why && p.why === said);
  const [again, setAgain] = useDraft(`${ex.id}/again`, '');
  const shown = again === 'yes';
  const touch = (p: (typeof holes)[number]) => {
    tell(p.why ?? '');
    if (p.pause === 'end') { chime('wrong'); return; }
    const i = holes.indexOf(p);
    if (!answers[i]) answer(ex.id, { [i]: 'right' });
    chime(done + 1 === holes.length ? 'done' : 'right');
  };
  return (
    <Page className="fl-game fl-euh" of={chapterIn(ex.id)}>
      <Head kicker="Game" title={ex.title} how={ex.how} />
      <Track n={done} total={holes.length} />
      <div className={classes('fl-story', over && !shown && 'is-clean')} lang="fr">{d.parts.map((line, k) => <p key={k}>{line.map((p, i) => {
        if (!p.pause) return <span key={i}><Rich text={p.t} />{' '}</span>;
        const cut = p.pause === 'in' && !!answers[holes.indexOf(p)] && !shown;
        return <span key={i}><button type="button" className={cut ? 'is-cut' : over && p.pause === 'end' ? 'is-kept' : ''} disabled={cut || over} onClick={() => touch(p)}>{typo(p.t)}</button>{' '}</span>;
      })}</p>)}</div>
      <div className="fl-answer" role="status">{over ? <p className="is-right"><Rich text="**It is the same story**, with fewer holes. Read it aloud once with everything, once without the ones that are crossed out." /></p> : now && <p className={now.pause === 'in' ? 'is-right' : 'is-wrong'}><Rich text={now.why!} /></p>}
        {over && <button type="button" className="fl-btn is-plain" onClick={() => setAgain(shown ? '' : 'yes')}>{shown ? 'Without the holes' : 'With everything'}</button>}</div>
    </Page>
  );
}

/* ── Le dire autrement: a word that must not be said ──────────────────────── */
export function Cards(given: Given) {
  const { ex, d } = read<'cards'>(given), g = useGame(ex), r = d.rounds[g.at];
  const [start, setStart] = useDraft(`${ex.id}/start`, '');
  const secs = Math.min(d.secs, useElapsed(start)), over = !!start && secs >= d.secs;
  useEffect(() => { if (over) { chime('done'); setStart(''); g.setStep(9); } });
  const running = !!start && !over, done = g.step >= 9 || g.won;
  return (
    <Frame ex={ex} g={g} className="fl-cards" kicker="Out loud" next="Next word" end={<p>The word itself came last, or never. In real life, the person in front of you says it for you.</p>}>
      {r && <>
        <div className="fl-word">{r.pic && <Draw art={r.pic as ArtName} />}<div><p lang="fr">{typo(r.word)}</p><p>{typo(r.en)}</p></div></div>
        <p className="fl-no-say"><span>Without saying</span> <s lang="fr">{r.no.map(typo).join(', ')}</s></p>
        {done ? <div className="fl-model"><p lang="fr">{typo(r.model)} <Say text={r.model} /></p><p>{typo(r.modelEn)}</p></div>
          : <ol className="fl-starts" lang="fr">{r.help.map((h, i) => <li key={h} className={i < g.step ? '' : 'is-off'}>{i < g.step ? typo(h) : '…'}</li>)}</ol>}
        {!g.won && <div className="fl-buttons">
          {done ? <><button type="button" className="fl-btn" onClick={() => g.win(false)}>They would guess it</button><button type="button" className="fl-btn is-plain" onClick={() => g.win(true)}>Not yet</button></>
            : running ? <><b className="fl-count" role="timer">{clock(Math.ceil(d.secs - secs))}</b><button type="button" className="fl-btn" onClick={() => { setStart(''); g.setStep(9); }}>I have said it</button>{g.step < r.help.length && <button type="button" className="fl-btn is-plain" onClick={() => g.setStep(g.step + 1)}>Help me start</button>}</>
              : <button type="button" className="fl-btn" onClick={() => setStart(String(Date.now()))}>Start: {d.secs} seconds</button>}</div>}
      </>}
    </Frame>
  );
}

/* ── Suivre le rythme: tie the words ──────────────────────────────────────── */
export function Bridge(given: Given) {
  const { ex, d } = read<'bridge'>(given), g = useGame(ex), r = d.rounds[g.at];
  const [tied, tie] = useDraft(`${ex.id}/tied`, '');
  const words = r ? r.fr.split(/ (?![?!:;])/) : [], made = tied ? tied.split(',') : [];
  const need = r ? [...r.gaps].map((k, i) => (k === 'L' || k === 'E' ? String(i) : '')).filter(Boolean) : [];
  const touch = (i: number) => {
    if (!need.includes(String(i))) { g.miss(i); return; }
    const all = [...made, String(i)];
    if (all.length === need.length) { tie(''); g.win(); if (canSay(voiced(r), r.v)) void say(voiced(r), r.v); } else { tie(all.join()); chime('right'); }
  };
  const last = g.bad[g.bad.length - 1];
  const no = last === undefined ? '' : r?.gaps[Number(last)] === 'X' ? `*${words[Number(last)]}* and *${words[Number(last) + 1]}* are never tied.` : `Nothing passes from *${words[Number(last)]}* to *${words[Number(last) + 1]}*.`;
  return (
    <Frame ex={ex} g={g} className="fl-bridge" said={g.won ? r.why : no} next="Next sentence">
      {r && <>
        <p className="fl-bridge-line" lang="fr">{words.map((w, i) => { const on = g.won ? need.includes(String(i)) : made.includes(String(i)); return (
          <span key={i}>{typo(w)}{i < words.length - 1 && <button type="button" aria-label={`Between ${w} and ${words[i + 1]}`} aria-pressed={on} disabled={on || g.won} className={g.bad.includes(String(i)) ? 'is-no' : ''} onClick={() => touch(i)}><svg viewBox="0 0 40 16" aria-hidden="true"><path d={on ? 'M2 2C10 16 30 16 38 2' : 'M17 8H23'} /></svg></button>}</span>); })}</p>
        <p className="fl-soft">{typo(r.en)}{!g.won && ` ${need.length - made.length} ${need.length - made.length === 1 ? 'tie' : 'ties'} left.`}</p>
        {g.won && <p className="fl-sound"><span lang="fr">{typo(r.sound)}</span><Say text={voiced(r)} voice={r.v} /></p>}
      </>}
    </Frame>
  );
}

/* ── Parler comme on parle: from the page to the mouth ────────────────────── */
export function Turn(given: Given) {
  const { ex, d } = read<'turn'>(given), g = useGame(ex), r = d.rounds[g.at];
  const [turned, turn] = useDraft(`${ex.id}/turned`, ''), [why, tell] = useDraft(`${ex.id}/why`, '');
  const made = turned ? turned.split(',') : [], need = r ? r.parts.flatMap((p, i) => (typeof p === 'string' ? [] : [String(i)])) : [];
  const spoken = r ? (r.say ?? r.parts.map(p => (typeof p === 'string' ? p : p[1])).join(' ').replace(/\s+/g, ' ').replace(/’ /g, '’').replace(/ ([.,])/g, '$1').trim()) : '';
  const touch = (i: number) => {
    const p = r.parts[i];
    if (typeof p === 'string') { g.miss(i); tell(`*${p}* does not change.`); return; }
    const all = [...made, String(i)];
    tell(p[2]);
    if (all.length === need.length) { turn(''); g.win(); if (canSay(spoken, r.v)) void say(spoken, r.v); } else { turn(all.join()); chime('right'); }
  };
  return (
    <Frame ex={ex} g={g} className="fl-turn" next="Next sentence" said={why || undefined}>
      {r && <>
        <p className="fl-ask">{typo(r.en)}</p>
        <p className="fl-written" lang="fr">{r.parts.map((p, i) => { const on = g.won ? need.includes(String(i)) : made.includes(String(i)); return typeof p === 'string'
          ? p.split(' ').map((w, k) => <button key={`${i}.${k}`} type="button" disabled={g.won} className={g.bad.includes(String(i)) ? 'is-no' : ''} onClick={() => touch(i)}>{typo(w)}</button>)
          : <button key={i} type="button" disabled={on || g.won} className={on ? 'is-turned' : ''} onClick={() => touch(i)}>{on ? <><s>{typo(p[0])}</s> <b>{typo(p[1]) || '–'}</b></> : typo(p[0])}</button>; })}</p>
        {g.won ? <div className="fl-model"><p lang="fr">{typo(spoken)} <Say text={spoken} voice={r.v} /></p><p>{typo(r.tag)}</p></div> : <p className="fl-soft">{need.length - made.length} {need.length - made.length === 1 ? 'thing changes' : 'things change'} when one says it.</p>}
      </>}
    </Frame>
  );
}

/* ── Renvoyer la balle: choose what you say, see where it goes ────────────── */
/** The way of the ball, from one side to the other: one arc for each reply. */
const Rally = ({ n, down }: { n: number; down?: boolean }) => {
  const x = (i: number) => 8 + (i % 2) * 284, arc = (i: number) => `C${x(i) + (i % 2 ? -70 : 70)} ${60 - i * 5} ${x(i + 1) + (i % 2 ? 70 : -70)} ${60 - i * 5} ${x(i + 1)} ${96 - i * 9}`;
  return <svg className="fl-rally" viewBox="0 0 300 116" aria-hidden="true"><path d="M0 112H140V92H160V112H300" /><path className="is-ball" d={`M8 104${Array.from({ length: n }, (_, i) => arc(i)).join('')}${down ? `C${x(n) + (n % 2 ? -40 : 40)} ${70 - n * 5} ${n % 2 ? 196 : 104} 60 ${n % 2 ? 186 : 114} 110` : ''}`} /></svg>;
};
export function Ball(given: Given) {
  const { ex, d } = read<'ball'>(given), g = useGame(ex), r = d.rounds[g.at];
  const ok = r ? r.options.findIndex(x => x.ok) : 0, last = g.bad[g.bad.length - 1];
  const now = !r ? undefined : g.won ? r.options[ok] : last === undefined ? undefined : r.options[Number(last)];
  return (
    <Frame ex={ex} g={g} className="fl-ball" said={now?.then} next="Next ball">
      <Rally n={(g.at * 2 + 1) % 9 + (g.won ? 1 : 0)} down={!g.won && last !== undefined} />
      {r && <>
        <div className="fl-they"><small>{typo(d.who)}</small><p lang="fr">{typo(r.they.fr)} <Say text={voiced(r.they)} voice={r.they.v} /></p><p>{typo(r.they.en)}</p></div>
        <Choices options={r.options.map(x => x.fr)} ok={ok} g={g} name="What do you say?" />
      </>}
    </Frame>
  );
}

/* ── Donner son avis: where does it stand on the line? ────────────────────── */
export function Scale(given: Given) {
  const { ex, d } = read<'scale'>(given), g = useGame(ex), r = d.rounds[g.at];
  const last = Number(g.bad[g.bad.length - 1] ?? 0);
  return (
    <Frame ex={ex} g={g} className="fl-scale" next="Next opinion" said={!r ? undefined : g.won ? r.why : last ? `${Math.abs(last - r.at) === 1 ? 'Close. ' : ''}${last < r.at ? 'It is more in favour than that.' : 'It is less in favour than that.'}` : undefined}>
      {r && <>
        <div className="fl-they"><p lang="fr">{typo(r.fr)} <Say text={voiced(r)} voice={r.v} /></p><p>{typo(r.en)}</p></div>
        <div className="fl-scale-line" role="group" aria-label={`From ${d.ends[0]} to ${d.ends[1]}`}>
          <svg viewBox="0 0 300 40" preserveAspectRatio="none" aria-hidden="true"><path d="M0 24C40 34 60 12 100 20S170 30 200 18S270 26 300 12" /></svg>
          {[1, 2, 3, 4, 5].map(n => <button key={n} type="button" aria-label={`${n} out of 5`} disabled={g.won || g.bad.includes(String(n))} className={g.won && n === r.at ? 'is-ok' : g.bad.includes(String(n)) ? 'is-no' : ''} onClick={() => (n === r.at ? g.win() : g.miss(n))}><i /></button>)}
        </div>
        <p className="fl-scale-ends"><span>{typo(d.ends[0])}</span><span>{typo(d.ends[1])}</span></p>
      </>}
    </Frame>
  );
}

/* ── Se rattraper: ask for the piece that is missing ──────────────────────── */
const Noise = ({ n }: { n: number }) => <svg className="fl-noise" viewBox={`0 0 ${n * 12} 20`} style={{ width: `${n * 0.62}em` }} role="img" aria-label="not heard"><path d={`M0 12${Array.from({ length: n }, () => `c4 -14 10 -10 6 0c-3 9 -9 6 -4 -2c3 -6 7 -4 10 2`).join('')}`} /></svg>;
export function Repair(given: Given) {
  const { ex, d } = read<'repair'>(given), g = useGame(ex), r = d.rounds[g.at];
  return (
    <Frame ex={ex} g={g} className="fl-repair" next="Next one" said={!r ? undefined : g.won ? r.why : g.bad.length ? 'They would answer, but not with the piece you need.' : undefined}>
      {r && <>
        <div className="fl-they"><p lang="fr">{r.they.split(/(\[[^\]]+\])/).map((t, i) => (t.startsWith('[') ? g.won ? <b key={i}>{typo(t.slice(1, -1))}</b> : <Noise key={i} n={Math.max(3, Math.round(t.length / 2.4))} /> : <span key={i}>{typo(t)}</span>))}</p><p>{typo(g.won ? r.en : r.need)}</p></div>
        <Choices options={r.options} ok={r.ok} g={g} name="What do you say?" />
      </>}
    </Frame>
  );
}

/* ── By ear: what was said? ───────────────────────────────────────────────── */
export function EarGame(given: Given) {
  const { ex, d } = read<'ear'>(given), g = useGame(ex), r = d.rounds[g.at];
  return (
    <Frame ex={ex} g={g} className="fl-ear-game" next="Next one" said={!r ? undefined : g.won ? r.why : g.bad.length ? 'Listen again: it is not that.' : undefined}>
      {r && <>
        <button type="button" className="fl-play" onClick={() => { void say(voiced(r), r.v); }}><svg viewBox="0 0 200 60" aria-hidden="true"><path d="M0 30H20C30 30 30 8 38 8S48 52 56 52S66 16 74 16S84 44 92 44S100 4 110 4S120 56 128 56S138 20 146 20S154 38 160 38S168 30 180 30H200" /></svg><span>{g.won ? 'Once more' : 'Listen'}</span></button>
        <p className="fl-ask">{g.won && !r.options.includes(r.fr) && <span lang="fr">{typo(r.fr)}</span>}{g.won ? typo(r.en) : <Rich text={r.ask ?? 'What did you hear?'} />}</p>
        <Choices options={r.options} ok={r.ok} g={g} name="What did you hear?" />
      </>}
    </Frame>
  );
}

/* ── Trente jours: with the voice, not after it ───────────────────────────── */
const WAYS = [['Listen', 'Only listen. Follow the line with your finger.'], ['Say it with the voice', 'At the same time as the voice, half a second behind. Do not stop.'], ['Say it alone', 'The text is hidden. Say it, then compare.']] as const;
export function Shadow(given: Given) {
  const { ex, d } = read<'shadow'>(given), g = useGame(ex), r = d.rounds[g.at];
  const go = () => {
    if (g.step < 2) void say(voiced(r), r.v).then(() => g.setStep(g.step + 1)); else { g.win(false); void say(voiced(r), r.v); }
  };
  return (
    <Frame ex={ex} g={g} className="fl-shadow" kicker="Out loud" next="Next sentence" end={<p>Same page tomorrow, same sentences. You will not be bored: each day, one more of them comes out by itself.</p>}>
      {r && <>
        <p className={classes('fl-big', g.step === 2 && !g.won && 'is-hidden')} lang="fr">{g.step === 2 && !g.won ? <Track n={r.fr.split(' / ').length} total={r.fr.split(' / ').length} label="The text is hidden" /> : <Breath text={r.fr} />}</p>
        <p className="fl-soft">{typo(r.en)}</p>
        <ol className="fl-ways">{WAYS.map(([name, how], i) => <li key={name} className={g.won || i < g.step ? 'is-done' : i === g.step ? 'is-now' : ''}><b>{name}</b><span>{how}</span></li>)}</ol>
        <div className="fl-buttons">{!g.won && <button type="button" className="fl-btn" onClick={go}>{['Play', 'Play and speak', 'I have said it'][g.step]}</button>}<button type="button" className="fl-btn is-plain" onClick={() => { void say(voiced(r), r.v); }}>Hear it again</button></div>
        <Recorder />
      </>}
    </Frame>
  );
}
