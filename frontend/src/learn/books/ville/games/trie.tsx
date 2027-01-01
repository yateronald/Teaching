// Games with things taken out of the pictures: the odd one out, a case to pack, pairs behind
// shutters, what is missing, a thing to choose by ear, a sign to repair, things to paint.
import { useEffect, useState, type CSSProperties } from 'react';
import type { Given } from '../../inside/types';
import { mixed } from '../../inside/results';
import { useRounds } from '../../inside/rounds';
import { Rich } from '../../inside/Text';
import { typo } from '../../inside/typo';
import { useDraft } from '../../store';
import { useArt } from '../art';
import { Thing } from '../art/things-of';
import type { Placed, Said } from '../types';
import { bareOf, cx, GameFrame, Hear, Plate, speak, voiced } from '../ui';
import type { Play } from '.';

export const order = <T,>(list: T[], key: string) => mixed(list.length, key).map(i => list[i]);
const nameOf = (w: Placed) => voiced(w).fr;

/** The odd one out: four things, one of which does not go with the others. */
export function Intrus({ data }: Given) {
  const ex = data as Play, { items } = ex.data as { items: { words: Placed[]; why: string }[] }, g = useRounds(ex.id, ex.total);
  const it = items[Math.min(g.at, g.total - 1)], odd = it.words[0];
  const four = (x: typeof it, small?: boolean) => <ul className="mv-four">{order(x.words, x.why).map(w => <li key={w.id}><button type="button" disabled={small || g.bad.includes(w.id)} className={cx(small || g.won ? (w === x.words[0] ? 'is-odd' : 'is-same') : undefined)} onClick={() => { if (g.won) return; if (w === odd) g.win(); else g.miss(w.id); }}><Thing scene={w.at} id={w.id} pad={3} /><Plate w={w} /></button></li>)}</ul>;
  return (
    <GameFrame g={g} title={ex.title} how={ex.how} className="mv-intrus" after={<ul className="mv-intrus-all">{items.map(x => <li key={x.why}><Thing scene={x.words[0].at} id={x.words[0].id} pad={2} /><p><Rich text={x.why} /></p></li>)}</ul>}>
      {four(it)}
      <p className="mv-why" role="status">{g.won ? <Rich text={it.why} /> : g.bad.length ? 'This one goes with two of the others. Look again.' : `${g.at + 1} of ${g.total}`}</p>
    </GameFrame>
  );
}

/* ── A case to pack ───────────────────────────────────────────────────────── */

