// The missions of « Bonjour, Montréal ! »: one listens, or reads, and does something with it.
// Each is an exercise of the book: what has been found is kept.
import type { KeyboardEvent, PointerEvent, ReactNode } from 'react';
import { mixed } from '../inside/results';
import { useRounds, voiceOf, type Rounds } from '../inside/rounds';
import { Rich } from '../inside/Text';
import type { Exercise, Given } from '../inside/types';
import { typo } from '../inside/typo';
import { canSay, say } from '../inside/voice';
import { useDraft } from '../store';
import { P, Pane, Tree } from './art/kit';
import { Bust, Person, type Who } from './art/people';
import { Sofa } from './art/plates';
import { handAt, type Arm } from './art/pose';
import { StageArt } from './art/stages';
import { Portrait, Thing, THINGS, type ThingId } from './art/things';
import type { GameName, Games } from './types';
import { Asked, Game } from './ui';

type Play = Extract<Exercise, { kind: 'play' }>;
const game = <K extends GameName>(given: Given) => { const ex = given.data as Play; return { ...ex, d: ex.data as Games[K] }; };
/** The things or the answers, in an order that does not give the right one away. */
const shuffle = <T,>(list: T[], key: string): [T, number][] => mixed(list.length, key).map(i => [list[i], i]);
/** What a round has given is on the picture as soon as it is found. */
const found = (g: Rounds, i: number) => i < g.at || (g.won && i === g.at);
const put = (id: string, x: number, y: number, s: number) => <g transform={`translate(${x} ${y}) scale(${s})`}>{THINGS[id as ThingId]}</g>;
const classes = (...list: (string | false | undefined)[]) => list.filter(Boolean).join(' ');

/** A part of a picture that can be touched. */
function Hot({ label, onTouch, className, off, children }: { label: string; onTouch: () => void; className?: string; off?: boolean; children: ReactNode }) {
  if (off) return <g className={className}>{children}</g>;
  return <g role="button" tabIndex={0} aria-label={label} className={classes('mt-hot', className)} onClick={onTouch} onKeyDown={(e: KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onTouch(); } }}>{children}</g>;
}

/** Listen, then choose. */
export function Hearing(given: Given) {
  const { id, title, how, total, d } = game<'ear'>(given);
  const g = useRounds(id, total, i => { void say(voiceOf(d.rounds[i]), d.rounds[i].v); });
  const r = d.rounds[Math.min(g.at, total - 1)], pictures = r.options[0].startsWith('#');
  return (
    <Game g={g} title={title} how={how} className="mt-hearing">
      <Asked word={r} id={id} open={g.won} />
      <div className={pictures ? 'mt-cards' : 'mt-answers'}>{shuffle(r.options, `${id}${g.at}`).map(([o, i]) => (
        <button key={o} type="button" className={classes(g.won && i === r.ok && 'is-good', g.bad.includes(String(i)) && 'is-bad')} disabled={g.won || g.bad.includes(String(i))} aria-label={pictures ? `Picture: ${o.slice(1)}` : undefined} onClick={() => (i === r.ok ? g.win(r) : g.miss(i))}>{pictures ? <Thing id={o.slice(1)} /> : typo(o)}</button>
      ))}</div>
    </Game>
  );
}

/** A form to fill in, line after line. */
export function Form(given: Given) {
  const { id, title, how, total, d } = game<'form'>(given);
  const g = useRounds(id, total);
  const paper = (
    <div className="mt-form">
      <p lang="fr">Fiche du locataire</p>
      <dl>{d.rounds.map((r, i) => (
        <div key={r.label} className={classes(i === g.at && !g.over && 'is-now')}><dt><b lang="fr">{r.label}</b><small>{r.en}</small></dt><dd>{found(g, i) ? <><i lang="fr">{r.value}</i><small><Rich text={r.why} /></small></> : i === g.at ? <span>…</span> : null}</dd></div>
      ))}</dl>
    </div>
  );
  return (
    <Game g={g} title={title} how={how} className="mt-filling" after={paper}>
      {paper}
      <div className="mt-slips">{shuffle(d.rounds, id).filter(([, i]) => !found(g, i)).map(([r, i]) => <button key={r.value} type="button" lang="fr" disabled={g.won || g.bad.includes(String(i))} className={classes(g.bad.includes(String(i)) && 'is-bad')} onClick={() => (i === g.at ? g.win() : g.miss(i))}>{r.value}</button>)}</div>
    </Game>
  );
}

