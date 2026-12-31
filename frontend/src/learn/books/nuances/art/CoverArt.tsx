// The cover of « Toutes les nuances »: a fan of colour cards on white cloth. Each card is painted to
// its foot once its chapter is finished. The library loads this file for everybody: it borrows nothing from the pages.
import { memo } from 'react';
import './cover.css';

/** From the end of the card to its foot, for the twelve chapters. */
const CARDS = [
  ['#fe4157', '#ff8085', '#df1239', '#ae0025', '#7e0016'], ['#a1c505', '#bfdb60', '#7ea000', '#547001', '#384f01'], ['#f575a6', '#ff9ebc', '#c3487e', '#a23369', '#721e4b'],
  ['#f8b80c', '#ffcf59', '#ce9202', '#9a6803', '#6f4600'], ['#0db2c8', '#52d0e2', '#068094', '#036a7e', '#014b5b'], ['#c759c4', '#e186da', '#9f35a2', '#7b1782', '#580c5f'],
  ['#fd8400', '#feab69', '#e16e05', '#9e4601', '#732c00'], ['#348bfe', '#73b1ff', '#1765d7', '#0642ac', '#08287b'], ['#3da961', '#7ac688', '#038747', '#006739', '#004729'],
  ['#a379fa', '#bda1ff', '#8259d7', '#623caf', '#43267e'], ['#d0873e', '#e2a96f', '#ac6317', '#864601', '#5f2e00'], ['#8f99a6', '#aeb7c1', '#6c7682', '#4f5762', '#353b43'],
];
/** Their places in the fan: neighbours that sing together. */
const ORDER = [7, 4, 8, 1, 3, 6, 0, 2, 5, 9, 10, 11];
const CELLS: [number, number][] = [[-238, 58], [-176, 38], [-134, 34], [-96, 30], [-62, 30]];

export const CoverArt = memo(function CoverArt({ won }: { won: boolean[] }) {
  return (
    <svg className="bk-cover-art" viewBox="0 0 305.5 431" preserveAspectRatio="none" aria-hidden="true">
      <defs><path id="nu-arc" d="M-95 -239A257 257 0 0 1 95 -239" /></defs>
      <g textAnchor="middle" fill="#1b1e26" fontFamily="'Bk Display', Georgia, serif"><text x="152.700" y="62" fontSize="40">Toutes les</text><text x="151.700" y="124" fontSize="75" letterSpacing="-1.500">nuances</text></g>
      <g transform="translate(152.700 421)">
        <text className="nu-cover-line" fill="#1b1e26" textAnchor="middle"><textPath href="#nu-arc" startOffset="50%">Les Synonymes</textPath></text>
        {ORDER.map((c, i) => (
          <g key={c} transform={`rotate(${-71.500 + i * 13})`}>
            <rect x="-30.500" y="-243" width="62" height="262" rx="5" fill="#2b2f3a" opacity=".16" /><rect x="-30.500" y="-243" width="60" height="262" rx="5" fill="#fff" />
            {CELLS.map(([y, h], k) => <path key={k} d={k ? `M-26 ${y}H25V${y + h}H-26Z` : `M-26 ${y + 3}Q-26 ${y} -23 ${y}H22Q25 ${y} 25 ${y + 3}V${y + h}H-26Z`} fill={k < 2 || won[c] ? CARDS[c][k] : '#ecebe7'} />)}
          </g>
        ))}
        <circle r="19" fill="#fff" />{won[12] ? ORDER.map((c, i) => <path key={c} d="M0 0L-3.900 -14.500A15 15 0 0 1 3.900 -14.500Z" fill={CARDS[c][0]} transform={`rotate(${i * 30})`} />) : <circle r="14" fill="#c9c6bf" />}<circle r="5" fill="#1b1e26" />
      </g>
    </svg>
  );
});

export const SpineArt = memo(function SpineArt() {
  return (
    <svg className="bk-cover-art" viewBox="0 0 46 431" preserveAspectRatio="none" aria-hidden="true">
      <text transform="translate(14.500 26) rotate(90)" fontSize="26" fill="#1b1e26" fontFamily="'Bk Display', Georgia, serif">Toutes les nuances</text>
      {ORDER.map((c, i) => <rect key={c} x="0" y={267 + i * 12} width="46" height="10.500" fill={CARDS[c][0]} />)}
    </svg>
  );
});
