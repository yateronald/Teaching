// The scenes of the later hours: a station, an old page, three doors, one verb in
// all its tenses. Like those of views.tsx, they keep nothing of their own, and
// their words come with the page (pages/scenes.ts).
import type { ComponentType } from 'react';
import { gear, onDial, ticks } from '../art/geometry';
import { Rich } from '../inside/Text';
import { typo } from '../inside/typo';
import type { Given } from '../inside/types';
import { useDraft } from '../store';
import { BLUE, Clock, Flakes, GOLD, INK, LIGHT, NIGHT, PAPER, RED, SNOW } from './art/kit';
import { tenseById } from './tenses';
import { formsOf, type Verb } from './verbs';

const Tabs = ({ name, list, at, onSet, plain }: { name: string; list: string[]; at: number; onSet: (i: number) => void; plain?: true }) => (
  <div className="bk-tabs" role="group" aria-label={name}>
    {list.map((x, i) => <button key={x} type="button" aria-pressed={i === at} onClick={() => onSet(i)} lang={plain ? undefined : 'fr'}>{typo(x)}</button>)}
  </div>
);

/* ── Hours II and V: the platform ─────────────────────────────────────────── */

export type Train = 'here' | 'going' | 'gone';
export interface Moment { train: Train; tab: string; fr: string; en: string; say: string; minute?: number }
export interface PlatformText { lead?: string; moments: Moment[] }

