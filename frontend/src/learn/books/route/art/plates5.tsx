// The openings of the chapters 11 to 13: the old town, the coast, the sea at night.
import { CarBack, CarSide } from './car';
import { Glitter, Lighthouse, Sail } from './coast';
import { C } from './ink';
import { Moon, Stars } from './tower';
import { Cloud, Lamp, Pine, Rail, Sun, Tree } from './kit';
import { dashes, spot, strip, type Lay } from './road';
import { Posted } from './signs';
import { Facade, Parked, Statue, Tower } from './town';

/** 11. Ten to seven: the square is gold, and there is one space left. */
export function Square() {
  return (
    <>
      <path d="M0 0H300V420H0Z" fill="#ffd9a0" /><path d="M0 0H300V112H0Z" fill="#f7b98a" /><Sun x={62} y={170} r={[120, 82, 46]} inks={['#ffe2ac', '#ffedc4', '#fff9e6']} /><Cloud x={214} y={124} s={0.6} fill="#ffe9cf" /><Cloud x={270} y={150} s={0.4} fill="#ffe9cf" flip />
      <g stroke="#6b4a3a" strokeWidth="1.400" fill="none" strokeLinecap="round"><path d="M96 126q4 -4 7 0q3 -4 7 0M118 138q3 -3 5 0q2 -3 5 0M84 142q3 -3 5 0q2 -3 5 0" /></g>
      <Tower x={176} y={236} s={0.82} />
      <Facade x={-14} y={252} w={52} h={92} c="#e8b04e" roof="#8f4030" door="#4f7a6a" lit={[1]} /><Facade x={40} y={252} w={46} h={72} c="#f7e3b8" door="#9d3b26" floors={2} shop={C.blue} /><Facade x={88} y={252} w={54} h={104} c="#d98a63" roof="#6f2f22" door="#f4e6c4" floors={3} gable lit={[2]} /><Facade x={194} y={252} w={52} h={84} c="#f4e6c4" roof="#8f4030" door="#4d6480" lit={[0, 3]} shop={C.red} /><Facade x={248} y={252} w={66} h={112} c="#cf7b52" roof="#6f2f22" door="#f4e6c4" floors={3} gable cols={2} />
      <path d="M0 250H300V420H0Z" fill="#e9cf9f" /><path d="M0 250H300V256H0Z" fill="#cfae78" /><path d="M0 262L24 256H60L30 264ZM90 256H140L128 264H70ZM196 256H250L270 262H214Z" fill="#dcbb83" />
      <path d="M150 262L222 300H290L190 262Z" fill="#c79f66" opacity=".6" /><Statue x={160} y={272} s={0.62} /><Tree x={222} y={268} s={0.62} c="#8a9a3c" flip /><Lamp x={30} y={272} s={0.5} />
      <path d="M0 276H300V306H0Z" fill="#b99a70" /><path d="M0 276H300V279H0Z" fill="#f4e6c4" /><path d="M8 279V306H10V279ZM102 279V306H104V279ZM196 279V306H198V279ZM290 279V306H292V279Z" fill="#fff" />
      <path d="M0 306H300V420H0Z" fill="#7d6f66" /><Parked x={54} y={302} s={0.58} c="#4d7f8f" /><Parked x={248} y={302} s={0.58} c="#b8433a" flip />
      <CarSide x={132} y={334} s={0.5} riders={[{ who: 'solange', mood: 'smile' }, { who: 'nils', mood: 'worry' }]} /><path d="M192 322h24v-6l14 10l-14 10v-6h-24Z" fill="#fff" opacity=".7" transform="rotate(-24 204 326)" />
      <Posted id="adjectif" x={262} y={338} s={0.56} h={60} />
    </>
  );
}

