// Before the first chapter: the endpaper, the title, the contents, how the book works. And the last page.
import { useBook } from '../../inside/book';
import { Shut } from '../../inside/Closed';
import { useNav } from '../../inside/nav';
import { stateOf } from '../../inside/results';
import { Rich } from '../../inside/Text';
import { typo } from '../../inside/typo';
import { setName, useKept } from '../../store';
import { Draw } from '../art/Draw';
import { CHAPTERS, WHAT, WINS } from '../chapters';
import { Breath, classes, Head, Page } from './ui';

/** One line that never ends, in loops, row after row. */
const LOOPS = Array.from({ length: 13 }, (_, r) => {
  const y = r * 34 + 10, back = r % 2 === 1, d = (x: number) => (back ? 300 - x : x);
  const loop = Array.from({ length: 9 }, (__, i) => { const x = i * 34 - 3; return `C${d(x + 20)} ${y} ${d(x + 30)} ${y - 19} ${d(x + 17)} ${y - 19}C${d(x + 4)} ${y - 19} ${d(x + 14)} ${y} ${d(x + 34)} ${y}`; }).join('');
  return `${r ? '' : `M-3 ${y}`}${loop}C${d(330)} ${y} ${d(330)} ${y + 34} ${d(303)} ${y + 34}`;
}).join('');

export function Bookplate() {
  const name = useKept(k => k.name);
  return (
    <Page className="fl-endpaper is-bare">
      <svg viewBox="0 0 300 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d={LOOPS} /></svg>
      <label className="fl-owner">
        <span lang="fr">Ce livre est à</span>
        <input value={name} onChange={e => setName(e.target.value)} placeholder="your name" maxLength={40} autoComplete="off" spellCheck={false} />
        <small>It is yours: it keeps your answers, your sentences and your curve. Your voice stays on your own device.</small>
      </label>
    </Page>
  );
}

export function TitlePage() {
  return (
    <Page className="fl-title is-bare">
      <h2 lang="fr">Parler<br />sans<br />hésiter</h2>
      <Draw art="title" self />
      <div><p lang="fr"><b>Les clés d’un français fluide</b></p><p>How to speak French without stopping at every word. The method, and the practice.</p></div>
    </Page>
  );
}

export function Contents() {
  const book = useBook();
  const answers = useKept(k => k.answers);
  const { go, pageOf } = useNav();
  const lit = CHAPTERS.map(c => stateOf(book, [c.id], answers).lit);
  const line = lit.map((ok, i) => { const y = i * 24; return ok ? `V${y + 24}` : `C9 ${y + 15} 20 ${y + 21} 20 ${y + 12}C20 ${y + 3} 9 ${y + 9} 9 ${y + 24}`; }).join('');
  return (
    <Page className="fl-toc is-bare">
      <h2 lang="fr">Douze clés</h2>
      <div className="fl-toc-list">
        <svg viewBox="0 0 24 312" preserveAspectRatio="none" aria-hidden="true"><path d={`M9 0${line}V312`} /></svg>
        <ol>{CHAPTERS.map((c, i) => (
          <li key={c.id} className={classes(`is-${c.ink}`, lit[i] && 'is-lit')}><button type="button" onClick={() => go(c.id)}><b>{c.mark}</b><span><strong lang="fr">{typo(c.name)}</strong><small>{WHAT[c.id]}{lit[i] && ', done'}</small></span><Shut to={c.id} /><i>{pageOf(c.id) ?? ''}</i></button></li>
        ))}<li><button type="button" onClick={() => go('courbe')}><b /><span><strong lang="fr">Ma courbe</strong><small>Your progress, try after try</small></span><i>{pageOf('courbe') ?? ''}</i></button></li></ol>
      </div>
    </Page>
  );
}

