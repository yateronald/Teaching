// Small pieces shared by the practice exercises.
import type React from 'react';
import { Rich } from '../../player/common';
import { tx, type Lang, type T } from '../../types';

export function Prompt({ text, help, lang }: { text: T; help?: string; lang: Lang }) {
  return (
    <>
      <h2 className="lx-prompt"><Rich text={tx(text, lang)} /></h2>
      {help && <p className="lx-sub">{help}</p>}
    </>
  );
}

/** A real document (list, message, email…): paragraphs, lines and two-column rows « a | b ». */
export function Paper({ look, title, text, line, lang }: { look?: string; title?: T; text: string; line: (chunk: string, key: string) => React.ReactNode; lang: Lang }) {
  return (
    <article className={`lx-doc dr-paper${look ? ` is-${look}` : ''}`}>
      {title && <header>{tx(title, lang)}</header>}
      <div className="lx-doc-body" lang="fr">
        {text.split(/\n\s*\n/).map((para, i) => (
          <p key={i}>
            {para.split('\n').map((ln, j) => {
              const cells = ln.split(' | ');
              return cells.length > 1
                ? <span key={j} className="lx-doc-row">{cells.map((cell, k) => <span key={k}>{line(cell, `${i}-${j}-${k}`)}</span>)}</span>
                : <span key={j} className="lx-doc-line">{line(ln, `${i}-${j}`)}</span>;
            })}
          </p>
        ))}
      </div>
    </article>
  );
}
