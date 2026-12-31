// Chapter 11: the hens of the convent. The son, the wires, the bone, and the east.
import { A, C, F, L, Rays, Tube, X } from '../ink';
import { Hen, Nest, Vane } from '../cards/c11';
import { Dog } from '../beasts';
import { Cloud, Lighthouse } from '../kit';
import { Person } from '../people';
import { Worm } from '../worm';

export const SPOTS11: Record<string, [number, number, number, number]> = { a: [4, 72, 150, 92], b: [98, 208, 198, 76], c: [206, 104, 60, 100], d: [152, 22, 146, 34], e: [54, 0, 88, 58], f: [6, 222, 74, 52] };
export function S11() {
  return (
    <>
      <F d="M-200 -200H520V190H-200Z" f="bl" /><C x={256} y={88} r={16} f="y" /><Rays x={256} y={88} r1={20} r2={28} n={14} l="yd" /><Cloud x={196} y={78} s={0.7} /><Cloud x={-46} y={40} s={1} /><Cloud x={22} y={26} s={0.66} />
      <F d="M-200 132H520V200H-200Z" f="b" p="wv" /><L d="M-200 132H520" /><A x={182} y={133} s={0.7}><Lighthouse /></A>
      <X d="M-200 150Q-40 138 120 152T520 148V520H-200Z" f="g" p="hw" />
      {/* The wires */}
      <X d="M150 14H155V160H150ZM298 14H303V158H298Z" f="od" /><X d="M140 24H165V28H140ZM288 24H313V28H288Z" f="od" />{[143, 162, 291, 310].map(x => <X key={x} d={`M${x - 2} 18H${x + 2}V24H${x - 2}Z`} f="w" w={1} />)}<L w={1.8} d="M143 20Q216 50 291 20M162 20Q240 48 310 20M143 20Q40 40 -200 10M310 20Q420 48 520 20" />
      {[[204, 35, 'k'], [217, 35, 'b'], [236, 33, 'k']].map(([x, y, f]) => <g key={x}><X d={`M${+x - 6} ${y}Q${+x - 8} ${+y - 12} ${x} ${+y - 13}T${+x + 5} ${+y - 4}L${+x + 11} ${+y + 4}L${x} ${+y}Z`} f={f as string} w={1} /><X d={`M${+x - 6} ${+y - 9}L${+x - 11} ${+y - 8}L${+x - 6} ${+y - 6}Z`} f="y" w={0.9} /></g>)}
      {/* The convent, and the cock that shows the east */}
      <X d="M-200 100H88V172H-200Z" f="yl" p="br" /><X d="M-200 104V74H76L96 104Z" f="r" p="sck" />
      {[-60, -22, 16, 54].map(x => <X key={x} d={`M${x - 11} 172V138Q${x - 11} 124 ${x} 124T${x + 11} 138V172Z`} f="k" />)}<L w={1.6} d="M-200 116H88" />
      <X d="M82 78H130V174H82Z" f="yl" /><F d="M116 78H130V174H116Z" p="h" /><X d="M76 80L106 42L136 80Z" f="b" /><F d="M106 42L136 80H118Z" p="hw" /><X d="M95 90Q95 82 106 82T117 90V110H95Z" f="k" /><X d="M99 105Q100 92 106 92T113 105L116 108H96Z" f="y" /><C x={106} y={109} r={2.6} f="y" /><X d="M95 174V146Q95 134 106 134T117 146V174Z" f="od" /><L w={1.2} d="M106 134V174" />
      <A x={106} y={44} s={0.62}><Vane /></A>
      {/* The son */}
      <F d="M206 206Q240 214 274 204Q250 196 222 198Z" p="hh" /><Tube d="M230 178V198M244 178V198" w={8} f="b" /><X d="M222 196H234V203H218Q218 197 222 196ZM240 196H252Q256 197 256 203H240Z" f="r" />
      <X d="M218 156Q220 144 237 144T256 156L258 184H216Z" f="r" p="ck" /><A x={237} y={127} s={0.78}><Person head face={{ skin: 's2', hair: 'o', do: 'curls', eyes: 'side', mouth: 'smile', cheek: true }} top={{ f: 'r' }} /></A><Tube d="M220 158Q208 168 214 180" w={8} f="r" /><Tube d="M254 158Q268 164 262 178" w={8} f="r" /><C x={261} y={182} r={4.4} f="s2" /><X d="M200 178H224L220 198H204Z" f="yd" p="hh" /><Tube d="M202 180Q212 162 222 180" w={2.6} f="yd" l={0.8} /><C x={208} y={177} r={4.6} ry={5.4} f="w" /><C x={216} y={177} r={4.6} ry={5.4} f="yl" />
      {/* The dog and its bone */}
      <A x={48} y={272} s={1}><Dog f="o" /></A><A x={24} y={246} r={-10} s={0.42}><X d="M-26 -7Q-32 -20 -42 -14Q-48 -6 -40 0Q-48 6 -42 14Q-32 20 -26 7H26Q32 20 42 14Q48 6 40 0Q48 -6 42 -14Q32 -20 26 -7Z" f="w" /></A>
      {/* The hens */}
      <A x={138} y={262} s={0.98}><Hen f="w" /></A><A x={138} y={268}><Nest /></A><A x={206} y={272} s={0.9}><Hen f="o" /></A><A x={206} y={278} s={0.92}><Nest /></A><A x={266} y={258} s={0.94}><Hen f="s" comb="r" /></A><A x={266} y={264} s={0.96}><Nest /></A>
      <L w={1.6} l="gd" d="M20 196L17 188M24 196V186M28 196L31 189M172 232L169 224M176 232V222M180 232L183 225M94 300L91 292M98 300V290M102 300L105 293" />
      <A x={176} y={312} s={0.7}><Worm eyes="wide" mouth="o" /></A>
    </>
  );
}