/** Nadia is cold: her clothes, one after the other. */
export function Dress(given: Given) {
  const { id, title, how, total, d } = game<'dress'>(given);
  const g = useRounds(id, total);
  const r = d.rounds[Math.min(g.at, total - 1)];
  const has = (pic: string) => found(g, d.rounds.findIndex(x => x.pic === pic));
  const coat = has('manteau');
  const nadia = (
    <svg viewBox="-70 -166 140 176" className="mt-model" aria-hidden="true">
      <path d="M-70 -20H70V10H-70Z" fill={P.snow} /><ellipse cy="2" rx="34" ry="5" fill={P.ink} opacity=".12" />
      <Person who="nadia" long={coat} coat={coat ? P.gold : has('pull') ? P.coral : P.sky} trousers={P.dusk} boots={has('bottes') ? P.woodD : P.paper} gloves={has('gants') ? P.plum : undefined} scarf={has('echarpe') ? P.teal : null} hat={has('tuque') ? 'tuque' : null} mood={g.over ? 'smile' : 'cold'} left={g.over ? [-150, -172] : [-22, 28]} right={g.over ? [40, 10] : [22, -28]}
        front={has('pull') && !coat ? <path d="M-15 -78l5 -5 5 5 5 -5 5 5 5 -5 5 5M-15 -70l5 -5 5 5 5 -5 5 5 5 -5 5 5" stroke={P.paper} strokeWidth="1.8" fill="none" /> : undefined} />
      {has('bottes') && <path d="M-14 -24H-1V-8H-14ZM1 -24H14V-8H1Z" fill={P.woodD} />}
      {has('bottes') && <path d="M-15 -26H0V-21H-15ZM0 -26H15V-21H0Z" fill={P.paper} />}
    </svg>
  );
  return (
    <Game g={g} title={title} how={how} className="mt-dressing" after={nadia}>
      <p className="mt-need"><b lang="fr">{typo(`« ${r.need} »`)}</b><small>{typo(r.needEn)}</small></p>
      <div className="mt-wardrobe">
        {nadia}
        <ul>{shuffle(d.rounds, id).map(([w, i]) => { const on = found(g, i); return <li key={w.pic}><button type="button" className={classes(on && 'is-gone', g.bad.includes(String(i)) && 'is-bad')} disabled={g.won || on || g.bad.includes(String(i))} onClick={() => (i === g.at ? g.win(w) : g.miss(i))}><Thing id={w.pic} /><span lang="fr">{typo(w.fr)}</span></button></li>; })}</ul>
      </div>
    </Game>
  );
}

