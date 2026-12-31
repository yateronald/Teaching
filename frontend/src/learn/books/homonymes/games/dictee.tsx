// The dictation: a sentence full of homonyms is said, and written word for word. What is wrong is
// struck out, never the rest. The English is there, for the ear alone cannot tell « ses » from « ces ».
import { useRef, useState } from 'react';
import { useDraft } from '../../store';
import { useRounds } from '../../inside/rounds';
import { Rich } from '../../inside/Text';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { canSay, say, useSaying } from '../../inside/voice';
import type { Said } from '../types';
import { cx, Ear, Rounded, Say } from '../ui';
import type { Play } from './ask';

interface Data { rounds: { say: Said; ipa: string; why: string }[] }
const LETTERS = ['é', 'è', 'ê', 'à', 'ù', 'ç', '’'];
const words = (t: string) => t.replace(/[\u00a0\u202f]/g, ' ').trim().split(/\s+/).filter(w => /[\p{L}\d]/u.test(w));
const same = (w: string) => w.toLowerCase().replace(/[`´']/g, '’').replace(/[.,;:!?«»"“”…]/g, '').replace(/^clef(s?)$/, 'clé$1');
/** Which of the words that were written are right, in their order; and how many are missing. */
export function mark(written: string, right: string) {
  const a = words(written), b = words(right), n = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) n[i][j] = same(a[i]) === same(b[j]) ? n[i + 1][j + 1] + 1 : Math.max(n[i + 1][j], n[i][j + 1]);
  const out: { w: string; ok: boolean }[] = []; let i = 0, j = 0;
  while (i < a.length) { if (j < b.length && same(a[i]) === same(b[j])) { out.push({ w: a[i], ok: true }); i++; j++; } else if (j < b.length && n[i][j + 1] > n[i + 1][j]) j++; else out.push({ w: a[i++], ok: false }); }
  return { out, short: Math.max(0, b.length - a.length), all: a.length === b.length && out.every(x => x.ok) };
}
export function Dictee({ data }: Given) {
  const ex = data as Play<Data>, { rounds } = ex.data, box = useRef<HTMLTextAreaElement>(null);
  const hear = (i: number) => { const s = rounds[i]?.say; if (s) void say(s.fr, s.v); };
  const g = useRounds(ex.id, ex.total, hear), at = Math.min(g.at, ex.total - 1), r = rounds[at], on = useSaying() === r.say.fr;
  const [text, setText] = useDraft(`${ex.id}/text${at}`, ''), [seen, see] = useState(-1), [last, setLast] = useState('');
  const got = g.bad.length && last ? mark(last, r.say.fr) : undefined, sounds = seen === at || !canSay(r.say.fr, r.say.v);
  const check = () => { if (!words(text).length) { box.current?.focus(); return; } setLast(text); if (mark(text, r.say.fr).all) g.win(r.say); else g.miss(g.bad.length); };
  const put = (c: string) => { const t = box.current, a = t?.selectionStart ?? text.length, b = t?.selectionEnd ?? a; setText(text.slice(0, a) + c + text.slice(b)); requestAnimationFrame(() => { t?.focus(); t?.setSelectionRange(a + 1, a + 1); }); };
  return (
    <Rounded g={g} title={ex.title} how={ex.how} on="paper" className="hm-dictee" bravo="Quelle belle copie !" after={<ul className="hm-said">{rounds.map(x => <li key={x.say.fr}><b lang="fr">{typo(x.say.fr)}</b> <Say text={x.say.fr} voice={x.say.v} /></li>)}</ul>}>
      <div className="hm-dictee-top">{canSay(r.say.fr, r.say.v) && <button type="button" className={cx('hm-btn', on && 'is-on')} onClick={() => hear(at)}><Ear />Listen</button>}<p>{typo(r.say.en)}</p></div>
      {sounds ? <p className="hm-ipa hm-dictee-ipa">[{r.ipa}]</p> : <button type="button" className="hm-link" onClick={() => see(at)}>Show me the sounds</button>}
      <div className="hm-copy">
        <textarea ref={box} lang="fr" rows={2} value={g.won ? r.say.fr : text} readOnly={g.won} aria-label="Your sentence" placeholder="Écrivez la phrase ici…" autoCapitalize="sentences" autoCorrect="off" autoComplete="off" spellCheck={false} onChange={e => setText(e.target.value)} onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); check(); } }} />
        <p className="hm-copy-keys">{LETTERS.map(c => <button key={c} type="button" lang="fr" onClick={() => put(c)}>{c}</button>)}</p>
      </div>
      <button type="button" className="hm-btn hm-check" disabled={g.won} onClick={check}>Check</button>
      <div className="hm-says" role="status">{g.won ? <Rich text={r.why} /> : got ? <><p lang="fr" className="hm-marked">{got.out.map((x, i) => <span key={i}><span className={x.ok ? '' : 'is-bad'}>{typo(x.w)}</span> </span>)}</p><p>{got.short ? `${got.short === 1 ? 'One word is' : `${got.short} words are`} missing. ` : ''}{got.out.some(x => !x.ok) ? 'Look again at the words that are struck out.' : ''}{g.bad.length > 1 && <> The answer: <b lang="fr">{typo(r.say.fr)}</b></>}</p></> : 'Capitals and full stops do not count. Accents and apostrophes do!'}</div>
    </Rounded>
  );
}
