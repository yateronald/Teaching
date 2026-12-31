// Chapter 3: at the Vernets’, the living room, where an apostrophe changes everything.
import { A, C, F, L, X } from '../ink';
import { Cat, Fish, Parrot } from '../beasts';
import { Floor, Lamp, Wall } from '../kit';
import { Key, Mug, Pot } from '../things';
import { Worm } from '../worm';

export const SPOTS03: Record<string, [number, number, number, number]> = { a: [22, 60, 88, 164], b: [168, 122, 96, 60], c: [240, 206, 40, 66], d: [136, 26, 54, 88], e: [114, 146, 68, 52], f: [84, 252, 66, 44] };
export function S03() {
  return (
    <>
      <Wall f="rl" /><F d="M-200 -200H520V210H-200Z" p="sz" /><Floor y={210} f="yl" p="hz" /><A x={118} y={-20}><Lamp f="g" /></A>
      {/* The mirror */}
      <X d="M20 210V84Q20 48 66 48T112 84V210Z" f="y" /><X d="M28 206V86Q28 56 66 56T104 86V206Z" f="bl" /><F d="M28 206V86Q28 56 66 56T104 86V206Z" p="hw" />
      <svg x="28" y="56" width="76" height="150" viewBox="28 56 76 150"><A x={72} y={196} s={1.72} flip><Worm tail={false} /></A></svg><L l="w" w={3} d="M36 118L52 74M38 134L46 112" />
      <F d="M10 272Q60 284 130 270Q100 262 40 262Z" p="hh" />
      {/* The perch */}
      <L w={3} l="od" d="M160 -200V84" /><A x={160} y={88}><Parrot /></A>
      {/* The sideboard and the fish bowl */}
      <A x={-16}>
      <X d="M176 184H300V246H176Z" f="o" p="hz" /><X d="M170 178H306V186H170Z" f="o" /><X d="M184 194H234V238H184ZM242 194H292V238H242Z" f="o" /><C x={228} y={216} r={2.4} f="y" /><C x={248} y={216} r={2.4} f="y" />
      <X d="M204 178Q184 172 186 150Q188 130 206 126H258Q276 130 278 150Q280 172 260 178Z" f="w" /><F d="M187.6 142Q210 138 232 142T276.4 142Q283 170 260 176.8H204Q181 170 187.6 142Z" f="bl" /><F d="M202 172Q230 164 262 172L260 176.8H204Z" f="y" p="dk" /><A x={214} y={154} s={0.66}><Fish f="r" /></A><A x={248} y={150} s={0.6} flip><Fish f="y" /></A><A x={238} y={164} s={0.6}><Fish f="o" p="sz" /></A><L w={2} l="g" d="M268 174Q262 162 268 150M264 174Q270 164 266 156" /><L l="w" w={2.6} d="M193 150Q194 164 200 168" /><L d="M204 178Q184 172 186 150Q188 130 206 126H258Q276 130 278 150Q280 172 260 178Z" />
      </A>
      {/* The curtain, and somebody behind it */}
      <A x={258} y={266} s={1.3}><Cat f="k" /></A>
      <X d="M246 -40H420V270Q400 262 380 270T340 270T300 268T264 270Q262 200 272 120T256 -40Z" f="b" p="hv" /><L w={1.4} d="M286 -40Q292 100 284 268M318 -40Q312 100 320 268" /><X d="M250 -44H420V-32H240Z" f="o" />
      <A x={258} y={266} s={1.3}><X d="M-10 -28L-10.4 -41L-4 -36.4H4V-19Q-8 -18 -10 -28Z" f="k" /><C x={-4.4} y={-29} r={2.3} f="y" w={0.8} /><F d="M-4.8 -31H-4V-27H-4.8Z" f="k" /><C x={3} y={-29} r={2.3} f="y" w={0.8} /><F d="M2.6 -31H3.4V-27H2.6Z" f="k" /></A>
      {/* Tea or coffee */}
      <X d="M112 196H184L178 204H118Z" f="w" /><L w={3} l="od" d="M124 204L118 262M172 204L178 262M122 232H174" /><A x={136} y={195} s={0.92}><Pot f="g" p="dw" /></A><A x={168} y={195} s={0.9}><Mug f="r" /></A><L w={1.4} l="w" d="M165 176Q162 170 165 164M171 176Q168 170 171 164" />
      {/* The key under the carpet */}
      <X d="M60 254H190L204 284H46Z" f="v" p="chy" /><X d="M60 254H190L204 284H46Z" f="n" /><L w={1.4} d="M64 258H186M50 280H200" /><X d="M92 284Q108 260 136 284Z" f="vl" /><A x={104} y={284} s={0.9} r={6}><Key /></A>
      <A x={36} y={278} s={1.86} thin={0.68}><Worm tail={false} /></A>
    </>
  );
}
