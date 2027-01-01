// The pictures of the pages before the first chapter, and of the last page. In a box of 300 by 420.
import { Tiles } from './CoverArt';
import { Planks } from './cloth';
import { Gabin, Lou } from './crepes';
import { Bust } from './faces';
import { Butter, Folded } from './food';
import { At, Bowl, C, FaienceRim, Flat, Plate, Sheet } from './kit';
import { arc, blob, dots, flecks, inBox, inDisc, moon, rnd, type Pt } from './pen';
import { Crumbs, Fork } from './things';

/** Shells of pasta with butter: the only thing that Gabin can cook. */
export function Pasta({ r, n = 70, seed = 2 }: { r: number; n?: number; seed?: number }) {
  const k = rnd(seed), size = r * 0.12, lay = (m: number, q: number) => Array.from({ length: m }, () => { const [x, y] = inDisc(r * q)(k), t = k(0, 6.283), a = t + 2.5, u: Pt = [x + Math.cos(t) * size, y + Math.sin(t) * size], v: Pt = [x + Math.cos(a) * size, y + Math.sin(a) * size]; return `M${u[0].toFixed(1)} ${u[1].toFixed(1)}A${size.toFixed(1)} ${size.toFixed(1)} 0 0 1 ${v[0].toFixed(1)} ${v[1].toFixed(1)}`; }).join('');
  const w = r * 0.125;
  return <g fill="none" strokeLinecap="round">{[[n, 0.92], [n * 0.6, 0.78], [n * 0.36, 0.56]].map(([m, q], i) => { const d = lay(Math.round(m), q); return <g key={i}><path d={d} transform={`translate(${r * 0.022} ${r * 0.03})`} stroke="#a8691a" strokeWidth={w} /><path d={d} stroke={['#e6b653', '#efc566', '#f6d480'][i]} strokeWidth={w * 0.88} /><path d={d} transform={`translate(${-r * 0.012} ${-r * 0.014})`} stroke="#fdebb4" strokeWidth={w * 0.26} /></g>; })}</g>;
}
/** The big table of the canteen: old boards, painted pale blue. */
export const BigTable = ({ w = 300, h = 420 }: { w?: number; h?: number }) => <g transform={`translate(${-(600 - w) / 2} ${-(700 - h) / 2})`}><Planks w={600} h={700} s={1.2} c={['#bcd9e9', '#d3e8f2', '#8fb9d0', '#e6f3f9']} /></g>;
/** A cup of coffee, seen from above. */
const Coffee = ({ x, y }: { x: number; y: number }) => <g transform={`translate(${x} ${y})`}><Plate r={31} well={0.6} h={4} rim={<circle r="28.5" fill="none" stroke={C.lemon} strokeWidth="2" />} /><Flat d="M14 -4H28Q31 -4 31 0T28 4H14Z" turn={-30} h={5} fill="#fdfcf7" side="#dcdde8" /><Bowl r={19} h={10} inside="#6a3b1c" level={0.85}><path d={moon(13, 3, 'shade')} fill="#a9713f" /></Bowl></g>;
/** An old notebook with an oilcloth cover. */
const Cover = ({ w, h }: { w: number; h: number }) => (
  <Flat d={`M4 0H${w - 6}Q${w} 0 ${w} 6V${h - 6}Q${w} ${h} ${w - 6} ${h}H4Q0 ${h} 0 ${h - 4}V4Q0 0 4 0Z`} x={-w / 2} y={-h / 2} h={9} fill="#c93a24" side="#f3ead2" lift={3}>
    <path d={`M0 4Q0 0 4 0H26V${h}H4Q0 ${h} 0 ${h - 4}Z`} fill="#7d1f12" /><path d={`M26 0V${h}`} stroke="#5d140a" strokeWidth="1.5" />
    <path d={flecks(5, 170, k => { const [x, y] = inBox(32, 6, w - 42, h - 12)(k); return [x, y, k(0, 1) > 0.5 ? 0.8 : -0.8]; }, [2, 7])} stroke="#d95540" strokeWidth="1.1" strokeLinecap="round" /><path d={`M34 6H${w - 16}`} stroke="#ec7a66" strokeWidth="2" strokeLinecap="round" />
    <path d={arc(20, 0.1, 0.94, w * 0.74, h * 0.84)} fill="none" stroke="#8a2414" strokeWidth="3" opacity=".45" /><path d={arc(18, 0.55, 0.85, w * 0.74, h * 0.84)} fill="none" stroke="#8a2414" strokeWidth="1.4" opacity=".4" /><path d={`M${w} ${h - 22}L${w - 22} ${h}H${w - 6}Q${w} ${h} ${w} ${h - 6}Z`} fill="#7d1f12" /><path d={`M${w - 22} 0L${w} 22V6Q${w} 0 ${w - 6} 0Z`} fill="#7d1f12" />
  </Flat>
);
export const BookplateArt = () => (
  <>
    <g transform="translate(-60 -60)"><Tiles w={420} h={540} x={24} y={20} /></g>
    <At x={148} y={206} turn={-3}><Cover w={206} h={288} /></At>
    <Coffee x={262} y={58} /><At x={52} y={392}><Folded r={52} turn={-24} seed={3} /></At><Crumbs x={110} y={392} r={26} n={9} />
    <Flat x={246} y={300} turn={58} h={4} d="M0 -4H88L96 0L88 4H0Q-4 0 0 -4Z" fill="#f7c92f" side="#c48c10" lift={1}><path d="M88 -4L96 0L88 4Z" fill="#efd0a0" /><path d="M93 -1.5L96 0L93 1.5Z" fill="#22203f" /><path d="M4 -1.5H84" stroke="#fdeeb0" strokeWidth="1.4" /><path d="M-2 -4H8V4H-2Q-5 0 -2 -4Z" fill="#e0705e" /></Flat>
    <Lou x={4} y={352} turn={104} s={0.62} />
    <At x={42} y={48} turn={-9}><Sheet x={-34} y={-38} w={68} hgt={78} fill="#fffdf6"><svg x="5" y="5" width="58" height="56" viewBox="-50 -52 100 97" overflow="hidden"><Bust who="odile" bg /></svg></Sheet></At>
  </>
);
export const TitleArt = () => (
  <>
    <BigTable />
    <Sheet x={176} y={196} w={124} hgt={164} turn={9} fill="#fbf5e3" h={5}><path d="M12 24H104M12 36H112M12 48H96M12 60H110M12 72H70" stroke="#4d6aa8" strokeWidth="2" strokeLinecap="round" strokeDasharray="9 3 16 3 6 3" opacity=".8" /><path d={blob(8, 17, { x: 88, y: 118, wob: 0.03, n: 12 })} fill="none" stroke="#c69a5a" strokeWidth="2.6" opacity=".55" /><path d={dots(5, 9, inBox(20, 96, 90, 50))} stroke="#c69a5a" strokeWidth="4" strokeLinecap="round" opacity=".4" /></Sheet>
    <Bowl x={138} y={322} r={86} h={18} wall={0.09} inside="#d9a23c" level={0.72} rim={<circle r="82.5" fill="none" stroke={C.blue} strokeWidth="3.2" />}><Pasta r={66} /><Butter x={-8} y={-10} s={1.25} turn={20} /></Bowl>
    <Fork x={196} y={330} turn={-104} s={0.95} h={9} /><Gabin x={285} y={334} turn={-79} s={0.86} pose="grip" />
    <Gabin x={26} y={420} turn={24} s={0.86} left pose="flat" />
    <Lou x={26} y={262} turn={76} s={0.66} />
  </>
);
export const ColophonArt = () => (
  <><BigTable /><Plate x={150} y={300} r={92} h={7} rim={<FaienceRim r={92} />}><Crumbs r={42} n={16} seed={9} /><path d={flecks(4, 26, inDisc(40), [0, 0.3])} stroke="#e4e2ee" strokeWidth="3" strokeLinecap="round" /><path d="M-22 18Q0 34 26 14" stroke="#eab04c" strokeWidth="5" strokeLinecap="round" fill="none" opacity=".45" /></Plate><Fork x={258} y={280} turn={6} s={0.85} /><Lou x={300} y={400} turn={-42} s={0.86} /></>
);
