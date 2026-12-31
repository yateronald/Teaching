// One page of paper: its blocks, its running title and its number.
import { useLayoutEffect, useRef } from 'react';
import { useDraft, useNote } from '../store';
import { chapterOf, useBook } from './book';
import { ClosedPage } from './Closed';
import { Accents, ExerciseHead, ExercisePart, Slip } from './Exercises';
import { pieceClass, slipOf, type PageSpec, type Piece } from './pages';
import { Rich, Sentences, StoryText } from './Text';
import type { Block, Pair, Sheet } from './types';
import { typo } from './typo';

function Story({ id, text }: { id: string; text: string[] }) {
  const [open] = useDraft(id, '');
  const [form, verb, meaning] = open ? open.slice(1, -1).split('|') : [];
  return (
    <div className="bk-story" lang="fr">
      {text.map((p, i) => <p key={i}><StoryText id={id} text={p} /></p>)}
      <p className="bk-gloss" role="status">
        {open ? <><b>{typo(form)}</b> <span>{typo(verb)}</span> <span lang="en">{typo(meaning)}</span></> : <span lang="en">Touch an underlined verb.</span>}
      </p>
    </div>
  );
}

function English({ id, text }: { id: string; text: string }) {
  const [shown, show] = useDraft(id, '');
  return (
    <div className={`bk-english${shown ? ' is-shown' : ''}`}>
      <button type="button" className="bk-link" aria-expanded={!!shown} onClick={() => show(shown ? '' : '1')}>{shown ? 'Hide the English' : 'Read it in English'}</button>
      <p aria-hidden={!shown}>{typo(text)}</p>
    </div>
  );
}

const Note = ({ text, sign }: { text: string; sign?: true }) => <p className={`bk-note${sign ? ' is-signed' : ''}`}><Rich text={text} />{sign && <span> É.</span>}</p>;
const Line = ({ row: [fr, en] }: { row: Pair }) => <div><dt lang="fr"><Rich text={fr} /></dt><dd><Rich text={en} /></dd></div>;

type Of<K extends Block['k']> = Extract<Block, { k: K }>;

function BlockView({ block: b, id, part }: { block: Block; id: string; part?: number }) {
  const book = useBook();
  switch (b.k) {
    case 'head': return <header className="bk-head">{b.kicker && <p className="bk-kicker">{b.kicker}</p>}<h3><Rich text={b.text} /></h3></header>;
    case 'sub': return <h4 className="bk-sub"><Rich text={b.text} />{b.note && <small><Rich text={b.note} /></small>}</h4>;
    case 'p': return <p className={`bk-p${b.drop ? ' is-drop' : ''}`}><Rich text={b.text} /></p>;
    case 'lines': return (
      <div className={`bk-lines${b.ink ? ` is-${b.ink}` : ''}${b.side ? ` is-side-${b.side}` : ''}`}>
        {b.label && <h4>{typo(b.label)}</h4>}
        <dl>{b.rows.map(r => <Line key={r[0]} row={r} />)}</dl>
      </div>
    );
    case 'note': return <Note text={b.text} sign={b.sign} />;
    case 'story': return <Story id={id} text={b.text} />;
    case 'english': return <English id={id} text={b.text} />;
    case 'versus': return (
      <table className="bk-versus">
        <thead><tr>{b.heads.map((h, i) => <th key={h} className={`is-${b.inks[i]}`} scope="col">{h}</th>)}</tr></thead>
        <tbody>{b.rows.map(r => <tr key={r.a[0]}>{[r.a, r.b].map(([fr, en], i) => <td key={i} className={`is-${b.inks[i]}`}>{fr && <><span lang="fr"><Rich text={fr} /></span><small>{typo(en)}</small></>}</td>)}</tr>)}</tbody>
      </table>
    );
    case 'table': return (
      <table className={`bk-table is-${b.ink}${b.cols[1] ? '' : ' is-pairs'}${b.cols.length > 4 ? ' is-many' : ''}`} lang="fr">
        {b.cols.some(Boolean) && <thead><tr>{b.cols.map((c, i) => <th key={i} scope="col">{c}</th>)}</tr></thead>}
        <tbody>{b.rows.map(r => <tr key={r[0]}>{r.map((c, i) => {
          const [start, end, rest] = c.split('|');
          return end === undefined ? <th key={i} scope="row">{typo(c)}</th> : <td key={i}>{typo(start)}<b>{end}</b>{rest && typo(rest)}</td>;
        })}</tr>)}</tbody>
      </table>
    );
    case 'keep': return <ol className="bk-keep">{b.items.map(t => <li key={t}><Rich text={t} /></li>)}</ol>;
    case 'done': return <book.Done chapter={b.chapter} />;
    case 'closed': return <ClosedPage chapter={b.chapter} />;
    case 'view': { const View = book.views[b.id]; return <View arg={b.arg ?? ''} part={part} data={b.data} />; }
    default: return null;
  }
}