const MONEY: [number, string][] = [[2000, '20 $'], [1000, '10 $'], [500, '5 $'], [200, '2 $'], [100, '1 $'], [25, '25 ¢']];
const NOTE_INKS: Record<number, string> = { 2000: P.green, 1000: P.plum, 500: P.dusk };
const Piece = ({ of }: { of: number }) => {
  const label = MONEY.find(m => m[0] === of)![1];
  return of >= 500
    ? <svg viewBox="0 0 64 32" aria-hidden="true"><path d="M1 1H63V31H1Z" fill={NOTE_INKS[of]} /><path d="M4 4H60V28H4Z" fill="none" stroke="#fff" strokeWidth="1" opacity=".6" /><path d="M8 22Q14 10 20 22T32 22" stroke="#fff" strokeWidth="1.4" fill="none" opacity=".5" /><text x="46" y="22" textAnchor="middle" className="mt-poster" fontSize="15" fill="#fff">{of / 100}</text></svg>
    : <svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r={of === 200 ? 15 : of === 100 ? 14 : 12.5} fill={of === 100 ? P.gold : P.steel} />{of === 200 && <circle cx="16" cy="16" r="9.5" fill={P.gold} />}<circle cx="16" cy="16" r={of === 200 ? 13.5 : of === 100 ? 12.5 : 11} fill="none" stroke="#fff" strokeWidth=".8" opacity=".6" /><text x="16" y="20.5" textAnchor="middle" className="mt-poster" fontSize={of === 25 ? 10.5 : 13} fill={P.ink}>{label.replace(/ .*/, '')}</text></svg>;
};
/** The exact price, in notes and coins. */
export function Till(given: Given) {
  const { id, title, how, total, d } = game<'till'>(given);
  const [paid, setPaid] = useDraft(`${id}/paid`, '');
  const [said, setSaid] = useDraft(`${id}/said`, '');
  const g = useRounds(id, total, i => { void say(voiceOf(d.rounds[i]), d.rounds[i].v); });
  const r = d.rounds[Math.min(g.at, total - 1)];
  const list = paid ? paid.split(',').map(Number) : [], sum = list.reduce((a, b) => a + b, 0);
  const change = (next: number[]) => { setSaid(''); setPaid([...next].sort((a, b) => b - a).join()); };
  const pay = () => {
    if (sum === r.amount) { setSaid(''); void g.win(r, () => setPaid('')); return; }
    g.miss(sum);
    setSaid(sum > r.amount ? 'That is too much. Listen again.' : 'That is not enough. Listen again.');
  };
  return (
    <Game g={g} title={title} how={how} className="mt-paying">
      <Asked word={r} id={id} open={g.won} label="Emma" />
      <div className="mt-counter">
        <p><span>On the counter</span><b>{(sum / 100).toFixed(2).replace('.', ',')} $</b></p>
        <div>{list.length ? list.map((of, i) => <button key={i} type="button" className={of >= 500 ? 'is-note' : ''} disabled={g.won} aria-label={`Take back ${MONEY.find(m => m[0] === of)![1]}`} onClick={() => change(list.filter((_, k) => k !== i))}><Piece of={of} /></button>) : <span>Touch the money below to put it here. Touch it again to take it back.</span>}</div>
      </div>
      <div className="mt-purse">{MONEY.map(([of, label]) => <button key={of} type="button" className={of >= 500 ? 'is-note' : ''} disabled={g.won || list.length >= 12} aria-label={`Put ${label}`} onClick={() => change([...list, of])}><Piece of={of} /></button>)}</div>
      <p className="mt-said" role="status">{said || 'In a French price, a comma stands where English has a point.'}</p>
      <button type="button" className="mt-btn" disabled={!list.length || g.won} onClick={pay}>Pay</button>
    </Game>
  );
}

