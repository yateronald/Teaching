// La Tour: a climb from A1 to C2. Six floors, six challenges and a gate per
// floor, three hearts, a timer, combos and three helps. Ends with the level
// reached, the skills, the mistakes to review and courses for what comes next.
// The questions are in tower.ts, the words of the screens in towerCopy.ts.
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  BellOutlined, BulbOutlined, CheckOutlined, ClockCircleOutlined, CloseOutlined, CommentOutlined, CopyOutlined,
  CrownOutlined, CustomerServiceOutlined, EditOutlined, FileTextOutlined, FireFilled, HeartFilled, UnlockOutlined,
  LaptopOutlined, LockOutlined, ReadOutlined, RedoOutlined, ShopOutlined, StarFilled, StepForwardOutlined,
  TrophyOutlined, ArrowUpOutlined, ArrowRightOutlined,
} from '@ant-design/icons';
import { chime, hasRecording, isMuted, speak, stop as stopAudio } from '../audio';
import { COURSES } from '../catalog';
import { LEVEL_COPY, levelPath } from '../levels';
import { celebrate } from '../player/EndScreen';
import { AudioButton, DocBody, seededShuffle } from '../player/common';
import { recordGame } from '../progress';
import { CourseCard } from '../shell';
import { minutesText } from '../minutes';
import { LEVELS, tx, type Lang, type Level, type T } from '../types';
import { GameFrame } from './frame';
import { gameById, gamePath } from './meta';
import { FLOORS, TOWER_SLOTS, answerFr, soundOnly, type TowerFloor, type TowerQ, type TowerSkill } from './tower';
import { ChatThread, MatchPairs, QuickSort, TypeAnswer } from './TowerPlay';
import { TOWER } from './towerCopy';
import { dailyDoneToday, readTower, saveTowerRun, startableFloors, towerNumber, type TowerMemory } from './towerStore';
import { dayStamp } from './words';
import './tower.css';

type Mode = 'climb' | 'daily';
type Stage = 'challenge' | 'gate' | 'backup';
type Mark = 'ok' | 'no' | 'skip';
type HelpKind = 'hint' | 'replay' | 'pass';
type Screen = 'start' | 'intro' | 'question' | 'gate' | 'cleared' | 'lift' | 'end';

interface Done { q: TowerQ; floor: number; stage: Stage; ok: boolean; pass?: boolean; timeout?: boolean; picked?: string; points: number }
interface Run {
  mode: Mode;
  practice: boolean;
  day: string;
  seed: string;
  start: number;
  floor: number;
  stage: Stage;
  queue: TowerQ[];
  idx: number;
  gateQ: TowerQ | null;
  hearts: number;
  score: number;
  combo: number;
  bestCombo: number;
  helps: Record<HelpKind, boolean>;
  marks: Mark[];
  gateMarks: Mark[];
  floorMistakes: number;
  floorPoints: number;
  results: Done[];
  cleared: { floor: number; stars: number; points: number }[];
  startedAt: number;
  endedAt: number;
  end: 'summit' | 'out' | null;
}
interface Outcome { ok: boolean; pass?: boolean; timeout?: boolean; picked?: string; left: number; limit: number }
interface Feedback { ok: boolean; pass?: boolean; timeout?: boolean; points: number; mult: number; praise: string }

/** The helps keep their French names in every language: they are part of the game. */
const HELP_NAMES: Record<HelpKind, string> = { hint: 'Indice', replay: 'Réécoute', pass: 'Passe' };
const FLOOR_ICONS = [BellOutlined, ShopOutlined, LaptopOutlined, CommentOutlined, BulbOutlined, CrownOutlined];
const SKILL_ICONS: Record<TowerSkill, React.ReactNode> = {
  listening: <CustomerServiceOutlined />,
  reading: <FileTextOutlined />,
  grammar: <EditOutlined />,
  vocabulary: <ReadOutlined />,
};
const SKILLS: TowerSkill[] = ['listening', 'reading', 'grammar', 'vocabulary'];
const HEARTS = 3;
const band = (l: Level) => `is-${l[0].toLowerCase()}`;
const hash = (s: string) => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619) >>> 0; return h; };
const multiplier = (combo: number) => (combo >= 10 ? 3 : combo >= 6 ? 2 : combo >= 3 ? 1.5 : 1);
const limitOf = (floor: TowerFloor, q: TowerQ) =>
  floor.time + (q.skill === 'reading' ? 20 : 0) + (q.kind === 'type' ? 15 : q.kind === 'match' || q.kind === 'sort' ? 12 : 0);
const fmt = towerNumber;
const optText = (o: T, lang: Lang) => (typeof o === 'string' ? o : tx(o, lang));

/** A question that cannot be answered without its sound is left out while the sound is off. */
const playable = (q: TowerQ) => !soundOnly(q) || (!isMuted() && hasRecording(q.audio!, q.voice ?? 'f'));

function choose(all: TowerQ[], seen: Set<string>): TowerQ {
  const ok = all.filter(playable);
  const pool = ok.length ? ok : all;
  const fresh = pool.filter(q => !seen.has(q.id));
  const from = fresh.length ? fresh : pool;
  return from[Math.floor(Math.random() * from.length)];
}

/** The question of the day in a pool, moved on to the next one that can be played. */
function ofTheDay(pool: TowerQ[], key: string): TowerQ {
  const start = hash(key) % pool.length;
  for (let k = 0; k < pool.length; k++) {
    const q = pool[(start + k) % pool.length];
    if (playable(q)) return q;
  }
  return pool[start];
}

function floorQuestions(fi: number, mode: Mode, day: string, seen: Set<string>): TowerQ[] {
  const f = FLOORS[fi];
  if (mode === 'daily') {
    const slot = TOWER_SLOTS[hash(`${day}|${f.level}`) % TOWER_SLOTS.length];
    return [ofTheDay(f.slots[slot], `${day}|${f.level}|${slot}`)];
  }
  return TOWER_SLOTS.map(s => choose(f.slots[s], seen));
}

function gateQuestion(fi: number, second: boolean, mode: Mode, day: string, seen: Set<string>): TowerQ {
  const f = FLOORS[fi];
  const skill = second ? (f.gate === 'listening' ? 'reading' : 'listening') : f.gate;
  const pool = f.gates[skill];
  return mode === 'daily' ? ofTheDay(pool, `${day}|${f.level}|gate|${skill}`) : choose(pool, seen);
}

/** What the learner should have answered, as shown after the question. */
function rightText(q: TowerQ, lang: Lang): { text: string; fr: boolean } {
  if (q.kind === 'order') return { text: q.words.join(' '), fr: true };
  if (q.kind === 'mistake') return { text: q.fix, fr: true };
  if (q.kind === 'type') return { text: q.fr ? q.fr.replace('___', q.answer) : q.answer, fr: true };
  if (q.kind === 'match') return { text: q.pairs.map(([a, c]) => `${a} → ${c}`).join(' · '), fr: false };
  if (q.kind === 'sort') return { text: q.bins.map((bin, k) => `${tx(bin, lang)} → ${q.items.filter(it => it[1] === k).map(it => it[0]).join(', ')}`).join(' · '), fr: false };
  const said = answerFr(q);
  return said ? { text: said, fr: true } : { text: optText(q.options[0], lang), fr: false };
}

