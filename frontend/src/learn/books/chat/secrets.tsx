// « Le secret de Filou »: in each chapter, one small thing about French that one finds by touching.
import type { CSSProperties, KeyboardEvent } from 'react';
import { chime } from '../../audio';
import type { Given } from '../inside/types';
import { typo } from '../inside/typo';
import { useDraft } from '../store';
import { CatSit } from './art/cat';
import { INKS } from './art/inks';
import { Balloon, C, Star } from './art/kit';
import { Doll } from './art/people';
import { Pic, PicAt } from './art/pics';
import { voiceOf } from '../inside/rounds';
import { say } from '../inside/voice';
import type { SecretData } from './types';
import { Filou, French, Head, Page, Say } from './ui';

type Of<K extends SecretData['kind']> = { d: Extract<SecretData, { kind: K }>; id: string };
const listOf = (s: string) => (s ? s.split(',').map(Number) : []);

/** Every word has its house: touched, it goes there. */
function Homes({ d, id }: Of<'homes'>) {
  const [home, setHome] = useDraft(`${id}/home`, '');
  const inside = listOf(home);
  const touch = (i: number) => { if (!inside.includes(i)) { setHome([...inside, i].join()); chime(inside.length + 1 === d.words.length ? 'done' : 'right'); window.setTimeout(() => { void say(voiceOf(d.words[i])); }, 320); } else void say(voiceOf(d.words[i])); };
  const word = (i: number) => <button key={i} type="button" onClick={() => touch(i)}><Pic id={d.words[i].pic} /><French text={d.words[i].fr} /></button>;
  return (
    <>
      <div className={`kd-homes is-${d.homes.length}`}>{d.homes.map((h, k) => (
        <section key={h.name} className={`is-${h.tone}`}>
          <h4><b lang="fr">{typo(h.name)}</b><small>{typo(h.en)}</small></h4>
          <div>{d.words.map((w, i) => (w.home === k && inside.includes(i) ? word(i) : null))}{d.words.filter(w => w.home === k).map((w, n) => (n >= d.words.filter((x, i) => x.home === k && inside.includes(i)).length ? <span key={w.pic} className="kd-room" /> : null))}</div>
        </section>
      ))}</div>
      <div className="kd-outside">{d.words.map((_, i) => (inside.includes(i) ? null : word(i)))}{inside.length === d.words.length && <button type="button" className="kd-btn" onClick={() => setHome('')}>Everyone out again</button>}</div>
    </>
  );
}

/** One candle more, one candle less. */
function Age({ d, id }: Of<'age'>) {
  const [age, setAge] = useDraft(`${id}/age`, '7');
  const n = Number(age), max = d.numbers.length;
  const set = (x: number) => { setAge(String(x)); void say(voiceOf(d.numbers[x - 1])); };
  return (
    <>
      <svg viewBox="0 0 300 190" className="kd-art" aria-hidden="true">
        <ellipse cx="150" cy="170" rx="130" ry="16" fill={C.sky} /><path d="M40 112H260V158Q150 184 40 158Z" fill="#c9803f" /><path d="M40 132Q150 154 260 132V142Q150 164 40 142Z" fill={C.cream} /><path d="M34 108Q150 80 266 108Q272 134 250 130Q238 116 222 130Q206 146 190 128Q172 118 160 136Q144 148 130 130Q112 118 100 132Q84 142 70 128Q58 116 50 130Q30 134 34 108Z" fill={C.pink} />
        {Array.from({ length: n }, (_, i) => { const x = 150 + (i - (n - 1) / 2) * 20; return <g key={i} className="kd-land"><path d={`M${x - 4} 62H${x + 4}V104H${x - 4}Z`} fill={[C.red, C.blue, C.green, C.violet][i % 4]} /><g className="kd-flame"><path d={`M${x} 60Q${x - 8} 54 ${x - 4} 45Q${x} 41 ${x} 32Q${x + 8} 44 ${x + 5} 52Q${x + 4} 58 ${x} 60Z`} fill={C.orange} /><path d={`M${x} 59Q${x - 4} 55 ${x} 45Q${x + 4} 53 ${x} 59Z`} fill={C.yellow} /></g></g>; })}
      </svg>
      <div className="kd-age"><button type="button" disabled={n <= 1} onClick={() => set(n - 1)} aria-label="One candle less">−</button><p lang="fr">J’ai <b>{d.numbers[n - 1].fr}</b> {n > 1 ? 'ans' : 'an'}.</p><button type="button" disabled={n >= max} onClick={() => set(n + 1)} aria-label="One candle more">+</button></div>
      <p className="kd-under">I have {['one year', 'two years', 'three years', 'four years', 'five years', 'six years', 'seven years', 'eight years', 'nine years', 'ten years'][n - 1]}: I am {n} years old.</p>
    </>
  );
}