const Holder = ({ kind, front }: { kind: string; front?: boolean }) => {
  const d: Record<string, [string, string, string]> = {
    // What is behind the things, what is in front of them, its thin lines.
    valise: ['M12 4H188Q194 4 194 12V58H6V12Q6 4 12 4ZM14 12V50H186V12Z', 'M2 56H198V92Q198 98 190 98H10Q2 98 2 92Z', 'M40 56V98M160 56V98M84 74H116V84H84ZM14 12L186 12'],
    panier: ['M22 58Q100 -44 178 58L170 58Q100 -30 30 58Z', 'M10 54H190L176 94Q175 98 168 98H32Q25 98 24 94Z', 'M14 66H186M18 78H182M22 89H178M40 54L46 98M64 54L68 98M88 54V98M112 54V98M136 54L132 98M160 54L154 98'],
    plateau: ['M4 70H196L188 78H12Z', 'M4 72H196L186 90Q184 94 178 94H22Q16 94 14 90Z', 'M12 80H188M40 84H160'],
    cartable: ['M70 40V26Q70 18 78 18H122Q130 18 130 26V40H122V26H78V40Z', 'M14 50H186V92Q186 98 180 98H20Q14 98 14 92Z', 'M14 62H186M52 62V80H66V62M134 62V80H148V62'],
    chariot: ['M12 20H26L34 54M26 20H190L178 54H34Z', 'M32 50H180L172 80H42Z', 'M37 60H177M40 70H174M60 50L64 80M88 50V80M116 50V80M144 50L140 80M52 80L46 90M160 80L166 90M50 94a5 5 0 1 0 .1 0M162 94a5 5 0 1 0 .1 0'],
  };
  const [back, near, thin] = d[kind];
  return <svg viewBox="0 0 200 100" preserveAspectRatio="none" className={cx('mv-hold-svg', front && 'is-front')} aria-hidden="true">{front ? <><path d={near} className={`is-${kind}`} /><path d={thin} className="is-thin" /></> : <path d={back} className={`is-${kind} is-back`} fillRule="evenodd" />}</svg>;
};
interface Colis { holder: string; shelf: Placed[]; asks: (Said & { ids: string[] })[] }
/** One hears what is wanted, and takes it from the shelf. */
export function Colis({ data }: Given) {
  const ex = data as Play, { holder, shelf, asks } = ex.data as Colis, g = useRounds(ex.id, ex.total, i => speak(asks[i])), a = asks[Math.min(g.at, g.total - 1)];
  const [kept, keep] = useDraft(`${ex.id}/in`, ''), [round, list = ''] = kept.split(':'), inside = g.over || g.won ? a.ids : +round === g.at && list ? list.split(',') : [];
  const miss = shelf.find(w => w.id === g.bad[g.bad.length - 1]), left = a.ids.length - inside.length;
  const take = (w: Placed) => {
    if (g.won || g.over || inside.includes(w.id)) return;
    if (!a.ids.includes(w.id)) { g.miss(w.id); return; }
    const now = [...inside, w.id]; keep(`${g.at}:${now.join()}`);
    if (now.length === a.ids.length) g.win(undefined, () => keep(''));
  };
  const Case = <div className="mv-holder"><Holder kind={holder} /><div className="mv-holder-in">{(g.over ? shelf.filter(w => asks.some(x => x.ids.includes(w.id))).slice(0, 7) : inside.map(id => shelf.find(w => w.id === id)!)).map(w => <Thing key={w.id} scene={w.at} id={w.id} pad={1} />)}</div><Holder kind={holder} front /></div>;
  return (
    <GameFrame g={g} title={ex.title} how={ex.how} className="mv-colis" after={<><ul className="mv-colis-said">{asks.map(x => <li key={x.fr} lang="fr">{typo(bareOf(x))}<small>{typo(x.en)}</small></li>)}</ul>{Case}</>}>
      <Hear s={a} id={ex.id} open={g.won} />
      <ul className="mv-shelf">{shelf.map(w => <li key={w.id} className={cx(inside.includes(w.id) && 'is-gone')}><button type="button" disabled={inside.includes(w.id)} onClick={() => take(w)} aria-label={w.en}><Thing scene={w.at} id={w.id} pad={2} /></button></li>)}</ul>
      <p className="mv-why" role="status">{g.won ? typo(a.en) : miss ? <>That is <Plate w={miss} />, and nobody asked for it.</> : inside.length ? `${left} more.` : `${a.ids.length === 1 ? 'One thing' : `${a.ids.length} things`} to take. ${g.at + 1} of ${g.total}`}</p>
      {Case}
    </GameFrame>
  );
}

/* ── Pairs ────────────────────────────────────────────────────────────────── */

/** Twelve windows with their shutters closed: a thing behind one, its name behind another. */
export function Paires({ data }: Given) {
  const ex = data as Play, { words } = ex.data as { words: Placed[] }, g = useRounds(ex.id, ex.total);
  const cards = order(words.flatMap(w => [`${w.id}/p`, `${w.id}/n`]), ex.id), [got, keep] = useDraft(`${ex.id}/got`, ''), found = got ? got.split(',') : [], [open, setOpen] = useState<string[]>([]);
  const of = (c: string) => words.find(w => w.id === c.split('/')[0])!;
  useEffect(() => { if (open.length !== 2) return; const t = setTimeout(() => setOpen([]), 1300); return () => clearTimeout(t); }, [open]);
  const touch = (c: string) => {
    if (g.won || g.over || open.includes(c) || found.includes(of(c).id)) return;
    const now = open.length === 2 ? [c] : [...open, c]; setOpen(now);
    if (now.length < 2) return;
    // (A first look is not a mistake: only a pair that one has seen already.)
    if (of(now[0]) === of(now[1])) { const w = of(c); keep([...found, w.id].join()); setOpen([]); g.win(voiced(w)); }
  };
  const all = g.over || found.length >= words.length;
  return (
    <GameFrame g={{ ...g, playAgain: () => { keep(''); g.playAgain(); } }} title={ex.title} how={ex.how} className="mv-paires" after={<ul className="mv-colis-said is-two">{words.map(w => <li key={w.id}><Thing scene={w.at} id={w.id} pad={2} /><Plate w={w} /></li>)}</ul>}>
      <ul className="mv-windows">{cards.map((c, i) => { const w = of(c), up = all || found.includes(w.id) || open.includes(c), pic = c.endsWith('/p'); return (
        <li key={c}><button type="button" className={cx('mv-window', up && 'is-open', found.includes(w.id) && 'is-found')} onClick={() => touch(c)} aria-label={up ? (pic ? w.en : w.fr) : `Window ${i + 1}`}><span className="mv-window-in">{up && (pic ? <Thing scene={w.at} id={w.id} pad={3} /> : <Plate w={w} />)}</span><span className="mv-shut is-one" /><span className="mv-shut is-two" /></button></li>); })}</ul>
      <p className="mv-why" role="status">{found.length ? `${found.length} of ${words.length}` : 'Find a thing, then find its name.'}</p>
    </GameFrame>
  );
}

