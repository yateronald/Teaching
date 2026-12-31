// Chapter 12: one s too few. The cousin on the cushion, the dessert in the desert, the fish in the poison.
import { Fish } from '../beasts';
import { Cake, Cushion, Horse, Palm, Skull } from '../cards/c12';
import { A, C, F, L, Rays, Tube, X } from '../ink';
import { Person } from '../people';
import { Worm } from '../worm';

export const SPOTS12: Record<string, [number, number, number, number]> = { a: [-10, 30, 180, 72], b: [128, 206, 78, 96], c: [44, 128, 74, 92], d: [28, 234, 108, 36], e: [216, 168, 74, 46], f: [210, 214, 86, 48] };
export function S12() {
  return (
    <>
      <F d="M-200 -200H520V130H-200Z" f="yl" /><C x={232} y={26} r={24} f="r" /><Rays x={232} y={26} r1={29} r2={39} n={18} l="r" w={1.8} />
      <L w={1.6} d="M126 22Q132 16 138 22Q144 16 150 22M152 36Q156 31 161 36Q166 31 170 36" />
      <X d="M-200 92Q-90 46 20 84Q90 44 170 80Q250 52 340 84T520 70V200H-200Z" f="y" /><F d="M20 84Q90 44 170 80Q130 96 118 140H60Q80 98 20 84ZM340 84Q300 90 270 130H200Q230 80 262 70Z" p="h" />
      <A x={22} y={104} s={0.86}><Palm /></A><A x={2} y={106} s={0.62} flip><Palm /></A><X d="M-14 106Q12 98 44 106Q26 114 -14 106Z" f="b" w={1} />
      <X d="M-200 132Q-60 96 100 128T520 110V520H-200Z" f="y" /><F d="M-200 180Q0 150 160 178T520 160V520H-200Z" p="wv" /><F d="M190 132Q240 124 300 134V200Q240 160 190 132Z" p="hh" />
      {/* The long-haired horse */}
      <A x={160} y={176} s={1.06}><Horse f="w" mane="o" /></A><X d="M197 98L205 90L207 100ZM197 98L188 92L192 103Z" f="r" w={1} /><F d="M124 178Q160 184 196 178Q170 172 124 178Z" p="hh" />
      {/* The cousin on the cushion */}
      <F d="M20 262Q80 280 150 260Q90 252 20 262Z" p="hh" /><A x={82} y={260} s={1.22}><Cushion /></A>
      <Tube d="M70 226Q34 226 42 240Q56 246 84 238" w={13} f="b" /><Tube d="M94 226Q130 226 122 240Q108 246 80 238" w={13} f="b" />
      <X d="M60 230Q56 188 82 188T104 230Q82 238 60 230Z" f="g" p="sz" /><A x={82} y={166} s={0.92}><Person head face={{ skin: 's2', hair: 'od', do: 'side', eyes: 'wide', mouth: 'grin', glasses: 'round', cheek: true, brow: 'up' }} top={{ f: 'g' }} /></A>
      <Tube d="M62 200Q44 210 52 224" w={9} f="g" /><C x={54} y={226} r={5} f="s2" /><Tube d="M102 200Q120 206 121 217" w={9} f="g" /><L w={2.4} l="sd" d="M118 226L134 208" /><A x={138} y={203.6} r={44}><C ry={6.4} r={4.2} f="s" w={1} /></A><C x={121} y={222} r={5} f="s2" />
      {/* The dessert */}
      <X d="M146 292H186V298H146ZM162 272H170V292H162Z" f="od" /><X d="M132 266H200V273H132Z" f="o" /><A x={166} y={264} s={0.86}><Cake /></A>
      {/* The fish in the poison */}
      <F d="M210 262Q250 274 300 262Q260 254 210 262Z" p="hh" /><X d="M240 112H264V146Q294 156 294 184V252Q294 262 284 262H220Q210 262 210 252V184Q210 156 240 146Z" f="vl" /><X d="M212 172Q232 164 252 172T292 172V252Q292 260 284 260H220Q212 260 212 252Z" f="v" w={1} /><X d="M237 104H267V118H237Z" f="od" />
      <A x={250} y={196} s={1.5}><Fish f="o" p="sc" /></A><C x={226} y={180} r={2.6} f="w" w={0.9} /><C x={222} y={170} r={1.8} f="w" w={0.9} /><X d="M222 218H282V254H222Z" f="yl" /><A x={252} y={238} s={1.18}><Skull /></A><F d="M280 162Q294 168 294 184V252Q294 262 284 262H276Z" p="h" />
      <A x={14} y={0}><X d="M4 214V190Q4 184 9 184T14 190V214ZM4 204H-2Q-6 204 -6 198V194H-2V198Q-2 200 4 200Z" f="g" p="n" /></A>
      <A x={30} y={314} s={0.92}><Worm /></A>
    </>
  );
}
