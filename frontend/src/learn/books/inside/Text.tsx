// The light markup of the texts (inside/types.ts), as elements.
import { Fragment, type ReactNode } from 'react';
import { useDraft } from '../store';
import { lead, typo } from './typo';

const MARK = /(~[^~]+~|\*\*[^*]+\*\*|\*(?:[^*]|\*\*[^*]+\*\*)+\*|\{[^}]+\})/;

export function Rich({ text }: { text: string }) {
  return <>{text.split(MARK).map((part, i): ReactNode => {
    if (part.startsWith('~') && part.length > 2) return <s key={i} lang="fr">{typo(part.slice(1, -1))}</s>;
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) return <b key={i}>{typo(part.slice(2, -2))}</b>;
    if (part.startsWith('*') && part.length > 2) return <em key={i} lang="fr"><Rich text={part.slice(1, -1)} /></em>;
    return <Fragment key={i}>{typo(part)}</Fragment>;
  })}</>;
}

/** A paragraph of the story: its verbs can be touched, and say where they come from. */
export function StoryText({ id, text }: { id: string; text: string }) {
  const [open, setOpen] = useDraft(id, '');
  return <>{text.split(/(\{[^}]+\})/).map((part, i, parts) => {
    if (!part.startsWith('{')) return <Rich key={i} text={parts[i + 1] ? part.slice(0, part.length - lead(part).length) : part} />;
    const [form] = part.slice(1, -1).split('|');
    return <span key={i} className="bk-held">{typo(lead(parts[i - 1]))}<button type="button" className="bk-verb" aria-pressed={open === part} onClick={() => setOpen(open === part ? '' : part)}>{typo(form)}</button></span>;
  })}</>;
}

/** Sentences of French that can be touched, one after the other. Their English is shown elsewhere on the page. */
export function Sentences({ id, at, rows }: { id: string; at: string; rows: [string, string][] }) {
  const [open, setOpen] = useDraft(id, '');
  return <>{rows.map(([fr], i) => {
    const mine = at.endsWith('who') ? at : `${at}.${i}`;
    const touch = () => setOpen(open === mine ? '' : mine);
    return (
      <Fragment key={i}>
        {i > 0 && ' '}
        <span role="button" tabIndex={0} className="bk-sentence" aria-pressed={open === mine} onClick={touch}
          onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); touch(); } }}><Rich text={fr} /></span>
      </Fragment>
    );
  })}</>;
}
