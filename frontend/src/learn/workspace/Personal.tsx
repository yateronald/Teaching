import { useId, type ReactNode } from 'react';
import { InfoCircleOutlined, SearchOutlined } from '@ant-design/icons';
import './personal.css';

// Small, scalable spot illustrations for the three personal learning tools.
export function PersonalArt({ kind }: { kind: 'points' | 'words' | 'mistakes' }) {
  const id = useId();
  return <svg className="ps-art" viewBox="0 0 232 178" aria-hidden="true">
    <defs>
      <linearGradient id={id} x2=".65" y2="1">
        <stop stopColor="#fff6b3" /><stop offset=".5" stopColor="#ffcf50" /><stop offset="1" stopColor="#ed871d" />
      </linearGradient>
      <g id={id + 'coin'}>
        <ellipse rx="43" ry="15" cy="9" fill="#bb6016" />
        <path d="M-43 0v8a43 15 0 0 0 86 0V0" fill={`url(#${id})`} />
        <ellipse rx="43" ry="15" fill="#ffdf74" stroke="#fff4b0" strokeWidth="2" />
        <ellipse rx="34" ry="10" fill="#ed9623" />
      </g>
    </defs>
    <circle cx="123" cy="90" r="76" fill="#82baff" opacity=".12" />
    <ellipse cx="115" cy="94" rx="109" ry="42" transform="rotate(-28 115 94)" fill="none" stroke="#b6dcff" opacity=".36" />
    <path fill="#ffda73" d="M37 34l3 10 10 3-10 3-3 10-3-10-10-3 10-3zM197 14l2 8 8 2-8 2-2 8-2-8-8-2 8-2zM202 121l4 14 13 4-13 4-4 13-4-13-13-4 13-4z" />
    <ellipse cx="117" cy="154" rx="74" ry="9" fill="#061d44" opacity=".36" />
    {kind === 'points' ? <>
      {[132,118,104,90,76,62].map(y => <use key={y} href={`#${id}coin`} x="142" y={y} />)}
      <g transform="translate(87 104) rotate(-16)">
        <circle r="48" cx="5" cy="4" fill="#b56319" />
        <circle r="47" fill={`url(#${id})`} stroke="#fff2a6" strokeWidth="3" />
        <circle r="37" fill="#f6a82a" stroke="#cd741a" strokeWidth="3" />
        <path d="M0-29 9-10 30-8 15 7 19 28 0 18-19 28-15 7-30-8-9-10Z" fill="#c87818" />
        <path d="M0-31 9-12 30-10 15 5 19 24 0 14-19 24-15 5-30-10-9-12Z" fill="#fff3ac" />
      </g>
    </> : kind === 'words' ? <>
      <rect x="51" y="50" width="119" height="92" rx="10" transform="rotate(-17 51 50)" fill="#76b5fa" />
      <rect x="49" y="40" width="125" height="99" rx="10" fill="#ffbf48" />
      <g transform="rotate(10 120 94)">
        <rect x="54" y="50" width="128" height="99" rx="10" fill="#a6c2ec" />
        <rect x="54" y="46" width="128" height="99" rx="10" fill="#fffdfa" />
        <path d="M96 65h14v10H96z" fill="#2056ba" /><path d="M124 65h14v10h-14z" fill="#e5434d" />
        <text x="118" y="108" fontSize="23" fontWeight="700" textAnchor="middle" fill="#123763" fontFamily="Georgia,serif">Bonjour</text>
        <path d="M85 122H151" stroke="#b4cef6" strokeWidth="4" strokeLinecap="round" />
      </g>
    </> : <g transform="rotate(-10 116 90)">
      <rect x="59" y="33" width="105" height="126" rx="10" fill="#77a8ee" />
      <rect x="55" y="27" width="105" height="126" rx="10" fill="#fefdf7" />
      <path d="M75 20v14m22-14v14m22-14v14m22-14v14" stroke="#8ab7ef" strokeWidth="7" strokeLinecap="round" />
      {[62,90,118].map(y => <g key={y} transform={`translate(72 ${y})`}>
        <path d="M0 0l6 6 10-12" fill="none" stroke="#119673" strokeLinecap="round" strokeWidth="5" />
        <path d="M28 0h34" stroke="#b2c9e6" strokeWidth="6" strokeLinecap="round" />
      </g>)}
      <g transform="translate(182 47) rotate(36)">
        <rect width="17" height="94" rx="5" fill="#f88476" /><path d="M0 13h17v81H0z" fill="#ffc245" />
        <path d="M0 94l8 20 9-20z" fill="#ffe1b1" /><path d="M5 106h7l-4 8z" fill="#10284b" />
        <path d="M0 15h17" stroke="#a3d0fe" strokeWidth="7" />
      </g>
    </g>}
  </svg>;
}

export function ReviewSummary({ kind, heading, detail, children, stats, progress, note }: {
  kind: 'words' | 'mistakes'; heading: string; detail: string; children: ReactNode;
  stats: [string, number][]; progress: { label: string; done: number; total: number }; note?: string;
}) {
  return <div className="ps-summary">
    <section className="ps-focus">
      <PersonalArt kind={kind} />
      <h2>{heading}</h2><p>{detail}</p>
      <div className="ps-controls">{children}</div>
    </section>
    <section className="ws-panel ps-stats">
      <dl>{stats.map(([label, count]) => <div key={label}><dt>{label}</dt><dd>{count}</dd></div>)}</dl>
      <div className="ps-track"><span>{progress.label}</span><b>{progress.done} / {progress.total}</b></div>
      <progress value={progress.done} max={progress.total || 1} aria-label={progress.label} />
      {note && <p className="ps-note"><InfoCircleOutlined aria-hidden /> <span>{note}</span></p>}
    </section>
  </div>;
}

export function ReviewTools({ filters, active, select, query, onQuery, placeholder }: {
  filters: [string, string, number][]; active: string; select: (id: string) => void;
  query: string; onQuery: (q: string) => void; placeholder: string;
}) {
  return <div className="ps-tools">
    <div className="ps-tabs">{filters.map(([id, label, n]) =>
      <button key={id} type="button" aria-pressed={id === active} onClick={() => select(id)}>{label} <span>{n}</span></button>)}</div>
    <label className="ps-search"><SearchOutlined />
      <input type="search" value={query} onChange={e => onQuery(e.target.value)} placeholder={placeholder} aria-label={placeholder} />
    </label>
  </div>;
}