/* ── What is missing ──────────────────────────────────────────────────────── */

/** Six things on a board; one goes away while one is not looking. */
export function Manque({ data }: Given) {
  const ex = data as Play, { rounds } = ex.data as { rounds: Placed[][] }, g = useRounds(ex.id, ex.total), list = rounds[Math.min(g.at, g.total - 1)], gone = list[0];
  const [seen, look] = useDraft(`${ex.id}/seen`, ''), hid = seen === String(g.at) && !g.won, row = order(list, gone.id), names = order([gone, list[2], list[4]], gone.id + g.at);
  return (
    <GameFrame g={g} title={ex.title} how={ex.how} className="mv-manque" after={<ul className="mv-colis-said is-two">{rounds.map(r => <li key={r[0].id}><Thing scene={r[0].at} id={r[0].id} pad={2} /><Plate w={r[0]} /></li>)}</ul>}>
      <ul className="mv-shelf is-big">{(hid ? order(list.slice(1), gone.id + 'x') : row).map(w => <li key={w.id} className={cx(g.won && w === gone && 'is-back')}><Thing scene={w.at} id={w.id} pad={2} /></li>)}</ul>
      {!hid && !g.won ? <><p className="mv-why">Six things. Say their names, then close your eyes.</p><button type="button" className="mv-btn" onClick={() => look(String(g.at))}>I have looked</button></>
        : <><p className="mv-why" role="status">{g.won ? 'There it is again.' : g.bad.length ? 'No, that one is still there.' : 'One is missing. Which one?'}</p><div className="mv-names">{names.map(w => <button key={w.id} type="button" disabled={g.bad.includes(w.id)} onClick={() => { if (g.won) return; if (w === gone) g.win({ fr: nameOf(w), v: voiced(w).v }); else g.miss(w.id); }}><Plate w={w} /></button>)}</div></>}
    </GameFrame>
  );
}

/* ── By ear ───────────────────────────────────────────────────────────────── */

/** One hears a sentence, and chooses its picture: a thing, or a small figure of the chapter. */
interface Pic { scene?: string; id: string; name: string }
export function Image({ data }: Given) {
  const ex = data as Play, { rounds } = ex.data as { rounds: (Said & { pics: Pic[] })[] }, g = useRounds(ex.id, ex.total, i => speak(rounds[i])), r = rounds[Math.min(g.at, g.total - 1)], figs = useArt(ex.id.split('-')[0])?.figs;
  const draw = (x: Pic) => { const F = figs?.[x.id]; return x.scene ? <Thing scene={x.scene} id={x.id} pad={3} /> : <svg viewBox="-6 -4 134 108" className="mv-ax mv-fig" aria-hidden="true">{F && <F />}</svg>; };
  return (
    <GameFrame g={g} title={ex.title} how={ex.how} className="mv-image" after={<ul className="mv-choix-all">{rounds.map(x => <li key={x.fr}>{draw(x.pics[0])}<p lang="fr">{typo(bareOf(x))}</p></li>)}</ul>}>
      <Hear s={r} id={ex.id} open={g.won} />
      <ul className="mv-four">{order(r.pics, r.fr).map(x => <li key={x.id}><button type="button" disabled={g.bad.includes(x.id)} className={g.won ? (x === r.pics[0] ? 'is-odd' : 'is-same') : undefined} aria-label={x.name} onClick={() => { if (g.won) return; if (x === r.pics[0]) g.win(); else g.miss(x.id); }}>{draw(x)}</button></li>)}</ul>
      <p className="mv-why" role="status">{g.won ? typo(r.en) : g.bad.length ? (r.v ? 'Not this one. Listen again.' : 'Not this one. Read again.') : `${g.at + 1} of ${g.total}`}</p>
    </GameFrame>
  );
}

/* ── The sign ─────────────────────────────────────────────────────────────── */

