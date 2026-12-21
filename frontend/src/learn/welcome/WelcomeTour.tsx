// The one-time welcome to the learning space, and its guided tour.
//
// Three moments, in one window over the page:
//   welcome   "Welcome to your new learning platform": take the tour, or not
//   tour      the real menu, one place at a time, under a spotlight (Next / Back)
//   done      "Everything is ready"
//
// The tour points at the menu that is on the screen (the side menu on a
// computer, the bottom bar on a phone, the menu button in between): each step
// names the places it may point at, and the first one that is visible gets the
// spotlight. With none visible, the step is said in the middle of the screen.
//
// Whether it was seen is kept on the account by the page that opens it
// (workspace/LearnerFrame.tsx): this file only shows it and says when it closes.
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import {
  ArrowLeftOutlined, ArrowRightOutlined, BarChartOutlined, BookOutlined, CheckOutlined, CloseOutlined, CompassOutlined,
  CustomerServiceOutlined, FileDoneOutlined, HomeOutlined, SearchOutlined, SwapOutlined,
} from '@ant-design/icons';
import type { Lang } from '../types';
import { welcomeCopy } from './copy';
import './welcome.css';

type Phase = 'welcome' | 'tour' | 'done';
interface Step {
  key: string;
  /** The places this step may point at (`data-tour`), the preferred one first. */
  targets: string[];
  /** The spotlight goes from the target down to this place, when both are on the screen (a group of lines). */
  through?: string;
  icon: ReactNode;
  title: string;
  text: string;
}
interface Box { top: number; left: number; width: number; height: number }

const PAD = 6;
const GAP = 16;
const EDGE = 12;

/** The first element of that name that is really on the screen. */
function visible(name: string): HTMLElement | null {
  const all = document.querySelectorAll<HTMLElement>(`[data-tour="${name}"]`);
  for (const el of all) {
    if (el.offsetParent === null) continue;
    const r = el.getBoundingClientRect();
    if (r.width > 0 && r.height > 0) return el;
  }
  return null;
}
function findTarget(step: Step): { el: HTMLElement; end: HTMLElement | null } | null {
  for (const name of step.targets) {
    const el = visible(name);
    if (el) return { el, end: name === step.targets[0] && step.through ? visible(step.through) : null };
  }
  return null;
}