const PLACES: Record<string, { x: number; y: number; w: number; h: number; way: string }> = {
  poste: { x: 243, y: 206, w: 70, h: 52, way: 'M150 312V252H243V236' },
  pharmacie: { x: 48, y: 206, w: 62, h: 52, way: 'M150 312V252H48V236' },
  cafe: { x: 110, y: 216, w: 38, h: 38, way: 'M150 312V216H133' },
  musee: { x: 57, y: 92, w: 72, h: 52, way: 'M150 312V136H57V120' },
  marche: { x: 243, y: 92, w: 70, h: 52, way: 'M150 312V136H243V120' },
  pont: { x: 150, y: 47, w: 56, h: 40, way: 'M150 312V70' },
};
/** Directions, on a plan of the district. */
export function Plan(given: Given) {
  const { id, title, how, total, d } = game<'map'>(given);
  const g = useRounds(id, total, i => { void say(voiceOf(d.rounds[i]), d.rounds[i].v); });
  const r = d.rounds[Math.min(g.at, total - 1)];
  const town = (
    <svg viewBox="0 0 300 336" className="mt-map" role="group" aria-label="A plan of the district">
      <path d="M0 0H300V336H0Z" fill="#dfe6cf" /><path d="M0 34Q80 24 150 32T300 28V62Q220 70 150 62T0 66Z" fill={P.sky} /><path d="M20 47h22M66 42h16M206 44h24M256 50h18" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
      <g fill={P.paper}><path d="M136 0H164V336H136ZM0 124H300V148H0ZM0 240H300V264H0Z" /></g><path d="M150 330V268M150 236V152M150 120V74M150 26V2" stroke={P.stone} strokeWidth="1.6" strokeDasharray="6 6" />
      <path d="M134 28H166V68H134Z" fill={P.stone} /><path d="M134 28V68M166 28V68" stroke={P.forest} strokeWidth="4" />
      <Tree x={206} y={196} s={0.42} look="full" /><Tree x={184} y={222} s={0.36} look="full" /><Tree x={278} y={182} s={0.4} look="full" /><Tree x={30} y={318} s={0.44} look="full" /><Tree x={70} y={306} s={0.36} look="full" /><Tree x={234} y={312} s={0.44} look="full" /><Tree x={270} y={300} s={0.36} look="full" /><Tree x={104} y={104} s={0.36} look="full" /><Tree x={192} y={106} s={0.4} look="full" />
      <g><path d="M90 153H132V192H90Z" fill={P.slate} />{put('banque', 111, 172, 0.42)}<text x="86" y="174" textAnchor="end" className="mt-place" fontSize="11">la banque</text></g>
      <g><path d="M124 304H176V330H124Z" fill={P.night} /><text x="150" y="322" textAnchor="middle" className="mt-poster" fontSize="13" fill="#fff">métro</text></g>
      {g.won && <path d={PLACES[r.to].way} fill="none" stroke={P.red} strokeWidth="5" strokeLinejoin="round" pathLength="100" className="mt-way" />}
      {d.rounds.map((x, i) => {
        const { x: cx, y: cy, w, h } = PLACES[x.to], on = found(g, i), bad = g.bad.includes(x.to), bridge = x.to === 'pont';
       
        return (
          <Hot key={x.to} label={on ? x.place : `A place on the plan, number ${i + 1}`} off={g.won || on || bad || g.over} className={classes('mt-spot', bad && 'is-bad')} onTouch={() => (x === r ? g.win(x) : g.miss(x.to))}>
            {on ? <g className="mt-pop">{!bridge && <path d={`M${cx - w / 2} ${cy - h / 2}h${w}v${h}h${-w}Z`} fill={P.cream} stroke={P.stoneD} strokeWidth="1.5" />}{put(x.to, cx, bridge ? cy : cy - 2, x.to === 'cafe' ? 0.34 : 0.44)}<text x={x.to === 'cafe' ? cx - 24 : cx} y={x.to === 'cafe' ? cy + 4 : cy - h / 2 - 4} textAnchor={x.to === 'cafe' ? 'end' : 'middle'} className="mt-place" fontSize="11">{x.place}</text></g>
              : <><path d={`M${cx - w / 2} ${cy - h / 2}h${w}v${h}h${-w}Z`} fill={bridge ? P.stone : P.steel} stroke={P.slate} strokeWidth="2" className="mt-spot-box" />{bridge ? <path d={`M${cx - w / 2 + 6} ${cy + 8}Q${cx} ${cy - 24} ${cx + w / 2 - 6} ${cy + 8}`} fill="none" stroke={P.forest} strokeWidth="4" /> : <path d={`M${cx - w / 2} ${cy - h / 2}h${w}v9h${-w}Z`} fill={P.slate} />}{!bridge && <path d={[0.24, 0.5, 0.76].map(k => `M${cx - w / 2 + w * k - 4} ${cy - 6}h8v11h-8Z`).join('')} fill={P.ice} />}</>}
          </Hot>
        );
      })}
    </svg>
  );
  return <Game g={g} title={title} how={how} className="mt-plan" after={town}><Asked word={r} id={id} open={g.won} />{town}</Game>;
}