function recommend(level: Level) {
  const idx = LEVELS.indexOf(level);
  const target = LEVELS[Math.min(idx + 1, LEVELS.length - 1)];
  return COURSES.filter(c => c.levels.length === 1 && (c.levels[0] === level || c.levels[0] === target)).slice(0, 3);
}

/** The highest floor whose gate was passed in this run (-1: none). */
const topOf = (run: Run) => (run.cleared.length ? Math.max(...run.cleared.map(c => c.floor)) : -1);

function shareText(run: Run, lang: Lang) {
  const t = TOWER[lang];
  const top = topOf(run);
  const last = run.results.length ? Math.max(...run.results.map(r => r.floor)) : run.start;
  const lines: string[] = [];
  for (let i = run.start; i <= last; i++) {
    const rs = run.results.filter(r => r.floor === i);
    const cells = rs.filter(r => r.stage === 'challenge').map(r => (r.pass ? '⬜' : r.ok ? '🟩' : '🟥')).join('');
    const gates = rs.filter(r => r.stage !== 'challenge').map(r => (r.ok ? '🔓' : '🔒')).join('');
    lines.unshift(`${FLOORS[i].lift.padEnd(3, ' ')} ${cells} ${gates}`.trimEnd());
  }
  const head = `La Tour${run.mode === 'daily' ? ` · ${run.day}` : ''} · ${top >= 0 ? FLOORS[top].level : 'A1…'} · ${fmt(run.score, lang)} ${t.pts}`;
  const url = typeof window === 'undefined' ? '' : `${window.location.origin}${gamePath(gameById('tower'), lang)}`;
  return [head, ...lines, url].filter(Boolean).join('\n');
}

// ── Small pieces ──

function LevelBadge({ level, size }: { level: Level; size?: 'lg' }) {
  return <span className={`lt-level ${band(level)}${size ? ` is-${size}` : ''}`}>{level}</span>;
}

function HeartsRow({ n, label }: { n: number; label: string }) {
  return (
    <span className="lt-hearts" aria-label={`${n} ${label}`}>
      {Array.from({ length: HEARTS }, (_, i) => (
        <motion.span key={`${i}-${i < n}`} initial={i >= n ? { scale: 1.5 } : false} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 400, damping: 12 }}>
          <HeartFilled className={i < n ? '' : 'is-lost'} />
        </motion.span>
      ))}
    </span>
  );
}

function StarRow({ n, size }: { n: number; size?: 'sm' }) {
  return (
    <span className={`lt-stars${size ? ` is-${size}` : ''}`} aria-label={`${n} / 3`}>
      {[0, 1, 2].map(i => <StarFilled key={i} className={i < n ? '' : 'is-off'} />)}
    </span>
  );
}

function Flag() {
  return (
    <svg className="lt-flag" viewBox="0 0 64 60" aria-hidden>
      <rect x="18" y="6" width="3" height="54" rx="1.5" fill="#8b93a6" />
      <path d="M21 8 C 34 2, 40 14, 58 8 L 58 30 C 40 36, 34 24, 21 30 Z" fill="var(--gold)" />
      <circle cx="19.5" cy="5" r="4" fill="var(--gold)" />
    </svg>
  );
}

interface TowerRow { stars?: number; state: 'done' | 'here' | 'open' | 'locked' | 'failed' }

/** The building: the six floors from the top (C2) down to the ground floor. */
function TowerView({ lang, rows, compact }: { lang: Lang; rows: TowerRow[]; compact?: boolean }) {
  const t = TOWER[lang];
  return (
    <div className={`lt-tower${compact ? ' is-compact' : ''}`} aria-label={t.floorsTitle}>
      <Flag />
      {FLOORS.map((f, i) => ({ f, i })).reverse().map(({ f, i }) => {
        const r = rows[i];
        const Icon = FLOOR_ICONS[i];
        return (
          <div key={f.level} className={`lt-floor ${band(f.level)} is-${r.state}`} style={{ ['--w' as string]: `${100 - i * 5}%` }}>
            <span className="lt-fnum">{f.lift}</span>
            <span className="lt-fname">
              <Icon aria-hidden /> {tx(f.room, lang)}
              {!compact && <small>{tx(f.name, lang)}</small>}
            </span>
            <span className="lt-fright">
              {r.state === 'locked' ? <LockOutlined className="lt-lock" aria-label={t.locked} /> : r.stars ? <StarRow n={r.stars} size="sm" /> : null}
              <LevelBadge level={f.level} />
            </span>
          </div>
        );
      })}
      <div className="lt-ground" />
    </div>
  );
}

function useCountdown(limit: number, running: boolean, onEnd: () => void) {
  const [tenths, setTenths] = useState(limit * 10);
  const end = useRef(onEnd);
  end.current = onEnd;
  const fired = useRef(false);
  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => { if (!document.hidden) setTenths(v => Math.max(0, v - 1)); }, 100);
    return () => window.clearInterval(id);
  }, [running]);
  useEffect(() => {
    if (tenths === 0 && running && !fired.current) { fired.current = true; end.current(); }
  }, [tenths, running]);
  return tenths / 10;
}

function TimerBar({ left, limit, waiting, label }: { left: number; limit: number; waiting: boolean; label: string }) {
  const low = !waiting && left <= Math.min(10, limit * 0.25);
  return (
    <div className={`lt-timer${low ? ' is-low' : ''}${waiting ? ' is-wait' : ''}`} role="timer" aria-label={`${Math.ceil(left)} ${label}`}>
      <ClockCircleOutlined aria-hidden />
      <div className="lt-timer-track"><div className="lt-timer-fill" style={{ transform: `scaleX(${left / limit})` }} /></div>
      <span className="lt-timer-num">{Math.ceil(left)}s</span>
    </div>
  );
}

// ── One question ──

type AudioState = 'none' | 'wait' | 'playing' | 'done' | 'text' | 'muted';

