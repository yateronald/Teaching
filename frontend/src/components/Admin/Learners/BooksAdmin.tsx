// Admin → Online courses → Books.
// The interactive books of the website, and what can be read in each one without a
// plan: nothing, the first chapters, or the whole book. A book follows the usual
// setting until it is given its own.
// The server applies the setting to every reader (backend/services/learnBookPages.js);
// the website never holds the chapters that are not open.
import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { App, Button, ConfigProvider, Input, Select, Skeleton } from 'antd';
import { ExportOutlined } from '@ant-design/icons';
import { useAuth } from '../../../contexts/AuthContext';
import { bookPath, CATALOG } from '../../../learn/books/catalog';
import { ABOUT } from '../../../learn/books/descriptions';
import { booksPath } from '../../../learn/paths';
import { call, fmtDate } from '../../Org/orgModel';
import OnlineCoursesNav from './OnlineCoursesNav';
import './OnlineLearners.css';
import './OnlineCoursesSettings.css';
import '../../../learn/books/books.css';
import './BooksAdmin.css';

interface Changed { updated_at: string | null; updated_by: string | null }
interface BookLine extends Changed {
  id: string;
  title: string;
  exercises: number;
  chapters: { id: string; mark: string; name: string }[];
  /** Its own setting; null: it follows the usual one. */
  own: number | null;
  /** The number that applies. */
  free: number;
}
interface BooksAnswer { mode: 'free' | 'premium'; max: number; usual: Changed & { free: number }; books: BookLine[] }

/** In the lists: the book has no setting of its own. */
const USUAL = -1;
const MANY = 8;
const PATH = '/admin/learners/books';

const count = (n: number) => `${n} ${n === 1 ? 'chapter' : 'chapters'}`;
const first = (n: number) => (n === 1 ? 'First chapter free' : `First ${n} chapters free`);
/** `all`: how many chapters there are. */
const named = (n: number, all: number) => (n === 0 ? 'With a plan only' : n >= all ? 'Whole book free' : first(n));
const plain = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

/** What a reader without a plan can open in a book. */
function result({ chapters: all }: BookLine, free: number): string {
  if (free >= all.length) return `Every account can read all ${all.length} chapters, without a plan.`;
  if (!free) return `All ${all.length} chapters need a plan.`;
  const names = all.slice(0, free).map(c => c.name);
  return `Free: ${names.length > 3 ? `${names[0]} to ${names[names.length - 1]}` : names.join(', ')}. ${count(all.length - free)} with a plan.`;
}
const lastChange = ({ updated_at, updated_by }: Changed) => (updated_at ? `Last changed ${fmtDate(updated_at, 'en-CA')}${updated_by ? ` by ${updated_by}` : ''}` : '');

/** One choice, kept until it is saved. `save` answers when the server has taken it. */
function Choice({ id, label, value, options, save, draft, setDraft }: {
  id: string; label: string; value: number; options: { value: number; label: string }[];
  save: (n: number) => Promise<void>; draft: number; setDraft: (n: number) => void;
}) {
  const [saving, setSaving] = useState(false);
  const changed = draft !== value;
  const send = async () => { setSaving(true); try { await save(draft); } finally { setSaving(false); } };
  return (
    <div className="oc-row-set">
      {changed && <>
        <Button onClick={() => setDraft(value)} disabled={saving}>Cancel</Button>
        <Button type="primary" onClick={() => { void send(); }} loading={saving}>Save</Button>
      </>}
      <Select id={id} aria-label={label} value={draft} onChange={setDraft} options={options} disabled={saving} className="ob-select" popupMatchSelectWidth={false} />
    </div>
  );
}

function UsualRow({ data, save }: { data: BooksAnswer; save: (path: string, free: number | null, done: string) => Promise<void> }) {
  const longest = Math.max(1, ...data.books.map(b => b.chapters.length));
  const { max, usual, books } = data;
  // Past the last chapter of the longest book, it is the whole book: also for the books to come.
  const value = usual.free >= longest ? max : usual.free;
  const [draft, setDraft] = useState(value);
  const following = books.filter(b => b.own === null).length;
  return (
    <div className="oc-row">
      <div className="oc-row-text">
        <strong>Usual setting</strong>
        <span>For every book that has no setting of its own{following === books.length ? ' (all of them now)' : ` (${following} of ${books.length} now)`}, and for each new book.{usual.updated_at && ` ${lastChange(usual)}.`}</span>
      </div>
      <Choice id="ob-usual" label="Usual setting" value={value} draft={draft} setDraft={setDraft}
        options={[0, ...Array.from({ length: longest - 1 }, (_, i) => i + 1), max].map(n => ({ value: n, label: n === max ? 'Whole book free' : named(n, longest) }))}
        save={n => save(PATH, n, 'The usual setting is saved')} />
    </div>
  );
}