/** An old clock to set. */
export function Clock(given: Given) {
  const { id, title, how, total, d } = game<'clock'>(given);
  const [hands, setHands] = useDraft(`${id}/hands`, '12.0');
  const [big, setBig] = useDraft(`${id}/big`, '');
  const [said, setSaid] = useDraft(`${id}/said`, '');
  const g = useRounds(id, total, i => { void say(voiceOf(d.rounds[i]), d.rounds[i].v); });
  const r = d.rounds[Math.min(g.at, total - 1)];
  const [h, m] = hands.split('.').map(Number);
  const set = (hour: number, min: number) => { setSaid(''); setHands(`${((hour + 11) % 12) + 1}.${(min + 60) % 60}`); };
  const touch = (e: PointerEvent<SVGSVGElement>) => {
    if (g.won) return;
    const b = e.currentTarget.getBoundingClientRect(), turn = (Math.atan2(e.clientX - b.x - b.width / 2, -(e.clientY - b.y - b.height / 2)) / Math.PI / 2 + 1) % 1;
    if (big) set(h, Math.round(turn * 12) * 5); else set(Math.round(turn * 12 - m / 60) || 12, m);
  };
  const check = () => {
    if (h === r.h % 12 || h === r.h) { if (m === r.m) { setSaid(''); void g.win(r); return; } setSaid('The small hand is right. Look again at the big one.'); } else setSaid(m === r.m ? 'The big hand is right. Look again at the small one.' : 'Not yet. Listen again.');
    g.miss(hands);
  };
  return (
    <Game g={g} title={title} how={how} className="mt-timing">
      <Asked word={r} id={id} open={g.won} />
      <svg viewBox="-100 -100 200 200" className={`mt-dial${big ? ' is-big' : ''}`} onPointerDown={touch} role="img" aria-label={`The clock shows ${h}:${String(m).padStart(2, '0')}`}>
        <circle r="97" fill={P.woodD} /><circle r="88" fill={P.paper} />
        {Array.from({ length: 60 }, (_, i) => <path key={i} d={i % 5 ? 'M0 -84V-80' : 'M0 -84V-76'} stroke={P.ink} strokeWidth={i % 5 ? 1 : 2.6} transform={`rotate(${i * 6})`} />)}
        {Array.from({ length: 12 }, (_, i) => { const a = ((i + 1) * Math.PI) / 6; return <text key={i} x={(Math.sin(a) * 64).toFixed(1)} y={(-Math.cos(a) * 64 + 5.5).toFixed(1)} textAnchor="middle" className="mt-poster" fontSize="16" fill={P.ink}>{i + 1}</text>; })}
        <path d="M-3.5 10L-2.2 -72H2.2L3.5 10Z" fill={P.dusk} transform={`rotate(${m * 6})`} className="mt-hand-big" /><path d="M-4.6 9L-3.4 -44H3.4L4.6 9Z" fill={P.red} transform={`rotate(${(h % 12) * 30 + m / 2})`} className="mt-hand-small" /><circle r="6" fill={P.ink} />
      </svg>
      <div className="mt-hands">{(['', '1'] as const).map(k => (
        <div key={k} className={big === k ? 'is-on' : ''}>
          <button type="button" aria-pressed={big === k} onClick={() => setBig(k)}><i style={{ background: k ? P.dusk : P.red }} />{k ? 'Big hand: minutes' : 'Small hand: hours'}</button>
          <span><button type="button" disabled={g.won} aria-label={k ? 'Five minutes back' : 'One hour back'} onClick={() => { setBig(k); if (k) set(h, m - 5); else set(h - 1, m); }}>−</button><button type="button" disabled={g.won} aria-label={k ? 'Five minutes on' : 'One hour on'} onClick={() => { setBig(k); if (k) set(h, m + 5); else set(h + 1, m); }}>+</button></span>
        </div>
      ))}</div>
      <p className="mt-said" role="status">{said || 'Choose a hand, then touch the dial.'}</p>
      <button type="button" className="mt-btn" disabled={g.won} onClick={check}>It is right</button>
    </Game>
  );
}

const KIN: [Who, number, number][] = [['pere', 122, 44], ['mere', 190, 44], ['frere', 38, 132], ['belle', 94, 132], ['nadia', 156, 132], ['mari', 212, 132], ['soeur', 266, 132], ['neveu', 66, 218]];
/** The family photos: who is who? */
export function FamilyTree(given: Given) {
  const { id, title, how, total, d } = game<'tree'>(given);
  const g = useRounds(id, total, i => { void say(voiceOf(d.rounds[i]), d.rounds[i].v); });
  const r = d.rounds[Math.min(g.at, total - 1)];
  const tree = (
    <svg viewBox="0 0 300 262" className="mt-tree" role="group" aria-label="The photos of the family">
      <g fill="none" stroke={P.woodD} strokeWidth="3"><path d="M148 44H164M156 44V88M38 104V88H266V104M212 88V104M156 88V104M62 132H72M66 132V192" /></g>
      {KIN.map(([who, x, y]) => {
        const i = d.rounds.findIndex(q => q.to === who), on = i >= 0 && found(g, i), me = who === 'nadia', bad = g.bad.includes(who);
        return (
          <Hot key={who} label={me ? 'Nadia' : on ? d.rounds[i].name : `A person in the family, ${KIN.findIndex(k => k[0] === who) + 1}`} off={me || on || bad || g.won || g.over} className={classes('mt-kin', on && 'is-on', bad && 'is-bad', me && 'is-me')} onTouch={() => (who === r.to ? g.win(r) : g.miss(who))}>
            <path d={`M${x - 25} ${y - 30}h50v60h-50Z`} className="mt-frame" /><path d={`M${x - 21} ${y - 26}h42v42h-42Z`} fill={P.sky} />
            <svg x={x - 21} y={y - 26} width="42" height="42" viewBox="-34 -40 68 68"><Bust who={who} wears={me ? { coat: P.coral, under: P.paper, scarf: null } : undefined} /></svg>
            <text x={x} y={y + 26} textAnchor="middle" className="mt-place" fontSize="10">{me ? 'Nadia' : on ? d.rounds[i].name : ''}</text>
          </Hot>
        );
      })}
    </svg>
  );
  return <Game g={g} title={title} how={how} className="mt-family" after={tree}><Asked word={r} id={id} open={g.won} label="Nadia" />{tree}</Game>;
}

