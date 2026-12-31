// 8. The crossroads: by day one sign and one road; by night the same post has four arms, and one must choose.
import { At, Cat, Cloud, L, Letters, O, P, R, Sky, Stars, useNight } from '../kit';
import { Person } from '../people';

/** An arm of the signpost: which side it points to. */
const Arm = ({ y, w, f = 'w', to = 1, r = 0, k = 'd', children }: { y: number; w: number; f?: string; to?: 1 | -1; r?: number; k?: string; children: string }) => (
  <At x={150} y={y} r={r}><P d={to > 0 ? `M-14 -11H${w - 11}L${w} 0L${w - 11} 11H-14Z` : `M14 -11H${11 - w}L${-w} 0L${11 - w} 11H14Z`} f={f} /><Letters x={(to * (w - 18)) / 2} y={5} size={14} f={k}>{children}</Letters></At>
);
const Tree = ({ x, y, s = 1, f }: { x: number; y: number; s?: number; f: string }) => <At x={x} y={y} s={s}><R x={-2} y={-12} w={4} h={14} f="r" /><O x={0} y={-26} r={13} ry={17} f={f} /></At>;

export function Carrefour() {
  const n = !!useNight(), far = n ? 'b' : '#a9dcbd', near = n ? '#262f6b' : '#6cc391', tree = n ? 'a' : '#3b9c6b', road = n ? '#6a76b8' : '#f6e6c4';
  return (
    <>
      <Stars /><Sky x={228} y={52} r={24} />{!n && <><Cloud x={92} y={62} s={0.9} f="a" /><Cloud x={290} y={92} s={0.6} f="a" /></>}
      <P d="M-160 158Q-80 118 0 146T140 138T300 132T460 150V600H-160Z" f={far} />{[[-14, 142, 0.7], [22, 145, 0.8], [252, 136, 0.7], [282, 140, 0.8], [330, 140, 0.8]].map(([x, y, s]) => <Tree key={x} x={x} y={y} s={s} f={tree} />)}
      <P d="M-160 186Q-40 160 60 178T260 172T460 182V600H-160Z" f={near} />
      {n
        ? <><P d="M70 400Q104 270 136 240Q90 208 -160 214V222Q80 218 128 250Q150 220 146 174L152 173Q160 220 172 250Q214 214 460 208V199Q210 206 164 240Q196 270 232 400Z" f={road} /></>
        : <><P d="M70 400Q112 260 146 173H152Q186 260 232 400Z" f={road} /><L d="M149 186V200M149 214V232" s="w" w={2} />{[[34, 214], [62, 204], [252, 216]].map(([x, y]) => <At key={x} x={x} y={y}><O x={0} y={-8} r={9} ry={6.5} f="w" /><O x={9} y={-12} r={3.6} f="d" /><L d="M-4 -3V1M4 -3V1" s="d" w={1.6} /></At>)}{[[20, 252], [48, 276], [84, 236], [280, 250], [246, 240]].map(([x, y]) => <O key={x} x={x} y={y} r={2.6} f={x % 4 ? 'y' : 'w'} />)}</>}
      {/* the post */}
      <O x={150} y={268} r={16} ry={4} f="#00000022" /><R x={146} y={n ? 78 : 112} w={8} h={n ? 190 : 156} f="r" />
      {n
        ? <><Arm y={100} w={76} f="t" to={-1} r={-3} k="w">DOUX</Arm><Arm y={128} w={104} f="y" to={1} r={2}>MOUILLÉ</Arm><Arm y={156} w={104} f="w" to={-1} r={2}>AIMABLE</Arm><Arm y={184} w={118} f="u" to={1} r={-3} k="w">MOELLEUX</Arm><Cat x={150} y={80} s={0.8} side="d" /></>
        : <><Arm y={132} w={84} f="t" k="w">SEC</Arm><Cat x={76} y={292} s={0.85} side="w" /></>}
      {n
        ? <Person who="samir" x={56} y={290} s={0.96} mood="oh" t={0.6} lh={[-14, -46]} rh={[11, -94]} re={1} held={<><P d="M-14 -46L-46 -6H6Z" f="#ffd86626" /><R x={-18} y={-50} w={8} h={7} r={2} f="y" /></>} />
        : (
          <At x={226} y={284} flip>
            <O x={-26} y={-14} r={15} f="n" s="d" w={2.6} /><O x={30} y={-14} r={15} f="n" s="d" w={2.6} /><Person who="aurore" x={-2} y={-3} s={0.94} hip={-56} mood="laugh" t={1} lean={8} lh={[17, -58]} rh={[20, -58]} le={-1} re={-1} lf={[0, -8]} rf={[10, 4]} lk={-1} rk={-1} />
            <L d="M-26 -14L-10 -38L16 -38L2 -12L-26 -14M-10 -38L2 -12M16 -38L30 -14M16 -38L14 -48H22" s="t" w={3} /><R x={-17} y={-44} w={13} h={4} r={2} f="d" /><P d="M22 -52H42V-34H24Z" f="y" /><P d="M26 -52V-58H34V-52Z" f="w" />
          </At>
        )}
    </>
  );
}
