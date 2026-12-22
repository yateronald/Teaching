// Browsing one skill of the exam: its series (reading, listening), or its
// years, months and subjects (writing, speaking). Each item says whether the
// learner's plan opens it, whether it is free, or whether it is Premium; the
// server decides that, this view only shows it. A test opens in the exam room
// (the Exam Simulator's own pages); a Premium item opens the plans window.
import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import {
  ArrowLeftOutlined, ArrowRightOutlined, CalendarOutlined, CheckCircleFilled, CloseCircleFilled, CrownFilled, FolderOpenFilled,
  GiftFilled, LoadingOutlined, LockFilled, ReloadOutlined, RightOutlined, SearchOutlined, ThunderboltFilled,
} from '@ant-design/icons';
import { scoreText, scoreUnit } from '../../components/Candidate/candidateModel';
import type { Lang } from '../types';
import { EmptyState } from '../workspace/Page';
import { isTestSkill, loadBrowse, type Browse, type BrowseFolder, type BrowseItem, type SkillKey } from './api';
import { examCopy, type ExamCopy } from './copy';
import { SKILL_ICON, agoOf, errorLine, fmtDate, skillStyle } from './parts';
import { jobKey, type ExamRoomHost, type RoomJob } from './room';

export interface BrowseAt { skill: SkillKey; year: number | null; month: number | null }

type Filter = 'all' | 'free' | 'todo' | 'done';

const plain = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
/** Cards come in one after the other; past the first rows they come together. */
const order = (i: number) => ({ '--i': Math.min(i, 15) }) as CSSProperties;

const monthTitle = (f: BrowseFolder, c: ExamCopy) => {
  const name = f.name?.trim()
    || (f.month ? new Date(2000, f.month - 1, 1).toLocaleDateString(c.dateLocale, { month: 'long' }) : '');
  const cap = name ? name.charAt(0).toUpperCase() + name.slice(1) : '';
  return `${cap} ${f.year}`.trim();
};