/** Where a thing goes in the flat: the shape one can touch, and the thing once it is there. */
const GOES: Record<string, { d: string; at: [number, number, number] }> = {
  entre: { d: 'M76 32H104V100H76Z', at: [90, 66, 0.4] }, sous: { d: 'M14 84H62V100H14Z', at: [38, 90, 0.24] }, sur: { d: 'M182 18H222V38H182Z', at: [202, 29, 0.22] },
  cote: { d: 'M256 46H286V100H256Z', at: [271, 80, 0.5] }, devant: { d: 'M172 104H250V122H172Z', at: [211, 112, 0.62] }, milieu: { d: 'M108 172H192V224H108Z', at: [150, 206, 0.72] },
};
export function Room(given: Given) {
  const { id, title, how, total, d } = game<'room'>(given);
  const g = useRounds(id, total, i => { void say(voiceOf(d.rounds[i]), d.rounds[i].v); });
  const r = d.rounds[Math.min(g.at, total - 1)];
  const flat = (
    <svg viewBox="0 0 300 244" className="mt-flat" role="group" aria-label="Emma’s flat">
      <path d="M0 0H300V244H0Z" fill={P.brickD} /><path d="M6 6H147V124H6Z" fill="#d6e4e4" /><path d="M153 6H294V124H153Z" fill="#f3dfb6" /><path d="M6 130H294V238H6Z" fill="#dfe6cf" />
      <path d="M6 100H147V124H6ZM153 100H294V124H153Z" fill={P.wood} /><path d="M6 218H294V238H6Z" fill="#b9a992" />
      <path d="M12 44H17V100H12ZM60 70H65V100H60Z" fill={P.woodD} /><path d="M17 74H60V84H17Z" fill={P.paper} /><path d="M30 68H61V82H30Z" fill={P.dusk} /><path d="M18 64H29Q32 64 32 68V74H17V66Q17 64 18 64Z" fill="#fff" />
      <Pane x={112} y={28} w={28} h={38} frame={P.paper} /><path d="M108 24H144V28H108Z" fill={P.coral} />
      <path d="M176 38H228V42H176Z" fill={P.woodD} /><path d="M180 42v5M224 42v5" stroke={P.woodD} strokeWidth="3" /><g transform="translate(206 100) scale(.78)"><Sofa fill={P.plum} dark="#4d2943" /></g><path d="M238 14H284V40H238Z" fill={P.paper} /><path d="M241 17H281V37H241Z" fill={P.sky} /><path d="M241 30Q258 20 281 32V37H241Z" fill={P.green} />
      <path d="M12 178H78V218H12Z" fill={P.teal} /><path d="M10 172H80V178H10Z" fill={P.paper} /><path d="M44 178V218" stroke={P.paper} strokeWidth="1.5" />{put('casserole', 28, 162, 0.24)}<path d="M242 148H284V218H242Z" fill={P.paper} /><path d="M242 172H284" stroke={P.steel} strokeWidth="2" /><path d="M247 158v8M247 180v12" stroke={P.slate} strokeWidth="2.4" /><path d="M150 130V146" stroke={P.ink} strokeWidth="2" /><path d="M138 156Q138 146 150 146T162 156Z" fill={P.red} />
      <g className="mt-place" fontSize="9"><text x="11" y="17">la chambre</text><text x="158" y="17">le salon</text><text x="11" y="142">la cuisine</text></g>
      {d.rounds.map((x, i) => {
        const goes = GOES[x.to], on = found(g, i), bad = g.bad.includes(x.to);
        return <Hot key={x.to} label={on ? x.en : `A place in the flat, number ${i + 1}`} off={on || bad || g.won || g.over} className={classes('mt-gap', bad && 'is-bad')} onTouch={() => (x === r ? g.win(x) : g.miss(x.to))}>{on ? <g className="mt-pop">{put(x.pic, ...goes.at)}</g> : <path d={goes.d} />}</Hot>;
      })}
    </svg>
  );
  return <Game g={g} title={title} how={how} className="mt-moving" after={flat}><div className="mt-with"><Thing id={r.pic} /><Asked word={r} id={id} open={g.won} label="Emma" /></div>{flat}</Game>;
}