function Station({ train, night, minute }: { train: Train; night?: boolean; minute?: number }) {
  const skin = '#e8b98f', post = night ? '#0b142d' : '#17463f', wall = night ? '#24386e' : '#d98a5a';
  return (
    <svg className={`bk-station is-${train}`} viewBox="0 0 320 146" aria-hidden="true">
      <rect width="320" height="146" fill={night ? NIGHT : '#f3d9a0'} />
      {night ? <><circle cx="284" cy="24" r="11" fill={SNOW} opacity=".9" /><circle cx="280" cy="21" r="10" fill={NIGHT} /></> : <circle cx="284" cy="28" r="12" fill="#e2582f" />}
      <path d="M0 74L46 52L92 70L140 46L196 72L248 54L320 78V112H0Z" fill={night ? '#16264f' : '#b9c59a'} />
      <path d="M0 106H320V118H0Z" fill={night ? '#101d40' : '#8a7a5a'} /><path d="M0 110H320" stroke={night ? '#5a6b92' : '#5d4a30'} strokeWidth="1.600" />
      {/* The train: it leaves by the right */}
      <g className="bk-station-train">
        {[14, 82].map(x => (
          <g key={x}>
            <path d={`M${x} 58H${x + 64}V102H${x}Z`} fill={night ? '#34549b' : RED} /><path d={`M${x} 58H${x + 64}V63H${x}Z`} fill={night ? '#213c7c' : '#7c1420'} /><path d={`M${x} 90H${x + 64}V93H${x}Z`} fill={GOLD} />
            {[7, 26, 45].map(w => <rect key={w} x={x + w} y="69" width="13" height="14" fill={night ? LIGHT : '#fbeac0'} />)}
            <path d={`M${x + 8} 104a6 6 0 0 0 12 0ZM${x + 44} 104a6 6 0 0 0 12 0Z`} fill="#1a1a24" /><path d={`M${x + 64} 97h4`} stroke="#1a1a24" strokeWidth="2.500" />
          </g>
        ))}
        <path d="M150 58H196Q214 62 220 88V102H150Z" fill={night ? '#34549b' : RED} /><path d="M150 58H196L202 63H150Z" fill={night ? '#213c7c' : '#7c1420'} /><path d="M190 68H200Q207 74 210 84H190Z" fill={night ? LIGHT : '#fbeac0'} /><path d="M158 69h22v14h-22Z" fill={night ? '#213c7c' : '#7c1420'} /><path d="M150 90H220V93H150Z" fill={GOLD} />
        <path d="M160 104a6 6 0 0 0 12 0ZM194 104a6 6 0 0 0 12 0Z" fill="#1a1a24" /><circle cx="217" cy="96" r="2" fill={LIGHT} /><circle cx="16" cy="97" r="2.200" fill="#ff5a4d" />
        <path className="bk-station-wind" d="M-34 66H6M-22 78H8M-40 90H6" stroke={night ? '#c9d2e6' : '#fffaf0'} strokeWidth="2" strokeLinecap="round" />
      </g>
      {/* What is left of it */}
      <g className="bk-station-left"><path d="M296 100h10v11h-10z" fill={night ? '#0b142d' : '#5c0c17'} /><circle cx="298.500" cy="108" r="1.500" fill="#ff5a4d" /><circle cx="303.500" cy="108" r="1.500" fill="#ff5a4d" /><circle cx="301" cy="107" r="9" fill="#ff5a4d" opacity=".18" /></g>
      {/* The platform, its roof and its clock */}
      <path d="M0 116H320V146H0Z" fill={night ? SNOW : '#e2c492'} /><path d="M0 116H320V119H0Z" fill={night ? '#aebad2' : '#fffaf0'} />
      <path d="M40 30H46V122H40Z" fill={post} /><path d="M0 14L118 14L104 30H0Z" fill={wall} /><path d="M0 30H104V34H0Z" fill={post} /><path d="M46 46L62 34H46Z" fill={post} />
      <path d="M84 34V40" stroke={post} strokeWidth="2" /><Clock x={84} y={50} r={10} h={night ? 11 : 8} m={minute ?? 20} rim={post} />
      {/* Someone, with a suitcase */}
      {night ? (
        <g>
          <path d="M236 132C236 112 239 102 247 101C255 102 258 112 258 132Q247 136 236 132Z" fill={BLUE} /><circle cx="247" cy="95" r="5.600" fill={skin} /><path d="M240.600 96A6.600 6.600 0 0 1 253.400 95C253.500 99 251 101.500 247 101.500S240.600 99.500 240.600 96Z" fill="#4a2716" /><path d="M240 93.500A7.200 6 0 0 1 254 93.500Q247 91 240 93.500Z" fill={RED} />
          <path d="M243 132V138M251 132V138" stroke="#0b142d" strokeWidth="3" strokeLinecap="round" /><path d="M256 112L262 123" stroke={BLUE} strokeWidth="4" strokeLinecap="round" /><path d="M257 125H271V136H257Z" fill="#8a5a2b" /><path d="M261 125V122.500H267V125" fill="none" stroke="#4a2716" strokeWidth="1.200" />
        </g>
      ) : (
        <g>
          <path d="M243 120V138M251 120V138" stroke="#2a1720" strokeWidth="4.500" strokeLinecap="round" /><path d="M238 122V108Q239 101 247 101T256 108V122Z" fill="#17695a" /><circle cx="247" cy="94.500" r="5.800" fill={skin} /><path d="M241 94C240 88 244 86.500 248 87C252 87 254 90 253 94C250 91 245 91 241 94Z" fill="#c2773c" />
          <path d="M255 107L263 100" stroke="#17695a" strokeWidth="4" strokeLinecap="round" /><path d="M239 107L234 120" stroke="#17695a" strokeWidth="4" strokeLinecap="round" /><path d="M224 122H239V136H224Z" fill="#8a5a2b" /><path d="M228 122V119H235V122" fill="none" stroke="#4a2716" strokeWidth="1.300" />
        </g>
      )}
      {night && <Flakes w={320} h={146} n={64} seed={23} />}
    </svg>
  );
}

