// The places where one looks for something, and where each thing is.
import type { ReactNode } from 'react';
import { C } from './kit';
import { Doll } from './people';
import { PicAt } from './pics';
import { Flags } from './stages';

/** The ring that shows it; `hit`: where the finger may be (x, y, r), when it is not the same place. */
export interface Place { x: number; y: number; r: number; hit?: [number, number, number][] }
export const SCENES: Record<'chambre' | 'corps' | 'fete', { art: ReactNode; spots: Record<string, Place>; /** Width and height: 300 by 245 without it. */ box?: [number, number] }> = {
  chambre: {
    art: <><path d="M-200 -300H500V260H-200Z" fill="#f3d9b6" /><path d="M-200 158H500V600H-200Z" fill="#c89058" /><path d="M-200 153H500V159H-200Z" fill={C.white} />
      <PicAt id="fenetre" x={104} y={8} size={84} /><path d="M8 34H66V160H8Z" fill={C.sand} /><path d="M13 39H61V160H13Z" fill={C.teal} /><path d="M20 48H54V88H20ZM20 98H54V148H20Z" fill="#17696c" /><circle cx="55" cy="96" r="3" fill={C.yellow} />
      <PicAt id="lit" x={192} y={68} size={108} /><PicAt id="tapis" x={96} y={168} size={104} /><PicAt id="table" x={72} y={96} size={72} /><PicAt id="lampe" x={150} y={104} size={56} /><path d="M154 154H204V164H154Z" fill={C.brown} /><path d="M160 164H166V178H160ZM192 164H198V178H192Z" fill={C.brown} /><PicAt id="chaise" x={14} y={156} size={74} /><PicAt id="canape" x={206} y={160} size={92} /></>,
    spots: { 'la porte': { x: 37, y: 92, r: 27 }, 'la fenêtre': { x: 146, y: 48, r: 34 }, 'le lit': { x: 248, y: 122, r: 38 }, 'la table': { x: 108, y: 132, r: 25 }, 'la lampe': { x: 178, y: 128, r: 25 }, 'le tapis': { x: 148, y: 224, r: 28 }, 'la chaise': { x: 50, y: 202, r: 32 }, 'le canapé': { x: 252, y: 212, r: 38 } },
  },
  corps: {
    box: [240, 262],
    art: <><path d="M-200 -300H500V260H-200Z" fill="#cfe6e2" /><path d="M-200 236H500V600H-200Z" fill="#8fb9c9" /><g opacity=".5"><circle cx="16" cy="60" r="20" fill={C.white} /><circle cx="226" cy="150" r="22" fill={C.white} /><circle cx="22" cy="206" r="13" fill={C.white} /></g><Doll who="amina" x={120} y={252} s={1.18} headSize={1.75} left={[72, 118]} right={[66, 30]} /></>,
    spots: {
      'les cheveux': { x: 120, y: 26, r: 18, hit: [[120, 26, 16], [88, 36, 12], [152, 36, 12], [44, 44, 18], [196, 44, 18]] },
      'les yeux': { x: 120, y: 86, r: 32, hit: [[99, 86, 11], [141, 86, 11], [120, 84, 6]] },
      'le nez': { x: 120, y: 102, r: 9 },
      'la bouche': { x: 120, y: 123, r: 17, hit: [[120, 124, 9], [107, 122, 8], [133, 122, 8]] },
      'les oreilles': { x: 183, y: 90, r: 13, hit: [[57, 90, 11], [183, 90, 11]] },
      'la main': { x: 52, y: 122, r: 15, hit: [[52, 122, 12], [180, 190, 12]] },
      'le ventre': { x: 120, y: 184, r: 20 },
      'le pied': { x: 132, y: 244, r: 13, hit: [[108, 246, 11], [132, 246, 11]] },
    },
  },
  fete: {
    art: <><path d="M-200 -300H500V260H-200Z" fill="#35589a" /><path d="M-200 170H500V600H-200Z" fill="#2f7a4c" /><Flags y={4} />
      <PicAt id="ballon" x={2} y={52} size={76} /><PicAt id="musique" x={222} y={44} size={58} /><path d="M66 134H234L242 214H58Z" fill={C.white} /><path d="M66 134H234L236 150Q222 160 208 150Q194 160 180 150Q165 160 150 150Q135 160 120 150Q106 160 92 150Q78 160 64 150Z" fill={C.pink} />
      <PicAt id="gateau" x={112} y={62} size={78} /><PicAt id="bougie" x={196} y={96} size={42} /><PicAt id="fleur" x={66} y={92} size={46} /><PicAt id="cadeau" x={8} y={164} size={72} /><PicAt id="carte" x={226} y={174} size={66} /></>,
    spots: { 'le ballon': { x: 40, y: 82, r: 27 }, 'la musique': { x: 250, y: 74, r: 26 }, 'le gâteau': { x: 151, y: 112, r: 30 }, 'une bougie': { x: 217, y: 118, r: 18 }, 'une fleur': { x: 89, y: 114, r: 20 }, 'un cadeau': { x: 44, y: 202, r: 32 }, 'une carte': { x: 259, y: 208, r: 30 } },
  },
};