export function ExamBrowser({ lang, at, go, onPlans, room, version }: {
  lang: Lang;
  at: BrowseAt;
  /** Moves to another level (null: back to the four skills). */
  go: (next: BrowseAt | null) => void;
  onPlans: (focus: SkillKey) => void;
  room: ExamRoomHost;
  /** Changes when a test was closed: the level is read again, quietly. */
  version: number;
}) {
  const c = examCopy(lang);
  const { skill, year, month } = at;
  const [data, setData] = useState<Browse | null>(null);
  const [state, setState] = useState<'loading' | 'ready' | 'error'>('loading');
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>('all');
  const [nonce, setNonce] = useState(0);
  const head = useRef<HTMLElement>(null);
  const depth = month ? 2 : year ? 1 : 0;
  const last = useRef({ key: '', depth });
  const [dir, setDir] = useState<'in' | 'forward' | 'back'>('in');
  const key = `${skill}:${year ?? ''}:${month ?? ''}`;

  useEffect(() => {
    let alive = true;
    const moved = last.current.key !== key;
    if (moved) {
      setDir(!last.current.key ? 'in' : depth < last.current.depth ? 'back' : 'forward');
      last.current = { key, depth };
      setState('loading');
      setQuery('');
      setFilter('all');
      // The top of the new level, when the learner had scrolled down the list.
      const top = head.current?.getBoundingClientRect().top ?? 0;
      if (top < 0) head.current?.scrollIntoView({ block: 'start' });
    }
    loadBrowse(skill, { year, month }).then(res => {
      if (!alive) return;
      setData(res);
      setState('ready');
    }).catch(e => {
      if (!alive) return;
      // A quiet refresh that fails leaves the list as it was.
      if (moved || !data) { setError(errorLine(examCopy(lang), e)); setState('error'); }
    });
    return () => { alive = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, version, nonce, lang]);

  const shown = data && data.skill === skill ? data : null;
  const ready = state === 'ready' && shown;
  const hasPlan = !!shown?.plan.exam;
  const series = isTestSkill(skill);
  const corrected = !series;

  const items = ready ? shown.items : [];
  const folders = ready ? shown.folders : [];
  const counts = useMemo(() => ({
    all: items.length,
    free: items.filter(i => i.access === 'free').length,
    todo: items.filter(i => i.attempts === 0 && i.state !== 'soon').length,
    done: items.filter(i => i.attempts > 0).length,
  }), [items]);
  const q = plain(query.trim());
  const visibleItems = useMemo(() => items.filter(i => (
    (filter === 'all' || (filter === 'free' ? i.access === 'free' : filter === 'done' ? i.attempts > 0 : i.attempts === 0 && i.state !== 'soon'))
    && (!q || plain(`${i.name} ${i.theme || ''}`).includes(q))
  )), [items, filter, q]);
  const visibleFolders = useMemo(() => folders.filter(f => !q || plain(f.kind === 'year' ? String(f.year) : monthTitle(f, c)).includes(q)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [folders, q, lang]);

  /* ── Where we are ── */
  const yearNode = shown?.path.find(p => p.kind === 'year') || null;
  const monthNode = shown?.path.find(p => p.kind === 'month') || null;
  const level = ready ? shown.level : month ? 'subject' : year ? 'month' : series ? 'series' : 'year';
  const title = level === 'subject' && monthNode ? monthTitle(monthNode, c)
    : level === 'month' && yearNode ? String(yearNode.year)
      : c.skill[skill];
  const total = shown?.totals.items ?? 0;
  const here = level === 'series' ? c.seriesN(items.length)
    : level === 'subject' ? c.subjectsN(items.length, skill)
      : level === 'month' ? c.monthsN(folders.length)
        : c.yearsN(folders.length);
  const practised = shown?.totals.practised ?? 0;
  const share = total > 0 ? Math.min(1, practised / total) : 0;

  const up = () => go(month && yearNode ? { skill, year: yearNode.id, month: null } : year || month ? { skill, year: null, month: null } : null);

  // On a phone the trail is one line that scrolls: its end, the page the learner is on, stays in view.
  const trail = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = trail.current;
    if (el && el.scrollWidth > el.clientWidth) el.scrollLeft = el.scrollWidth;
  }, [title, level]);

  /* ── Opening an item ── */
  const jobOf = (it: BrowseItem): RoomJob => ({ kind: skill, id: it.id });
  const openItem = (it: BrowseItem) => {
    if (it.state === 'soon' || room.opening) return;
    if (it.access === 'premium') { onPlans(skill); return; }
    if (it.access === 'free') {
      if (it.attempts_left === 0 && it.state !== 'running') onPlans(skill);
      else void room.open(jobOf(it), 'site');
      return;
    }
    // Writing and speaking use one AI correction per new attempt: none left, the Exam Simulator's own notice says so.
    if ((skill === 'ee' || skill === 'eo') && shown?.credits && shown.credits[skill] <= 0 && it.state !== 'running') {
      // On the free trial there is nothing to wait for: the plans.
      if (shown.plan.trial) onPlans(skill);
      else void room.open({ kind: 'credits', skill }, 'portal');
      return;
    }
    void room.open(jobOf(it), 'portal');
  };

  const filters: { key: Filter; label: string; n: number }[] = [
    { key: 'all', label: c.all, n: counts.all },
    ...(!hasPlan && counts.free > 0 && counts.free < counts.all ? [{ key: 'free' as Filter, label: shown?.offered ? c.filterOpen : c.filterFree, n: counts.free }] : []),
    { key: 'todo', label: c.filterTodo, n: counts.todo },
    ...(counts.done > 0 ? [{ key: 'done' as Filter, label: c.filterDone, n: counts.done }] : []),
  ];
  const nothing = ready && !items.length && !folders.length;
  const noMatch = ready && !nothing && !visibleItems.length && !visibleFolders.length;

  return (
    <div className="exb" style={skillStyle(skill)}>
      <header className="exb-head" ref={head}>
        <div className="exb-nav">
          <button type="button" className="exb-back" onClick={up}><ArrowLeftOutlined aria-hidden /> {c.back}</button>
          <nav className="exb-crumbs" aria-label={c.crumbRoot} ref={trail}>
            <ol>
              <li><button type="button" onClick={() => go(null)}>{c.crumbRoot}</button></li>
              <li>
                {depth > 0
                  ? <button type="button" onClick={() => go({ skill, year: null, month: null })}>{c.skill[skill]}</button>
                  : <span aria-current="page">{c.skill[skill]}</span>}
              </li>
              {yearNode && (
                <li>
                  {monthNode
                    ? <button type="button" onClick={() => go({ skill, year: yearNode.id, month: null })}>{yearNode.year}</button>
                    : <span aria-current="page">{yearNode.year}</span>}
                </li>
              )}
              {monthNode && <li><span aria-current="page">{monthTitle(monthNode, c)}</span></li>}
            </ol>
          </nav>
        </div>

        <div className="exb-id">
          <span className="exb-ico" aria-hidden>{SKILL_ICON[skill]}</span>
          <div className="exb-name">
            <span className="exb-eyebrow"><b>{skill.toUpperCase()}</b> · {c.skillOther[skill]}</span>
            <h1 key={title}>{title}</h1>
            <p>{ready ? <>{here} · {c.kind[skill]}</> : <span className="exb-sk is-line" aria-hidden />}</p>
          </div>
          {ready && <AccessBox c={c} data={shown} skill={skill} onPlans={() => onPlans(skill)} />}
        </div>

        <div className="exb-progress">
          <span>{ready ? c.practisedOf(practised, total) : <span className="exb-sk is-short" aria-hidden />}</span>
          <div className="exb-bar" role="progressbar" aria-valuemin={0} aria-valuemax={total || 1} aria-valuenow={practised}
            aria-label={ready ? c.practisedOf(practised, total) : undefined}>
            <i style={{ transform: `scaleX(${ready ? share : 0})` }} />
          </div>
        </div>
      </header>

      {room.error && <p className="ex-alert" role="alert">{room.error}</p>}

      {state === 'error' && (
        <EmptyState icon={<FolderOpenFilled />} title={c.loadError} text={error}>
          <button type="button" className="ws-btn is-primary" onClick={() => setNonce(n => n + 1)}><ReloadOutlined aria-hidden /> {c.retry}</button>
        </EmptyState>
      )}

      {state === 'loading' && (
        <div className="exb-grid" aria-busy="true" aria-live="polite">
          {Array.from({ length: 8 }, (_, i) => <div key={i} className="exb-card is-skeleton" style={order(i)} aria-hidden />)}
        </div>
      )}

      {ready && !nothing && (
        <div className="exb-tools">
          {items.length > 0 ? (
            <div className="exb-seg" role="group" aria-label={c.filterLabel}>
              {filters.map(f => (
                <button key={f.key} type="button" className={filter === f.key ? 'is-on' : ''} aria-pressed={filter === f.key} onClick={() => setFilter(f.key)}>
                  {f.label} <b>{f.n}</b>
                </button>
              ))}
            </div>
          ) : <span />}
          <label className="exb-search">
            <SearchOutlined aria-hidden />
            <input type="search" value={query} onChange={e => setQuery(e.target.value)} maxLength={60}
              placeholder={c.search[level === 'series' ? 'series' : level === 'subject' ? 'subject' : level === 'month' ? 'month' : 'year']}
              aria-label={c.search[level === 'series' ? 'series' : level === 'subject' ? 'subject' : level === 'month' ? 'month' : 'year']} />
            {query && <button type="button" aria-label={c.clearSearch} onClick={() => setQuery('')}><CloseCircleFilled aria-hidden /></button>}
          </label>
        </div>
      )}

      {nothing && <EmptyState icon={<FolderOpenFilled />} title={c.emptyLevel} />}
      {noMatch && (
        <EmptyState icon={<SearchOutlined />} title={c.noMatch}>
          <button type="button" className="ws-btn is-ghost" onClick={() => { setQuery(''); setFilter('all'); }}>{c.clearSearch}</button>
        </EmptyState>
      )}

      {ready && (visibleFolders.length > 0 || visibleItems.length > 0) && (
        <div className={`exb-grid is-${dir}${level === 'subject' ? ' is-subjects' : ''}`} key={`${key}:${filter}`}>
          {visibleFolders.map((f, i) => {
            const name = f.kind === 'year' ? String(f.year) : monthTitle(f, c);
            const sub = f.kind === 'year' ? c.monthsN(f.months ?? 0) : c.subjectsN(f.items ?? 0, skill);
            return (
              <button key={`${f.kind}-${f.id}`} type="button" className="exb-card exb-folder" style={order(i)} aria-label={c.openFolder(name)}
                onClick={() => go(f.kind === 'year' ? { skill, year: f.id, month: null } : { skill, year: yearNode?.id ?? year, month: f.id })}>
                <span className="exb-tile" aria-hidden>{f.kind === 'year' ? <FolderOpenFilled /> : <CalendarOutlined />}</span>
                <span className="exb-card-name">
                  <strong>{name}</strong>
                  <small>{sub}</small>
                  {f.kind === 'year' && !!f.items && <small className="is-count">{c.subjectsN(f.items, skill)}</small>}
                </span>
                <RightOutlined className="exb-chev" aria-hidden />
              </button>
            );
          })}
          {visibleItems.map((it, i) => (
            <ItemCard key={it.id} c={c} it={it} corrected={corrected} fallback={c.format[skill]} index={visibleFolders.length + i} trial={!!shown.offered?.trial}
              busy={room.opening === jobKey(jobOf(it))} onOpen={() => openItem(it)} />
          ))}
        </div>
      )}
    </div>
  );
}

