// 10. Un char: a January morning in Québec. He has to clear the snow off his car. 300 by 250.
import { bars, C, O, P, S, star } from '../kit';
import { Folk } from '../folk';
import { Tag } from '../letters';

const TRACK = 'M34 190H196Q220 190 220 210Q220 230 196 230H34Q10 230 10 210Q10 190 34 190Z';
export const Tank = () => (
  <>
    <S d={TRACK} f="n" sh={3} />{[36, 68, 100, 132, 164, 194].map(x => <g key={x}><O x={x} y={210} r={13.500} f="#5d6b7a" /><O x={x} y={210} r={5} f="l" /></g>)}<path d="M34 192H196Q218 192 218 210Q218 228 196 228H34Q12 228 12 210Q12 192 34 192Z" fill="none" stroke="#5d6b7a" strokeWidth="3" strokeDasharray="6 5" />
    <S d="M22 190L36 160H196L212 190Z" f="h" sh={0} /><P d="M118 160H196L212 190H118Z" f="r" /><S d="M70 160L78 124H158L168 160Z" f="h" sh={2} /><P d="M118 124H158L168 160H118Z" f="r" /><S d="M160 134H204V145H160Z" f="r" sh={2} /><S d="M200 130H213V149H200Z" f="w" sh={1} /><S d="M96 112H132V124H96Z" f="w" sh={0} />
    <O x={104} y={144} r={9} f="i" /><P d={star(104, 144, 8, 5)} f="l" />{/* A flower instead of a bullet */}<path d="M213 139Q222 138 221 118" fill="none" stroke={C.md} strokeWidth="3" />{[0, 72, 144, 216, 288].map(a => <ellipse key={a} cx={220} cy={100} rx="6" ry="9.500" fill={C.i} transform={`rotate(${a} 220 108)`} />)}<O x={220} y={108} r={5} f="l" />
    <S d="M172 166H206V182H172Z" f="i" sh={0} /><Tag t="QC 2026" x={189} y={170.500} h={7} f={C.y} />
  </>
);
export const Char = () => (
  <>
    <P d="M-10 -160H310V262H-10Z" f="#4f86cf" /><P d={bars(-10, -160, 320, 440, 40, 20)} f="#5a90d6" />
    {/* A small house, and its stairs outside */}
    <S d="M150 60H290V200H150Z" f="w" sh={0} /><P d={Array.from({ length: 8 }, (_, i) => `M150 ${72 + i * 17}H290V${73.500 + i * 17}H150Z`).join('')} f="#5e0f38" /><S d="M140 62L220 14L300 62Z" f="#fff" sh={0} /><P d="M220 14L300 62H220Z" f="#c8d8f2" /><P d="M176 84H206V118H176ZM234 84H264V118H234Z" f="l" /><P d="M190 84H192V118H190ZM248 84H250V118H248Z" f="w" /><P d="M172 116H210V122H172ZM230 116H268V122H230Z" f="#fff" />
    <P d="M-10 214Q60 196 140 206T310 202V262H-10Z" f="#fff" /><P d="M-10 236Q90 222 180 232T310 228V262H-10Z" f="#c8d8f2" />
    <g transform="translate(4 14)"><Tank /><P d="M66 128Q72 104 96 108Q118 98 140 108Q164 104 170 126Q160 120 150 128Q138 120 126 128Q112 120 98 128Q84 120 66 128ZM30 166Q38 152 58 156L70 160H36ZM168 134Q180 125 200 130V134Z" f="#fff" /></g>
    <g transform="translate(266 262) scale(.6)"><Folk skin="c" hair="short" top="m" coat low="y" low2="p" scarf="l" look="smile" l={[[-50, -196], [-34, -160]]} r={[[42, -198], [10, -180]]} lh="hold" rh="hold"><g transform="translate(0 -272)"><S d="M-20 -14Q-22 -42 0 -43Q22 -42 20 -14Z" f="h" sh={1} /><P d="M-22 -20H22V-10H-22Z" f="i" /><O x={0} y={-46} r={7} f="i" sh={1} /></g><P d="M18 -190L24 -186L-62 -104L-68 -110Z" f="d" /><S d="M-60 -118L-46 -104L-80 -66L-102 -88Z" f="l" /><P d="M-106 -92Q-104 -116 -82 -112Q-64 -112 -66 -96L-80 -70Z" f="#fff" /></Folk></g>
    <P d={[[24, 70], [66, 96], [112, 66], [40, 128], [132, 92], [284, 90], [16, 170], [226, 134]].map(([x, y], i) => star(x, y, i % 2 ? 4 : 5.500, 6, 0.3)).join('')} f="#fff" />
  </>
);
