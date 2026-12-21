import type { CSSProperties, ReactNode } from 'react';
import type { Lang } from '../types';
import { workspaceCopy } from './copy';
import './skeleton.css';

/* Loading skeletons: soft grey shapes drawn where the real content will appear, with one
   light wave crossing all of them together. Each page kind copies the layout of its page,
   so nothing jumps when the content arrives. */

type Size = number | string;
export function Bone({ w, h = 14, r, round, className }: { w?: Size; h?: Size; r?: number; round?: boolean; className?: string }) {
  const style: CSSProperties = { width: w ?? (round ? h : undefined), height: h };
  if (round) style.borderRadius = '50%';
  else if (r !== undefined) style.borderRadius = r;
  return <i className={className ? 'sk ' + className : 'sk'} style={style} aria-hidden />;
}

const times = (n: number, f: (i: number) => ReactNode) => Array.from({ length: n }, (_, i) => f(i));
const Head = ({ w = 130 }: { w?: Size }) => <div className="sk-row"><Bone w={w} h={20} r={8} /><Bone w={20} h={20} r={6} className="sk-end" /></div>;
const Chips = ({ widths }: { widths: number[] }) => <div className="sk-chips">{widths.map((w, i) => <Bone key={i} w={w} h={36} r={18} />)}</div>;
const Rows = ({ n, action }: { n: number; action?: boolean }) => <div className="sk-panel sk-list">
  {times(n, i => <div key={i} className="sk-item">
    <Bone w={40} h={40} r={12} />
    <div className="sk-col"><Bone w={['58%', '44%', '66%', '50%', '38%', '62%'][i % 6]} h={15} /><Bone w={['30%', '24%', '34%'][i % 3]} h={11} /></div>
    {action ? <Bone w={96} h={36} r={10} /> : <Bone w={16} h={16} r={5} />}
  </div>)}
</div>;

/** The pieces of the dashboard's dark "next lesson" card, also used inside the real card. */
export function FeatureBones() {
  return <div className="sk-stack sk-on-dark">
    <Bone w={160} h={14} /><Bone w="min(420px, 70%)" h={34} r={9} /><Bone w="min(280px, 50%)" h={14} />
    <Bone w={170} h={50} r={12} className="sk-cta" />
  </div>;
}

export type SkeletonKind = 'home' | 'path' | 'grid' | 'list' | 'words' | 'report' | 'awards' | 'points' | 'quiz';

export function PageSkeleton({ kind, lang, title }: { kind: SkeletonKind; lang: Lang; title?: string | false }) {
  const head = title === false ? null : <div className="sk-head">
    {title ? <h1>{title}</h1> : <Bone w="min(300px, 55%)" h={36} r={10} />}
    <Bone w={130} h={18} r={8} />
  </div>;
  return <div className={'sk-page sk-kind-' + kind} role="status" aria-busy="true">
    <span className="sk-sr">{workspaceCopy(lang).loading}</span>
    {kind === 'home' ? <Home /> : kind === 'quiz' ? <Quiz /> : <>
      {head}
      {kind === 'path' && <Path />}
      {kind === 'grid' && <Grid />}
      {kind === 'list' && <><Chips widths={[92, 110, 84]} /><Bone w="100%" h={44} r={12} className="sk-search" /><Rows n={5} action /></>}
      {kind === 'words' && <Words />}
      {kind === 'report' && <Report />}
      {kind === 'awards' && <Awards />}
      {kind === 'points' && <Points />}
    </>}
  </div>;
}

function Home() {
  return <div className="sk-dash">
    <div className="sk-head"><Bone w="min(360px, 58%)" h={40} r={10} /><Bone w={230} h={46} r={14} /></div>
    <div className="sk-grid">
      <div className="sk-dark sk-feature"><FeatureBones /></div>
      <div className="sk-panel">
        <Head w={120} />
        <div className="sk-row sk-ring"><Bone round h={94} /><div className="sk-col"><Bone w={110} h={24} r={8} /><Bone w={140} h={12} /></div></div>
        <div className="sk-days">{times(7, i => <span key={i}><Bone round h={28} /><Bone w={24} h={10} /></span>)}</div>
      </div>
      <div className="sk-panel">
        <Head w={140} />
        {times(4, i => <div key={i} className="sk-item">
          <Bone w={40} h={40} r={12} /><Bone w={['52%', '46%', '30%', '24%'][i]} h={15} /><Bone w={38} h={12} className="sk-end" /><Bone w={10} h={14} r={4} />
        </div>)}
      </div>
      <div className="sk-panel">
        <Head w={110} />
        <Bone w="62%" h={18} r={8} />
        <div className="sk-row"><Bone w="38%" h={13} /><Bone w={42} h={15} className="sk-end" /></div>
        <Bone w="100%" h={8} r={8} />
        <Bone w="72%" h={13} />
        <div className="sk-row sk-bottom"><Bone w={92} h={15} /><Bone w={112} h={15} className="sk-end" /></div>
      </div>
    </div>
    <div className="sk-tiles">{times(4, i => <div key={i} className="sk-tile"><Bone w={18} h={18} r={5} /><Bone w={[70, 76, 64, 58][i]} h={14} /></div>)}</div>
  </div>;
}

function Path() {
  return <>
    <Chips widths={[64, 64, 64, 64, 64, 64]} />
    <div className="sk-panel sk-path-card">
      <div className="sk-row"><Bone round h={56} /><div className="sk-col"><Bone w="40%" h={20} r={8} /><Bone w="26%" h={12} /></div><Bone w={140} h={42} r={12} /></div>
      <Bone w="100%" h={8} r={8} />
    </div>
    <div className="sk-steps">{times(5, i => <div key={i} className="sk-panel sk-step">
      <Bone round h={36} />
      <div className="sk-col"><Bone w={['46%', '52%', '40%', '56%', '44%'][i]} h={16} /><Bone w="28%" h={11} /></div>
      <Bone w={84} h={28} r={14} />
    </div>)}</div>
  </>;
}

