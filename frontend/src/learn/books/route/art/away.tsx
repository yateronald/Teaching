// What several chapters draw again under another sky: the counter of a café, and Clémentine
// driving away.
import type { ReactNode } from 'react';
import { CarBack } from './car';
import { C, dark, lit } from './ink';
import { Person, type Mood, type Who } from './people';
import { dashes, spot, strip, type Lay } from './road';

/** The end of a chapter, 300 by 150: the car leaves, on a road that turns. */
export function Away({ sky, land, turn = 26, sun, night, children, near }: { sky: string; land: string; turn?: number; sun?: ReactNode; night?: boolean; /** Far away, behind the road. */ children?: ReactNode; /** Beside the road, in front. */ near?: ReactNode }) {
  const l: Lay = { x: 150, y: 66, w: 92, h: 84, bend: z => turn * Math.max(0, z - 1) ** 1.5 }, [x, y, s] = spot(l, 1.55, 0.46);
  return (
    <>
      <path d="M0 0H300V150H0Z" fill={sky} />{sun}{children}<path d="M0 68H300V150H0Z" fill={land} />
      <path d={strip(l, -1.12, 1.12, 0.9, 12)} fill={dark(land, 0.12)} /><path d={strip(l, -1, 1, 0.9, 12)} fill={night ? C.tar0 : C.tar} /><path d={dashes(l, 0, { from: 0.9, to: 10, gap: 0.42, len: 0.22, half: 0.03 })} fill="#fff" /><path d={strip(l, -0.92, -0.87, 0.9, 12) + strip(l, 0.87, 0.92, 0.9, 12)} fill="#fff" />
      {near}<CarBack x={x} y={y} s={s * 0.66} lit={night} />
    </>
  );
}

/** At the counter, 300 by 105: the awning, the coffee machine, Mado, and whoever has sat down. */
export function Counter({ wall = '#f0c65a', cloth = C.red, who, mood = 'talk', left = 'smile', board, children, flip }: { wall?: string; cloth?: string; who: [Who, Who]; mood?: Mood; left?: Mood; /** What is chalked on the board. */ board: [string, string]; children?: ReactNode; flip?: boolean }) {
  return (
    <>
      <path d="M0 0H300V105H0Z" fill={wall} />
      <g transform="translate(0 7)"><path d="M190 22H236V25H190ZM190 46H236V49H190Z" fill={C.wood} /><g fill={dark(wall, 0.38)}><path d="M193 22V12Q193 9 195 8V4H199V8Q201 9 201 12V22ZM205 22V10Q205 7 207 6V3H211V6Q213 7 213 10V22ZM225 22V14Q225 10 227 9V5H231V9Q233 10 233 14V22Z" /></g><path d="M192 38H200V46H192ZM203 38H211V46H203ZM214 38H222V46H214ZM225 36H234V46H225Z" fill={C.bone} /></g>
      <g transform="translate(24 20)"><path d="M0 0H64V42H0Z" fill={C.wood} /><path d="M3 3H61V39H3Z" fill="#22312c" /><text x="32" y="17" textAnchor="middle" fontSize="8.500" className="cg-sign-t" fill="#fff">{board[0]}</text><text x="32" y="30" textAnchor="middle" fontSize="8.500" className="cg-sign-t" fill={C.yellow}>{board[1]}</text></g>
      {children}
      <Person who="mado" x={264} y={166} s={0.74} mood="smile" left={[-28, 40]} right={[20, -10]} legs="none" />
      <Person who={who[0]} x={flip ? 164 : 112} y={168} s={0.72} mood={mood} left={[-30, 60]} right={[34, 118]} legs="none" /><Person who={who[1]} x={flip ? 112 : 164} y={168} s={0.72} mood={left} left={[-24, 58]} right={[20, -30]} legs="none" />
      <path d="M0 80H300V87H0Z" fill={lit(C.wood, 0.3)} /><path d="M0 87H300V105H0Z" fill={C.wood} /><path d="M0 87H300V89.500H0Z" fill={dark(C.wood)} />
      <g>{[140, 188].map(x => <g key={x} transform={`translate(${x} 80)`}><path d="M-8 0Q-8 1.500 -6 1.500H6Q8 1.500 8 0Z" fill={C.kerb} /><path d="M-5 -8H5V-4Q5 0 1 0H-1Q-5 0 -5 -4Z" fill="#fff" /><path d="M5 -7H8.500V-2H4.500" fill="none" stroke="#fff" strokeWidth="1.500" /><path d="M-4 -8H4V-6.500H-4Z" fill={C.wood} /></g>)}</g>
      <path d="M0 0H300V6H0Z" fill={dark(cloth, 0.3)} />{Array.from({ length: 15 }, (_, i) => <path key={i} d={`M${i * 20} 0H${i * 20 + 20}V9A10 7 0 0 1 ${i * 20} 9Z`} fill={i % 2 ? '#fff' : cloth} />)}
    </>
  );
}
