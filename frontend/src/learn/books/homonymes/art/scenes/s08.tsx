// Chapter 8: playtime. The count counts, the aunt camps, the redhead runs.
import { A, C, F, L, Rays, Tube, Ty, X } from '../ink';
import { AUNT, COUNT, REDHEAD, Tent, Wheel } from '../cards/c08';
import { Cloud } from '../kit';
import { Person } from '../people';
import { Worm } from '../worm';

export const SPOTS08: Record<string, [number, number, number, number]> = { a: [112, 126, 78, 120], b: [96, 248, 104, 46], c: [2, 158, 90, 88], d: [214, 146, 60, 60], e: [246, 226, 54, 62], f: [272, 104, 22, 110] };
export function S08() {
  const win = (x: number) => <g key={x}><X d={`M${x} 74H${x + 30}V108H${x}Z`} f="bl" /><L d={`M${x + 15} 74V108M${x} 91H${x + 30}`} w={1.8} /><X d={`M${x - 4} 108H${x + 34}V113H${x - 4}Z`} f="w" /></g>;
  return (
    <>
      <F d="M-200 -200H520V160H-200Z" f="bl" /><Cloud x={40} y={18} s={0.9} /><Cloud x={262} y={10} s={0.8} /><Cloud x={-80} y={30} s={1.2} />
      {/* The school */}
      <X d="M-200 54H520V176H-200Z" f="yl" p="br" /><X d="M-200 44H520V56H-200Z" f="r" /><X d="M112 54L150 14L188 54Z" f="w" /><X d="M104 56L150 6L196 56L188 56L150 17L112 56Z" f="r" /><C x={150} y={41} r={10} f="w" /><L w={1.8} d="M150 41V35M150 41L154 43" />
      {[-140, -84, -28, 14, 64, 206, 256, 312, 368, 424].map(win)}
      <X d="M118 62H182V78H118Z" f="b" /><Ty x={150} y={75} s={14} f="w">École</Ty><X d="M126 84H174V176H126Z" f="g" /><L w={2} d="M150 84V176M132 92H144V120H132ZM156 92H168V120H156Z" />
      {/* The yard */}
      <F d="M-200 172H520V520H-200Z" f="s" p="dw" /><L w={1.6} d="M-200 172H520" />
      <L w={2.6} l="w" d="M112 292L122 256H146L148 292ZM154 292L152 256H178L190 292ZM119 268H147M153 268H182M115 280H147M154 280H186" /><Ty x={131} y={280} s={11} f="w" sans>1</Ty><Ty x={168} y={280} s={11} f="w" sans>2</Ty>
      {/* The metre, against the wall */}
      <X d="M276 106H290V212H276Z" f="y" /><L w={1.1} d={Array.from({ length: 13 }, (_, i) => `M276 ${114 + i * 7.6}H${i % 5 === 4 ? 285 : 281}`).join('')} />
      {/* The tent, and the aunt */}
      <F d="M0 250Q50 260 104 248Q80 242 40 242Z" p="hh" /><A x={46} y={246} s={1.42}><Tent f="r"><svg x="-22" y="-40" width="44" height="40" viewBox="-22 -40 44 40"><A x={0} y={-12} s={0.62}><Person {...AUNT} /></A></svg></Tent></A>
      {/* The count */}
      <F d="M96 256Q150 266 212 252Q180 246 130 248Z" p="hh" />
      <X d="M112 246Q102 190 126 168H176Q200 190 190 246Q170 236 150 246Q130 236 112 246Z" f="k" /><F d="M176 168Q200 190 190 246Q182 241 174 240Q184 200 176 168Z" p="hw" />
      <X d="M134 176H168L170 240H156L152 210L148 240H132Z" f="v" /><X d="M126 252Q126 244 138 244H147V252ZM176 252Q176 244 164 244H155V252Z" f="k" /><X d="M118 168Q150 190 184 168L176 158H126Z" f="r" />
      <A x={151} y={138} s={1.08}><Person {...COUNT} /></A>
      <Tube d="M122 176Q104 190 118 204" w={13} f="k" /><C x={122} y={206} r={6} f="s1" /><Tube d="M182 174Q202 178 200 156" w={13} f="k" /><C x={200} y={151} r={6} f="s1" /><Tube d="M198 148L196 137M202 147L203 136" w={4.4} f="s1" /><Rays x={201} y={138} r1={9} r2={15} n={5} from={-70} to={70} />
      <X d="M108 196H144V222H108Z" f="o" /><X d="M112 200H140V218H112Z" f="w" /><L w={1.2} d="M112 205H140M112 212H140" />{[116, 121, 134].map(x => <C key={x} x={x} y={205} r={2.4} f="r" w={0.8} />)}{[118, 130, 135].map(x => <C key={x} x={x} y={212} r={2.4} f="b" w={0.8} />)}
      {/* The redhead and his wheel */}
      <F d="M206 280Q250 292 300 282Q270 274 230 274Z" p="hh" />
      <Tube d="M238 236L224 254L210 246M250 236L262 256L256 276" w={9} f="b" /><X d="M202 238L212 242L206 254Q200 250 202 238ZM248 274H262Q268 276 266 282H248Z" f="r" />
      <X d="M222 214H267L262 246H248L245 234L241 246H226Z" f="bd" /><A x={244} y={176} s={0.94}><Person {...REDHEAD} /></A><Tube d="M264 206Q276 214 280 224" w={9} f="g" /><C x={281} y={227} r={4.6} f="s1" /><L w={3.2} l="od" d="M280 224L286 244" />
      <A x={276} y={262}><Wheel r={23} f="b" /></A><L w={1.8} d="M206 212H218M200 224H214" />
      <A x={78} y={294} s={0.98}><Worm /></A>
    </>
  );
}
