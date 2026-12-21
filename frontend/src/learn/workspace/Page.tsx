// The parts every page of the learner space shares: its title, the tabs under
// the title, and what a page shows when it has nothing yet. One look for all.
import { useEffect, useRef, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeftOutlined } from '@ant-design/icons';
import { useAccount } from '../account/store';
import { useHabits } from '../habits/store';
import { habitPath, hubPath, libraryPath } from '../paths';
import type { Lang } from '../types';
import { useBookmarks } from './bookmarks';
import { workspaceCopy } from './copy';
import './member.css';

/** The title of a page: its name, one line about it, and its actions on the right. */
export function PageHead({ title, sub, back, children }: {
  title: ReactNode; sub?: ReactNode; back?: { to: string; label: string }; children?: ReactNode;
}) {
  return <header className="ws-head">
    {back && <Link className="ws-back" to={back.to}><ArrowLeftOutlined aria-hidden /> {back.label}</Link>}
    <div className="ws-head-row">
      <div className="ws-head-copy"><h1>{title}</h1>{sub && <p>{sub}</p>}</div>
      {children && <div className="ws-head-actions">{children}</div>}
    </div>
  </header>;
}

export interface PageTab { id: string; label: ReactNode; to: string; count?: number; icon?: ReactNode }

/** The sections of a page, as links: the address changes, so each one can be shared. */
export function PageTabs({ label, tabs, active }: { label: string; tabs: PageTab[]; active: string }) {
  // On a narrow screen the row scrolls sideways: the open tab is always brought into view.
  const row = useRef<HTMLElement>(null);
  useEffect(() => {
    const bar = row.current;
    const on = bar?.querySelector<HTMLElement>('[aria-current]');
    if (!bar || !on) return;
    const left = on.offsetLeft - bar.offsetLeft;
    if (left < bar.scrollLeft || left + on.offsetWidth > bar.scrollLeft + bar.clientWidth) bar.scrollLeft = Math.max(0, left - 16);
  }, [active]);
  return <nav className="ws-tabs" aria-label={label} ref={row}>
    {tabs.map(t => <Link key={t.id} to={t.to} aria-current={t.id === active ? 'page' : undefined}>
      {t.icon}{t.label}{t.count != null && <span>{t.count}</span>}
    </Link>)}
  </nav>;
}

/** What a page or a card shows while it has nothing: why, and what to do next. */
export function EmptyState({ icon, title, text, children }: { icon?: ReactNode; title: string; text?: ReactNode; children?: ReactNode }) {
  return <div className="ws-empty">
    {icon && <i aria-hidden>{icon}</i>}
    <strong>{title}</strong>
    {text && <p>{text}</p>}
    {children && <div className="ws-empty-actions">{children}</div>}
  </div>;
}

/** Courses: every course, the same courses by theme, and the ones the learner saved. */
export function CoursesTabs({ lang, active }: { lang: Lang; active: 'all' | 'themes' | 'saved' }) {
  const c = workspaceCopy(lang);
  const { user } = useAccount();
  const saved = useBookmarks(user?.id ?? 0);
  return <PageTabs label={c.courses} active={active} tabs={[
    { id: 'all', label: c.all, to: hubPath(lang) + '#courses' },
    { id: 'themes', label: c.byTheme, to: libraryPath(lang) },
    { id: 'saved', label: c.savedShort, to: hubPath(lang) + '#saved', count: saved.ids.length },
  ]} />;
}

/** Review: the words to remember and the questions to try again. */
export function ReviewTabs({ lang, active }: { lang: Lang; active: 'words' | 'mistakes' }) {
  const c = workspaceCopy(lang);
  const h = useHabits();
  return <PageTabs label={c.review} active={active} tabs={[
    { id: 'words', label: c.words, to: habitPath('words', lang), count: h.dueWords },
    { id: 'mistakes', label: c.mistakes, to: habitPath('mistakes', lang), count: h.openMistakes },
  ]} />;
}