export default function WelcomeTour({ lang, kind, name, staff, ownPlatform, start = 'welcome', onClose }: {
  lang: Lang;
  /** `new_ui`: the person knew the previous design. `first`: a new account. */
  kind: 'new_ui' | 'first';
  name: string;
  /** A teacher or an administrator: the welcome speaks of their learners. */
  staff?: boolean;
  /** The name of the account's own platform, when it has one (a student's, a teacher's…). */
  ownPlatform?: string;
  /** `tour`: opened again from the menu, without the welcome. */
  start?: 'welcome' | 'tour';
  onClose: () => void;
}) {
  const c = welcomeCopy(lang);
  const [phase, setPhase] = useState<Phase>(start);
  const [index, setIndex] = useState(0);
  const [box, setBox] = useState<Box | null>(null);
  const [pos, setPos] = useState<{ x: number; y: number; side: string } | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);

  const steps = useMemo<Step[]>(() => {
    const s = c.steps;
    const list: (Step | null)[] = [
      { key: 'home', targets: ['home', 'menu'], icon: <HomeOutlined />, ...s.home },
      { key: 'path', targets: ['path', 'menu'], icon: <CompassOutlined />, ...s.path },
      { key: 'courses', targets: ['courses', 'menu'], icon: <BookOutlined />, ...s.courses },
      { key: 'practice', targets: ['practice', 'menu'], through: 'games', icon: <CustomerServiceOutlined />, ...s.practice },
      { key: 'exam', targets: ['examPractice', 'more', 'menu'], through: 'examDashboard', icon: <FileDoneOutlined />, ...s.exam },
      { key: 'mine', targets: ['review', 'more', 'menu'], through: 'subscription', icon: <BarChartOutlined />, ...s.mine },
      ownPlatform ? { key: 'switch', targets: ['switch', 'more', 'menu'], icon: <SwapOutlined />, title: s.switch.title, text: s.switch.text(ownPlatform) } : null,
      { key: 'search', targets: ['search'], icon: <SearchOutlined />, ...s.search },
    ];
    return list.filter((x): x is Step => !!x);
  }, [lang, ownPlatform]);
  const step = steps[Math.min(index, steps.length - 1)];

  // Where the spotlight goes.
  const measure = useCallback(() => {
    if (phase !== 'tour') return;
    const hit = findTarget(step);
    if (!hit) { setBox(null); return; }
    const a = hit.el.getBoundingClientRect();
    const b = hit.end?.getBoundingClientRect();
    const top = Math.min(a.top, b?.top ?? a.top);
    const left = Math.min(a.left, b?.left ?? a.left);
    const right = Math.max(a.right, b?.right ?? a.right);
    const bottom = Math.max(a.bottom, b?.bottom ?? a.bottom);
    setBox({ top: top - PAD, left: left - PAD, width: right - left + PAD * 2, height: bottom - top + PAD * 2 });
  }, [phase, step]);

  useLayoutEffect(() => {
    if (phase !== 'tour') return;
    const hit = findTarget(step);
    // A long menu on a short screen: bring the place into view (the menu scrolls, the page does not).
    (hit?.end ?? hit?.el)?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    hit?.el.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    measure();
  }, [phase, step, measure]);

  useEffect(() => {
    if (phase !== 'tour') return;
    let frame = 0;
    const again = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(measure); };
    window.addEventListener('resize', again);
    window.addEventListener('scroll', again, true);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', again);
      window.removeEventListener('scroll', again, true);
    };
  }, [phase, measure]);

  // Where the card goes: beside the spotlight, on the side that has room.
  useLayoutEffect(() => {
    if (phase !== 'tour') return;
    const el = card.current;
    if (!el) return;
    const cw = el.offsetWidth;
    const ch = el.offsetHeight;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const fitX = (x: number) => Math.max(EDGE, Math.min(x, vw - cw - EDGE));
    const fitY = (y: number) => Math.max(EDGE, Math.min(y, vh - ch - EDGE));
    const middle = { x: (vw - cw) / 2, y: (vh - ch) / 2, side: 'center' };
    if (!box) { setPos(middle); return; }
    const midX = fitX(box.left + box.width / 2 - cw / 2);
    const midY = fitY(box.top + box.height / 2 - ch / 2);
    if (box.left + box.width + GAP + cw <= vw - EDGE) setPos({ x: box.left + box.width + GAP, y: midY, side: 'right' });
    else if (box.top + box.height + GAP + ch <= vh - EDGE) setPos({ x: midX, y: box.top + box.height + GAP, side: 'below' });
    else if (box.top - GAP - ch >= EDGE) setPos({ x: midX, y: box.top - GAP - ch, side: 'above' });
    else if (box.left - GAP - cw >= EDGE) setPos({ x: box.left - GAP - cw, y: midY, side: 'left' });
    else setPos(middle);
  }, [phase, box, index]);

  // The page behind does not scroll while the window is open.
  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previous; };
  }, []);

  const next = useCallback(() => {
    if (index >= steps.length - 1) setPhase('done');
    else setIndex(i => i + 1);
  }, [index, steps.length]);
  const back = useCallback(() => setIndex(i => Math.max(0, i - 1)), []);

  // The keyboard: Escape closes, the arrows move, Tab stays inside the window.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.preventDefault(); onClose(); return; }
      if (phase === 'tour' && e.key === 'ArrowRight') { e.preventDefault(); next(); return; }
      if (phase === 'tour' && e.key === 'ArrowLeft') { e.preventDefault(); back(); return; }
      if (e.key !== 'Tab' || !root.current) return;
      const items = Array.from(root.current.querySelectorAll<HTMLElement>('button:not([disabled])'));
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      const inside = root.current.contains(document.activeElement);
      if (e.shiftKey && (!inside || document.activeElement === first)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && (!inside || document.activeElement === last)) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [phase, next, back, onClose]);

  // The main button of each moment has the focus.
  useEffect(() => {
    root.current?.querySelector<HTMLElement>('[data-main]')?.focus({ preventScroll: true });
  }, [phase, index]);

  if (phase === 'tour') {
    const last = index === steps.length - 1;
    return (
      <div className="wt is-tour" ref={root} role="dialog" aria-modal="true" aria-label={c.tour}>
        {box
          ? <span className="wt-hole" aria-hidden style={{ transform: `translate(${Math.round(box.left)}px, ${Math.round(box.top)}px)`, width: Math.round(box.width), height: Math.round(box.height) }} />
          : <span className="wt-veil" aria-hidden />}
        <div className={`wt-card is-${pos?.side ?? 'center'}`} ref={card}
          style={pos ? { transform: `translate(${Math.round(pos.x)}px, ${Math.round(pos.y)}px)` } : { visibility: 'hidden' }}>
          <div className="wt-card-top">
            <span className="wt-step-ico" aria-hidden>{step.icon}</span>
            <span className="wt-count">{c.stepOf(index + 1, steps.length)}</span>
            <button type="button" className="wt-x" onClick={onClose} aria-label={c.skipTour} title={c.skipTour}><CloseOutlined /></button>
          </div>
          <div className="wt-words" key={step.key} aria-live="polite">
            <h2>{step.title}</h2>
            <p>{step.text}</p>
          </div>
          <div className="wt-card-foot">
            <span className="wt-dots" aria-hidden>
              {steps.map((s, i) => <i key={s.key} className={i === index ? 'is-on' : i < index ? 'is-past' : undefined} />)}
            </span>
            {index > 0 && <button type="button" className="wt-btn is-ghost" onClick={back}><ArrowLeftOutlined aria-hidden /><span className="wt-btn-label">{c.back}</span></button>}
            <button type="button" className="wt-btn is-main" data-main onClick={next}>{last ? c.finish : c.next}<ArrowRightOutlined aria-hidden /></button>
          </div>
        </div>
      </div>
    );
  }

  if (phase === 'done') {
    return (
      <div className="wt is-hero" ref={root} role="dialog" aria-modal="true" aria-labelledby="wt-title">
        <span className="wt-veil" aria-hidden />
        <div className="wt-panel is-done">
          <span className="wt-flag" aria-hidden />
          <span className="wt-check" aria-hidden><CheckOutlined /></span>
          <h2 id="wt-title">{c.doneTitle}</h2>
          <p className="wt-text">{c.doneText}</p>
          <div className="wt-actions">
            <button type="button" className="wt-btn is-main is-lg" data-main onClick={onClose}>{c.startLearning}<ArrowRightOutlined aria-hidden /></button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="wt is-hero" ref={root} role="dialog" aria-modal="true" aria-labelledby="wt-title">
      <span className="wt-veil" aria-hidden />
      <div className="wt-panel">
        <span className="wt-flag" aria-hidden />
        <button type="button" className="wt-x is-corner" onClick={onClose} aria-label={c.skip} title={c.skip}><CloseOutlined /></button>
        {/* A small drawing of the new space: the menu, the top bar, the day's card, three courses. */}
        <div className="wt-art" aria-hidden>
          <span className="wt-spark is-1" /><span className="wt-spark is-2" /><span className="wt-spark is-3" />
          <span className="wt-spark is-4" /><span className="wt-spark is-5" /><span className="wt-spark is-6" />
          <div className="wt-mock">
            <div className="wt-mock-rail"><b /><i /><i className="is-on" /><i /><i /><i /><i /></div>
            <div className="wt-mock-main">
              <div className="wt-mock-top"><i /><b /></div>
              <div className="wt-mock-day"><span className="wt-mock-ring" /><i /><i /></div>
              <div className="wt-mock-cards"><i /><i /><i /></div>
            </div>
          </div>
        </div>
        <span className="wt-badge">{kind === 'first' ? c.badgeFirst : c.badgeNew}</span>
        <h2 id="wt-title">{kind === 'first' ? c.titleFirst(name) : c.titleNew}</h2>
        <p className="wt-text">{staff ? (kind === 'first' ? c.textStaffFirst : c.textStaff) : kind === 'first' ? c.textFirst : c.textNew}</p>
        <div className="wt-actions">
          <button type="button" className="wt-btn is-main is-lg" data-main onClick={() => { setIndex(0); setPhase('tour'); }}>{c.start}<ArrowRightOutlined aria-hidden /></button>
          <button type="button" className="wt-btn is-ghost is-lg" onClick={onClose}>{c.skip}</button>
        </div>
        <p className="wt-note">{c.note}</p>
      </div>
    </div>
  );
}