export function Guide() {
  const rows: [string, string][] = [
    ['Read little', 'A lesson is one page. In the margin, the *astuce*: the thing to try the same day.'],
    ['Say it', 'Everything in French is there to be said aloud, even alone in your kitchen. Whispering does not count.'],
    ['Do the exercises', 'The correction comes at once and says why. A finished exercise takes one knot out of the line.'],
    ['Come back', 'Do one key in a few days, not in an evening. Then open the last chapter: ten minutes a day, for thirty days.'],
  ];
  return (
    <Page className="fl-guide is-bare">
      <h2>How this book works</h2>
      <p className="fl-lead">You know more French than you can say. This book is about the distance between the two.</p>
      <Draw art="faces" />
      <dl>{rows.map(([a, b]) => <div key={a}><dt>{a}</dt><dd><Rich text={b} /></dd></div>)}</dl>
    </Page>
  );
}

export function Signs() {
  return (
    <Page className="fl-signs">
      <Head title="One line, three signs" />
      <section><p className="fl-signs-big" lang="fr"><Breath text="Je voudrais / vous parler / de mon voyage." /></p><p><b>A breath.</b> Each stretch of line is a group of words, said in one go. The line rises on the last syllable: that is where the voice leans in French. You may stop between two groups, never inside one.</p></section>
      <section><p className="fl-signs-big fl-signs-knots"><svg viewBox="0 0 220 26" aria-hidden="true"><path d="M0 20C18 20 26 5 15 5C4 5 12 20 30 20C48 20 56 5 45 5C34 5 42 20 60 20C78 20 86 5 75 5C64 5 72 20 90 20H220" /></svg></p><p><b>A knot.</b> Something is still to be done here. When an exercise is finished, its knot comes undone. When two keys are free, the line on the cover of the book goes further.</p></section>
      <section><p className="fl-signs-tag"><small>familier</small><span lang="fr">Chais pas.</span></p><p><b>A register.</b> In the margin, who says it and to whom. <em>Familier</em>: friends, family, close colleagues. <em>Courant</em>: everybody. <em>Soutenu</em>: a speech, a letter. No word in the margin means everybody, everywhere.</p></section>
    </Page>
  );
}

export function Tools() {
  const { go, pageOf } = useNav();
  const page = (to: string, text: string) => <button type="button" className="bk-link" onClick={() => go(to)}>{text}{pageOf(to) ? `, p. ${pageOf(to)}` : ''}</button>;
  return (
    <Page className="fl-tools">
      <Head title="You are going to speak" />
      <p className="fl-lead">Each chapter has a page where the book is silent and you are not.</p>
      <dl>
        <div><dt>The clock</dt><dd>Every ten seconds of speech, a knot comes undone. When it stops, you say how many times you did.</dd></div>
        <div><dt>The microphone</dt><dd>Record yourself, listen, start again. The recording never leaves your device, and it is not saved.</dd></div>
        <div><dt>The curve</dt><dd>Each time you speak against the clock, the book adds a point. {page('courbe', 'Your curve')}</dd></div>
        <div><dt>The voices</dt><dd>Beside the small loudspeaker, a French voice says the sentence. Say it with the voice, not after it.</dd></div>
      </dl>
      <Draw art="micro" />
    </Page>
  );
}

export function Colophon() {
  const book = useBook();
  const answers = useKept(k => k.answers);
  const { close, go } = useNav();
  const free = WINS.filter(w => stateOf(book, w, answers).lit).length;
  return (
    <Page className="fl-end is-bare">
      <h2 lang="fr">{free === WINS.length ? 'Le fil est libre.' : 'À vous.'}</h2>
      <Draw art="fin" self />
      <div>
        <p lang="fr"><b>On ne finit pas d’apprendre une langue. On commence à la parler.</b></p>
        <p>You never finish learning a language. You start speaking it.</p>
        <p>{free === WINS.length ? 'All twelve keys are done. Close the book and look at its cover.' : `${free === 0 ? 'None' : free} of the six stretches of line on the cover ${free === 1 ? 'is' : 'are'} free. Two keys make one stretch.`}</p>
        <p className="fl-links"><button type="button" className="bk-link" onClick={() => go('contents')}>Back to the contents</button><button type="button" className="bk-link" onClick={close}>Close the book</button></p>
        <p className="fl-soft">© 2026 Learn French with Natives</p>
      </div>
    </Page>
  );
}