/** One row of a table with sentences: French first, its English under it. */
function GridRow({ block: b, part, id }: { block: Of<'grid'>; part: 'head' | number; id: string }) {
  const [covered, cover] = useDraft(`${id}/cover`, '');
  const style = { gridTemplateColumns: b.widths };
  if (part === 'head') return <div className="bk-grid is-head" style={style} role="row">{b.cols.map((c, i) => <span key={i} role="columnheader">{i === 0 && b.cover ? <button type="button" className="bk-link" onClick={() => cover(covered ? '' : '1')}>{covered ? 'Show the English' : 'Hide the English'}</button> : typo(c)}</span>)}</div>;
  return (
    <div className={`bk-grid${b.inks ? ` is-${b.inks[part]}` : ''}${b.inline ? ' is-inline' : ''}${covered ? ' is-covered' : ''}`} style={style} role="row">
      {b.rows[part].map((c, i) => <div key={i} role="cell">{typeof c === 'string' ? <Rich text={c} /> : <><span lang="fr"><Rich text={c[0]} /></span><small><Rich text={c[1]} /></small></>}</div>)}
    </div>
  );
}

function Point({ block: b, part }: { block: Of<'points'>; part: number }) {
  const { t, d, fr } = b.items[part];
  return (
    <div className={`bk-point is-${b.mark}`}>
      <span aria-hidden="true">{b.mark === 'number' ? part + 1 : b.mark === 'cross' ? '×' : '–'}</span>
      <div>
        <p><Rich text={t} /></p>
        {d && <p className="bk-point-more"><Rich text={d} /></p>}
        {fr && <dl>{fr.map(r => <Line key={r[0]} row={r} />)}</dl>}
      </div>
    </div>
  );
}

/** A paragraph of a letter or of a document; the English of a sentence is written at the foot of the page. */
function Paragraph({ block: b, part, sheet, at }: { block: Of<'text'>; part: 'head' | number; sheet: string; at: number }) {
  // A model answer stays covered until the reader asks for it, and then for good.
  const [asked, ask] = useNote(`open:${b.veil}`);
  const veiled = !!b.veil && !asked;
  if (part === 'head') return (
    <h4 className={`bk-text-label is-${b.look}`}>
      {typo(b.label!)}
      {b.veil && <button type="button" className="bk-link" onClick={() => ask(asked ? '' : '1')}>{asked ? 'Fold it' : 'Unfold it'}</button>}
      {b.foot && <small>{b.foot}</small>}
    </h4>
  );
  const last = part === b.paras.length - 1;
  if (veiled) return (
    <button type="button" className={`bk-text is-model is-veiled${part === 0 ? ' is-first' : ''}${last ? ' is-last' : ''}`} aria-label="Unfold the model answer" onClick={() => ask('1')}>
      <span aria-hidden="true"><Rich text={b.paras[part].map(r => r[0]).join(' ')} /></span>
    </button>
  );
  return (
    <div className={`bk-text is-${b.look}${part === 0 ? ' is-first' : ''}${last ? ' is-last' : ''}`} lang="fr" data-n={b.look === 'list' ? (b.from ?? 1) + part : undefined}>
      <p><Sentences id={`${sheet}/read`} at={`${at}.${part}`} rows={b.paras[part]} /></p>
      {last && b.who && <p className="bk-text-who"><Sentences id={`${sheet}/read`} at={`${at}.who`} rows={[b.who]} /></p>}
    </div>
  );
}

