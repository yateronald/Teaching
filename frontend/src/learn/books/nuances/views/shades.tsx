// The pages of words: a scale from pale to deep, the grey phrases and the exact ones, two words
// face to face, the same sentence in three finishes, a grey text to repaint.
import { Rich } from '../../inside/Text';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { useDraft } from '../../store';
import { Bust } from '../art/people';
import { Scene as Art } from '../art/scenes';
import type { BandsData, DuelData, PairsData, RepaintData, SaidData, Shade, ThreeData, TipData, TopData } from '../types';
import { cx, FINISH, Fr, Head, KeepHole, Page, Say } from '../ui';

const FIN = { f: 'is-mat', c: 'is-satin', s: 'is-gloss' } as const;

/** The title of a scale. The grey word is printed in grey, large: it is the one we want to replace. */
export function Top({ data }: Given) {
  const d = data as TopData;
  return (
    <header className={cx('nu-top', `nu-c${d.c}`)}>
      {d.grey && <p className="nu-greyword" lang="fr" aria-hidden="true">{typo(d.grey)}</p>}
      <h3 lang="fr">{typo(d.fr)}</h3><p><Rich text={d.en} /></p>
    </header>
  );
}
const Label = ({ s }: { s: Shade }) => <p className="nu-label"><b>{s.n}</b><span lang="fr">{FINISH[s.r][0]}</span><i>{FINISH[s.r][1]}</i></p>;
/** One band of the scale: `part` is its place. */
export function Bands({ data, part = 0 }: Given) {
  const d = data as BandsData, s = d.shades[part];
  return (
    <article className={cx('nu-band', `nu-c${d.c} nu-k${s.k}`, FIN[s.r])}>
      <Label s={s} />
      <h4><b lang="fr">{typo(s.w)}</b> <small>{typo(s.e)}</small></h4>
      {s.d && <p className="nu-why"><Rich text={s.d} /></p>}
      <Fr s={s} />
      <KeepHole n={s.n} w={s.w} />
    </article>
  );
}
/** Grey on the left; the exact phrase on a chip of colour. */
export function Pairs({ data, part = 0 }: Given) {
  const d = data as PairsData, s = d.rows[part];
  return (
    <div className={cx('nu-pair', `nu-c${d.c}`)}>
      <p className="nu-was" lang="fr">{typo(s.grey)}</p>
      <div className={cx(`nu-k${s.k}`, FIN[s.r])}><Fr s={s} /><KeepHole n={s.n} w={s.w} /></div>
    </div>
  );
}
export const Tip = ({ data }: Given) => { const d = data as TipData; return <p className={cx('nu-tip', d.sign && 'is-x')}><Rich text={d.text} /></p>; };
export const SaidRows = ({ data }: Given) => <div className="nu-said">{(data as SaidData).rows.map(r => <Fr key={r.fr} s={r} />)}</div>;
export const Pic = ({ arg }: Given) => <div className="nu-pic"><Art id={arg} /></div>;

export function Duel({ data }: Given) {
  const d = data as DuelData;
  return (
    <Page c={d.c} className="nu-duel">
      <Head fr={d.fr} en={d.en} />
      {d.sides.map(s => (
        <section key={s.w} className={cx(`nu-k${s.k}`, FIN[s.r])}>
          <div className="nu-duel-art"><Art id={s.art} /></div>
          <div className="nu-duel-text"><h4><b lang="fr">{typo(s.w)}</b><small>{typo(s.e)}</small></h4><p className="nu-why"><Rich text={s.d!} /></p><Fr s={s} /></div>
          <KeepHole n={s.n} w={s.w} />
        </section>
      ))}
      {d.note && <p className="nu-tip"><Rich text={d.note} /></p>}
    </Page>
  );
}

export function Three({ data }: Given) {
  const d = data as ThreeData;
  return (
    <Page c={d.c} className="nu-three">
      <Head fr={d.fr} en={d.en} />
      {d.rows.map((r, i) => (
        <section key={r.fr} className={cx(`nu-k${[2, 4, 7][i]}`, FIN[r.tone])}>
          <div className={r.who === 'basile' ? 'nu-grey' : undefined}><Bust who={r.who} mood={(['smile', 'talk', 'calm'] as const)[i]} /></div>
          <div><p className="nu-to"><b lang="fr">{FINISH[r.tone][0]}</b> <span>{r.to}</span></p><Fr s={r} /></div>
        </section>
      ))}
      {d.note && <p className="nu-tip"><Rich text={d.note} /></p>}
    </Page>
  );
}

const GREY = /(\[[^\]]+\])/;
/** A text with grey words in it: each takes its colour when it is touched. */
export function Repaint({ data, arg }: Given) {
  const d = data as RepaintData;
  const [seen, setSeen] = useDraft(`${arg}/seen`, ''), [last, setLast] = useDraft(`${arg}/last`, '');
  const done = seen ? seen.split(',') : [];
  let n = -1;
  const words = d.text.flatMap(x => x.fr.match(/\[[^\]]+\]/g) ?? []).map(x => x.slice(1, -1).split('|'));
  const all = done.length >= words.length, why = last ? words[Number(last)] : undefined;
  return (
    <Page c={d.c} className={cx('nu-repaint', all && 'is-all')}>
      <Head fr={d.fr} en={d.en} />
      <div className="nu-sheet">
        <div className={cx('nu-writer', d.who === 'basile' && 'nu-grey')}><Bust who={d.who} mood={all ? 'smile' : 'meh'} /></div>
        {d.text.map((line, i) => (
          <p key={i}><span lang="fr">{line.fr.split(GREY).map((part, k) => {
            if (!part.startsWith('[')) return <span key={k}>{typo(part)}</span>;
            const at = ++n, [grey, colour] = words[at], on = done.includes(String(at));
            return <button key={k} type="button" className={on ? 'is-on' : ''} aria-pressed={on} onClick={() => { if (!on) setSeen([...done, at].join()); setLast(String(at)); }}>{typo(on ? colour : grey)}</button>;
          })}</span>{done.length > 0 && all && <Say s={line} />}<small>{typo(line.en)}</small></p>
        ))}
      </div>
      <p className="nu-because" role="status">{why ? <><b lang="fr">{typo(why[1])}</b>{why[2].startsWith(':') ? '' : ' '}<Rich text={why[2]} /></> : 'Touch a grey word: it takes its colour, and you read why.'}</p>
      <div className="nu-buttons"><button type="button" className="nu-link" onClick={() => { setSeen(all ? '' : words.map((_, i) => i).join()); setLast(''); }}>{all ? 'Back to grey' : 'Repaint it all'}</button></div>
    </Page>
  );
}