/** Ten cherries on the tree: x, y. */
const CHERRIES = [[84, 92], [128, 66], [176, 58], [220, 84], [64, 130], [110, 116], [154, 100], [198, 122], [240, 128], [146, 142]];
const PILE = [[118, 214], [138, 217], [160, 216], [181, 213], [128, 203], [149, 205], [171, 203], [139, 193], [160, 192], [150, 182]];
/** Each cherry that is touched falls in the basket, and is counted. */
function Cherries({ d, id }: Of<'cherries'>) {
  const [picked, setPicked] = useDraft(`${id}/picked`, '');
  const got = listOf(picked), n = got.length, total = CHERRIES.length;
  const pick = (i: number) => {
    if (got.includes(i)) return;
    setPicked([...got, i].join());
    if (n + 1 === total) window.setTimeout(() => chime('done'), 500);
    void say(voiceOf(d.numbers[n]));
  };
  const cherry = (i: number) => {
    const k = got.indexOf(i), [x, y] = CHERRIES[i], [px, py] = k < 0 ? [x, y] : PILE[k];
    return (
      <g key={i} className="kd-cherry" style={{ transform: `translate(${px}px, ${py}px)` }} {...(k < 0 ? { role: 'button', tabIndex: 0, 'aria-label': 'Pick this cherry', onClick: () => pick(i), onKeyDown: (e: KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(i); } } } : {})}>
        {k < 0 && <circle r="21" fill="transparent" />}<path d="M0 -9Q1 -20 8 -25" stroke="#2c5f33" strokeWidth="2.4" fill="none" strokeLinecap="round" /><circle r="11" fill={C.red} /><path d="M-5 -3Q-4 -7 0 -7" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" fill="none" opacity=".75" />
      </g>
    );
  };
  return (
    <>
      <svg viewBox="0 0 300 250" className="kd-art kd-orchard" role="group" aria-label="The cherry tree">
        <path d="M138 246Q146 200 132 158L150 168L172 154Q158 200 168 246Z" fill={C.brown} />
        <path d="M150 12Q194 -2 218 32Q262 34 264 76Q290 104 264 138Q250 168 212 158Q184 180 150 164Q112 182 84 158Q42 164 34 128Q12 98 38 72Q42 32 86 34Q110 2 150 12Z" fill={C.green} /><path d="M264 76Q290 104 264 138Q250 168 212 158Q184 180 150 164Q210 164 232 130Q250 104 264 76Z" fill="#2c7747" />
        <path d="M104 214Q104 168 150 168Q196 168 196 214" fill="none" stroke="#6b4530" strokeWidth="6" />
        <g transform="translate(252 246) scale(.62)"><CatSit mood={n === total ? 'happy' : 'look'} paw={n === total} /></g>
        {got.map(cherry)}
        <path d="M92 212H208L198 250H102Z" fill={C.tan} /><path d="M88 207H212V219H88Z" fill="#b98144" /><path d="M100 230H200M103 241H197" stroke="#b98144" strokeWidth="2.6" />
        {CHERRIES.map((_, i) => (got.includes(i) ? null : cherry(i)))}
      </svg>
      {n < total ? <p className="kd-said">{n ? <><b lang="fr">{d.numbers[n - 1].fr}</b><small>{n} in the basket</small></> : <b>Touch a cherry.</b>}</p>
        : <button type="button" className="kd-btn" onClick={() => setPicked('')}><span lang="fr">Encore !</span> <small>Back on the tree</small></button>}
    </>
  );
}