function QuestionCard({ q, floor, lang, stage, seed, helps, onHelp, onAnswer, locked }: {
  q: TowerQ;
  floor: TowerFloor;
  lang: Lang;
  stage: Stage;
  seed: string;
  helps: Record<HelpKind, boolean>;
  onHelp: (k: HelpKind) => void;
  onAnswer: (o: Outcome) => void;
  locked: boolean;
}) {
  const t = TOWER[lang];
  const limit = limitOf(floor, q);
  const isGate = stage !== 'challenge';
  const audioText = q.kind === 'mcq' || q.kind === 'type' ? q.audio : undefined;
  const voice = q.kind === 'mcq' || q.kind === 'type' ? q.voice ?? 'f' : 'f';
  const hidden = soundOnly(q);
  const [audio, setAudio] = useState<AudioState>(() => (!audioText ? 'none' : hasRecording(audioText, voice) ? 'wait' : 'text'));

  const play = useCallback(() => {
    if (!audioText) return;
    if (isMuted()) { setAudio('muted'); return; }
    setAudio('playing');
    speak(audioText, { voice, rate: floor.rate }).then(() => setAudio(a => (a === 'playing' ? 'done' : a)));
  }, [audioText, voice, floor.rate]);
  useEffect(() => {
    if (audio !== 'wait') return;
    const id = window.setTimeout(play, 700);
    return () => window.clearTimeout(id);
    // The first play only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => () => stopAudio(), []);

  const running = !locked && (audio === 'none' || audio === 'done' || audio === 'text' || audio === 'muted');
  const leftRef = useRef(limit);
  const answer = (o: Omit<Outcome, 'left' | 'limit'>) => { if (!locked) { stopAudio(); onAnswer({ ...o, left: leftRef.current, limit }); } };
  const draft = useRef('');
  const left = useCountdown(limit, running, () => answer({ ok: false, timeout: true, picked: q.kind === 'order' ? built() : draft.current || undefined }));
  leftRef.current = left;

  // Multiple choice
  const order = useMemo(() => (q.kind === 'mcq' ? seededShuffle(q.options.map((_, i) => i), `${seed}-${q.id}`) : []), [q, seed]);
  const [picked, setPicked] = useState<number | null>(null);
  const [removed, setRemoved] = useState<number[]>([]);
  // Word order
  const bank = useMemo(() => (q.kind === 'order' ? seededShuffle([...q.words, ...(q.extra ?? [])], `${seed}-${q.id}`) : []), [q, seed]);
  const [placed, setPlaced] = useState<number[]>([]);
  const [fixed, setFixed] = useState(0);
  // Find the mistake
  const [tapped, setTapped] = useState<number | null>(null);
  const [gone, setGone] = useState<number[]>([]);
  // Typed answers, pairs, quick sort: the help is applied by the game itself.
  const [hinted, setHinted] = useState(false);
  const done = (ok: boolean, said: string) => answer({ ok, picked: said || undefined });
  const onDraft = (said: string) => { draft.current = said; };

  const built = () => placed.map(i => bank[i]).join(' ');

  const pick = (i: number) => {
    if (locked || q.kind !== 'mcq') return;
    setPicked(i);
    answer({ ok: i === 0, picked: optText(q.options[i], lang) });
  };
  const check = () => {
    if (locked || q.kind !== 'order' || placed.length !== q.words.length) return;
    answer({ ok: built() === q.words.join(' '), picked: built() });
  };
  const tap = (i: number) => {
    if (locked || q.kind !== 'mistake') return;
    setTapped(i);
    answer({ ok: i === q.wrong, picked: q.words[i] });
  };

  const hint = () => {
    if (!helps.hint || locked) return;
    if (q.kind === 'mcq') {
      const wrong = order.filter(i => i !== 0 && !removed.includes(i));
      setRemoved(seededShuffle(wrong, `${seed}-hint`).slice(0, Math.min(2, wrong.length - 1)));
    } else if (q.kind === 'order') {
      const used = new Set<number>();
      const first = q.words.slice(0, 2).map(w => { const i = bank.findIndex((x, k) => x === w && !used.has(k)); used.add(i); return i; });
      setPlaced(first);
      setFixed(2);
    } else if (q.kind === 'mistake') {
      const others = q.words.map((_, i) => i).filter(i => i !== q.wrong);
      setGone(seededShuffle(others, `${seed}-hint`).slice(0, Math.floor(others.length / 2)));
    } else {
      setHinted(true);
    }
    onHelp('hint');
  };
  const replay = () => {
    if (!helps.replay || locked || audio !== 'done') return;
    onHelp('replay');
    play();
  };
  const pass = () => {
    if (!helps.pass || locked || isGate) return;
    stopAudio();
    onAnswer({ ok: false, pass: true, left: leftRef.current, limit });
  };

  // Keys: 1 to 4 for the options, Enter to check an order.
  useEffect(() => {
    if (locked) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (q.kind === 'mcq') {
        const n = Number(e.key);
        const visible = order.filter(i => !removed.includes(i));
        if (n >= 1 && n <= visible.length) { e.preventDefault(); pick(visible[n - 1]); }
      } else if (q.kind === 'order' && e.key === 'Enter' && !(e.target instanceof HTMLButtonElement)) {
        e.preventDefault();
        check();
      } else if (q.kind === 'order' && e.key === 'Backspace' && placed.length > fixed) {
        setPlaced(p => p.slice(0, -1));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const frParts = q.kind === 'mcq' && q.fr ? q.fr.split('___') : null;
  const frOptions = q.kind === 'mcq' && typeof q.options[0] === 'string';
  const waiting = audio === 'wait' || audio === 'playing';
  const hintLabel = t.hintSub[q.kind];

  return (
    <div className={`lt-card${isGate ? ' is-gate' : ''}`}>
      <div className="lt-qhead">
        <div className="lt-chips">
          {isGate && <span className="lt-skill is-gate"><UnlockOutlined /> {t.gateChip}</span>}
          {stage === 'backup' && <span className="lt-skill is-second"><RedoOutlined /> {t.secondChip}</span>}
          <span className="lt-skill">{SKILL_ICONS[q.skill]} {t.skill[q.skill]}</span>
          {q.twist && <span className="lt-skill is-twist">{t.twist[q.twist]}</span>}
        </div>
        <TimerBar left={left} limit={limit} waiting={waiting} label={t.seconds} />
      </div>

      <h2 className="lt-prompt">{tx(q.prompt, lang)}</h2>

      {/* A dictation without its recording only shows the first letters (in TypeAnswer). */}
      {audioText && !(hidden && audio === 'text') && (
        <>
          <div
            className={`lt-audio is-${audio}${audio === 'muted' && hidden ? ' is-tap' : ''}`}
            onClick={audio === 'muted' && hidden ? play : undefined}
          >
            <span className="lt-play" aria-hidden><CustomerServiceOutlined /></span>
            <span className="lt-wave" aria-hidden>{Array.from({ length: 9 }, (_, i) => <i key={i} />)}</span>
            <span className="lt-audio-label" role="status">
              <b>{audio === 'wait' ? t.listenWait : audio === 'playing' ? t.listenPlaying : audio === 'done' ? t.listenDone : audio === 'muted' ? (hidden ? t.listenMutedTap : t.listenMuted) : t.listenText}</b>
              {(audio === 'wait' || audio === 'playing') && t.listenOnce}
              {audio === 'done' && !locked && (helps.replay ? t.listenReplay : t.listenNoReplay)}
            </span>
          </div>
          {(audio === 'text' || audio === 'muted') && !hidden && <p className="lt-transcript" lang="fr">« {audioText} »</p>}
        </>
      )}

      {q.kind === 'mcq' && q.picture && <div className="lt-pic" aria-hidden>{q.picture}</div>}

      {q.kind === 'mcq' && q.doc && (
        <article className={`lx-doc lt-doc${q.doc.look ? ` is-${q.doc.look}` : ''}`} lang="fr">
          <header><FileTextOutlined aria-hidden />{q.doc.title ? tx(q.doc.title, lang) : 'Document'}</header>
          <DocBody text={q.doc.text} />
        </article>
      )}

      {frParts && (
        <p className="lt-fr" lang="fr">
          {frParts.map((part, i) => (
            <span key={i}>
              {part}
              {i < frParts.length - 1 && (
                locked
                  ? <b className="lt-gap is-ok">{optText(q.kind === 'mcq' ? q.options[0] : '', lang)}</b>
                  : <b className="lt-gap">{' '}</b>
              )}
            </span>
          ))}
        </p>
      )}

      {q.kind === 'mcq' && q.chat && <ChatThread q={q} lang={lang} locked={locked} picked={picked !== null ? optText(q.options[picked], lang) : null} />}

      {q.kind === 'type' && (
        <TypeAnswer q={q} lang={lang} locked={locked} hinted={hinted} seed={seed} onDone={done} onDraft={onDraft} spell={!!q.audio && audio === 'text'} />
      )}
      {q.kind === 'match' && <MatchPairs q={q} lang={lang} locked={locked} hinted={hinted} seed={seed} onDone={done} onDraft={onDraft} />}
      {q.kind === 'sort' && <QuickSort q={q} lang={lang} locked={locked} hinted={hinted} seed={seed} onDone={done} onDraft={onDraft} />}

      {q.kind === 'mcq' && (
        <div className={`lt-options${frOptions ? ' is-fr' : ''}`} role="radiogroup" aria-label={tx(q.prompt, lang)}>
          {order.filter(i => !removed.includes(i) || locked).map((i, k) => {
            const o = q.options[i];
            const state = removed.includes(i) ? 'is-removed' : locked ? (i === 0 ? 'is-ok' : i === picked ? 'is-no' : 'is-dim') : '';
            return (
              <motion.button
                key={i}
                type="button"
                role="radio"
                aria-checked={picked === i}
                disabled={locked || removed.includes(i)}
                className={`lt-option ${state}`}
                onClick={() => pick(i)}
                initial={{ opacity: 0, y: 8 }}
                animate={locked && i === picked && i !== 0 ? { opacity: 1, y: 0, x: [0, -7, 7, -4, 4, 0] } : { opacity: 1, y: 0 }}
                transition={{ delay: locked ? 0 : 0.04 + k * 0.05, duration: locked ? 0.4 : 0.25 }}
                lang={typeof o === 'string' ? 'fr' : undefined}
              >
                <kbd>{k + 1}</kbd>
                <span>{optText(o, lang)}</span>
                {locked && i === 0 && <CheckOutlined className="lt-opt-mark" />}
                {locked && i === picked && i !== 0 && <CloseOutlined className="lt-opt-mark" />}
              </motion.button>
            );
          })}
        </div>
      )}

      {q.kind === 'order' && (
        <>
          {lang === 'en' && q.tr && <p className="lt-meaning"><span>{t.meaning}</span> {tx(q.tr, lang)}</p>}
          <div className={`lt-slots${locked ? (built() === q.words.join(' ') ? ' is-ok' : ' is-no') : ''}`} lang="fr">
            {placed.length === 0 && <span className="lt-slots-empty">{t.buildHere}</span>}
            {placed.map((bi, k) => (
              <motion.button
                layout
                key={bi}
                type="button"
                className={`lt-tile${k < fixed ? ' is-fixed' : ''}`}
                disabled={locked || k < fixed}
                onClick={() => setPlaced(p => p.filter(x => x !== bi))}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
              >{bank[bi]}</motion.button>
            ))}
          </div>
          <div className="lt-bank" lang="fr">
            {bank.map((w, bi) => (
              <button
                key={bi}
                type="button"
                className={`lt-tile${placed.includes(bi) ? ' is-used' : ''}`}
                disabled={locked || placed.includes(bi)}
                onClick={() => setPlaced(p => [...p, bi])}
              >{w}</button>
            ))}
          </div>
          {!locked && (
            <div className="lt-row">
              <button type="button" className="lt-btn" disabled={placed.length !== q.words.length} onClick={check}><CheckOutlined />{t.check}</button>
              <button type="button" className="lt-btn is-ghost" disabled={placed.length <= fixed} onClick={() => setPlaced(p => p.slice(0, fixed))}>{t.clear}</button>
            </div>
          )}
        </>
      )}

      {q.kind === 'mistake' && (
        <>
          {!locked && <p className="lt-hintline">{t.tapWrong}</p>}
          <div className="lt-words" lang="fr">
            {q.words.map((w, i) => {
              const state = locked
                ? (i === q.wrong ? (tapped === q.wrong ? 'is-found' : 'is-wrong') : i === tapped ? 'is-picked' : '')
                : gone.includes(i) ? 'is-gone' : '';
              return (
                <motion.button
                  key={i}
                  type="button"
                  className={`lt-word ${state}`}
                  disabled={locked || gone.includes(i)}
                  onClick={() => tap(i)}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.03 * i }}
                >{w}</motion.button>
              );
            })}
          </div>
        </>
      )}

      <div className="lt-helps" role="group" aria-label={t.helps}>
        <button type="button" className="lt-help" disabled={!helps.hint || locked || hinted || (q.kind === 'mcq' && removed.length > 0)} onClick={hint}>
          <BulbOutlined /> {HELP_NAMES.hint} <small>{hintLabel}</small>
        </button>
        <button type="button" className="lt-help" disabled={!helps.replay || locked || audio !== 'done'} onClick={replay}>
          <RedoOutlined /> {HELP_NAMES.replay} <small>{t.replaySub}</small>
        </button>
        <button type="button" className="lt-help" disabled={!helps.pass || locked || isGate} onClick={pass}>
          <StepForwardOutlined /> {HELP_NAMES.pass} <small>{t.passSub}</small>
        </button>
        <span className="lt-helps-note">{q.kind === 'mcq' ? `${t.keys} · ` : q.kind === 'sort' ? `${t.sortKeys} · ` : ''}{t.helpsNote}</span>
      </div>
    </div>
  );
}

/** After an answer: the right answer, its sound and why. */
function Explain({ q, lang, ok }: { q: TowerQ; lang: Lang; ok: boolean }) {
  const t = TOWER[lang];
  const right = rightText(q, lang);
  const heard = q.kind === 'mcq' || q.kind === 'type' ? q.audio : undefined;
  // A dictation's sentence is already the answer.
  const audioText = heard && heard !== right.text ? heard : undefined;
  // Pairs and sorts show their answer on the board.
  const board = q.kind === 'match' || q.kind === 'sort';
  const box = useRef<HTMLElement>(null);
  // Bring it into view above the footer once it has appeared.
  useEffect(() => {
    const id = window.setTimeout(() => box.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }), 260);
    return () => window.clearTimeout(id);
  }, []);
  return (
    <motion.section ref={box} className={`lt-explain${ok ? ' is-ok' : ' is-no'}`} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
      {!board && (
        <p className="lt-explain-answer">
          <span>{t.answerIs}</span>
          <b lang={right.fr ? 'fr' : undefined}>{right.text}</b>
          {right.fr && <AudioButton text={right.text} lang={lang} size="sm" />}
        </p>
      )}
      {q.kind === 'order' && q.tr && lang === 'en' && <p className="lt-explain-tr">{t.meaning} {tx(q.tr, lang)}</p>}
      {audioText && (
        <p className="lt-explain-tr lt-explain-audio" lang="fr">
          <AudioButton text={audioText} voice={q.kind === 'mcq' || q.kind === 'type' ? q.voice : undefined} lang={lang} size="sm" />
          <span>« {audioText} »</span>
        </p>
      )}
      {q.explain && <p className="lt-explain-why"><BulbOutlined aria-hidden /> <span>{tx(q.explain, lang)}</span></p>}
    </motion.section>
  );
}

// ── Doors, lift and floors ──

function Door({ open }: { open: boolean }) {
  return (
    <svg className="lt-door" viewBox="0 0 120 150" aria-hidden>
      <path d="M8 148 V58 A52 52 0 0 1 112 58 V148 Z" fill="#0a1a40" stroke="#f3c25a" strokeWidth="4" />
      <motion.g style={{ originX: '16px' }} animate={{ scaleX: open ? 0.08 : 1 }} transition={{ duration: 0.7, ease: [0.65, 0, 0.35, 1] }}>
        <path d="M16 146 V60 A44 44 0 0 1 104 60 V146 Z" fill="#2a4a85" />
        <path d="M26 140 V64 A34 34 0 0 1 94 64 V140 Z" fill="none" stroke="rgba(255,255,255,.16)" strokeWidth="2" />
        <circle cx="88" cy="100" r="5" fill="#f3c25a" />
        <path d="M60 78 a8 8 0 1 1 0.01 0 M57 86 h6 l3 18 h-12 z" fill="#f3c25a" opacity=".9" />
      </motion.g>
      {open && <motion.circle cx="60" cy="100" r="30" fill="#f3c25a" initial={{ opacity: 0.7, scale: 0.2 }} animate={{ opacity: 0, scale: 2.4 }} transition={{ duration: 0.8 }} />}
    </svg>
  );
}

function LiftShaft({ from, lang, onDone }: { from: number; lang: Lang; onDone: () => void }) {
  const t = TOWER[lang];
  const to = from + 1;
  const stop = 38;
  const [at, setAt] = useState(from);
  useEffect(() => {
    const a = window.setTimeout(() => setAt(to), 250);
    const b = window.setTimeout(() => chime('done'), 1500);
    const c = window.setTimeout(onDone, 2100);
    return () => { window.clearTimeout(a); window.clearTimeout(b); window.clearTimeout(c); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <div className="lt-center">
      <div className="lt-liftbox">
        <p className="lt-kicker"><ArrowUpOutlined /> {t.liftGoing}</p>
        <div className="lt-shaft" style={{ height: FLOORS.length * stop + 24 }}>
          <div className="lt-shaft-line" />
          {FLOORS.map((f, i) => (
            <div key={f.level} className={`lt-stop${i < to ? ' is-done' : ''}${i === to ? ' is-next' : ''}`} style={{ bottom: 12 + i * stop }}>
              <b>{f.lift}</b> <LevelBadge level={f.level} /> <span>{tx(f.room, lang)}</span>
            </div>
          ))}
          <motion.div className="lt-cabin" initial={{ bottom: 14 + from * stop }} animate={{ bottom: 14 + at * stop }} transition={{ duration: 1.25, ease: [0.65, 0, 0.35, 1] }}>
            <ArrowUpOutlined />
          </motion.div>
        </div>
      </div>
    </div>
  );
}

// ── The start ──

function StartView({ lang, mem, onStart }: { lang: Lang; mem: TowerMemory; onStart: (mode: Mode, start: number, practice: boolean) => void }) {
  const t = TOWER[lang];
  const [mode, setMode] = useState<Mode>('climb');
  const floors = startableFloors(mem);
  const [from, setFrom] = useState(0);
  const done = dailyDoneToday(mem);
  const startAt = mode === 'climb' ? from : 0;
  const rows: TowerRow[] = FLOORS.map((_, i) => ({
    stars: mem.stars[i],
    // Today's tower opens every floor; the full climb opens one floor past the highest gate.
    state: i === startAt ? 'here' : i <= mem.top ? 'done' : mode === 'daily' || i <= mem.top + 1 ? 'open' : 'locked',
  }));
  return (
    <div className="lt-start">
      <div className="lt-hero">
        <div>
          <p className="lt-kicker">{t.kicker}</p>
          <h2 className="lt-title">{t.title}</h2>
          <p className="lt-sub">{t.sub}</p>
          <p className="lt-lead">{t.lead}</p>
          {(mem.best > 0 || mem.top >= 0) && (
            <div className="lt-best">
              <span className="lt-best-ico"><TrophyOutlined /></span>
              <div><small>{t.bestScore}</small><b>{fmt(mem.best, lang)}</b></div>
              <div><small>{t.topLevel}</small><b>{mem.top >= 0 ? FLOORS[mem.top].level : t.notYet}</b></div>
            </div>
          )}
          <div className="lt-modes" role="radiogroup">
            <button type="button" role="radio" aria-checked={mode === 'climb'} className="lt-mode" onClick={() => setMode('climb')}>
              <b><ArrowUpOutlined /> {t.modeClimb}</b><span>{t.modeClimbSub}</span>
            </button>
            <button type="button" role="radio" aria-checked={mode === 'daily'} className="lt-mode" onClick={() => setMode('daily')}>
              <b><StarFilled /> {t.modeDaily}</b>
              <span>{done && mem.daily ? `${t.dailyDone} · ${fmt(mem.daily.score, lang)} ${t.pts}` : t.modeDailySub}</span>
            </button>
          </div>
          {mode === 'climb' && floors.length > 1 && (
            <div className="lt-from">
              <span className="lt-from-label">{t.startFrom}</span>
              <div className="lt-liftbtns" role="radiogroup" aria-label={t.startFrom}>
                {floors.map(i => (
                  <button key={i} type="button" role="radio" aria-checked={from === i} onClick={() => setFrom(i)}>
                    <b>{FLOORS[i].lift}</b><small>{FLOORS[i].level}</small>
                  </button>
                ))}
              </div>
              <p>{t.startFromHint}</p>
            </div>
          )}
          <button type="button" className="lt-btn is-gold is-big" onClick={() => onStart(mode, startAt, mode === 'daily' && done)}>
            <ArrowUpOutlined />{mode === 'daily' ? (done ? t.dailyPractice : t.startDaily) : t.start}
          </button>
        </div>
        <TowerView lang={lang} rows={rows} />
      </div>
      <ul className="lt-rules">
        {t.rules.map(([title, text], i) => (
          <li key={i} className="lt-rule">
            <span className="lt-rule-ico">{[<HeartFilled key="h" />, <ClockCircleOutlined key="c" />, <UnlockOutlined key="k" />, <BulbOutlined key="b" />][i]}</span>
            <b>{title}</b>
            <p>{text}</p>
          </li>
        ))}
      </ul>
      <p className="lt-comborule"><FireFilled /> {t.comboRule}</p>
    </div>
  );
}

// ── The end ──

function EndView({ run, lang, isBest, onAgain, onClose }: { run: Run; lang: Lang; isBest: boolean; onAgain: () => void; onClose: () => void }) {
  const t = TOWER[lang];
  const [copied, setCopied] = useState(false);
  const top = topOf(run);
  const level = top >= 0 ? FLOORS[top].level : null;
  const answered = run.results.filter(r => !r.pass);
  const right = answered.filter(r => r.ok).length;
  const skills = SKILLS.map(s => { const l = answered.filter(r => r.q.skill === s); return { s, ok: l.filter(r => r.ok).length, n: l.length }; }).filter(x => x.n > 0);
  const mistakes = run.results.filter(r => !r.ok && !r.pass);
  const seconds = Math.max(1, Math.round((run.endedAt - run.startedAt) / 1000));
  const time = `${minutesText(Math.floor(seconds / 60), lang)} ${String(seconds % 60).padStart(2, '0')}`;
  const recoLevel: Level = level ?? (run.start > 0 ? FLOORS[run.start - 1].level : 'A1');
  const courses = recommend(recoLevel);
  const failedAt = run.end === 'out' ? (run.results[run.results.length - 1]?.floor ?? run.start) : -1;
  const lastFloor = Math.max(run.start, ...run.results.map(r => r.floor));
  const title = run.mode === 'daily' ? t.endDaily : run.end === 'summit' ? t.endSummit : t.endFall;
  const copy = () => {
    navigator.clipboard?.writeText(shareText(run, lang)).then(() => { setCopied(true); window.setTimeout(() => setCopied(false), 2000); }, () => {});
  };

  return (
    <div className="lt-end">
      <motion.div className="lt-result" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}>
        <div>
          <p className="lt-result-why">{title}</p>
          {level ? (
            <>
              <h2>{t.levelReached}</h2>
              <p className="lt-result-level"><LevelBadge level={level} size="lg" /><b>{tx(LEVEL_COPY[level].name, lang)}</b></p>
              <p>{tx(LEVEL_COPY[level].canDo, lang)}</p>
            </>
          ) : run.start > 0 ? (
            <><h2>{t.notConfirmed}</h2><p>{t.notConfirmedText(FLOORS[run.start].level)}</p></>
          ) : (
            <><h2>{t.noLevel}</h2><p>{t.noLevelText}</p></>
          )}
          {run.practice && <p className="lt-note">{t.practiceNote}</p>}
          {run.mode === 'daily' && !run.practice && <p className="lt-muted">{t.dailyNext}</p>}
        </div>
        <div className="lt-score-big">
          <small>{t.points}</small>
          <b>{fmt(run.score, lang)}</b>
          {isBest && <span className="lt-newbest"><TrophyOutlined /> {t.newBest}</span>}
        </div>
      </motion.div>

      <dl className="lt-tiles">
        <div><dt>{right}/{answered.length}</dt><dd>{t.statRight}</dd></div>
        <div><dt><FireFilled className="lt-fire" /> {run.bestCombo}</dt><dd>{t.statCombo}</dd></div>
        <div><dt>{run.cleared.length}</dt><dd>{t.statFloors}</dd></div>
        <div><dt>{time}</dt><dd>{t.statTime}</dd></div>
      </dl>

      <div className="lt-end-grid">
        <section className="lt-panel">
          <h3>{t.skillsTitle}</h3>
          <p>{t.skillsSub}</p>
          {skills.map(({ s, ok, n }) => (
            <div key={s} className="lt-skill-row">
              <span>{SKILL_ICONS[s]} {t.skill[s]}</span>
              <div className="lt-skill-track" role="img" aria-label={`${ok} / ${n}`}>
                <motion.div className="lt-skill-fill" initial={{ width: 0 }} animate={{ width: `${(ok / n) * 100}%` }} transition={{ duration: 0.8, delay: 0.2 }} />
              </div>
              <em>{ok}/{n}</em>
            </div>
          ))}
        </section>
        <section className="lt-panel">
          <h3>{t.floorsDone}</h3>
          <div className="lt-floor-list">
            {FLOORS.map((f, i) => ({ f, i })).reverse().map(({ f, i }) => {
              const c = run.cleared.find(x => x.floor === i);
              const reached = i >= run.start && i <= lastFloor;
              return (
                <div key={f.level} className={`lt-floor-row${reached ? '' : ' is-off'}${i === failedAt && !c ? ' is-failed' : ''}`}>
                  <b>{f.lift}</b>
                  <span><LevelBadge level={f.level} /> {tx(f.room, lang)}</span>
                  {c ? <StarRow n={c.stars} size="sm" /> : i === failedAt ? <LockOutlined className="lt-lock is-no" /> : <span className="lt-dot" />}
                </div>
              );
            })}
          </div>
        </section>
      </div>

      <section className="lt-share">
        <small>{t.shareKicker}</small>
        <h3>{t.shareTitle}</h3>
        <p>{t.shareText}</p>
        <pre>{shareText(run, lang)}</pre>
        <button type="button" className="lt-btn is-gold is-small" onClick={copy}>{copied ? <CheckOutlined /> : <CopyOutlined />}{copied ? t.copied : t.share}</button>
      </section>

      {courses.length > 0 && (
        <section className="lt-reco">
          <div className="lt-reco-head">
            <div><h3>{t.recoTitle}</h3><p>{t.recoSub(recoLevel)}</p></div>
            <Link className="lt-link" to={levelPath(recoLevel, lang)}>{t.levelPage(recoLevel)} <ArrowRightOutlined /></Link>
          </div>
          <div className="lt-reco-grid">{courses.map(c => <CourseCard key={c.id} course={c} lang={lang} compact />)}</div>
        </section>
      )}

      <section className="lt-review-panel">
        <h3>{t.reviewTitle}</h3>
        {mistakes.length === 0 ? <p className="lt-review-empty">{t.reviewNone}</p> : (
          <div className="lt-review">
            {mistakes.map((r, i) => {
              const ans = rightText(r.q, lang);
              return (
                <article key={i} className="lt-review-item">
                  <header>
                    <LevelBadge level={FLOORS[r.floor].level} />
                    <span>{SKILL_ICONS[r.q.skill]} {t.skill[r.q.skill]}</span>
                    {r.stage !== 'challenge' && <span className="lt-skill is-gate"><UnlockOutlined /> {t.gateChip}</span>}
                  </header>
                  <p className="lt-rq">{tx(r.q.prompt, lang)}</p>
                  {(r.q.kind === 'mcq' || r.q.kind === 'type') && r.q.fr && <p className="lt-rfr" lang="fr">{r.q.fr.replace('___', '…')}</p>}
                  <p className="lt-ra is-no">{t.yourAnswer} {r.timeout && !r.picked ? t.noAnswer : <span lang="fr">{r.picked}</span>}</p>
                  <p className="lt-ra is-ok">
                    <CheckOutlined /> <span lang={ans.fr ? 'fr' : undefined}>{ans.text}</span>
                    {ans.fr && <AudioButton text={ans.text} lang={lang} size="sm" />}
                  </p>
                  {r.q.explain && <p className="lt-rx">{tx(r.q.explain, lang)}</p>}
                </article>
              );
            })}
          </div>
        )}
      </section>

      <p className="lt-honest">{t.honest}</p>
      <div className="lt-end-actions">
        <button type="button" className="lt-btn" onClick={onAgain}><RedoOutlined />{t.again}</button>
        <button type="button" className="lt-btn is-ghost" onClick={onClose}>{t.close}</button>
      </div>
    </div>
  );
}

// ── The game ──

export default function LaTour({ lang, onClose }: { lang: Lang; onClose: () => void }) {
  const t = TOWER[lang];
  const [mem, setMem] = useState<TowerMemory>(() => readTower());
  const [screen, setScreen] = useState<Screen>('start');
  const [run, setRun] = useState<Run | null>(null);
  const [fb, setFb] = useState<Feedback | null>(null);
  const [gain, setGain] = useState<{ n: number; k: number } | null>(null);
  const [isBest, setIsBest] = useState(false);
  const seen = useRef<Set<string>>(new Set());
  const saved = useRef(false);
  const top = useRef<HTMLDivElement>(null);

  // Each new screen starts at the top, once the previous one has faded out.
  const toTop = () => top.current?.scrollIntoView({ block: 'start' });

  const begin = (mode: Mode, start: number, practice: boolean) => {
    const day = dayStamp();
    seen.current = new Set(readTower().seen);
    saved.current = false;
    setIsBest(false);
    setFb(null);
    setRun({
      mode, practice, day, seed: `${day}-${Math.random().toString(36).slice(2, 8)}`,
      start, floor: start, stage: 'challenge', queue: floorQuestions(start, mode, day, seen.current), idx: 0, gateQ: null,
      hearts: HEARTS, score: 0, combo: 0, bestCombo: 0, helps: { hint: true, replay: true, pass: true },
      marks: [], gateMarks: [], floorMistakes: 0, floorPoints: 0, results: [], cleared: [],
      startedAt: Date.now(), endedAt: 0, end: null,
    });
    setScreen('intro');
  };

  const floor = run ? FLOORS[run.floor] : FLOORS[0];
  const current = run ? (run.stage === 'challenge' ? run.queue[run.idx] : run.gateQ) : null;

  const onAnswer = (o: Outcome) => {
    if (!run || !current || fb) return;
    const isGate = run.stage !== 'challenge';
    if (o.pass) {
      setRun({ ...run, helps: { ...run.helps, pass: false }, marks: [...run.marks, 'skip'], results: [...run.results, { q: current, floor: run.floor, stage: run.stage, ok: false, pass: true, points: 0 }] });
      setFb({ ok: false, pass: true, points: 0, mult: 1, praise: '' });
      return;
    }
    const combo = o.ok ? run.combo + 1 : 0;
    let points = 0;
    let mult = 1;
    if (o.ok) {
      const base = 100 * (run.floor + 1);
      const bonus = Math.round(base * 0.5 * Math.max(0, o.left) / o.limit);
      if (isGate) points = 500 * (run.floor + 1) + bonus;
      else { mult = multiplier(combo); points = Math.round((base + bonus) * mult); }
    }
    seen.current.add(current.id);
    setRun({
      ...run,
      score: run.score + points,
      combo,
      bestCombo: Math.max(run.bestCombo, combo),
      hearts: o.ok ? run.hearts : run.hearts - 1,
      floorMistakes: run.floorMistakes + (o.ok ? 0 : 1),
      floorPoints: run.floorPoints + points,
      marks: isGate ? run.marks : [...run.marks, o.ok ? 'ok' : 'no'],
      gateMarks: isGate ? [...run.gateMarks, o.ok ? 'ok' : 'no'] : run.gateMarks,
      results: [...run.results, { q: current, floor: run.floor, stage: run.stage, ok: o.ok, timeout: o.timeout, picked: o.picked, points }],
    });
    setFb({ ok: o.ok, timeout: o.timeout, points, mult, praise: t.right[Math.floor(Math.random() * t.right.length)] });
    if (points) setGain({ n: points, k: Date.now() });
    chime(o.ok ? 'right' : 'wrong');
    const said = answerFr(current);
    if (o.ok && said && !(current.kind === 'mcq' && current.audio) && hasRecording(said)) window.setTimeout(() => speak(said), 450);
  };

  const spend = (k: HelpKind) => setRun(r => (r ? { ...r, helps: { ...r.helps, [k]: false } } : r));

  const finish = (end: 'summit' | 'out', r: Run) => {
    stopAudio();
    setRun({ ...r, end, endedAt: Date.now() });
    setScreen('end');
  };

  const clearFloor = (r: Run) => {
    const stars = r.floorMistakes === 0 ? 3 : r.floorMistakes === 1 ? 2 : 1;
    setRun({ ...r, cleared: [...r.cleared, { floor: r.floor, stars, points: r.floorPoints }] });
    setScreen('cleared');
    chime('done');
    if (r.floor === FLOORS.length - 1) celebrate();
  };

  const next = () => {
    if (!run || !fb) return;
    stopAudio();
    setFb(null);
    if (run.hearts <= 0) { finish('out', run); return; }
    if (run.stage === 'challenge') {
      if (run.idx + 1 < run.queue.length) { setRun({ ...run, idx: run.idx + 1 }); return; }
      setRun({ ...run, stage: 'gate', gateQ: gateQuestion(run.floor, false, run.mode, run.day, seen.current) });
      setScreen('gate');
        return;
    }
    const last = run.results[run.results.length - 1];
    if (last?.ok) { clearFloor(run); return; }
    if (run.stage === 'gate') {
      setRun({ ...run, stage: 'backup', gateQ: gateQuestion(run.floor, true, run.mode, run.day, seen.current) });
      setScreen('gate');
        return;
    }
    finish('out', run);
  };

  const fromCleared = () => {
    if (!run) return;
    if (run.floor >= FLOORS.length - 1) { finish('summit', run); return; }
    setScreen('lift');
  };

  const nextFloor = () => {
    if (!run) return;
    const fi = run.floor + 1;
    setRun({ ...run, floor: fi, stage: 'challenge', idx: 0, queue: floorQuestions(fi, run.mode, run.day, seen.current), gateQ: null, marks: [], gateMarks: [], floorMistakes: 0, floorPoints: 0 });
    setScreen('intro');
  };

  // The result is kept once, when the end screen opens.
  useEffect(() => {
    if (screen !== 'end' || !run || saved.current) return;
    saved.current = true;
    const reached = topOf(run);
    const local = saveTowerRun({
      mode: run.mode,
      practice: run.practice,
      score: run.score,
      top: reached,
      stars: run.cleared.map(c => ({ floor: c.floor, stars: c.stars })),
      seen: run.results.map(r => r.q.id),
      grid: shareText(run, lang),
    });
    let best = local.best;
    if (!run.practice) {
      const right = run.results.filter(r => r.ok).length;
      const xp = Math.min(60, right * 2 + run.cleared.length * 6);
      const title = `${tx(gameById('tower').title, lang)}${run.mode === 'daily' ? ` · ${t.modeDaily}` : ''}`;
      const recorded = recordGame('tower', run.score, xp, { title, path: gamePath(gameById('tower'), lang) });
      best = best || (recorded && run.mode === 'climb');
    }
    const showBest = best && run.mode === 'climb' && run.score > 0;
    setIsBest(showBest);
    setMem(readTower());
    if (showBest && run.end !== 'summit') celebrate();
    chime('done');
  }, [screen, run, lang, t.modeDaily]);

  // Enter moves on.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Enter' || e.repeat) return;
      if (e.target instanceof HTMLButtonElement || e.target instanceof HTMLAnchorElement) return;
      if (screen === 'question' && fb) { e.preventDefault(); next(); }
      else if (screen === 'intro' || screen === 'gate') { e.preventDefault(); setScreen('question'); }
      else if (screen === 'cleared') { e.preventDefault(); fromCleared(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const playing = screen !== 'start' && screen !== 'end';
  const Icon = FLOOR_ICONS[run?.floor ?? 0];
  const climbRows: TowerRow[] = FLOORS.map((_, i) => {
    const c = run?.cleared.find(x => x.floor === i);
    if (c) return { state: 'done', stars: c.stars };
    if (run && i === run.floor) return { state: 'here' };
    if (run && i < run.start) return { state: 'open' };
    return { state: 'locked' };
  });

  const right = run && playing ? (
    <span className="lt-topstats">
      <HeartsRow n={run.hearts} label={t.heartsLabel} />
      <span className="lt-score">
        <small>{t.points}</small>{fmt(run.score, lang)}
        <AnimatePresence>{gain && <motion.i key={gain.k} className="lt-plus" initial={{ opacity: 0, y: 6 }} animate={{ opacity: [0, 1, 1, 0], y: -22 }} transition={{ duration: 1.1 }} onAnimationComplete={() => setGain(g => (g?.k === gain.k ? null : g))}>+{gain.n}</motion.i>}</AnimatePresence>
      </span>
    </span>
  ) : null;

  const footer = screen === 'question' && fb ? (
    <div className={`lt-fb ${fb.ok ? 'is-ok' : fb.pass ? 'is-pass' : 'is-no'}`}>
      <span className="lt-fb-ico">{fb.ok ? <CheckOutlined /> : fb.pass ? <StepForwardOutlined /> : <CloseOutlined />}</span>
      <div className="lt-fb-text" role="status">
        <b>{fb.ok ? fb.praise : fb.pass ? t.passed : fb.timeout ? t.timeout : t.wrong}</b>
        {fb.ok && fb.points > 0 && <span>+{fmt(fb.points, lang)} {t.pts}{fb.mult > 1 ? ` · ${t.combo(fb.mult)}` : ''}</span>}
        {!fb.ok && !fb.pass && <span><HeartFilled /> {t.heartLost}</span>}
      </div>
      <button type="button" className={`lt-btn ${fb.ok ? 'is-ok' : fb.pass ? '' : 'is-no'}`} onClick={next} autoFocus>{t.continue}</button>
    </div>
  ) : undefined;

  const screenKey = screen === 'question' && run ? `q-${run.floor}-${run.stage}-${run.idx}` : `${screen}-${run?.floor ?? 0}-${run?.stage ?? ''}`;

  return (
    <GameFrame lang={lang} title={t.title} onClose={onClose} guard={playing} right={right} footer={footer} wide>
      <div ref={top} className="lt" />
      <AnimatePresence mode="wait" onExitComplete={toTop}>
        <motion.div key={screenKey} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.25 }}>
          {screen === 'start' && <StartView lang={lang} mem={mem} onStart={begin} />}

          {screen === 'intro' && run && (
            <div className="lt-center">
              <div className={`lt-intro ${band(floor.level)}`}>
                <div className="lt-intro-ico"><Icon /></div>
                <p className="lt-kicker">{tx(floor.name, lang)} · {floor.level}</p>
                <h2>{tx(floor.room, lang)}</h2>
                <p className="lt-intro-level"><LevelBadge level={floor.level} size="lg" /> {tx(LEVEL_COPY[floor.level].name, lang)}</p>
                <p className="lt-intro-steps">{t.floorChallenges(run.queue.length)}</p>
                <ul className="lt-intro-chips">
                  {run.queue.map(q => <li key={q.id}>{SKILL_ICONS[q.skill]} {q.twist ? t.twist[q.twist] : t.skill[q.skill]}</li>)}
                  <li className="is-gate"><UnlockOutlined /> {t.gateChip}</li>
                </ul>
                <p className="lt-intro-time"><ClockCircleOutlined /> {t.perQuestion(floor.time)}</p>
                <button type="button" className="lt-btn is-gold is-big" onClick={() => setScreen('question')} autoFocus>{t.enter}</button>
              </div>
            </div>
          )}

          {screen === 'question' && run && current && (
            <div className="lt-climb">
              <aside className="lt-side" aria-hidden><TowerView lang={lang} rows={climbRows} compact /></aside>
              <div className="lt-main">
                <div className={`lt-ribbon ${band(floor.level)}`}>
                  <LevelBadge level={floor.level} />
                  <b>{tx(floor.room, lang)}</b>
                  <span className="lt-ribbon-floor">{tx(floor.name, lang)}</span>
                  <span className="lt-steps" aria-hidden>
                    {run.queue.map((_, i) => <i key={i} className={`lt-step${run.marks[i] ? ` is-${run.marks[i]}` : run.stage === 'challenge' && i === run.idx ? ' is-now' : ''}`} />)}
                    <UnlockOutlined className={`lt-step-door${run.gateMarks.length ? ` is-${run.gateMarks[run.gateMarks.length - 1]}` : run.stage !== 'challenge' ? ' is-now' : ''}`} />
                  </span>
                  {run.combo >= 2 && (
                    <motion.span key={run.combo} className="lt-combo" initial={{ scale: 1.3 }} animate={{ scale: 1 }}>
                      <FireFilled /> {run.combo}{multiplier(run.combo) > 1 ? ` · ×${multiplier(run.combo)}` : ''}
                    </motion.span>
                  )}
                </div>
                <QuestionCard
                  key={`${run.floor}-${run.stage}-${run.idx}-${current.id}`}
                  q={current}
                  floor={floor}
                  lang={lang}
                  stage={run.stage}
                  seed={run.seed}
                  helps={run.helps}
                  onHelp={spend}
                  onAnswer={onAnswer}
                  locked={!!fb}
                />
                {fb && !fb.pass && <Explain q={current} lang={lang} ok={fb.ok} />}
              </div>
            </div>
          )}

          {screen === 'gate' && run && (
            <div className="lt-center">
              <div className="lt-gate">
                <Door open={false} />
                <p className="lt-kicker">{run.stage === 'backup' ? t.secondKicker : t.gateKicker(floor.level)}</p>
                <h2>{run.stage === 'backup' ? t.secondTitle : t.gateTitle}</h2>
                <p>{run.stage === 'backup' ? t.secondText : t.gateText}</p>
                <div className="lt-gate-rules">
                  <span>{run.gateQ && SKILL_ICONS[run.gateQ.skill]} {run.gateQ ? t.skill[run.gateQ.skill] : ''}</span>
                  <span><ClockCircleOutlined /> {run.gateQ ? t.gateTime(limitOf(floor, run.gateQ)) : ''}</span>
                  <span><TrophyOutlined /> {t.gatePoints(500 * (run.floor + 1))}</span>
                  <HeartsRow n={run.hearts} label={t.heartsLabel} />
                </div>
                <button type="button" className="lt-btn is-gold is-big" onClick={() => setScreen('question')} autoFocus><UnlockOutlined />{t.gateOpen}</button>
              </div>
            </div>
          )}

          {screen === 'cleared' && run && (() => {
            const c = run.cleared[run.cleared.length - 1];
            const summit = run.floor >= FLOORS.length - 1;
            return (
              <div className="lt-center">
                <div className="lt-cleared">
                  <Door open />
                  <div className="lt-bigstars" aria-label={`${c?.stars ?? 0} / 3`}>
                    {[0, 1, 2].map(i => <span key={i} className={i < (c?.stars ?? 0) ? 'is-on' : ''}><StarFilled /></span>)}
                  </div>
                  <h2>{summit ? t.summitTitle : t.clearedTitle(floor.level)}</h2>
                  <p className="lt-lead">{run.floorMistakes === 0 ? t.clearedPerfect : t.clearedOk}</p>
                  <div className="lt-cleared-stats">
                    <span><TrophyOutlined /> {fmt(c?.points ?? 0, lang)} {t.floorPoints}</span>
                    {run.floorMistakes > 0 && <span>{t.mistakes(run.floorMistakes)}</span>}
                    {run.combo >= 3 && <span className="is-fire"><FireFilled /> {t.combo(multiplier(run.combo))}</span>}
                  </div>
                  {!summit && run.mode === 'climb' && !run.practice && run.floor > mem.top && <p className="lt-muted">{t.unlocked}</p>}
                  <button type="button" className="lt-btn is-gold is-big" onClick={fromCleared} autoFocus>
                    {summit ? <><CrownOutlined />{t.seeResult}</> : <><ArrowUpOutlined />{t.takeLift}</>}
                  </button>
                </div>
              </div>
            );
          })()}

          {screen === 'lift' && run && <LiftShaft from={run.floor} lang={lang} onDone={nextFloor} />}

          {screen === 'end' && run && (
            <EndView run={run} lang={lang} isBest={isBest} onAgain={() => { setScreen('start'); setRun(null); }} onClose={onClose} />
          )}
        </motion.div>
      </AnimatePresence>
    </GameFrame>
  );
}
