// 7. The beach: a castle is made all day long, and the sea undoes it at night.
import { At, Cat, Cloud, L, O, P, R, Sky, Stars, useNight } from '../kit';
import { Person } from '../people';

const Flag = ({ x, y, r = 0, f = 't' }: { x: number; y: number; r?: number; f?: string }) => <At x={x} y={y} r={r}><L d="M0 0V-24" s="r" w={2} /><P d="M1 -24L17 -18L1 -12Z" f={f} /></At>;

export function Plage() {
  const n = !!useNight(), sand = n ? '#454c86' : '#f3d9a2', wall = n ? '#626bb0' : '#e4bd7a', dark = n ? '#363c70' : '#c99a55', sea = n ? 'b' : '#4f9fe0', foam = n ? '#aeb8e8' : '#fff';
  const tower = (x: number, y: number, w: number, h: number) => <g key={x}><R x={x} y={y - h} w={w} h={h} f={wall} /><P d={`M${x - 3} ${y - h + 6}v-14h${(w + 6) / 5}v5h${(w + 6) / 5}v-5h${(w + 6) / 5}v5h${(w + 6) / 5}v-5h${(w + 6) / 5}v14Z`} f={wall} /><P d={`M${x + w - 6} ${y - h - 8}h9v14h-3V${y}h-6Z`} f="#0000001f" /></g>;
  return (
    <>
      <Stars /><Sky x={40} y={44} r={20} />{!n && <><Cloud x={226} y={50} s={0.8} /><Cloud x={120} y={36} s={0.45} /></>}
      <R x={-160} y={112} w={620} h={70} f={sea} />{[[16, 124], [96, 134], [190, 122], [256, 138], [-60, 130], [330, 126]].map(([x, y]) => <L key={x} d={`M${x} ${y}q7 -5 14 0t14 0`} s="w" w={2} o={0.6} />)}
      {n ? <P d="M22 112L58 112L48 150L30 150Z" f="g" /> : <><P d="M204 110l4 6h26l5 -6Z" f="t" /><L d="M220 110V84" s="d" w={2} /><P d="M222 86V106H238Q234 94 222 86Z" f="w" /></>}
      <P d="M-160 156Q-60 146 40 158T220 156T460 150V600H-160Z" f={sand} />
      {!n && <P d="M-160 150Q-60 140 40 152T220 150T460 144V152Q340 150 220 158T40 160T-160 158Z" f={foam} />}
      {n ? (
        <>
          {/* what is left of it */}
          <P d="M74 262Q86 216 106 210L112 196Q126 184 136 200L150 208Q164 176 184 186Q196 194 198 214Q222 222 230 262Z" f={wall} /><P d="M136 200L150 208Q158 190 166 188Q160 220 170 262H140Z" f={dark} o={0.5} /><P d="M140 262V244Q150 232 160 244V262Z" f="d" />
          <P d="M-160 232Q-90 220 -20 236T80 244Q120 232 160 246T260 240T460 230V600H-160Z" f={sea} /><P d="M-160 230Q-90 218 -20 234T80 242Q120 230 160 244T260 238T460 228V236Q360 240 260 247T160 252Q120 240 80 250T-20 242T-160 238Z" f={foam} />
          <L d="M20 268q9 -6 18 0t18 0M190 276q9 -6 18 0t18 0M96 288q9 -6 18 0t18 0" s={foam} w={2.4} o={0.7} />
          <Flag x={52} y={272} r={62} /><Cat x={170} y={188} s={0.9} side="d" />
          <At x={246} y={284} r={-14}><P d="M-9 -16H9L7 0H-7Z" f="t" /><L d="M-9 -15Q0 -30 9 -15" s="w" w={1.6} /></At>
          <Person who="samir" x={40} y={222} s={0.86} mood="calm" t={1} lh={[-13, -46]} rh={[14, -42]} lf={[-8, 0]} rf={[9, 0]} held={<><P d="M10 -42h12v5h-12ZM12 -35h12v5h-12Z" f="w" /></>} />
        </>
      ) : (
        <>
          <P d="M50 268Q70 244 150 244T250 268Q200 284 150 284T50 268Z" f={dark} o={0.45} />
          {tower(120, 226, 58, 84)}{tower(82, 256, 32, 62)}{tower(186, 256, 32, 62)}<R x={98} y={214} w={104} h={46} f={wall} /><P d="M98 214v-7h13v7h13v-7h13v7h13v-7h13v7h13v-7h13v7h13v-7h10v7Z" f={wall} />
          <P d="M138 260V238Q150 222 162 238V260Z" f="d" /><P d="M142 262h16l5 14h-26Z" f="r" />{[[94, 214], [204, 214], [140, 176], [158, 176], [149, 158]].map(([x, y]) => <P key={`${x}${y}`} d={`M${x - 3.5} ${y}v-8q3.5 -6 7 0v8Z`} f="d" />)}
          <Flag x={149} y={134} /><Flag x={98} y={187} f="y" /><Flag x={202} y={187} f="y" />{[112, 128, 172, 188].map(x => <O key={x} x={x} y={226} r={3} f="w" />)}
          <Person who="kid" x={58} y={282} s={1.02} mood="laugh" t={0.8} lh={[-12, -48]} rh={[17, -64]} held={<At x={17} y={-62}><P d="M-8 0H8L6 14H-6Z" f="y" /></At>} />
          <Person who="aurore" x={252} y={284} s={0.96} flip mood="laugh" t={0.8} lean={8} lh={[-10, -46]} rh={[22, -50]} held={<><L d="M22 -50L34 -10" s="r" w={2.4} /><P d="M30 -14L40 -16Q42 -4 38 2Q32 -2 30 -14Z" f="t" /></>} />
          <At x={20} y={258} r={-8}><P d="M-9 -16H9L7 0H-7Z" f="t" /><L d="M-9 -15Q0 -30 9 -15" s="w" w={1.6} /></At><Cat x={270} y={204} s={0.7} side="w" flip />
          <P d="M226 288l3 -6l3 6l6 1l-5 4l1 6l-5 -3l-5 3l1 -6l-5 -4Z" f="#f1573a" /><P d="M96 292q6 -10 14 0q-7 5 -14 0Z" f="w" />
        </>
      )}
    </>
  );
}
