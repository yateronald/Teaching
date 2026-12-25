// Live or online: the same five questions asked to both.
import React from 'react';
import type { Lang } from '../landingContent';
import { WORDS } from './homeContent';

export const Compare: React.FC<{ lang: Lang; monthlyPrice: string | null }> = ({ lang, monthlyPrice }) => {
  const c = WORDS[lang].compare;
  const rows = [...c.rows, [c.price, c.priceLive, monthlyPrice ? c.priceOnlineFrom(monthlyPrice) : c.priceOnline]];
  return (
    <section className="hp-section" aria-labelledby="hp-compare-title">
      <div className="lp-wrap">
        <h2 id="hp-compare-title" className="hp-h2" data-reveal>{c.title}</h2>
        <table className="hp-table" data-reveal>
          <thead><tr><td /><th scope="col">{c.live}</th><th scope="col">{c.online}</th></tr></thead>
          <tbody>{rows.map(([name, live, online]) => <tr key={name}><th scope="row">{name}</th><td>{live}</td><td>{online}</td></tr>)}</tbody>
        </table>
      </div>
    </section>
  );
};