const SPLASH = 'M0 -40Q14 -50 22 -34Q38 -42 40 -24Q58 -20 46 -6Q60 10 42 18Q42 38 24 32Q12 50 0 38Q-16 50 -24 32Q-44 36 -42 16Q-60 8 -46 -8Q-58 -24 -38 -26Q-36 -44 -20 -34Q-12 -50 0 -40Z';
function Mix({ d, id }: Of<'mix'>) {
  const [at, setAt] = useDraft(`${id}/mix`, '');
  /** The colours already made: their name stays on the page. */
  const [made, setMade] = useDraft(`${id}/made`, '');
  const known = listOf(made);
  const m = at ? d.mixes[Number(at)] : null;
  return (
    <>
      <svg viewBox="0 0 300 150" className="kd-art" aria-hidden="true">
        {m ? <g key={at}><g className="kd-from-left"><path d={SPLASH} transform="translate(98 74) scale(1.2)" fill={INKS[m.a][0]} /></g><g className="kd-from-right"><path d={SPLASH} transform="translate(202 74) scale(1.2) rotate(40)" fill={INKS[m.b][0]} stroke={m.b === 'blanc' ? '#d9d5c8' : 'none'} /></g><g className="kd-land is-late"><path d={SPLASH} transform="translate(150 74) scale(1.35) rotate(80)" fill={INKS[m.to][0]} /></g></g>
          : <g transform="translate(150 132) scale(1.15)"><CatSit mood="look" /></g>}
      </svg>
      <ul className="kd-mixes">{d.mixes.map((x, i) => (
        <li key={x.to}><button type="button" className={at === String(i) ? 'is-on' : ''} onClick={() => { setAt(''); window.setTimeout(() => { setAt(String(i)); if (!known.includes(i)) setMade([...known, i].join()); }, 20); window.setTimeout(() => { void say(x.to); }, 750); }}>
          <i style={{ '--ink': INKS[x.a][0] } as CSSProperties} /><span lang="fr">{x.a}</span><em>+</em><i style={{ '--ink': INKS[x.b][0] } as CSSProperties} /><span lang="fr">{x.b}</span><em>=</em>{known.includes(i) ? <><i style={{ '--ink': INKS[x.to][0] } as CSSProperties} /><b lang="fr">{x.to}</b></> : <b>?</b>}
        </button></li>
      ))}</ul>
    </>
  );
}

function Where({ d, id }: Of<'where'>) {
  const [at, setAt] = useDraft(`${id}/where`, d.places[0].id);
  const p = d.places.find(x => x.id === at)!;
  return (
    <>
      <div className="kd-where"><Pic key={at} id={`chat-${at}`} className="kd-land" /><p><Say text={voiceOf(p)} /><b lang="fr">{typo(p.fr)}</b><small>{typo(p.en)}</small></p></div>
      <div className="kd-choices is-two">{d.places.map(x => { const [word, ...rest] = x.fr.split(' '); return <button key={x.id} type="button" className={x.id === at ? 'is-on' : ''} onClick={() => { setAt(x.id); void say(voiceOf(x)); }}><span lang="fr"><b>{word}</b> {typo(rest.join(' '))}</span></button>; })}</div>
    </>
  );
}

