// The drawings of the chapters 12 and 13.
import { Away, Counter } from './away';
import { CarSide } from './car';
import { Castle, Glitter, Lighthouse, Sail } from './coast';
import { C, dark } from './ink';
import { Pine } from './kit';
import { Person } from './people';
import { Moon, Stars } from './tower';

/** Chapter 12. Five minutes, and Solange is counting. */
export const Mer = () => (
  <>
    <path d="M0 0H300V170H0Z" fill="#f08a4c" /><path d="M0 34H300V110H0Z" fill="#f8b35c" /><path d="M0 62H300V110H0Z" fill="#fdd583" /><circle cx="148" cy="84" r="50" fill="#fbc56d" /><circle cx="148" cy="84" r="34" fill="#fee09a" /><circle cx="148" cy="84" r="21" fill="#fff6d9" />
    <path d="M0 84H300V140H0Z" fill="#a9485a" /><path d="M0 100H300V140H0Z" fill="#8a3c5c" /><Glitter x={148} y={87} to={126} w={60} /><Sail x={92} y={94} s={0.4} c="#ffe9c9" /><path d="M300 60Q270 64 262 76T232 84H300Z" fill="#5c3a52" /><Lighthouse x={276} y={66} s={0.42} />
    <path d="M0 122H300V170H0Z" fill="#c79a78" /><path d="M0 120H300V126H0Z" fill="#e8c39c" /><path d="M0 154H300V170H0Z" fill="#4a3b48" />
    <CarSide x={56} y={164} s={0.62} /><Person who="solange" x={132} y={166} s={0.54} mood="calm" left={[-14, 4]} right={[30, 150]} /><Person who="ines" x={176} y={164} s={0.52} mood="smile" left={[-140, -160]} right={[140, 160]} /><Person who="nils" x={222} y={166} s={0.54} mood="proud" /><Person who="farid" x={266} y={164} s={0.52} mood="smile" left={[-50, -120]} />
  </>
);
/** Big, bigger, the biggest. */
export const Chateaux = () => (
  <>
    <path d="M0 0H300V84H0Z" fill="#fdd583" /><path d="M0 40H300V84H0Z" fill="#0f6c8c" /><path d="M20 46H70V48H20ZM120 50H190V52H120ZM230 45H280V47H230Z" fill="#4a9ab5" /><path d="M0 58Q80 52 150 58T300 54V84H0Z" fill="#f4dca2" />
    <Castle x={46} y={78} s={0.6} flag={C.blue} /><Castle x={146} y={79} s={0.86} flag={C.yellow} /><Castle x={250} y={81} s={1.1} />
  </>
);
export const Cafe12 = () => <Counter wall="#f8b35c" cloth={C.blue} who={['nils', 'ines']} board={['Moules', 'et frites']} mood="smile" left="talk" />;
export const Fin12 = () => (
  <Away sky="#5b3f6e" land="#3f4a46" turn={-22} near={<><Pine x={262} y={132} s={0.8} c="#26352f" flip /><Pine x={24} y={118} s={0.5} c="#26352f" /></>}>
    <path d="M0 36H300V70H0Z" fill="#a9546a" /><path d="M0 52H300V70H0Z" fill="#ef8a5a" /><path d="M0 60H300V80H0Z" fill="#3d2f57" /><circle cx="40" cy="16" r="1" fill="#fff" /><circle cx="110" cy="10" r="1.200" fill="#fff" /><circle cx="180" cy="20" r="1" fill="#fff" /><path d="M214 68Q232 54 262 56T300 60V80H214Z" fill="#2a2440" /><Lighthouse x={246} y={57} s={0.42} on beam={760} />
  </Away>
);

/** Chapter 13. The keeper opens the door. */
export const Phare = () => (
  <>
    <path d="M0 0H300V170H0Z" fill={C.night} /><path d="M0 70H300V118H0Z" fill={C.night2} /><Stars list={[[16, 18], [44, 46], [78, 14], [112, 38], [28, 74], [96, 66]]} r={1.2} /><Moon x={62} y={38} s={0.9} /><path d="M0 108H300V140H0Z" fill="#0c3a55" /><Glitter x={62} y={111} to={136} w={36} c="#8fb6c9" />
    <path d="M196 0H290L298 150H188Z" fill="#fff" /><path d="M262 0H290L298 150H268Z" fill="#cdd5da" /><path d="M193.500 52H292.700L294.900 92H191.300Z" fill={C.red} /><path d="M264.800 52H292.700L294.900 92H266.200Z" fill={dark(C.red, 0.24)} /><path d="M212 146V76A24 24 0 0 1 260 76V146Z" fill="#fff3bf" /><path d="M212 146V76A24 24 0 0 1 236 52V146Z" fill="#ffe08a" /><path d="M260 76L282 70V150L260 146Z" fill={C.blue} />
    <path d="M0 136H300V170H0Z" fill="#4a5560" /><path d="M0 136H300V140H0Z" fill="#6c7984" /><path d="M200 144H276V150H200Z" fill="#8a969f" />
    <Person who="gardien" x={238} y={150} s={0.52} mood="calm" left={[-34, -8]} right={[16, 10]} /><g transform="translate(210 101)"><path d="M-6 0H6V13H-6Z" fill="#fff6c9" /><path d="M-7 13H7V16H-7ZM-7 -3H7V0H-7Z" fill={C.ink} /><path d="M-4 -3Q0 -11 4 -3" fill="none" stroke={C.ink} strokeWidth="1.500" /></g>
    <Person who="solange" x={160} y={162} s={0.55} mood="smile" right={[34, 100]} look={1} /><Person who="nils" x={116} y={164} s={0.55} mood="oh" look={1} /><Person who="ines" x={72} y={163} s={0.53} mood="worry" left={[-20, 150]} look={1} /><Person who="farid" x={30} y={164} s={0.53} mood="smile" look={1} />
  </>
);
/** On the wall of the harbour, three licences. */
export const Retour = () => {
  const paper = (x: number, y: number, r: number) => <g transform={`translate(${x} ${y}) rotate(${r})`}><path d="M-9 -7H9V7H-9Z" fill="#fff" /><path d="M-9 -7H9V-3.500H-9Z" fill={C.car} /><path d="M-6 0H3V1.500H-6ZM-6 3H0V4.500H-6Z" fill={C.tar3} /></g>;
  return (
    <>
      <path d="M0 0H300V170H0Z" fill={C.night} /><path d="M0 58H300V108H0Z" fill={C.night2} /><Stars list={[[22, 20], [58, 44], [100, 16], [146, 34], [186, 14], [128, 60], [40, 70]]} r={1.2} /><path d="M0 100H300V140H0Z" fill="#0c3a55" /><path d="M190 108Q216 88 246 88T300 100V112H190Z" fill="#0a2436" /><Lighthouse x={258} y={90} s={0.76} on beam={470} />
      <path d="M0 128H300V170H0Z" fill="#4a5560" /><path d="M0 128H300V133H0Z" fill="#7d8a94" /><path d="M0 158H300V170H0Z" fill="#333c45" />
      <CarSide x={262} y={164} s={0.56} flip />
      <Person who="nils" x={44} y={166} s={0.56} mood="smile" left={[-140, -160]} right={[140, 165]} /><Person who="ines" x={98} y={165} s={0.53} mood="proud" right={[150, 170]} /><Person who="solange" x={146} y={166} s={0.55} mood="smile" /><Person who="farid" x={194} y={165} s={0.53} mood="proud" right={[145, 168]} />
      {paper(76, 56, 12)}{paper(121, 63, -8)}{paper(219, 62, 6)}
    </>
  );
};
