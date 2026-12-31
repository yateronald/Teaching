// The animals.
import { Cat, CatHead, Donkey, Flea, Hen, Rabbit, Roach, Rooster, Sheep, WolfHead } from '../animals';
import { At, Bg, Dot, Dots, F, Floor, L, O, Rays, S, T, Under } from '../ink';
import { CAST, Head, Person } from '../people';
import { Bistro, Candle, Case, Chair, Cloud, Fork, Glass, Hanging, Hill, Knife, Pane, Plate, Sofa } from '../things';

const d1 = () => (
  <>
    <Bg f="b" /><At x={150} y={-30}><Hanging h={62} f="a" /></At><Floor f="bl" />
    <Dots d="M100 40L20 205H280L200 40Z" f="p" r={1.5} />
    <Under x={62} y={205} r={34} /><Under x={240} y={205} r={34} />
    <At x={62} y={205}><Chair f="a" h={42} /></At>
    <Person who="lea" x={64} y={162} lf={[24, 43, -1]} rf={[34, 43, -1]} rh={[31, -52, -1]} lh={[36, -26, -1]} mood="sulk" t={0.9} tilt={8} wears={{ top: 'p' }} />
    <At x={150} y={205}><Bistro w={52} h={70} cloth={30} f="p" /></At>
    <At x={242} y={205} flip><Chair f="a" h={42} /></At>
    <At x={238} y={161} flip s={1.08}><Rabbit mood="sly" bow="a" /></At>
    <At x={150} y={135}><Candle /></At><At x={124} y={134} s={0.9}><Glass full={false} /></At><At x={178} y={134} s={0.9}><Glass full={false} /></At>
  </>
);
const d2 = () => (
  <>
    <Bg f="a" />
    <S d="M60 330Q58 250 104 238H196Q242 250 240 330Z" f="b" /><S d="M118 205H182V252Q150 272 118 252Z" f="s1" />
    <S d="M44 96Q30 -46 150 -46Q270 -46 256 96Z" f="k" o={0} />
    <O x={46} y={106} r={15} ry={21} f="s1" o={0} /><O x={254} y={106} r={15} ry={21} f="s1" o={0} />
    <S d="M48 88C46 10 90 -22 150 -22C210 -22 254 10 252 88C250 176 206 226 150 226C94 226 50 176 48 88Z" f="s1" />
    <S d="M44 80Q40 -34 150 -34Q260 -34 256 80Q240 26 206 8Q130 34 66 14Q48 46 44 80Z" f="k" o={0} />
    <F d="M66 104a17 12 0 1 0 34 0a17 12 0 1 0 -34 0ZM200 104a17 12 0 1 0 34 0a17 12 0 1 0 -34 0Z" f="c" />
    {[112, 188].map(x => <g key={x}><O x={x} y={66} r={17} /><Dot x={x + (x < 150 ? 5 : -5)} y={74} r={6.5} /></g>)}<L d="M90 40Q110 26 128 36M172 36Q190 26 210 40" w={4} />
    <S d="M140 72Q128 100 138 104Q150 110 162 104Q172 100 160 72" f="s1" />
    <S d="M92 128Q150 104 208 128Q222 206 150 214Q78 206 92 128Z" f="k" o={0} />
    <path d="M100 126Q150 107 200 126L196 137Q150 120 104 137Z" fill="var(--xp)" /><S d="M100 190Q120 172 150 176Q180 172 200 190Q184 213 150 213.5Q116 213 100 190Z" f="c" o={0} w={2.4} />
    <At x={150} y={172} s={1.2}><CatHead f="b" mood="sly" t={0} /></At><S d="M122 199q-1 -14 8 -14q9 0 9 14ZM161 199q0 -14 9 -14q9 0 8 14Z" f="b" /><L d="M130 199v-6M170 199v-6" w={2} />
    <L d="M238 176q12 4 12 16M250 164q20 6 20 28M62 176q-12 4 -12 16M50 164q-20 6 -20 28" w={3.4} l="p" />
  </>
);
const d3 = () => (
  <>
    <Bg f="bl" /><Floor f="p" /><At x={34} y={24}><Pane w={44} h={56} sky="b" /></At>
    <Dots d="M196 44L130 150H262L226 44Z" f="b" r={1.6} /><L d="M212 -200V8L196 26" w={5} /><S d="M170 34L214 16L226 40L184 56Z" f="a" />
    <Under x={180} y={205} r={70} />
    <L d="M170 178V200M140 204H204" w={8} /><S d="M118 176L222 176Q232 176 230 166L108 158Q104 176 118 176Z" f="a" /><S d="M226 176Q248 150 252 106Q250 96 240 98Q234 140 212 166Z" f="a" /><S d="M108 158L92 196H104L122 166Z" f="a" />
    <At x={176} y={172} flip s={1.02}><Hen teeth open /></At><S d="M124 118Q140 130 160 124L164 146Q140 154 122 140Z" f="p" /><L d="M130 126l-3 12" w={2} />
    <Person who="omar" x={62} y={139} rh={[53, -54, -1]} lh={[36, -20, -1]} mood="oh" t={0.9} lean={6} wears={{ top: 'p', wear: 'coat' }}
      hold={<g transform="translate(53 -54)"><L d="M-2 4L20 -14" w={3} /><O x={24} y={-17} r={6} f="p" w={2.4} /></g>} hat={<><L d="M-21 -13H21" w={3} /><O x={4} y={-20} r={7.5} f="b" /></>} />
  </>
);
const d4 = () => (
  <>
    <Bg f="al" /><At x={206} y={18}><Pane w={66} h={76} sky="g"><L d="M10 6l-5 14M28 4l-5 14M46 8l-5 14M60 20l-4 12M16 34l-5 14M34 40l-5 14M52 44l-5 14M12 58l-4 12M42 62l-3 9" w={2.2} l="k" /></Pane></At>
    <Floor f="p" /><Under x={132} y={205} r={104} /><At x={132} y={205} s={1.18}><Sofa w={78} f="a" /></At>
    <Person who="ines" x={94} y={156} lf={[20, 47, -1]} rf={[30, 47, -1]} lh={[4, -4, 1]} rh={[58, -34, -1]} mood="sad" t={0.8} tilt={10} back="r" />
    <At x={168} y={158} r={-62} s={1.24}><Roach f="m" /></At>
    <T d="M144 122Q168 112 184 124" w={14} f="b" /><O x={186} y={126} r={6.5} f="s2" o={0} w={2.6} />
    <S d="M34 205Q22 205 24 196Q30 192 34 186Q42 190 44 198Q44 205 34 205ZM50 205q-6 -2 -4 -8q6 -4 10 0q2 6 -6 8Z" f="p" /><L d="M31 197l5 -3M50 200l3 -1" w={2} />
  </>
);
const d5 = () => (
  <>
    <Bg f="b" /><Dots d="M-300 -200H600V60Q150 110 -300 60Z" f="a" r={1.2} g={6} />
    <Person who="marc" x={146} y={170} bust s={1.2} head={<At s={1.06}><WolfHead open /></At>} lh={[-46, -14, 1]} rh={[50, -14, -1]} wears={{ s: 's3' }}
      chest={<S d="M-14 -56Q0 -48 14 -56L20 -14Q0 -6 -20 -14Z" f="p" />}
      holdL={<At x={-46} y={0} s={0.98}><Fork /></At>} hold={<At x={50} y={0} s={0.98}><Knife /></At>} />
    <S d="M-900 168H1200V1200H-900Z" f="p" /><Dots d="M-300 214H600V500H-300Z" f="b" r={1.4} />
    <At x={150} y={186} s={1.5}><Plate r={54}><S d="M-34 -8Q-36 -34 -4 -36Q30 -36 34 -14Q32 -4 20 -4H-24Q-34 -4 -34 -8Z" f="m" /><S d="M18 -20Q38 -40 48 -32Q54 -22 30 -10Z" f="m" /><O x={52} y={-33} r={4} w={2.4} /><L d="M-22 -26q6 -5 12 -3M-4 -24q6 -4 10 -1M-16 -14q6 -4 12 -1" w={2} /></Plate></At>
    <At x={48} y={196} s={1.1}><Glass f="a" /></At><At x={262} y={198}><S d="M-26 0Q-30 -16 -12 -18Q14 -20 24 -8Q28 0 18 0Z" f="m" /><L d="M-14 -14l5 6M-2 -16l5 6M10 -14l4 5" w={2.2} /></At>
  </>
);
const d6 = () => (
  <>
    <Bg f="al" /><Floor f="p" /><Under x={76} y={205} r={44} /><Under x={228} y={205} r={48} />
    <Person who="tom" x={70} y={158} lean={20} lf={[-28, 44, 1]} rf={[26, 46, -1]} lh={[-34, -40, 1]} rh={[56, -20, -1]} toe={[24, 0]} mood="oh" t={1} up={1} wears={{ top: 'b', bot: 'a' }} />
    <T d="M110 86Q142 78 148 108Q152 140 172 146Q186 149 197 142" w={15} f="c" l={3} /><L d="M112 87Q140 82 145 106Q150 134 170 141" w={1.8} />
    <At x={232} y={205} s={1.45}><g transform="scale(-1 1)"><Cat f="a" mood="smile" t={0.5} /></g></At>
    <T d="M214 160Q200 158 197 143" w={13} f="a" />
    <Rays x={232} y={104} r1={52} r2={64} n={5} from={-50} to={50} />
  </>
);
const d7 = () => (
  <>
    <Bg f="bl" /><At x={232} y={52}><Cloud /></At><At x={150} y={34} s={0.6}><Cloud /></At>
    <Hill x={236} w={420} h={78} f="b" /><Floor f="b" line={false} /><L d="M-900 205H1200" />
    <L d="M-10 226Q60 214 118 220T230 206" w={3} dash="2 9" l="k" />
    <At x={214} y={140} s={0.72} thin={1.1}><Sheep face="k" t={-1} /></At><At x={272} y={146} s={0.72} thin={1.1}><Sheep face="k" t={-1} /></At>
    <At x={196} y={196} s={1.02}><Sheep t={-1} /></At><At x={266} y={208} s={1.08}><Sheep t={-1} /></At>
    <Person who="marc" x={74} y={146} lean={8} lf={[-26, 55, 1]} rf={[26, 58, -1]} toe={[16, 0]} lh={[-26, 8, 1]} rh={[50, -46, -1]} rg="open" mood="smile" t={1} holdL={<At x={-28} y={56} s={0.9}><Case f="a" /></At>} />
  </>
);
const d8 = () => (
  <>
    <Bg f="b" />
    <At x={128} y={150} s={3.1}><Head look={{ ...CAST.tom }} mood="worry" t={-0.7} up={1} /></At>
    <S d="M60 214Q128 252 196 214L260 330H-4Z" f="a" />
    <At x={232} y={128} s={1}><S d="M300 -44H64L70 6H300Z" f="k" o={0} /><S d="M70 -40Q46 -44 26 -30L-2 -18Q-12 -12 -8 -5Q-2 0 8 -5L20 -10Q6 2 0 12Q-4 22 5 24Q12 24 18 16Q32 4 44 4L72 2Z" f="s4" /><L d="M20 -10Q28 -15 36 -15M26 8L34 1" w={2.4} /></At>
    <At x={214} y={140} s={0.9} r={-14} flip><Flea f="a" /></At>
    <L d="M206 82q-10 -14 -2 -26M222 80q-6 -20 8 -34M190 92q-14 -8 -14 -22" w={3} />
  </>
);
const d9 = () => (
  <>
    <Bg f="al" /><At x={42} y={46} s={0.8}><Cloud /></At><At x={262} y={66} s={0.7}><Cloud /></At><Floor f="b" /><Under x={146} y={205} r={84} />
    <g transform="translate(0 32)">
      <S d="M92 70Q66 72 72 124Q82 116 86 124Q90 98 100 86Z" f="k" o={0} />
      <T d="M108 100V166M124 100V166M168 98V166M184 98V166" w={13} f="p" /><F d="M101 158h14v15h-14ZM117 158h14v15h-14ZM161 158h14v15h-14ZM177 158h14v15h-14Z" />
      <S d="M90 84Q90 62 114 62H156Q166 34 178 20L204 38Q194 60 196 88Q192 114 166 112H116Q92 110 90 84Z" f="p" /><S d="M154 64Q160 30 180 8Q172 4 164 10Q146 30 144 62Z" f="k" o={0} />
      <S d="M176 18Q174 2 180 0Q186 4 188 16Z" f="p" /><S d="M172 20Q182 10 198 18Q210 28 222 48Q228 62 218 66Q208 68 198 54Q186 46 176 38Z" f="p" /><Dot x={193} y={30} r={3} /><Dot x={218} y={56} r={1.8} /><L d="M210 60q4 3 7 0" w={2} />
      <S d="M112 60H148L144 84H114Z" f="a" />
    </g>
    <Person who="mamie" x={128} y={92} s={0.74} lf={[-10, 40, 1]} rf={[24, 40, -1]} rh={[46, -70, -1]} rg="point" lh={[42, -22, -1]} mood="shout" t={0.9} wears={{ wear: undefined, top: 'a', bot: 'k', hc: 'p' }} />
    <L d="M160 77L206 78" w={2.6} l="k" />
    <Person who="hugo" x={258} y={166} s={0.58} thin={1.2} lh={[-26, -78, 1]} lg="open" rh={[24, 4, -1]} mood="oh" t={-0.9} up={-2} />
  </>
);
const d10 = () => (
  <>
    <Bg f="bl" /><Hill x={40} w={520} h={42} f="b" /><Floor f="b" line={false} /><L d="M-900 205H1200" />
    <Under x={62} y={205} r={42} /><Under x={222} y={205} r={56} />
    <At x={60} y={205} s={1.02}><Rooster /></At><At x={218} y={205} s={1.02}><Donkey f="g" /></At>
    <L d="M72 82Q90 26 138 34" w={3} dash="2 9" />
    <Person who="zoe" x={166} y={96} s={0.68} lean={16} lf={[-42, 26, -1]} rf={[44, 30, -1]} toe={[70, -20]} lh={[-40, -62, 1]} lg="open" rh={[48, -58, -1]} rg="open" mood="laugh" t={1} wears={{ top: 'a', bot: 'p', shoe: 'k' }} />
    <L d="M108 100l-14 8M112 112l-16 4" w={3} />
  </>
);
export const C01 = { 1: d1, 2: d2, 3: d3, 4: d4, 5: d5, 6: d6, 7: d7, 8: d8, 9: d9, 10: d10 };
