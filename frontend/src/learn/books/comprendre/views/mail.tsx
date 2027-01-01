// Letters: what each piece of them is there for, and how warm they are.
import { Rich } from '../../inside/Text';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { useDraft } from '../../store';
import { BANDS } from '../art/bands';
import { ENCRE, LUEUR, Ln, OR, PAPIER, Picture, ROUGE, SAPHIR, Sh, type Drawing } from '../art/kit';
import type { BonesData, WarmthData, WhoData } from '../types';
import { cx, Fr, Head, Page, Say } from '../ui';

/** Each paragraph can be touched: it says what to look for there. */
export function Bones({ data, arg }: Given) {
  const d = data as BonesData, [at, set] = useDraft(`${arg}/bones`, '0'), now = d.parts[Number(at)];
  return (
    <Page side="eye" className="eq-bones">
      <Head fr={d.title} en={d.lead} />
      <div className={cx('eq-lies', d.paper ? 'on-presse' : 'on-lettre')}><div className="eq-lies-art" aria-hidden="true"><Picture box="0 0 300 60" draw={d.paper ? BANDS.presse : BANDS.lettre} /></div>
        <div className={cx('eq-doc', d.paper ? 'is-une' : 'is-lettre')}>{d.paper && <p className="eq-paper-name" lang="fr">{d.paper}</p>}<ol>{d.parts.map((p, i) => <li key={p.label} className={cx(String(i) === at && 'is-now')}><button type="button" aria-pressed={String(i) === at} onClick={() => set(String(i))}><b>{i + 1}</b><span lang="fr">{typo(p.s.fr)}</span></button></li>)}</ol>{d.sign && <p className="eq-sign" lang="fr">{typo(d.sign)}</p>}</div>
      </div>
      <section aria-live="polite"><h4><b>{Number(at) + 1}</b> {typo(now.label)}<Say s={now.s} /></h4><p>{typo(now.s.en)}</p><p><Rich text={now.ask} /></p></section>
    </Page>
  );
}

/** An article in which one can light up each person who speaks. */
export function Who({ data, arg }: Given) {
  const d = data as WhoData, [at, set] = useDraft(`${arg}/who`, '');
  return (
    <Page side="eye" className="eq-who">
      <Head fr={d.title} en={d.lead} />
      <ul>{d.who.map((w, i) => <li key={w.name}><button type="button" aria-pressed={at === String(i)} className={`is-${i}`} onClick={() => set(at === String(i) ? '' : String(i))}><b lang="fr">{typo(w.name)}</b><small><Rich text={w.more} /></small></button></li>)}</ul>
      <div className={cx('eq-lies', d.page ? 'on-page' : 'on-presse')}><div className="eq-lies-art" aria-hidden="true"><Picture box="0 0 300 60" draw={d.page ? BANDS.page : BANDS.presse} /></div>
        <div className={cx('eq-doc', d.page ? 'is-page' : 'is-une')} lang="fr">{!d.page && <><p className="eq-paper-name">{d.paper}</p><h4>{typo(d.head)}</h4></>}<p>{d.parts.map(([text, w]) => <span key={text} className={cx(`is-${w}`, at === String(w) && 'is-lit', at !== '' && at !== String(w) && 'is-dim')}><Rich text={text} /> </span>)}</p></div></div>
      <p className="eq-advice"><Rich text={d.foot} /></p>
    </Page>
  );
}

const K = ENCRE;
/** A fire above, a snowman below, and the red line between them. `up`: from 0 to 1. */
const thermo = (up: number): Drawing => t => (
  <g>
    <path d="M0 0H70V330H0Z" fill="#e6d3a4" /><path d="M0 0H70V330H0Z" fill={t('o1')} /><path d="M0 170Q35 160 70 172V330H0Z" fill="#b8cbd0" /><path d="M0 170Q35 160 70 172V330H0Z" fill={t('e1')} /><path d="M0 292Q30 284 70 294V330H0Z" fill={PAPIER} stroke={K} strokeWidth="1" />
    <Sh d="M6 60C2 42 18 38 14 18C28 26 26 38 32 40C34 32 32 26 36 20C48 34 60 44 54 62Z" f={ROUGE} h={t('k1')} k={K} w={1.400} /><path d="M18 62C14 50 26 46 25 36C36 44 42 50 38 62Z" fill={LUEUR} stroke={K} strokeWidth="1" /><Sh d="M2 60L58 66L57 73L2 68ZM4 72L58 60L59 67L5 80Z" f="#7d4a2a" h={t('k2')} k={K} w={1.200} />
    <circle cx="18" cy="300" r="14" fill="#fffdf6" stroke={K} strokeWidth="1.300" /><circle cx="18" cy="278" r="10" fill="#fffdf6" stroke={K} strokeWidth="1.300" /><Sh d="M9 270H27L25 258H11Z" f="#23211f" k={K} /><path d="M18 279L4 282L18 283Z" fill={OR} stroke={K} strokeWidth=".9" /><path d="M14 275h.1M21 275h.1" stroke={K} strokeWidth="2.400" strokeLinecap="round" /><path d="M8 286Q18 292 28 286" fill="none" stroke={SAPHIR} strokeWidth="4" /><path d="M31 296L43 288M39 291l5 1" stroke="#7d4a2a" strokeWidth="2" />
    <Sh d="M48 88Q48 80 55 80T62 88V276Q68 280 68 288A13 13 0 1 1 42 288Q42 280 48 276Z" f="#fffdf6" k={K} w={1.500} /><circle cx="55" cy="288" r="8.500" fill={ROUGE} stroke={K} strokeWidth="1" /><g className="eq-mercury" style={{ transform: `scaleY(${up})` }}><path d="M52.500 92H57.500V284H52.500Z" fill={ROUGE} /></g><Ln d={Array.from({ length: 13 }, (_, i) => `M48 ${94 + i * 14}h${i % 3 ? 4 : 7}`).join('')} k={K} w={1.100} />
  </g>
);
/** From the fire to the snowman: how letters end. */
export function Warmth({ data, arg }: Given) {
  const d = data as WarmthData, [at, set] = useDraft(`${arg}/warm`, '0');
  return (
    <Page side="eye" className="eq-warmth">
      <Head fr={d.title} en={d.lead} />
      <div><div aria-hidden="true"><Picture box="0 0 70 330" draw={thermo(d.rows[Number(at)].at)} /></div>
        <ol>{d.rows.map((r, i) => <li key={r.s.fr} className={cx(String(i) === at && 'is-now')} onClick={() => set(String(i))}><p><Fr s={r.s} /></p><small>{typo(r.who)}</small></li>)}</ol></div>
      <p className="eq-advice"><Rich text={d.foot} /></p>
    </Page>
  );
}