/* ── What the learner's plan opens here, at the right of the title ── */

function AccessBox({ c, data, skill, onPlans }: { c: ExamCopy; data: Browse; skill: SkillKey; onPlans: () => void }) {
  const corrected = skill === 'ee' || skill === 'eo';
  const left = corrected && data.credits ? data.credits[skill as 'ee' | 'eo'] : null;
  if (data.plan.exam) {
    const trial = data.plan.trial ?? null;
    return left != null ? (
      <aside className={`exb-box is-credits${left <= 0 ? ' is-empty' : ''}`}>
        <ThunderboltFilled aria-hidden />
        <div><strong>{c.boxCredits(left, skill)}</strong><span>{!trial ? c.boxCreditsNote : left > 0 ? c.boxTrialNote(fmtDate(trial.until, c)) : c.trialUsedUp}</span></div>
        {trial && left <= 0 && <button type="button" className="ex-gold" onClick={onPlans}><CrownFilled aria-hidden /> {c.seePlans}</button>}
      </aside>
    ) : (
      <aside className="exb-box is-open">
        <CheckCircleFilled aria-hidden />
        <div><strong>{c.boxOpen}</strong><span>{corrected ? c.boxCreditsNote : c.boxOpenText}</span></div>
      </aside>
    );
  }
  const free = data.free_series ?? 0;
  const offered = corrected ? null : data.offered ?? null;
  // Credits the learner still has, without a plan to use them.
  const kept = left != null && left > 0 ? left : 0;
  return (
    <aside className={`exb-box ${!corrected && free > 0 ? 'is-free' : 'is-premium'}`}>
      {!corrected && free > 0 ? <GiftFilled aria-hidden /> : <CrownFilled aria-hidden />}
      <div>
        <strong>{offered ? c.boxOfferTitle(free + offered.series) : !corrected && free > 0 ? c.boxFreeTitle(free) : kept ? c.boxCredits(kept, skill) : c.premium}</strong>
        <span>{offered ? (offered.trial ? c.boxTrialText : c.boxOfferText)(offered.series, fmtDate(offered.until, c), data.free_attempts)
          : !corrected && free > 0 ? c.boxFreeText(data.free_attempts) : kept ? c.boxCreditsKept : c.boxPremiumText}</span>
      </div>
      <button type="button" className="ex-gold" onClick={onPlans}><CrownFilled aria-hidden /> {c.seePlans}</button>
    </aside>
  );
}

