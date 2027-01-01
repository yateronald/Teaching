// Chapter 10: the menu, opened on the table; the dishes come out of it. 500 x 700.
import { C, INK } from '../axo';
import { f } from '../clothes';
import { DISH } from '../dishes';
import { Around, It } from '../it';
import { G, line } from '../solid';
import { Pigeon } from '../town';

const on = (id: string, x: number, y: number, k = 1) => <It key={id} id={id}><g transform={`translate(${x} ${y}) scale(${k})`}>{DISH[id]()}</g></It>;
const row = (y: number, x = 34, x2 = 466) => <path d={`M${x} ${y}H${x2}`} className="o" />;
export const Carte = () => G(
  <Around from={2}><path d="M0 88H500V700H0Z" className="t n" fill="#e8604c" />{line(Array.from({ length: 14 }, (_, i) => `M${i * 38} 88V700`).join('') + Array.from({ length: 17 }, (_, i) => `M0 ${88 + i * 38}H500`).join(''))}{line('M0 88H500')}</Around>,
  <Around from={0}><path className="s" d="M22 104H492V700H22Z" /></Around>,
  <Around from={1}>{f('M14 98L250 104L486 98V700H14Z', '#fff8e8')}{line('M250 104V700')}{f('M24 108L240 113V690H24ZM260 113L476 108V690H260Z', '#fff8e8')}</Around>,
  <Around from={0}><g className="mv-menu">{[['Pour commencer', 132, 128], ['Les plats', 368, 128], ['Les desserts', 368, 418], ['À boire', 132, 418]].map(([t, x, y]) => <text key={t} x={x} y={y} fontSize="18" textAnchor="middle" className="mv-paint is-serif" fill={INK} style={{ fill: INK }}>{t}</text>)}</g></Around>,
  /* Left */
  on('soupe', 82, 224, 1.02), on('quiche', 188, 232, 1), on('sandwich', 84, 300, 0.98), on('omelette', 186, 312, 1), on('frites', 132, 382, 0.9),
  row(394, 34, 230),
  on('vin', 54, 540, 1.1), on('biere', 110, 540, 0.98), on('eau', 164, 540, 1.04), on('limonade', 212, 540, 0.98),
  /* Right */
  on('plat', 322, 206, 0.98), on('steak', 420, 222, 1), on('pizza', 334, 304, 1), on('hamburger', 432, 304, 0.96),
  <It id="menu">{f('M282 330H454V384H282Z', C.sun)}{f('M288 336H448V378H288Z', '#fff8e8')}<text x="368" y="354" fontSize="15" textAnchor="middle" className="mv-paint" fill={INK}>MENU DU JOUR</text><text x="368" y="372" fontSize="14" textAnchor="middle" className="mv-paint" fill={C.coral}>14 €</text></It>,
  row(394, 270, 466),
  on('tarte', 324, 506, 1), on('glace', 432, 512, 1.04),
  <Around from={3}>{line('M34 576H230M270 576H466')}<g className="mv-menu"><text x="132" y="612" fontSize="17" textAnchor="middle" className="mv-paint is-serif" fill={INK} style={{ fill: INK }}>Service compris</text><text x="368" y="612" fontSize="17" textAnchor="middle" className="mv-paint is-serif" fill={INK} style={{ fill: INK }}>Bon appétit !</text></g></Around>,
  <Pigeon x={452} y={98} s={1.1} flip />,
);
