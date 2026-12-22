// The point in short: a few lines, a table, examples. On the page of the practice,
// and in a side panel during the training.
import { AudioButton, Rich, RichBlock } from '../../player/common';
import { tx, type Lang } from '../../types';
import { DRILL_COPY } from './copy';
import type { Drill } from './types';

export function Memo({ memo, lang }: { memo: Drill['memo']; lang: Lang }) {
  const c = DRILL_COPY[lang];
  return (
    <div className="dr-memo">
      <h2>{tx(memo.title, lang)}</h2>
      <RichBlock text={tx(memo.body, lang)} className="dr-memo-body" />
      {memo.table && (
        <table className="dr-memo-table">
          <thead><tr>{memo.table.head.map((h, i) => <th key={i} scope="col">{tx(h, lang)}</th>)}</tr></thead>
          <tbody>{memo.table.rows.map((r, i) => <tr key={i}>{r.map((x, j) => <td key={j}><Rich text={tx(x, lang)} /></td>)}</tr>)}</tbody>
        </table>
      )}
      <h3>{c.examples}</h3>
      <ul className="dr-memo-ex">
        {memo.examples.map(e => (
          <li key={e.fr}>
            <p lang="fr"><Rich text={e.fr} /> <AudioButton text={e.fr.replace(/\*\*/g, '')} lang={lang} size="sm" /></p>
            <small><Rich text={tx(e.note, lang)} /></small>
          </li>
        ))}
      </ul>
    </div>
  );
}