const WEARS: Record<string, { hat?: 'bonnet' | 'chapeau'; coat?: boolean; umbrella?: boolean }> = { 'il-fait-froid': { hat: 'bonnet', coat: true }, 'il-neige': { hat: 'bonnet', coat: true }, 'il-pleut': { coat: true, umbrella: true }, vent: { coat: true }, 'il-fait-chaud': { hat: 'chapeau' }, 'il-fait-beau': {} };
/** The window of the bedroom: the weather in it, and Amina who dresses for it. */
function Weather({ d, id }: Of<'weather'>) {
  const [at, setAt] = useDraft(`${id}/sky`, d.words[0].pic);
  const w = d.words.find(x => x.pic === at)!, wear = WEARS[at] ?? {};
  return (
    <>
      <svg viewBox="0 0 300 190" className="kd-art" aria-hidden="true"><path d="M0 0H300V190H0Z" fill="#f3d9b6" /><path d="M0 158H300V190H0Z" fill="#c89058" /><path d="M20 12H158V150H20Z" fill={C.white} />
        <g key={at} className="kd-land"><PicAt id={at === 'il-fait-froid' ? 'il-neige' : at === 'il-fait-chaud' ? 'il-fait-beau' : at} x={26} y={18} size={126} /></g><path d="M86 18H92V144H86ZM26 78H152V84H26Z" fill={C.white} /><path d="M12 148H166V158H12Z" fill={C.tan} />
        <Doll who="amina" x={228} y={184} s={1.06} mood={at === 'il-fait-chaud' ? 'yuck' : 'happy'} right={wear.umbrella ? [120, 170] : [14, 6]} hold={wear.umbrella && <PicAt id="parapluie" x={-42} y={-74} size={84} />}
          hat={wear.hat === 'bonnet' ? <><path d="M-30 -8Q-32 -38 0 -39Q32 -38 30 -8Z" fill={C.blue} /><path d="M-32 -14H32V-3H-32Z" fill={C.white} /><circle cy="-41" r="7" fill={C.white} /></> : wear.hat === 'chapeau' ? <PicAt id="chapeau" x={-42} y={-78} size={84} /> : undefined}
          over={wear.coat && <><path d="M-15 -96H15L18 -80L31 -24Q0 -16 -31 -24L-18 -80Z" fill={C.red} /><path d="M0 -92V-20" stroke="#b93520" strokeWidth="2" /><circle cx="-5" cy="-70" r="2.4" fill={C.yellow} /><circle cx="-5" cy="-52" r="2.4" fill={C.yellow} /></>} /></svg>
      <p className="kd-said"><Say text={voiceOf(w)} /><b lang="fr">{typo(w.fr)}</b><small>{typo(w.en)}</small></p>
      <div className="kd-tray is-6">{d.words.map(x => <button key={x.pic} type="button" className={x.pic === at ? 'is-on' : ''} aria-label={x.en} onClick={() => { setAt(x.pic); void say(voiceOf(x)); }}><Pic id={x.pic} /></button>)}</div>
    </>
  );
}