/* ── One series or one subject ── */

function ItemCard({ c, it, corrected, fallback, index, busy, trial, onOpen }: {
  c: ExamCopy; it: BrowseItem; corrected: boolean; fallback: string; index: number; busy: boolean; onOpen: () => void;
  /** The series opened here come from the free trial (otherwise from a gift). */
  trial: boolean;
}) {
  const locked = it.access === 'premium';
  const running = it.state === 'running';
  const used = it.access === 'free' && it.attempts_left === 0 && !running;
  const soon = it.state === 'soon';
  const gold = locked || used;
  const best = locked ? null : it.best;
  const action = soon ? c.pillSoon : gold ? c.unlock : running ? c.resumeItem : it.attempts > 0 ? c.retake : c.startSubject;
  const left = it.access === 'free' && it.attempts_left != null ? c.attemptsLeft(it.attempts_left) : null;
  const tries = left ?? (it.attempts > 0 ? c.attemptsN(it.attempts) : null);
  const score = best && <span className="exb-score"><b>{scoreText(best.score, best.max)}</b> {scoreUnit(best.max)}</span>;
  const ago = it.attempts > 0 && it.last_at && left == null ? <i className="exb-ago"> · {agoOf(it.last_at, c)}</i> : null;
  // A series says its score, or what it holds. A subject says its theme (its
  // format when it has none, for speaking); its score goes at the foot.
  const line = running ? <span className="exb-live"><i aria-hidden /> {c.inProgress}</span>
    : corrected ? it.theme || fallback
      : score || (!locked && tries) || (it.questions ? c.questionsN(it.questions) : null);
  const note = running || locked ? null : corrected ? score || tries : best ? tries : null;

  return (
    <button type="button" style={order(index)} disabled={soon} aria-busy={busy || undefined}
      className={`exb-card exb-item is-${it.access}${gold ? ' is-gold' : ''}`}
      aria-label={gold ? c.lockedItem(it.name) : `${it.name}: ${action}`} onClick={onOpen}>
      <span className="exb-item-top">
        <strong>{it.name}</strong>
        {best?.cefr ? <span className="exb-level">{best.cefr}</span>
          : gold ? <LockFilled className="exb-lock" aria-hidden />
            : it.access === 'free' && <span className="exb-free">{it.offered_until ? (trial ? c.tagTrial : c.tagOffered) : c.tagFree}</span>}
      </span>
      <span className={`exb-item-line${corrected && !running ? ' is-theme' : ''}`}>{line}</span>
      <span className="exb-item-rule" aria-hidden>{best && <i style={{ width: `${Math.min(100, Math.round((best.score / best.max) * 100))}%` }} />}</span>
      <span className="exb-item-foot">
        <span className={`exb-cta${gold ? ' is-gold' : ''}`}>{busy && <LoadingOutlined aria-hidden />}{action}</span>
        {note ? <span className="exb-note">{note}{ago}</span> : !soon && <ArrowRightOutlined className="exb-arrow" aria-hidden />}
      </span>
    </button>
  );
}
