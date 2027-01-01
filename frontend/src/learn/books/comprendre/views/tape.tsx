// A message on an answering machine: its tape, and the four pieces it is made of.
import { useDraft } from '../../store';
import { Rich } from '../../inside/Text';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { waver } from '../art/engrave';
import { BRUME, GREGE, Ln, LUEUR, NUIT, OR, PAPIER, Picture, ROUGE, SAPHIR, Sh, type Drawing } from '../art/kit';
import type { TapeData } from '../types';
import { cx, Fr, Head, Page, usePlayer } from '../ui';

const K = NUIT;
/** The machine. 300 × 104. */
const Machine: Drawing = t => (
  <g>
    <path d="M0 0H300V104H0Z" fill="#31598a" /><path d="M0 0H300V104H0Z" fill={t('n2')} /><path d="M0 84H300V104H0Z" fill="#8a5a2e" stroke={K} strokeWidth="1.200" /><path d="M0 84H300V104H0Z" fill={t('k2')} />
    <Sh d="M38 90L48 12H222L236 90Z" f={BRUME} h={t('n1')} k={K} w={1.500} /><Sh d="M34 90H240V98H34Z" f="#4a5560" k={K} w={1.200} />
    <Sh d="M60 22H176L180 70H55Z" f="#20355a" k={K} w={1.200} /><Sh d="M64 27H172L175 65H60Z" f={PAPIER} h={t('n1')} k={K} w={0.9} /><Sh d="M76 34H160L162 56H74Z" f="#c8953a" k={K} w={0.9} /><path d="M102 38H134V52H102Z" fill={K} /><path d={waver(103, 133, 45, 4, () => 2.400)} stroke={LUEUR} fill="none" strokeWidth="1.200" />
    <Ln d="M64 30H170" k={ROUGE} w={1.500} />
    <Sh d="M188 24H214L216 34H189Z" f={LUEUR} k={K} w={1} /><text x="201.500" y="32.600" textAnchor="middle" fontSize="8.500" fontFamily="Bk Display, Georgia, serif" fill={K}>1</text>
    {[42, 54, 66].map((y, i) => <Sh key={y} d={`M${190 + i * 0.8} ${y}H${218 + i * 1.6}V${y + 7}H${190 + i * 0.8}Z`} f={[ROUGE, GREGE, GREGE][i]} k={K} w={0.9} />)}
    <Ln d="M236 88C262 86 256 60 276 58S300 40 304 30" k={K} w={3.200} /><Ln d="M236 88C262 86 256 60 276 58S300 40 304 30" k={SAPHIR} w={1.400} />
    <Ln d="M46 74H150M45 79H150" k={K} w={0.8} />
  </g>
);
const Reel = ({ x }: { x: number }) => <g transform={`translate(${x} 45)`}><g className="eq-reel"><circle r="8.500" fill={PAPIER} stroke={K} strokeWidth="1.200" /><path d="M0 -8.500V-4M7.400 4.200L3.500 2M-7.400 4.200L-3.500 2" stroke={K} strokeWidth="1.700" /><circle r="2.600" fill={OR} stroke={K} strokeWidth=".8" /></g></g>;
export function Tape({ data, arg }: Given) {
  const d = data as TapeData, [at, set] = useDraft(`${arg}/tape`, '0'), i = Number(at), now = d.parts[i], all = usePlayer(d.parts.map(p => ({ text: p.s.fr, voice: p.s.v! })));
  const lit = all.at >= 0 ? all.at : i;
  return (
    <Page side="ear" className={cx('eq-tape', all.at >= 0 && 'is-playing')}>
      <Head fr={d.title} en={d.lead} />
      <div className="eq-tape-art eq-wide" ref={all.box}><Picture box="0 0 300 104" draw={Machine} wavy><Reel x={88} /><Reel x={148} /></Picture><button type="button" className="eq-btn" onClick={all.at >= 0 ? all.stop : all.play} disabled={!all.can}>{all.at >= 0 ? 'Stop' : 'Play the message'}</button></div>
      <ol className="eq-tape-parts">{d.parts.map((p, k) => <li key={p.label}><button type="button" aria-pressed={k === lit} onClick={() => { all.stop(); set(String(k)); }}><i>{k + 1}</i>{typo(p.label)}</button></li>)}</ol>
      <section aria-live="polite" key={lit}><p><Fr s={d.parts[lit].s} /></p><p className="eq-tape-ask"><Rich text={(d.parts[lit] ?? now).ask} /></p></section>
      <p className="eq-advice"><Rich text={d.foot} /></p>
    </Page>
  );
}