function ReadingSlip({ sheet }: { sheet: Sheet }) {
  const [open] = useDraft(`${sheet.id}/read`, '');
  const [at, part, n] = open.split('.');
  const block = open ? sheet.blocks[Number(at)] : null;
  const row = block?.k === 'text' ? (part === 'who' ? block.who : block.paras[Number(part)]?.[Number(n)]) : null;
  const veil = sheet.blocks.find(b => b.k === 'text' && b.veil);
  const [asked] = useNote(`open:${veil?.k === 'text' ? veil.veil : ''}`);
  if (veil && !asked) return <div className="bk-slip is-reading"><span>Write yours first, then unfold the model answer to compare.</span></div>;
  return <div className={`bk-slip is-reading${row ? ' is-on' : ''}`} role="status">{row ? <span className="bk-slip-en">{typo(row[1])}</span> : <span>Touch a sentence to read it in English.</span>}</div>;
}

export function PieceView({ piece, sheet }: { piece: Piece; sheet: Sheet }) {
  const { block, at, part } = piece;
  const id = `${sheet.id}/${at}`;
  switch (block.k) {
    case 'ex':
      if (part === 'head') return <ExerciseHead ex={block.ex} />;
      if (part === 'accents') return <Accents name={block.ex.title} />;
      return <ExercisePart ex={block.ex} part={part as number} />;
    case 'grid': return <GridRow block={block} part={part as 'head' | number} id={id} />;
    case 'points': return <Point block={block} part={part as number} />;
    case 'text': return <Paragraph block={block} part={part as 'head' | number} sheet={sheet.id} at={at} />;
    case 'lines':
      if (part === undefined) break;
      return part === 'head' ? <h4 className="bk-sub">{typo(block.label!)}</h4> : <dl className="bk-lines-one"><Line row={block.rows[part as number]} /></dl>;
  }
  return <BlockView block={block} id={id} part={typeof part === 'number' ? part : undefined} />;
}

/** A page too high for a low screen is printed smaller, step by step, until it fits. Under 84% it scrolls instead. */
function useFit(long?: number, least = 0.84) {
  const body = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const el = body.current;
    if (!el || !long) return;
    const over = () => el.scrollHeight > el.clientHeight + 2;
    for (let size = long; over() && size > least; ) { size -= 0.02; el.style.fontSize = `${size}em`; }
    el.toggleAttribute('data-more', over());
  }, [long, least]);
  return body;
}

export function PageView({ page, folio, side }: { page: PageSpec; folio: number; side: 'left' | 'right' }) {
  const book = useBook();
  const body = useFit(page.long, page.sheet.one ? 0.8 : undefined);
  const { sheet, pieces } = page;
  const chapter = chapterOf(book, sheet.chapter);
  const slip = slipOf(pieces);
  const ex = pieces.find(p => p.block.k === 'ex')?.block;
  const plain = sheet.full || sheet.plate;
  return (
    <div className={`bk-sheet is-${side}${chapter ? ` is-${chapter.ink}` : ''}${plain ? ' is-full' : ''}${slip ? ' has-slip' : ''}`}>
      {plain ? (
        <div className="bk-full">{sheet.plate && chapter ? <book.Plate chapter={chapter} {...sheet.plate} /> : pieces.map(p => <PieceView key={`${p.at}${p.part ?? ''}`} piece={p} sheet={sheet} />)}</div>
      ) : (
        <>
          <p className="bk-running" aria-hidden="true"><span lang={(chapter ? chapter.en : book.titleEn) ? undefined : 'fr'}>{typo(chapter?.name ?? book.title)}</span></p>
          <div ref={body} className="bk-body" style={page.long ? { fontSize: `${page.long}em` } : undefined}>{pieces.map(p => <div className={pieceClass(p)} key={`${p.at}${p.part ?? ''}`}><PieceView piece={p} sheet={sheet} /></div>)}</div>
          {slip === 'ex' && ex?.k === 'ex' && <Slip ex={ex.ex} />}
          {slip === 'text' && <ReadingSlip sheet={sheet} />}
        </>
      )}
      {folio > 0 && <p className="bk-folio" aria-hidden="true">{folio}</p>}
    </div>
  );
}