function BookRow({ book: b, data, save }: { book: BookLine; data: BooksAnswer; save: (path: string, free: number | null, done: string) => Promise<void> }) {
  const all = b.chapters.length;
  const { max, usual } = data;
  const value = b.own === null ? USUAL : b.own >= all ? max : b.own;
  const [draft, setDraft] = useState(value);
  const known = CATALOG.find(x => x.id === b.id);
  const free = draft === USUAL ? usual.free : draft;
  const change = lastChange(b);
  return (
    <li className="ob-book">
      {known ? <span className={`ob-cover bk-tiny ${known.look}`} aria-hidden="true"><known.art.Cover won={known.wins.map(() => false)} /></span> : <span className="ob-cover" aria-hidden="true" />}
      <div className="ob-text">
        <h3 lang="fr">{b.title}</h3>
        {known && <p>{known.sub[0]}</p>}
        <p className="ob-facts">{[count(all), `${b.exercises} exercises`, known && ABOUT[b.id]?.level[0]].filter(Boolean).join(', ')}</p>
        <p className="ob-result">{result(b, free)}</p>
        {(known || change) && <p className="ob-facts">{known && <Link to={bookPath('en', known)} target="_blank" rel="noopener noreferrer">Open its page</Link>}{change && <span>{change}</span>}</p>}
      </div>
      <Choice id={`ob-${b.id}`} label={`Free chapters of ${b.title}`} value={value} draft={draft} setDraft={setDraft}
        options={[
          { value: USUAL, label: `Usual setting (${named(usual.free, all).toLowerCase()})` },
          ...[0, ...Array.from({ length: all - 1 }, (_, i) => i + 1), max].map(n => ({ value: n, label: named(n, all) })),
        ]}
        save={n => save(`${PATH}/${b.id}`, n === USUAL ? null : n, `${b.title}: saved`)} />
    </li>
  );
}

export default function BooksAdmin() {
  const { apiCall } = useAuth();
  const { message } = App.useApp();
  const [data, setData] = useState<BooksAnswer | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [find, setFind] = useState('');

  const load = useCallback(() => {
    setError(null);
    call<BooksAnswer>(apiCall, PATH).then(setData, (e: unknown) => setError((e as Error)?.message || 'Check your connection, then try again.'));
  }, [apiCall]);
  useEffect(() => { load(); }, [load]);

  const save = async (path: string, free: number | null, done: string) => {
    try {
      setData(await call<BooksAnswer>(apiCall, path, 'PUT', { free }));
      message.success(done);
    } catch (e) {
      message.error((e as Error)?.message || 'Could not save. Try again.');
    }
  };

  const words = plain(find).split(/\s+/).filter(Boolean);
  const shown = (data?.books ?? []).filter(b => { const known = CATALOG.find(x => x.id === b.id); const text = plain(`${b.title} ${known?.sub[0] ?? ''}`); return words.every(w => text.includes(w)); });

  return (
    <ConfigProvider theme={{ token: { colorPrimary: '#4f46e5', fontSize: 13, borderRadius: 8 } }}>
      <div className="ol oc ob">
        <header className="ol-header">
          <div>
            <div className="ol-overline">Online courses</div>
            <h1 className="ol-title">Books</h1>
            <p className="ol-subtitle">The books of the website, and what can be read in each one without a plan. A change applies at once.</p>
          </div>
          <div className="ol-header-actions">
            <OnlineCoursesNav current="books" />
            <Button icon={<ExportOutlined />} href={booksPath('en')} target="_blank" rel="noopener noreferrer">Open the library</Button>
          </div>
        </header>

        {error ? (
          <div className="ol-panel"><div className="ol-empty"><strong>The books could not be loaded</strong><span>{error}</span><Button onClick={load}>Try again</Button></div></div>
        ) : !data ? (
          <div className="oc-card"><Skeleton active paragraph={{ rows: 6 }} /></div>
        ) : !data.books.length ? (
          <div className="ol-panel"><div className="ol-empty"><strong>No book on this server</strong><span>The books are prepared by the build of the website. Build it once, then open this page again.</span></div></div>
        ) : (
          <section className="oc-card" aria-label="Books">
            <div className="oc-card-head">
              <div>
                <h3>Free chapters</h3>
                <p>They open with a free account, counted from the first one. The others open with Standard, Premium or a free trial. Visitors see every book and its description, and need an account to read.</p>
              </div>
              {data.books.length > MANY && <Input.Search allowClear placeholder="Find a book" aria-label="Find a book" value={find} onChange={e => setFind(e.target.value)} className="ob-find" />}
            </div>
            {data.mode === 'free' && <div className="oc-note ob-note">The courses are free for everyone at the moment, so every chapter of every book is open too, to anyone with an account. These settings apply as soon as paid plans are on.</div>}
            <div className="oc-rows"><UsualRow key={data.usual.free} data={data} save={save} /></div>
            {/* Written again after a change saved anywhere: a choice not saved yet stays. */}
            <ul className="ob-books">{shown.map(b => <BookRow key={`${b.id} ${b.own}`} book={b} data={data} save={save} />)}</ul>
            {!shown.length && <div className="ol-empty"><span>No book has these words in its title.</span></div>}
          </section>
        )}
      </div>
    </ConfigProvider>
  );
}
