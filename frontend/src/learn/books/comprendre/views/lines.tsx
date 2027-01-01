// Between the lines: a word that judges, and what a novel does not write.
import { typo } from '../../inside/typo';
import { Rich } from '../../inside/Text';
import type { Given } from '../../inside/types';
import { useDraft } from '../../store';
import { ENCRE, Ln, OR, PAPIER, PEAU, Picture, ROUGE, SAPHIR, Sh, type Drawing } from '../art/kit';
import { Bust, Head } from '../art/people';
import type { BetweenData, NuanceData } from '../types';
import { cx, Fr, Head as Title, Page } from '../ui';

const K = ENCRE;
/** The one who writes: his face says what the word says. -1 against, 0 nothing, 1 for. */
const Writer = (tone: number, word: string): Drawing => t => {
  const wall = tone < 0 ? '#c98a78' : tone > 0 ? '#9dbba6' : '#cfc6b4', ink = tone < 0 ? ROUGE : tone > 0 ? '#2f7a63' : SAPHIR;
  return (
    <g>
      <path d="M0 0H300V112H0Z" fill={wall} /><path d="M0 0H300V112H0Z" fill={t('e1')} />
      <Sh d="M214 -4H290V74H214Z" f={tone < 0 ? '#5b6a78' : '#bcd3dc'} h={t(tone < 0 ? 'e3' : 'a1')} k={K} w={2} /><path d="M252 -4V74M214 34H290" stroke={K} strokeWidth="1.800" />
      {tone < 0 && <Ln d="M222 6l-5 14M234 2l-6 18M246 22l-5 12M264 4l-6 18M280 12l-6 18M230 44l-6 16M262 46l-6 18M282 48l-5 14" k={PAPIER} w={1.400} />}{tone > 0 && <><circle cx="271" cy="18" r="9" fill="#fff3cf" stroke={K} strokeWidth="1.200" /><path d="M214 60Q236 46 262 58T290 54V74H214Z" fill="#7fa08a" stroke={K} strokeWidth="1.200" /></>}
      <path d="M0 90H300V112H0Z" fill="#8a5a2e" stroke={K} strokeWidth="1.300" /><path d="M0 90H300V112H0Z" fill={t('k2')} />
      <Bust t={t} x={62} y={82} w={86} h={40} cloth={SAPHIR} ink={K} skin={PEAU[0]} tone="e2" collar="shirt" /><Head key={tone} t={t} x={62} y={46} s={0.78} skin={PEAU[0]} ink={K} hair="bald" dye="#d8d4ca" turn={0.7} tilt={tone < 0 ? 5 : tone > 0 ? -4 : 0} eyes={tone < 0 ? 'down' : 'open'} mouth={tone < 0 ? 'sad' : tone > 0 ? 'smile' : 'flat'} glasses beard="moustache" shade="k1" />
      <path d="M112 78L218 74L224 104L110 108Z" fill={K} opacity=".3" transform="translate(4 4)" /><Sh d="M112 76L216 72L222 102L110 106Z" f="#fffdf6" k={K} w={1.400} /><Ln d="M120 83L208 79.500M121 98L190 95" k="#b9b1a0" w={1.300} />
      <path d={`M120 91L${120 + word.length * 5.4} ${91 - word.length * 0.2}`} stroke={ink} strokeWidth="6" strokeLinecap="round" opacity=".35" /><text x="121" y="94" transform="rotate(-2.200 121 94)" fontSize="11.500" fontFamily="Caveat, 'Segoe Script', cursive" fill={ink}>{word}</text>
      <g transform={`translate(${124 + word.length * 5.2} ${91 - word.length * 0.2})`}><Sh d="M0 0L6 -9L44 -44L50 -38L12 -4Z" f={OR} k={K} w={1.200} /><path d="M0 0L6 -9L12 -4Z" fill={K} /></g>
    </g>
  );
};
export function Nuance({ data, arg }: Given) {
  const d = data as NuanceData, [k, setK] = useDraft(`${arg}/set`, '0'), [w, setW] = useDraft(`${arg}/word`, '0'), set = d.sets[Number(k)], now = set.words[Number(w)], [a, b] = set.line.split('___');
  return (
    <Page side="eye" className="eq-nuance">
      <Title fr={d.title} en={d.lead} />
      <div className="eq-wide eq-writer" aria-hidden="true"><Picture box="0 0 300 112" draw={Writer(now.tone, now.w)} /></div>
      <p className="eq-one" lang="fr">{typo(a)}<b className={`is-${now.tone < 0 ? 'no' : now.tone > 0 ? 'yes' : 'so'}`}>{typo(now.w)}</b>{typo(b)}</p>
      <ul className="eq-words">{set.words.map((x, i) => <li key={x.w}><button type="button" aria-pressed={String(i) === w} onClick={() => setW(String(i))}><b lang="fr">{typo(x.w)}</b><small>{x.en}</small></button></li>)}</ul>
      <p className="eq-says" aria-live="polite"><Rich text={now.note} /></p>
      <nav className="eq-sets" aria-label="Sentences">{d.sets.map((x, i) => <button key={x.line} type="button" aria-pressed={String(i) === k} onClick={() => { setK(String(i)); setW('0'); }}>{x.name}</button>)}</nav>
      <p className="eq-advice"><Rich text={d.foot} /></p>
    </Page>
  );
}
/** Five sentences of a novel, printed wide apart; what they mean is written between them, by hand. */
export function Between({ data, arg }: Given) {
  const d = data as BetweenData, [open, set] = useDraft(`${arg}/open`, '');
  return (
    <Page side="eye" className="eq-between">
      <Title fr={d.title} en={d.lead} />
      <ol>{d.rows.map((r, i) => { const on = open.includes(String(i)); return (
        <li key={r.s.fr}><p><Fr s={r.s} en={false} /></p>
          <button type="button" aria-expanded={on} className={cx(on && 'is-open')} onClick={() => set(on ? open.replace(String(i), '') : open + i)}>{on ? <><span lang="fr">{typo(r.under)}</span><small>{typo(r.en)}</small></> : <><Picture box="0 0 240 14" at="xMinYMid meet" draw={() => <path d="M2 9q8 -9 14 -1t14 -1t14 1t14 -2t14 1t14 0t14 -1t14 2t14 -2t14 1t14 -1t14 1t12 0" fill="none" stroke={SAPHIR} strokeWidth="1.500" />} /><em>What is not written?</em></>}</button></li>
      ); })}</ol>
      <p className="eq-advice"><Rich text={d.foot} /></p>
    </Page>
  );
}
