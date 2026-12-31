// The small pictures of chapter 1.
import type { ComponentType } from 'react';
import { F, P, tone } from './people';
import { Counter, FanCards, Lamp, Shelves } from './shop';
import { At, Glass, L, O, Plate, Pot, R, Tin } from './things';

const Comptoir = () => (
  <>
    <R x={-60} y={-10} w={420} h={200} t={3} /><F t={2} d="M-60 -10H120L230 190H-60Z" /><Shelves rows={[30, 72, 114]} /><Lamp x={150} len={4} t={7} />
    <P who="garance" x={58} y={204} s={0.92} mood="cross" pose={{ near: [16, 96], far: [30, 100] }} more={{ top: 8, under: 1, skin: 3 }} />
    <P who="basile" x={136} y={207} s={0.96} mood="smile" pose={{ near: [-8, 10], far: [70, 86] }} inFar={<g transform="rotate(8)"><R x={-1} y={-16} w={15} h={22} t={0} r={1} /><g className="nu-c1"><R x={1} y={-14} w={11} h={13} t={6} /></g></g>} />
    <P who="rosa" x={238} y={206} s={0.94} flip sun={-1} mood="meh" pose={{ near: [-40, 40], far: [30, 70] }} more={{ top: 1, under: 5, hatT: 7, skin: 6 }} />
    <Counter y={116}><At x={186} y={115} s={0.62}><FanCards /></At><At x={24} y={114} s={0.66}><Tin t={6} open /></At><At x={278} y={114} s={0.6}><Tin t={4} /></At></Counter>
  </>
);
/** Three plates, from « edible » to « to die for »: the faces say it all. */
const Assiettes = () => (
  <>
    <R x={-60} y={-10} w={420} h={200} t={3} /><F t={2} d="M-60 -10H60L200 140H-60Z" /><F t={4} d="M-60 62H360V66H-60Z" />{[30, 150, 270].map(x => <Lamp key={x} x={x} len={2} t={6} />)}
    <P who="paul" x={52} y={188} s={0.84} mood="meh" cut="waist" pose={{ near: [24, 96], far: [34, 104] }} more={{ top: 6, skin: 2, ink: 8 }} />
    <P who="awa" x={150} y={188} s={0.84} mood="chew" cut="waist" pose={{ near: [30, 130], far: [34, 100] }} more={{ top: 5, skin: 7 }} inNear={<L d="M0 2L5 -12" t={9} w={2} />} />
    <P who="leo" x={246} y={188} s={0.84} mood="bliss" cut="waist" pose={{ near: [-150, -168], far: [146, 160], lean: -6 }} more={{ top: 8, skin: 3 }} />
    <F t={1} d="M-60 97H360V190H-60Z" /><F t={2} d="M-60 97H360V102H-60Z" />
    <At x={66} y={119} s={1.05}><Plate t={2} food={5} /></At><At x={164} y={119} s={1.05}><Plate t={2} food={6} /></At><At x={250} y={119} s={1.05}><Plate t={2} food={0} /></At>
    <At x={112} y={124} s={0.72}><Glass t={6} /></At><At x={210} y={124} s={0.72}><Glass t={6} /></At>
  </>
);
/** The mouth says « c’est bon »; the thumb says « c’est bien ». */
const Bon = () => (
  <>
    <R x={0} y={0} w={200} h={200} t={2} /><circle cx="100" cy="112" r="78" fill={tone(1)} /><R x={0} y={164} w={200} h={36} t={4} />
    <P who="lou" x={92} y={214} s={1.42} mood="bliss" cut="waist" pose={{ near: [30, 146], far: [30, 100] }} more={{ skin: 6, top: 5 }} inNear={<L d="M0 3L7 -10" t={8} w={2.2} />} />
    <R x={0} y={170} w={200} h={30} t={1} /><At x={130} y={178} s={0.9}><Pot t={6} w={0.9} /></At><F t={3} d="M122 140Q116 130 122 120Q130 108 124 98Q138 112 130 126Q126 134 132 142Z" />
  </>
);
const Bien = () => (
  <>
    <R x={0} y={0} w={200} h={200} t={8} /><F t={7} d="M0 0H200V60L0 150Z" /><R x={24} y={30} w={74} h={92} t={2} /><R x={30} y={36} w={62} h={80} t={0} />
    <F t={5} d="M36 106Q44 70 58 88Q70 50 86 106Z" /><circle cx="72" cy="56" r="8" fill={tone(4)} />
    <P who="diallo" x={140} y={262} s={1.24} flip sun={-1} mood="smile" pose={{ near: [30, 128], far: [40, 100] }} more={{ top: 5, skin: 8, hatT: 3, bow: 1, under: 2 }} inNear={<F t={8} d="M-2 -3Q-4 -12 0 -14Q4 -13 3 -4Z" />} />
    <O x={186} y={202} rx={30} ry={4} t={9} />
  </>
);
export const S1: Record<string, ComponentType> = { 'comptoir-bon': Comptoir, 'b-assiettes': Assiettes, 'd-bon': Bon, 'd-bien': Bien };