/** What comes first: the station seen as a line. */
function Order({ train }: { train: Train }) {
  const her = 150, it = { going: 150, here: 214, gone: 86 }[train];
  return (
    <svg className="bk-first-then" viewBox="0 0 300 44" role="img" aria-label={{ going: 'She arrives while the train is leaving.', here: 'She arrives, then the train leaves.', gone: 'The train leaves, then she arrives.' }[train]}>
      <path d="M14 22H280M274 18L281 22L274 26" fill="none" stroke="#8b7c5b" strokeWidth="1" />
      {train === 'going' ? <path d="M96 22H204" stroke={BLUE} strokeWidth="6" strokeLinecap="round" opacity=".55" /> : <circle cx={it} cy="22" r="4.500" fill={BLUE} />}
      <circle cx={her} cy="22" r="4.500" fill={RED} stroke="#fbf4e2" strokeWidth="1.500" />
      <g className="bk-hand" fontSize="16" textAnchor="middle"><text x={her} y="40" fill={RED}>Jeanne arrive</text><text x={it} y="12" fill={BLUE}>le train part</text></g>
    </svg>
  );
}

export function Platform({ arg, data }: Given) {
  const { lead, moments } = data as PlatformText;
  const [at, setAt] = useDraft(`platform/${arg}`, arg === 'today' ? '0' : '2');
  const n = Number(at), m = moments[n];
  return (
    <div className="bk-scene-box is-past">
      <div className="bk-frame-art"><Station train={m.train} night={arg === 'jeanne'} minute={m.minute} /></div>
      <Tabs name="Verb" list={moments.map(x => x.tab)} at={n} onSet={i => setAt(String(i))} />
      <div className="bk-scene-text" aria-live="polite">
        <p lang="fr">{lead && <>{typo(lead)} </>}<Rich text={m.fr} /></p>
        <p className="bk-en">{typo(m.en)}</p>
      </div>
      {arg === 'jeanne' && <Order train={m.train} />}
      <p className="bk-scene-say">{typo(m.say)}</p>
    </div>
  );
}

/* ── Hour VI: the old page ────────────────────────────────────────────────── */

export function OldPage({ data }: Given) {
  const page = data as string[];
  const verbs = page.join('').match(/\{[^}]+\}/g)!.map(v => v.slice(1, -1).split('|')[0]);
  const [said, setSaid] = useDraft('old-page', '');
  // A verb can have two words (se marièrent): they are kept apart by a bar.
  const on = said.split('|').filter(v => verbs.includes(v));
  const toggle = (id: string) => setSaid((on.includes(id) ? on.filter(x => x !== id) : [...on, id]).join('|'));
  const all = on.length === verbs.length;
  return (
    <div className="bk-oldpage is-past">
      <div lang="fr">
        {page.map(p => (
          <p key={p}>{p.split(/(\{[^}]+\})/).map((part, i) => {
            if (!part.startsWith('{')) return <span key={i}>{typo(part)}</span>;
            const [written, spoken] = part.slice(1, -1).split('|'), is = on.includes(written);
            return <button key={i} type="button" className={`bk-verb${is ? ' is-said' : ''}`} aria-pressed={is} onClick={() => toggle(written)}>{typo(is ? spoken : written)}</button>;
          })}</p>
        ))}
      </div>
      <p className="bk-oldpage-foot">
        <span aria-live="polite">{on.length === 0 ? 'Seven verbs, as the book writes them.' : all ? 'All seven, as you would say them.' : `${on.length} of ${verbs.length} said aloud.`}</span>
        <button type="button" className="bk-link" onClick={() => setSaid(all ? '' : verbs.join('|'))}>{all ? 'Back to the book' : 'Say it all aloud'}</button>
      </p>
    </div>
  );
}

/* ── Hour VIII: about to happen ───────────────────────────────────────────── */