/** 12. A quarter past eight: after the last bend, the sea. */
export function Coast() {
  const l: Lay = { x: 196, y: 214, w: 112, h: 206, bend: z => -74 * Math.sin(Math.min(z - 1, 4) * 0.72) };
  return (
    <>
      <path d="M0 0H300V230H0Z" fill="#e2684a" /><path d="M0 96H300V230H0Z" fill="#f08a4c" /><path d="M0 142H300V230H0Z" fill="#f8b35c" /><path d="M0 176H300V230H0Z" fill="#fdd583" />
      <Sun x={92} y={210} r={[78, 52, 32]} inks={['#fbc56d', '#fee09a', '#fff6d9']} /><path d="M176 118H276Q288 118 288 124H190ZM206 134H300V139H196Q196 134 206 134ZM10 120H74V125H0Q0 120 10 120Z" fill="#ffd9a0" opacity=".8" />
      <path d="M0 210H300V420H0Z" fill="#a9485a" /><path d="M0 236H300V420H0Z" fill="#8a3c5c" /><path d="M0 272H300V420H0Z" fill="#6d3358" /><Glitter x={92} y={213} to={330} w={74} />
      <Sail x={46} y={232} s={0.44} c="#ffe9c9" /><Sail x={138} y={224} s={0.28} c="#ffe9c9" flip />
      <path d="M300 170Q262 172 246 190T206 204Q190 208 196 214H300Z" fill="#5c3a52" /><Lighthouse x={214} y={204} s={0.44} />
      <path d="M300 196Q250 206 222 224T168 262Q150 292 128 300T96 420H300Z" fill="#4c5a3e" /><path d="M168 262Q150 292 128 300T96 420H70Q84 322 118 298Q148 282 156 262T196 226Q178 240 168 262Z" fill="#8c5a4a" /><path d="M300 212Q262 220 244 236T214 284L300 330Z" fill="#5f7046" />
      <path d={strip(l, -1.12, 1.12, 1, 5.4)} fill="#c79a78" /><path d={strip(l, -1, 1, 1, 5.4)} fill="#4a3b48" /><path d={dashes(l, 0, { from: 1, to: 4.6, gap: 0.42, len: 0.22, half: 0.026 })} fill="#ffe9c9" />
      <Rail l={l} u={-1.08} from={1.02} to={5} c="#f3d9b8" h={34} />
      <CarBack x={spot(l, 1.9, 0.44)[0]} y={spot(l, 1.9, 0.44)[1]} s={0.44} lit /><Pine x={284} y={300} s={1} c="#33432f" flip /><Pine x={262} y={248} s={0.5} c="#33432f" />
      <Posted id="rapporter" x={262} y={340} s={0.6} h={64} />
    </>
  );
}

/** 13. Half past nine: the end of the road, and the lamp. */
export function Night() {
  const l: Lay = { x: 168, y: 246, w: 120, h: 174, bend: z => 26 * Math.sin((z - 1) * 0.9) };
  return (
    <>
      <path d="M0 0H300V420H0Z" fill={C.night} /><path d="M0 120H300V250H0Z" fill="#17305a" /><path d="M0 186H300V250H0Z" fill="#234578" /><path d="M0 222H300V250H0Z" fill="#3a5f93" />
      <Stars r={1.3} list={[[24, 92], [58, 128], [92, 96], [40, 166], [118, 140], [262, 96], [284, 142], [236, 128], [20, 206], [100, 188], [270, 190]]} /><Moon x={66} y={128} s={1.2} />
      <path d="M0 238H300V420H0Z" fill="#0c3a55" /><path d="M0 268H300V420H0Z" fill="#0a2f47" /><Glitter x={66} y={242} to={330} w={52} c="#8fb6c9" /><Sail x={30} y={250} s={0.36} c="#c9d6df" />
      <path d="M92 420Q100 300 132 262T190 238T268 256L300 270V420Z" fill="#1d2c30" /><path d="M92 420Q100 300 132 262T150 250Q128 300 126 420Z" fill="#2c4048" />
      <path d="M96 258h30v-14l-15 -10l-15 10Z" fill="#dfe6ea" transform="translate(82 -4)" /><path d="M176 236L193 224L210 236Z" fill={C.brick} /><path d="M186 242h6v12h-6ZM196 242h6v6h-6Z" fill="#ffe08a" />
      <path d={strip(l, -1.1, 1.1, 1, 6)} fill="#56636a" /><path d={strip(l, -1, 1, 1, 6)} fill={C.tar0} /><path d={dashes(l, 0, { from: 1.02, to: 4.8, gap: 0.42, len: 0.22, half: 0.026 })} fill="#fff" />
      <Lighthouse x={168} y={252} s={1.36} on beam={170} />
      <CarBack x={spot(l, 1.75, 0.3)[0]} y={spot(l, 1.75, 0.3)[1]} s={0.44} lit /><Pine x={276} y={330} s={1} c="#0c1c22" flip />
      <Posted id="examen" x={250} y={340} s={0.6} h={64} />
    </>
  );
}