/** The seller gives nothing without the magic word. */
function Magic({ d, id }: Of<'magic'>) {
  const [food, setFood] = useDraft(`${id}/food`, '');
  const [step, setStep] = useDraft(`${id}/step`, '');
  const f = d.foods.find(x => x.pic === food);
  return (
    <>
      <svg viewBox="0 0 300 170" className="kd-art" aria-hidden="true"><path d="M0 0H300V170H0Z" fill="#fbe3b0" />{Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${i * 30} 0H${30 + i * 30}V22Q${15 + i * 30} 34 ${i * 30} 22Z`} fill={i % 2 ? C.white : C.red} />)}
        <Doll who="seller" x={212} y={226} s={0.94} left={step ? [70, 96] : [16, 8]} mood="happy" over={<path d="M-15 -122H15L20 -70H-20Z" fill={C.green} />} /><Doll who="amina" x={74} y={176} s={1} right={step ? [82, 92] : [18, 8]} mood={step ? 'happy' : f ? 'wow' : 'happy'} />
        <path d="M120 120H300V170H120Z" fill={C.teal} /><path d="M112 114H300V124H112Z" fill="#15686b" />
        {f && <g key={food + step} className="kd-land"><PicAt id={f.pic} x={step ? 104 : 238} y={step ? 52 : 70} size={48} /></g>}</svg>
      <div className="kd-tray is-6">{d.foods.map(x => <button key={x.pic} type="button" className={x.pic === food ? 'is-on' : ''} aria-label={x.en} onClick={() => { setFood(x.pic); setStep(''); void say(voiceOf(x)); }}><Pic id={x.pic} /></button>)}</div>
      <p className="kd-magic" lang="fr">{f ? <>{typo(d.ask)} <b>{typo(f.fr)}</b>…</> : <span lang="en">Choose something.</span>}</p>
      <div className="kd-choices is-two"><button type="button" className={step ? 'is-good' : f ? 'is-due' : ''} disabled={!f || !!step} onClick={() => { setStep('1'); chime('right'); window.setTimeout(() => { void say(voiceOf(d.please)); }, 300); }}><span lang="fr">{typo(d.please.fr)}</span><small>{d.please.en}</small></button><button type="button" className={step === '2' ? 'is-good' : step ? 'is-due' : ''} disabled={!step} onClick={() => { setStep('2'); void say(voiceOf(d.thanks)); }}><span lang="fr">{typo(d.thanks.fr)}</span><small>{d.thanks.en}</small></button></div>
    </>
  );
}

function Week({ d, id }: Of<'week'>) {
  const [day, setDay] = useDraft(`${id}/day`, '');
  return <ol className="kd-week">{d.days.map((x, i) => <li key={x.fr}><button type="button" className={day === String(i) ? 'is-on' : ''} onClick={() => { setDay(String(i)); void say(voiceOf(x)); }}><Pic id={x.pic} /><span><b lang="fr">{x.fr}</b><small>{x.en}</small></span><em>{typo(x.does)}</em></button></li>)}</ol>;
}

/** Three touches on the present, and out he comes. */
function Box({ d, id }: Of<'box'>) {
  const [n, setN] = useDraft(`${id}/touch`, '0');
  const k = Number(n), open = k >= 3;
  const line = open ? d.lines[Math.min(k - 3, d.lines.length - 1)] : null;
  const touch = () => {
    if (open && k - 3 >= d.lines.length - 1) { setN('0'); return; }
    setN(String(k + 1));
    if (k < 2) chime('right');
    else { if (k === 2) chime('done'); window.setTimeout(() => { void say(voiceOf(d.lines[k - 2]), d.lines[k - 2].v); }, k === 2 ? 600 : 100); }
  };
  return (
    <>
      <button type="button" className={`kd-box is-${Math.min(k, 3)}`} onClick={touch} aria-label={open ? 'Go on' : 'Touch the present'}>
        <svg viewBox="0 0 300 260" aria-hidden="true">
          {open && <g className="kd-burst">{Array.from({ length: 12 }, (_, i) => <Star key={i} x={150 + Math.cos(i * 0.524) * (92 + (i % 3) * 18)} y={112 + Math.sin(i * 0.524) * (78 + (i % 3) * 12)} r={6 + (i % 3) * 3} fill={[C.yellow, C.red, C.green, C.blue, C.rose][i % 5]} />)}</g>}
          {open && <g className="kd-pop"><Balloon x={196} y={118} s={1.05} string={46} /><g transform="translate(150 190) scale(1.55)"><CatSit mood="happy" paw hat /></g></g>}
          <path d="M74 140H226V250H74Z" fill={C.blue} /><path d="M196 140H226V250H196Z" fill="#2a669f" /><path d="M136 140H164V250H136Z" fill={C.yellow} />
          <g className="kd-lid"><path d="M62 116H238V146H62Z" fill="#5a9ed8" /><path d="M136 116H164V146H136Z" fill={C.yellow} /><path d="M150 116Q94 112 102 82Q122 62 150 116ZM150 116Q206 112 198 82Q178 62 150 116Z" fill={C.yellow} /><path d="M140 104H160V124H140Z" fill={C.gold} /></g>
        </svg>
      </button>
      <p className="kd-said">{line ? <><Say text={voiceOf(line)} voice={line.v} /><b lang="fr">{typo(line.fr)}</b><small>{typo(line.en)}</small></> : <b>{['Touch the present.', 'Again! Something is moving…', 'Once more!'][k]}</b>}</p>
    </>
  );
}

export function Secret({ data, arg }: Given) {
  const d = data as SecretData;
  const id = `secret/${arg}`;
  return (
    <Page className={`kd-secret is-${d.kind}`}>
      <Head fr={d.title} en={d.en} />
      {d.kind === 'homes' ? <Homes d={d} id={id} /> : d.kind === 'age' ? <Age d={d} id={id} /> : d.kind === 'cherries' ? <Cherries d={d} id={id} /> : d.kind === 'mix' ? <Mix d={d} id={id} /> : d.kind === 'where' ? <Where d={d} id={id} /> : d.kind === 'weather' ? <Weather d={d} id={id} /> : d.kind === 'magic' ? <Magic d={d} id={id} /> : d.kind === 'week' ? <Week d={d} id={id} /> : <Box d={d} id={id} />}
      <footer className="kd-keep"><Filou mood="happy" /><p><b lang="fr">Le secret de Filou</b>{typo(d.keep)}</p></footer>
    </Page>
  );
}