const Cup = ({ done }: { done: boolean }) => (
  <svg viewBox="0 0 100 100" aria-hidden="true">
    <rect width="100" height="100" fill="#f3d9a0" /><path d="M0 84H100V100H0Z" fill="#c98d56" />
    <path d="M0 46H54V52H0ZM6 52H12V84H6ZM42 52H48V84H42Z" fill="#7a4520" />
    {done ? (
      <><path d="M58 92L64 78L72 86L66 93ZM76 92L80 80L88 84L86 92Z" fill="#fffaf0" stroke={BLUE} strokeWidth="1.400" /><path d="M70 94L74 89L78 94Z" fill={BLUE} /><path d="M54 95Q72 88 95 95Q74 100 54 95Z" fill="#6b3b1a" opacity=".65" /><path d="M62 70L58 62M74 70V60M86 72L91 64" stroke={RED} strokeWidth="1.800" strokeLinecap="round" /></>
    ) : (
      <g transform="rotate(20 54 46)"><path d="M42 26H66L63 45H45Z" fill="#fffaf0" stroke={BLUE} strokeWidth="1.800" /><path d="M66 30Q75 31 72 38Q70 41 64 41" fill="none" stroke={BLUE} strokeWidth="2.600" /><path d="M43 31H65.500" stroke={BLUE} strokeWidth="2.400" /><path d="M74 20Q82 24 84 32M80 14Q90 19 92 30" stroke={RED} strokeWidth="1.600" fill="none" strokeLinecap="round" /></g>
    )}
  </svg>
);
const Alarm = ({ done }: { done: boolean }) => {
  const [hx, hy] = onDial(50, 54, 12, done ? 7 : 7 - 1 / 60), [mx, my] = onDial(50, 54, 18, done ? 0 : 11.8);
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <rect width="100" height="100" fill="#cfd8ea" /><path d="M0 84H100V100H0Z" fill="#7a4520" />
      <g transform={done ? 'rotate(-7 50 60)' : undefined}>
        <path d="M34 78L28 86M66 78L72 86" stroke={INK} strokeWidth="4" strokeLinecap="round" /><path d="M24 34A12 12 0 0 1 42 25ZM76 34A12 12 0 0 0 58 25Z" fill={GOLD} stroke="#8a5f1d" strokeWidth="1.200" /><path d="M50 28V20M45 20H55" stroke={INK} strokeWidth="3" strokeLinecap="round" />
        <circle cx="50" cy="54" r="27" fill={RED} /><circle cx="50" cy="54" r="22.500" fill="#fffaf0" /><path d={ticks(50, 54, 17.500, 20.500, 12)} stroke={INK} strokeWidth="1.400" /><path d={`M50 54L${hx} ${hy}M50 54L${mx} ${my}`} stroke={INK} strokeWidth="2.400" strokeLinecap="round" /><circle cx="50" cy="54" r="2" fill={INK} />
      </g>
      {done && <path d="M14 26L7 20M10 38H2M86 26L93 20M90 38H98M22 14L18 7M78 14L82 7" stroke={RED} strokeWidth="2.400" strokeLinecap="round" />}
    </svg>
  );
};
const Balloon = ({ done }: { done: boolean }) => (
  <svg viewBox="0 0 100 100" aria-hidden="true">
    <rect width="100" height="100" fill="#d9e6d2" /><path d="M0 84H100V100H0Z" fill="#c98d56" />
    <path d="M62 70H90L86 90H66Z" fill="#c2573c" /><path d="M60 66H92V72H60Z" fill="#8f3a2a" /><path d="M69 66V38A7 7 0 0 1 83 38V66ZM83 54H88V46A3 3 0 0 1 94 46V58H83Z" fill="#17695a" />
    <path d="M69 42L62 39M69 50L63 51M83 40L88 36M69 58L64 60M76 31V25M83 60H89" stroke="#0f463c" strokeWidth="1.400" strokeLinecap="round" />
    {done ? (
      <><path d="M28 26L36 20L38 30ZM16 44L24 40L22 50ZM40 48L48 46L44 56ZM30 60L36 64L28 68Z" fill={RED} /><path d="M32 40L26 32M36 40L40 32M28 46H18M38 46H50M32 50L28 58" stroke={INK} strokeWidth="1.800" strokeLinecap="round" /><path d="M40 96Q30 88 40 82T34 68" stroke={INK} strokeWidth="1.300" fill="none" /></>
    ) : (
      <><path d="M36 12C20 12 13 25 16 38C19 50 29 57 36 59C43 57 55 50 58 38C60 25 52 12 36 12Z" fill={RED} /><path d="M32 63L36 58L40 63Z" fill="#7c1420" /><path d="M24 24Q27 18 33 18" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" opacity=".6" /><path d="M36 63Q30 74 37 82T32 98" stroke={INK} strokeWidth="1.300" fill="none" /></>
    )}
  </svg>
);
const SOON: Record<string, ComponentType<{ done: boolean }>> = { cup: Cup, alarm: Alarm, balloon: Balloon };
export interface SoonText { id: string; before: string; after: string; en: [string, string]; what: string }

