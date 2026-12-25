// The TCF simulator: the four papers, and a score sheet that fills itself in.
// The simulator is for the TCF only.
import React from 'react';
import { Link } from 'react-router-dom';
import { LoadingOutlined } from '@ant-design/icons';
import type { Lang } from '../landingContent';
import { EXAM_SIMULATOR_PATHS } from '../sitePages';
import { WORDS } from './homeContent';
import { Icon } from './Icon';

const CLB = [4, 5, 6, 7, 8, 9, 10];
const REACHED = 8;

interface Props {
  lang: Lang;
  /** What the second button does, from the visitor's account and what is on sale. */
  second: { kind: 'open'; busy: boolean; error: string; run: () => void } | { kind: 'price'; label: string } | { kind: 'ask'; run: () => void };
}

export const Simulator: React.FC<Props> = ({ lang, second }) => {
  const c = WORDS[lang].simulator;
  const decimal = (n: number) => String(n).replace('.', lang === 'fr' ? ',' : '.');
  return (
    <section id="simulator" className="hp-section hp-simulator" aria-labelledby="hp-simulator-title">
      <div className="lp-wrap hp-sim">
        <div>
          <h2 id="hp-simulator-title" className="hp-h2" data-reveal>{c.title}</h2>
          <p className="hp-lead" data-reveal>{c.lead}</p>
          <dl className="hp-papers" data-reveal>{c.papers.map(([name, text]) => <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}</dl>
          <div className="hp-row" data-reveal>
            <Link to={EXAM_SIMULATOR_PATHS[lang]} className="hp-btn is-white">{c.cta}<Icon of="go" /></Link>
            {second.kind === 'open' && <button type="button" className="hp-btn is-clear" disabled={second.busy} onClick={second.run}>{second.busy && <LoadingOutlined />}{c.open}</button>}
            {second.kind === 'price' && <a href="#pricing" className="hp-btn is-clear">{second.label}</a>}
            {second.kind === 'ask' && <button type="button" className="hp-btn is-clear" onClick={second.run}>{c.ask}</button>}
          </div>
          {second.kind === 'open' && second.error && <p className="hp-sim-error" role="alert">{second.error}</p>}
        </div>
        <figure className="hp-sheet" data-play>
          <figcaption>{c.sheet}</figcaption>
          <div className="hp-sheet-top">
            <p className="hp-score">13<small>/20</small></p>
            <p className="hp-level">{c.clb}<small>{c.level}</small></p>
          </div>
          <ol className="hp-clb" aria-hidden>
            {CLB.map((n, i) => <li key={n} data-at={n === REACHED ? 'here' : n > REACHED ? 'next' : undefined} style={{ '--k': i } as React.CSSProperties}><i />{n}</li>)}
          </ol>
          <ul className="hp-criteria">
            {c.criteria.map(([name, mark], i) => <li key={name} style={{ '--v': mark, '--k': i } as React.CSSProperties}><span>{name}</span><i aria-hidden /><b>{decimal(mark)}</b></li>)}
          </ul>
          <p className="hp-sheet-note">{c.note}</p>
        </figure>
      </div>
    </section>
  );
};