/** The letters have fallen from the sign: one hangs them again, in order. */
export function Enseigne({ data }: Given) {
  const ex = data as Play, { words } = ex.data as { words: (Placed & { bare: string; the: string })[] }, g = useRounds(ex.id, ex.total), w = words[Math.min(g.at, g.total - 1)];
  const [kept, keep] = useDraft(`${ex.id}/hung`, ''), [round, count] = kept.split(':'), n = g.won ? w.bare.length : +round === g.at ? +count || 0 : 0, letters = [...w.bare], left = mixed(letters.length, w.id + 'a');
  // Which tiles are used: for each letter hung, the first tile that has it.
  const used = new Set<number>(); letters.slice(0, n).forEach(l => { const k = left.find(i => letters[i] === l && !used.has(i)); if (k !== undefined) used.add(k); });
  const hang = (i: number) => { if (g.won) return; if (letters[i] !== letters[n]) { g.miss(`${n}${letters[i]}`); return; } if (n + 1 === letters.length) { keep(''); g.win(w); } else keep(`${g.at}:${n + 1}`); };
  return (
    <GameFrame g={g} title={ex.title} how={ex.how} className="mv-sign" after={<ul className="mv-colis-said is-two">{words.map(x => <li key={x.id}><Thing scene={x.at} id={x.id} pad={2} /><Plate w={x} /></li>)}</ul>}>
      <div className="mv-sign-pic"><Thing scene={w.at} id={w.id} pad={3} on={g.won} /></div>
      <p className="mv-sign-en">{typo(w.en)}</p>
      <div className={cx('mv-sign-board', letters.length > 9 && 'is-long')} lang="fr"><b>{w.the}</b>{letters.map((l, i) => <span key={i} className={cx(i < n && 'is-hung', i === n && 'is-next')}>{i < n ? l : ''}</span>)}</div>
      <div className={cx('mv-tiles', letters.length > 9 && 'is-long')}>{left.map(i => <button key={i} type="button" disabled={used.has(i) || g.won} className={cx(g.bad.includes(`${n}${letters[i]}`) && 'is-bad')} onClick={() => hang(i)} aria-label={`Letter ${letters[i]}`}>{letters[i]}</button>)}</div>
      <p className="mv-why" role="status">{g.won ? 'Repaired!' : g.bad.length ? 'Not this letter yet.' : `${g.at + 1} of ${g.total}`}</p>
    </GameFrame>
  );
}

/* ── The brush ────────────────────────────────────────────────────────────── */

export const PAINTS: Record<string, [string, string]> = { rouge: ['#e8412f', 'red'], bleu: ['#2f78c4', 'blue'], vert: ['#3aa564', 'green'], jaune: ['#ffc83d', 'yellow'], orange: ['#f58a2c', 'orange'], rose: ['#f594b0', 'pink'], violet: ['#8a5fc0', 'purple'], marron: ['#8a5a38', 'brown'], noir: ['#3a3f52', 'black'], gris: ['#a9b2c2', 'grey'], beige: ['#e6cfa6', 'beige'] };
/** « Le chapeau est vert. »: the pot, then the thing. */
export function Couleur({ data }: Given) {
  const ex = data as Play, { things, asks } = ex.data as { things: Placed[]; asks: (Said & { id: string; c: string })[] }, g = useRounds(ex.id, ex.total, i => speak(asks[i])), a = asks[Math.min(g.at, g.total - 1)], [pot, dip] = useDraft(`${ex.id}/pot`, '');
  const done = asks.slice(0, g.over ? g.total : g.at + (g.won ? 1 : 0)), last = g.bad[g.bad.length - 1];
  const paint = (id: string) => { if (g.won || g.over || !pot) return; if (id === a.id && pot === a.c) g.win(undefined, () => dip('')); else g.miss(id === a.id ? `+${pot}` : id); };
  const Row = <ul className="mv-shelf is-big">{things.map(w => { const c = done.filter(x => x.id === w.id).pop()?.c; return <li key={w.id}><button type="button" onClick={() => paint(w.id)} aria-label={w.en} className={cx(c && 'is-painted')} style={c ? { '--p': PAINTS[c][0] } as CSSProperties : undefined}><Thing scene={w.at} id={w.id} pad={2} on={false} /></button></li>; })}</ul>;
  return (
    <GameFrame g={g} title={ex.title} how={ex.how} className="mv-couleur" after={Row}>
      <Hear s={a} id={ex.id} open={g.won} />
      {Row}
      <div className="mv-pots" role="group" aria-label="The pots of paint">{Object.entries(PAINTS).filter(([k]) => asks.some(x => x.c === k)).map(([k, [c, en]]) => <button key={k} type="button" aria-pressed={pot === k} aria-label={en} onClick={() => dip(k)}><svg viewBox="0 0 40 44" aria-hidden="true"><path d="M6 12Q20 -6 34 12" fill="none" /><path d="M5 12H35L32 42H8Z" fill="#dfe6ee" /><path d="M5 12H35L34 21L29 20Q28 30 25 22L18 20Q16 27 13 21L6 21Z" fill={c} /></svg></button>)}</div>
      <p className="mv-why" role="status">{g.won ? typo(a.en) : last?.startsWith('+') ? <>The right thing, the wrong pot.</> : last ? <>That is <Plate w={things.find(w => w.id === last)!} />.</> : pot ? 'Now touch the thing.' : 'First the pot, then the thing.'}</p>
    </GameFrame>
  );
}
