// The page of an expression.
import type { ReactNode } from 'react';
import { Rich } from '../inside/Text';
import type { Given } from '../inside/types';
import { typo } from '../inside/typo';
import { say, useSaying } from '../inside/voice';
import { useDraft } from '../store';
import { LOOKS } from './art/looks';
import type { Expr } from './types';
import { chapterOfN, Draw, Ear, KnowIt, Page, Say, voiceFor } from './ui';

/** Hidden, when the reader tests themself: a touch shows it. */
function Veil({ on, open, children, label }: { on: boolean; open: () => void; children: ReactNode; label: string }) {
  if (!on) return <>{children}</>;
  return <button type="button" className="xp-veil" onClick={open}><span aria-hidden="true">{children}</span><em>{label}</em></button>;
}

export function ExprPage({ data }: Given) {
  const e = data as Expr;
  const [look, on, foot] = LOOKS[e.n] ?? ['top', 'p'];
  const [cover, setCover] = useDraft('cover', '');
  const [seen, setSeen] = useDraft('cover/seen', '');
  const saying = useSaying();
  const veiled = !!cover && seen !== String(e.n), show = () => setSeen(String(e.n));
  const title = e.say ?? e.fr;
  const art = <div className="xp-art"><Draw n={e.n} at={look === 'foot' ? 'xMidYMax meet' : undefined} view={look === 'top' ? '0 0 300 222' : undefined} /></div>;
  const head = (
    <header className="xp-title">
      <span className="xp-no">{e.n}</span>
      <div>
        <h3 lang="fr">{typo(e.fr).split(/(\S+-\S+)/).map((w, i) => (i % 2 ? <span key={i} className="xp-whole">{w}</span> : w))}{e.plus && <small> {typo(e.plus)}</small>} <Say text={title} label={`Listen: ${e.fr}`} /></h3>
        <p className="xp-lit">{e.where && <b>{e.where}</b>}{typo(`“${e.lit}”`)}</p>
      </div>
    </header>
  );
  const rest = (
    <>
      <Veil on={veiled} open={show} label="What does it mean?"><span className="xp-mean">{typo(e.en)}</span></Veil>
      <ul className="xp-ex">{e.ex.map(([fr, en]) => {
        const text = fr.replace(/^— /, '').replace(/\*\*/g, ''), heard = voiceFor(text);
        const words = <span lang="fr"><Rich text={fr} /></span>;
        return <li key={fr}>{heard ? <button type="button" className={saying === text ? 'is-on' : ''} onClick={() => { void say(text, heard); }}>{words}<Ear /></button> : words}{!veiled && <small>{typo(en)}</small>}</li>;
      })}</ul>
      {!veiled && (
        <div className="xp-notes">
          <p><Rich text={e.how} />{e.near && <> In English: <b>{typo(e.near)}</b>{/[?!]$/.test(e.near) ? '' : '.'}</>}</p>
          {e.more && <p><strong>{e.more[0]}</strong> <Rich text={e.more[1]} /></p>}
        </div>
      )}
      <div className="xp-tools">
        <KnowIt n={e.n} />
        <button type="button" className="xp-link" aria-pressed={!!cover} onClick={() => { setCover(cover ? '' : '1'); setSeen(''); }}>{cover ? 'Stop hiding the meanings' : 'Hide the meanings'}</button>
      </div>
    </>
  );
  return (
    <Page c={chapterOfN(e.n)} on={on} className={`xp-expr is-${look} xp-n${e.n}${foot ? ` is-${foot}` : ''}`}>
      {look === 'top' && art}
      {look === 'band' ? <><div className="xp-text">{head}</div>{art}<div className="xp-text">{rest}</div></> : <div className="xp-text">{head}{rest}</div>}
      {look === 'foot' && art}
    </Page>
  );
}
