// The archives: the front of ten drawers, and the models one copies.
import { useEffect, useState } from 'react';
import { useNav } from '../../inside/nav';
import { Rich } from '../../inside/Text';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { TONES } from '../art/c13';
import type { Said } from '../types';
import { bare, Fr } from '../ui';

const tone = (id: string) => ({ '--f': TONES[id as keyof typeof TONES] }) as React.CSSProperties;
export function Drawers({ data }: Given) {
  const { go, pageOf } = useNav();
  return <ul className="bu-drawers">{(data as { rows: { id: string; fr: string; en: string }[] }).rows.map(r => <li key={r.id} style={tone(r.id)}><button type="button" onClick={() => go(`classeur-${r.id}`)}><span className="bu-drawer-tag"><b lang="fr">{typo(r.fr)}</b><small>{r.en}</small></span><i aria-hidden="true" /><em>{pageOf(`classeur-${r.id}`)}</em></button></li>)}</ul>;
}
/** One model: when it is used, the French, its English, and a button that takes it away. */
export function Model({ data, part = 0 }: Given) {
  const d = data as { id: string; rows: (Said & { when: string })[] }, s = d.rows[part], [done, set] = useState('');
  useEffect(() => { if (!done) return; const t = setTimeout(() => set(''), 2200); return () => clearTimeout(t); }, [done]);
  const copy = () => { void (navigator.clipboard ? navigator.clipboard.writeText(typo(bare(s.fr))) : Promise.reject()).then(() => set('Copied'), () => set('Select it by hand')); };
  return (
    <section className="bu-modele" style={tone(d.id)}>
      <header><h4><Rich text={s.when} /></h4><button type="button" className="bk-link" onClick={copy} aria-label={`Copy: ${bare(s.fr)}`}><span aria-live="polite">{done || 'Copy'}</span></button></header>
      <div className="bu-modele-in"><Fr s={s} /></div>
    </section>
  );
}