/** The right thing, and the right quantity of it. */
export function Basket(given: Given) {
  const { id, title, how, total, d } = game<'basket'>(given);
  const g = useRounds(id, total, i => { void say(voiceOf(d.rounds[i]), d.rounds[i].v); });
  const r = d.rounds[Math.min(g.at, total - 1)];
  const basket = (
    <svg viewBox="0 0 300 110" className="mt-basket" aria-hidden="true">
      <path d="M52 62Q150 -42 248 62" stroke={P.woodD} strokeWidth="7" fill="none" />
      {d.rounds.map((x, i) => (found(g, i) ? <g key={i} className="mt-pop">{put(x.options[x.ok][0], 78 + i * 29, 50 - (i % 2) * 8, 0.44)}</g> : null))}
      <path d="M44 58H256L238 106H62Z" fill={P.wood} /><path d="M50 72H250M56 88H244M92 58L100 106M130 58L133 106M170 58L167 106M208 58L200 106" stroke={P.woodD} strokeWidth="3" fill="none" />
    </svg>
  );
  return (
    <Game g={g} title={title} how={how} className="mt-shopping" after={basket}>
      <Asked word={r} id={id} open={g.won} label="Nadia" />
      <div className="mt-cards">{shuffle(r.options, `${id}${g.at}`).map(([[pic, many], i]) => (
        <button key={i} type="button" className={classes(g.won && i === r.ok && 'is-good', g.bad.includes(String(i)) && 'is-bad')} disabled={g.won || g.bad.includes(String(i))} aria-label={`${pic} ${many}`} onClick={() => (i === r.ok ? g.win(r) : g.miss(i))}><Thing id={pic} />{many && <b>{many}</b>}</button>
      ))}</div>
      {basket}
    </Game>
  );
}

/** The kitchen of the restaurant: what is needed, now. */
export function Kitchen(given: Given) {
  const { id, title, how, total, d } = game<'kitchen'>(given);
  const g = useRounds(id, total, i => { void say(voiceOf(d.rounds[i]), d.rounds[i].v); });
  const r = d.rounds[Math.min(g.at, total - 1)];
  return (
    <Game g={g} title={title} how={how} className="mt-cooking">
      <div className="mt-ticket"><Asked word={r} id={id} open={g.won} label={`Order ${g.at + 1} of ${total}`} /></div>
      <div className="mt-counter-top">{shuffle([...d.rounds.map(x => x.pic), ...d.more], id).map(([pic, i]) => {
        const good = g.won && pic === r.pic, bad = g.bad.includes(pic);
        return <button key={pic} type="button" className={classes(good && 'is-good', bad && 'is-bad', i < g.at && 'is-gone')} disabled={g.won || bad || i < g.at} aria-label={`Object ${i + 1}: ${pic}`} onClick={() => (pic === r.pic ? g.win(r) : g.miss(pic))}><Thing id={pic} /></button>;
      })}</div>
    </Game>
  );
}

const LEFT: Arm = [-30, -20], RIGHT: Arm = [30, 20];
const [LX, LY] = handAt('left', LEFT), [RX, RY] = handAt('right', RIGHT);
const PARTS: [string, string, string, ReactNode][] = [
  ['ventre', 'le ventre', 'the stomach', <path key="v" d="M-17 -84H17V-58H-17Z" />],
  ['bras', 'le bras', 'the arm', <path key="b" d={`M-14 -103L${LX.toFixed(1)} ${LY.toFixed(1)}M14 -103L${RX.toFixed(1)} ${RY.toFixed(1)}`} strokeWidth="13" className="is-line" />],
  ['jambe', 'la jambe', 'the leg', <path key="j" d="M-15 -52H15V-13H-15Z" />],
  ['pied', 'le pied', 'the foot', <path key="p" d="M-19 -11H22V5H-19Z" />],
  ['main', 'la main', 'the hand', <g key="m"><circle cx={LX} cy={LY} r="9" /><circle cx={RX} cy={RY} r="9" /></g>],
  ['tete', 'la tête', 'the head', <circle key="t" cy="-131" r="17" />],
  ['gorge', 'la gorge', 'the throat', <path key="g" d="M-12 -116H12V-101H-12Z" />],
];
/** The waiting room: where does it hurt? */
export function Body(given: Given) {
  const { id, title, how, total, d } = game<'body'>(given);
  const g = useRounds(id, total, i => { void say(voiceOf(d.rounds[i]), d.rounds[i].v); });
  const r = d.rounds[Math.min(g.at, total - 1)];
  const last = PARTS.find(p => p[0] === (g.won ? r.to : g.bad.at(-1)));
  const right = PARTS.find(p => p[0] === r.to)!;
  return (
    <Game g={g} title={title} how={how} className="mt-doctor">
      <Asked word={r} id={id} open={g.won} />
      <svg viewBox="-84 -158 168 166" className="mt-patient" role="group" aria-label="The patient">
        <path d="M-84 -4H84V8H-84Z" fill="#9fc0bf" /><ellipse cy="3" rx="34" ry="4" fill={P.ink} opacity=".15" />
        <Person who={r.who} left={LEFT} right={RIGHT} mood={g.won ? 'smile' : 'ill'} long={r.who === 'gagnon'} hat={r.who === 'paulo' ? undefined : null} scarf={null} apron={null} />
        <g className="mt-parts">{PARTS.map(([part, fr, , shape]) => <Hot key={part} label={fr} off={g.won} className={classes(g.won && part === r.to && 'is-good', g.bad.includes(part) && 'is-bad')} onTouch={() => (part === r.to ? g.win(r) : g.miss(part))}>{shape}</Hot>)}</g>
      </svg>
      <p className="mt-said" role="status">{g.won ? <><b lang="fr">{right[1]}</b>, {right[2]}. Next, please!</> : last ? <>That is <b lang="fr">{last[1]}</b>, {last[2]}. Try again.</> : 'Touch the place that hurts.'}</p>
      <ul className="mt-queue" aria-hidden="true">{d.rounds.map((x, i) => <li key={i} className={i < g.at ? 'is-gone' : i === g.at ? 'is-now' : ''}><Portrait who={x.who} /></li>)}</ul>
    </Game>
  );
}