function Grid() {
  return <>
    <Chips widths={[70, 96, 84, 110, 76, 92]} />
    <div className="sk-cards">{times(8, i => <div key={i} className="sk-panel sk-course">
      <Bone w="100%" h="auto" r={14} className="sk-cover" />
      <Bone w={['78%', '64%', '84%', '58%'][i % 4]} h={16} />
      <Bone w={['52%', '44%', '60%'][i % 3]} h={12} />
      <div className="sk-row"><Bone w={46} h={22} r={11} /><Bone w={60} h={12} className="sk-end" /></div>
    </div>)}</div>
  </>;
}

function Words() {
  return <div className="sk-grid">
    <div className="sk-dark sk-banner"><div className="sk-stack sk-on-dark">
      <Bone w={170} h={24} r={8} /><Bone w="min(360px, 70%)" h={13} /><Bone w="min(300px, 58%)" h={13} />
      <div className="sk-row sk-cta"><Bone w={130} h={42} r={10} /><Bone w={150} h={42} r={10} /></div>
    </div></div>
    <div className="sk-panel">
      <div className="sk-row sk-spread">{times(3, i => <div key={i} className="sk-col sk-stat"><Bone w={56} h={11} /><Bone w={26} h={24} r={7} /></div>)}</div>
      <div className="sk-row"><Bone w={70} h={12} /><Bone w={36} h={12} className="sk-end" /></div>
      <Bone w="100%" h={8} r={8} />
    </div>
    <div><Chips widths={[64, 104, 82, 92]} /><Bone w="100%" h={44} r={12} className="sk-search" /><Rows n={4} /></div>
    <div className="sk-panel sk-form"><Bone w={140} h={20} r={8} />
      {times(2, i => <div key={i} className="sk-col"><Bone w={['62%', '28%'][i]} h={12} /><Bone w="100%" h={44} r={12} /></div>)}
      <Bone w="100%" h={44} r={12} />
    </div>
  </div>;
}

function Report() {
  return <>
    <div className="sk-tabs">{[62, 70, 46, 58, 60].map((w, i) => <Bone key={i} w={w} h={15} />)}</div>
    <div className="sk-stats">{times(4, i => <div key={i} className="sk-panel sk-row">
      <Bone w={46} h={46} r={13} /><div className="sk-col"><Bone w="60%" h={12} /><Bone w={34} h={24} r={7} /></div><Bone w={14} h={14} r={4} />
    </div>)}</div>
    <div className="sk-grid">
      <div className="sk-panel">
        <div className="sk-row"><Bone w={150} h={20} r={8} /><Bone w={136} h={36} r={10} className="sk-end" /></div>
        <Bone w={78} h={30} r={8} />
        <div className="sk-bars">{[22, 36, 18, 48, 30, 14, 64].map((h, i) => <Bone key={i} h={h + '%'} />)}</div>
      </div>
      <div className="sk-dark sk-goals"><div className="sk-stack sk-on-dark">
        <div className="sk-row sk-full"><Bone w={110} h={20} r={8} /><Bone w={20} h={20} r={6} className="sk-end" /></div>
        {times(2, i => <div key={i} className="sk-col sk-full"><div className="sk-row"><Bone w="40%" h={12} /><Bone w={64} h={12} className="sk-end" /></div><Bone w="100%" h={7} r={7} /></div>)}
        <Bone w={90} h={15} />
      </div></div>
    </div>
  </>;
}

function Awards() {
  return <div className="sk-cards sk-awards">{times(3, i => <div key={i} className="sk-panel sk-award">
    <Bone round h={64} /><Bone w="70%" h={20} r={8} /><Bone w="46%" h={12} />
    <div className="sk-rule" />
    <div className="sk-row sk-full"><Bone w="36%" h={12} /><Bone w="28%" h={12} className="sk-end" /></div>
    <Bone w="100%" h={44} r={12} />
  </div>)}</div>;
}

function Points() {
  return <>
    <div className="sk-dark sk-banner"><div className="sk-row sk-full">
      <div className="sk-stack sk-on-dark"><Bone w={130} h={13} /><Bone w={170} h={44} r={10} /><Bone w="min(320px, 70%)" h={13} /></div>
      <div className="sk-on-dark sk-end"><Bone w={160} h={46} r={12} /></div>
    </div></div>
    <div className="sk-cards sk-three">{times(3, i => <div key={i} className="sk-panel">
      <Bone w={42} h={42} r={12} /><Bone w={['58%', '66%', '50%'][i]} h={17} r={7} /><Bone w="88%" h={12} /><Bone w="64%" h={12} />
    </div>)}</div>
    <Rows n={4} />
  </>;
}

function Quiz() {
  return <div className="sk-quiz sk-panel">
    <div className="sk-row"><Bone w={110} h={13} /><Bone w={60} h={13} className="sk-end" /></div>
    <Bone w="100%" h={8} r={8} />
    <Bone w={120} h={26} r={13} />
    <Bone w="86%" h={26} r={8} /><Bone w="58%" h={26} r={8} />
    <div className="sk-options">{times(4, i => <Bone key={i} w="100%" h={56} r={14} />)}</div>
    <Bone w={170} h={48} r={12} className="sk-end" />
  </div>;
}