export function AboutTo({ data }: Given) {
  const [gone, setGone] = useDraft('about-to', '');
  const on = gone.split(' ').filter(Boolean);
  return (
    <div className="bk-soon">
      {(data as SoonText[]).map(({ id, before, after, en, what }) => {
        const done = on.includes(id), Art = SOON[id];
        return (
          <button key={id} type="button" className={done ? 'is-past' : 'is-next'} aria-pressed={done} onClick={() => setGone((done ? on.filter(x => x !== id) : [...on, id]).join(' '))}>
            <span className="bk-frame-art"><Art done={done} /></span>
            <small lang="fr">{what}</small>
            <span lang="fr"><Rich text={done ? after : before} /></span>
            <span className="bk-en">{en[done ? 1 : 0]}</span>
          </button>
        );
      })}
    </div>
  );
}

/* ── Hour X: Saturday morning ─────────────────────────────────────────────── */

export interface Job { by: number; who: string; done: string; not: string; en: [string, string] }
const HOURS = ['neuf heures', 'dix heures', 'onze heures', 'midi'];

export function Saturday({ data }: Given) {
  const [at, setAt] = useDraft('saturday', '0');
  const n = Number(at), hour = 9 + n;
  return (
    <div className="bk-saturday is-next">
      <Tabs name="Hour" list={['9 h', '10 h', '11 h', 'midi']} at={n} onSet={i => setAt(String(i))} />
      <div className="bk-saturday-at">
        <svg viewBox="0 0 80 80" aria-hidden="true">
          <circle cx="40" cy="40" r="37" fill="#fffaf0" stroke="#c79a4a" strokeWidth="2.400" /><path d={ticks(40, 40, 28, 33, 12)} stroke={INK} strokeWidth="1.800" />
          <path className="bk-hours-hand" style={{ transform: `rotate(${hour * 30}deg)`, transformOrigin: '40px 40px' }} d="M40 40V22" stroke={INK} strokeWidth="3.600" strokeLinecap="round" /><path d="M40 40V13" stroke={INK} strokeWidth="2.200" strokeLinecap="round" /><circle cx="40" cy="40" r="3" fill={RED} />
        </svg>
        <p lang="fr">À {HOURS[n]},</p>
      </div>
      <ul aria-live="polite">
        {(data as Job[]).map(j => {
          const done = hour >= j.by;
          return (
            <li key={j.done} className={done ? 'is-done' : ''}>
              <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 4.500L16 3.500L16.600 16.400L3.600 17Z" fill="#fffaf0" stroke="#5b5d6b" strokeWidth="1.100" />{done && <path d="M5.500 10L9 14.500L18.500 1.500" fill="none" stroke="#17695a" strokeWidth="2.400" strokeLinecap="round" strokeLinejoin="round" />}</svg>
              <span><span lang="fr">{j.who} <Rich text={done ? j.done : j.not} /></span><small>{j.who} {j.en[done ? 0 : 1]}.</small></span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/* ── Hour XI: three doors ─────────────────────────────────────────────────── */

export interface IfsText { doors: { name: string; first: string; then: string; say: string }[]; list: { tab: string; rows: { a: string; b: string; en: string }[] }[] }
const DOOR_ART = [
  <g key="open"><path d="M22 14H58V86H22Z" fill={LIGHT} /><path d="M22 86H58L72 96H12Z" fill={LIGHT} opacity=".6" /><path d="M22 14L38 22V94L22 86Z" fill="#17695a" /><circle cx="34" cy="58" r="1.800" fill={GOLD} /><path d="M22 86V14H58V86" fill="none" stroke={INK} strokeWidth="2.400" /></g>,
  <g key="dream"><path d="M10 84Q2 74 14 70Q14 60 25 63Q32 52 43 61Q55 54 59 66Q74 64 71 76Q76 86 62 87H18Q10 88 10 84Z" fill="#e9dcf3" /><path d="M24 12H56V74H24Z" fill="#fbf4ff" stroke="#6b3a86" strokeWidth="2" strokeDasharray="4 3" /><path d="M30 19H50V40H30ZM30 47H50V67H30Z" fill="none" stroke="#6b3a86" strokeWidth="1.200" strokeDasharray="3 2.500" /><circle cx="51.500" cy="44" r="1.800" fill="#6b3a86" /><path d="M66 20L67.500 24.500L72 26L67.500 27.500L66 32L64.500 27.500L60 26L64.500 24.500ZM13 36L14.200 39.800L18 41L14.200 42.200L13 46L11.800 42.200L8 41L11.800 39.800Z" fill={GOLD} /></g>,
  <g key="late"><path d="M22 14H58V88H22Z" fill="#4c5168" stroke={INK} strokeWidth="2.400" /><path d="M28 21H52V44H28ZM28 54H52V81H28Z" fill="none" stroke="#2b3048" strokeWidth="1.600" /><path d="M15 34L65 60M15 60L65 34" stroke="#8a5a2b" strokeWidth="6" /><path d="M15 34L65 60M15 60L65 34" stroke="#a8713f" strokeWidth="3" /><path d="M33 47H47V60H33Z" fill={GOLD} stroke="#8a5f1d" strokeWidth="1" /><path d="M35.500 47V42.500A4.500 4.500 0 0 1 44.500 42.500V47" fill="none" stroke="#8a5f1d" strokeWidth="2" /><circle cx="40" cy="53" r="1.800" fill={INK} /></g>,
];

export function Ifs({ data }: Given) {
  const { doors, list } = data as IfsText;
  const [door, setDoor] = useDraft('ifs/door', '0');
  const [which, setWhich] = useDraft('ifs/which', '0');
  const d = Number(door), row = list[Number(which)].rows[d];
  return (
    <div className="bk-ifs is-if">
      <div className="bk-ifs-doors" role="group" aria-label="Kind of if">
        {doors.map((x, i) => <button key={x.name} type="button" aria-pressed={i === d} onClick={() => setDoor(String(i))}><svg viewBox="0 6 80 92" aria-hidden="true">{DOOR_ART[i]}</svg>{x.name}</button>)}
      </div>
      <div className="bk-ifs-text" aria-live="polite">
        <p lang="fr"><span><Rich text={row.a} /></span><small>si + {doors[d].first}</small></p>
        <p lang="fr"><span><Rich text={row.b} /></span><small>{doors[d].then}</small></p>
        <p className="bk-en">{row.en}</p>
      </div>
      <Tabs name="Sentence" list={list.map(x => x.tab)} at={Number(which)} onSet={i => setWhich(String(i))} />
      <p className="bk-scene-say">{doors[d].say}</p>
    </div>
  );
}

/* ── Hour XII: the door called « que » ────────────────────────────────────── */

export interface QueStart { start: string; open: boolean; en: string; say: string }

export function QueDoor({ data }: Given) {
  const starts = data as QueStart[];
  const [at, setAt] = useDraft('que-door', '0');
  const s = starts[Number(at)];
  return (
    <div className={`bk-que is-${s.open ? 'if' : 'now'}`}>
      <div className="bk-que-list" role="group" aria-label="Beginning">
        {starts.map((x, i) => <button key={x.start} type="button" aria-pressed={i === Number(at)} onClick={() => setAt(String(i))} lang="fr">{typo(x.start)} que…</button>)}
      </div>
      <svg className="bk-que-door" viewBox="0 0 90 100" aria-hidden="true">
        <path d="M8 96V40A37 37 0 0 1 82 40V96Z" fill="#d9c9a2" /><path d="M18 96V42A27 27 0 0 1 72 42V96Z" fill={s.open ? '#e9dcf3' : '#2a1720'} />
        {s.open && <path d={ticks(45, 58, 8, 22, 18)} stroke="#6b3a86" strokeWidth="1.400" opacity=".55" />}
        <g className={`bk-door${s.open ? ' is-open' : ''}`} style={{ transformOrigin: '18px 60px' }}><path d="M18 96V42A27 27 0 0 1 72 42V96Z" fill={s.open ? '#6b3a86' : RED} /><path d="M26 90V44A19 19 0 0 1 64 44V90Z" fill="none" stroke="#0003" strokeWidth="2" /><circle cx="63" cy="64" r="2.600" fill={GOLD} /></g>
        <path d="M0 96H90" stroke={INK} strokeWidth="1.600" /><path d="M30 6H60V19H30Z" fill={PAPER} stroke={INK} strokeWidth="1" /><text x="45" y="16" textAnchor="middle" fontSize="10.500" className="bk-cover-serif" fill={INK}>que</text>
      </svg>
      <div className="bk-que-text" aria-live="polite">
        <p lang="fr">{typo(s.start)} que tu <b>{s.open ? 'viennes' : 'viens'}</b>.</p>
        <p className="bk-en">{s.en}</p>
        <p className="bk-scene-say">{s.say}</p>
      </div>
    </div>
  );
}

/* ── The end: one verb in every tense ─────────────────────────────────────── */

const PEOPLE = ['je', 'tu', 'elle', 'nous', 'vous', 'ils'];
const bare = (name: string) => name.replace(/^(Le |L['’])/, '');

export function EveryVerb({ data }: Given) {
  const verbs = data as Verb[];
  const [which, setWhich] = useDraft('every/verb', '3');
  const [who, setWho] = useDraft('every/who', '0');
  const verb = verbs[Number(which)];
  return (
    <div className="bk-every">
      <div className="bk-every-verbs" role="group" aria-label="Verb">{verbs.map((v, i) => <button key={v.verb} type="button" aria-pressed={i === Number(which)} onClick={() => setWhich(String(i))} lang="fr">{v.verb}</button>)}</div>
      <div className="bk-wheel-people is-now" role="group" aria-label="Person">{PEOPLE.map((p, i) => <button key={p} type="button" aria-pressed={i === Number(who)} onClick={() => setWho(String(i))} lang="fr">{p}</button>)}</div>
      <table lang="fr">
        <tbody>
          {formsOf(verbs, verb, Number(who)).map(l => {
            const t = tenseById(l.tense);
            const gap = l.who.endsWith('’') ? '' : ' ';
            return <tr key={`${l.tense}${l.past ?? ''}`} className={`is-${t.ink}`}><td>{l.past ? '' : t.roman}</td><th scope="row">{l.past ? 'passé' : bare(t.name)}</th><td>{l.who}{gap}<b>{l.form}</b></td></tr>;
          })}
        </tbody>
      </table>
    </div>
  );
}

/** The wheel that stands for the end of the book: its clock at noon. */
export const NoonWheel = () => (
  <svg viewBox="0 0 80 80" aria-hidden="true"><path d={gear(40, 40, 33, 24, 5)} /><circle cx="40" cy="40" r="28" /><path d="M40 44V17M40 44V24" stroke="currentColor" strokeWidth="3" strokeLinecap="round" /><path d={ticks(40, 40, 22, 26, 12)} stroke="currentColor" strokeWidth="1.600" /></svg>
);