/** A day in photos, to put in order. */
export function Album(given: Given) {
  const { id, title, how, total, d } = game<'album'>(given);
  const g = useRounds(id, total);
  const [en, setEn] = useDraft(`${id}/en`, '');
  const photos = (list: [Games['album']['rounds'][number], number][]) => (
    <ol className="mt-photos">{list.map(([w, i]) => {
      const on = found(g, i), bad = g.bad.includes(String(i));
      return <li key={w.pic}><button type="button" className={classes(on && 'is-on', bad && 'is-bad')} disabled={on || bad || g.won} aria-label={on ? w.en : `A photo: ${w.pic}`} onClick={() => (i === g.at ? g.win(canSay(voiceOf(w)) ? w : undefined) : g.miss(i))}><span><Thing id={w.pic} />{on && <i>{i + 1}</i>}</span><small lang="fr">{on ? typo(w.fr) : ' '}</small></button></li>;
    })}</ol>
  );
  return (
    <Game g={g} title={title} how={how} className="mt-album" after={photos(d.rounds.map((w, i) => [w, i]))}>
      <div className="mt-story"><p>{d.story.map(([fr, english], i) => <span key={i} lang={en ? undefined : 'fr'}>{typo(en ? english : fr)} </span>)}</p><button type="button" className="mt-link" onClick={() => setEn(en ? '' : '1')}>{en ? 'Back to the French' : 'See it in English'}</button></div>
      {photos(shuffle(d.rounds, id))}
    </Game>
  );
}

/** Rose asks, Nadia answers. */
export function Dinner(given: Given) {
  const { id, title, how, total, d } = game<'dinner'>(given);
  const g = useRounds(id, total, i => { void say(voiceOf(d.rounds[i]), d.rounds[i].v); });
  const r = d.rounds[Math.min(g.at, total - 1)];
  return (
    <Game g={g} title={title} how={how} className="mt-dinner" after={<StageArt back="decembre" cast={['rose', 'nadia']} />}>
      <div className="mt-stage-box"><StageArt back="decembre" cast={['rose', 'nadia']} talking={g.won ? 'nadia' : 'rose'} /></div>
      <Asked word={r} id={id} open={g.won} label="Rose" />
      <div className="mt-answers">{shuffle(r.options, `${id}${g.at}`).map(([o, i]) => (
        <button key={o.fr} type="button" className={classes(g.won && i === r.ok && 'is-good', g.bad.includes(String(i)) && 'is-bad')} disabled={g.won || g.bad.includes(String(i))} onClick={() => (i === r.ok ? g.win(o) : g.miss(i))}><span lang="fr">{typo(o.fr)}</span>{(g.bad.includes(String(i)) || (g.won && i === r.ok)) && <small>{typo(o.en)}</small>}</button>
      ))}</div>
    </Game>
  );
}
