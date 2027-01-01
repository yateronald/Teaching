// 4. Pas terrible: a singer, a spotlight, and three marks out of ten. 300 by 250.
import { At, bars, C, Clip, O, P, S } from '../kit';
import { Tag } from '../letters';
import { GUEST_HEADS } from '../people';
import { Folk } from '../folk';

const NOTE = 'M0 0V-22L12 -26V-18L3 -15V2a5 4 0 1 1 -3 -3Z';
const Jury = ({ x, note, hat }: { x: number; note: string; hat: number }) => (
  <g transform={`translate(${x} 262)`}>
    <P d="M20 -30L34 -76L42 -74L36 -20Z" f="p" /><g transform={`translate(38 -96) rotate(${hat * 5 - 5})`}><S d="M-20 -24H20V24H-20Z" f="i" sh={3} /><Tag t={note} x={0} y={-15} h={30} f={C.r} /></g>
    <P d="M-42 0Q-40 -40 0 -42Q40 -40 42 0Z" f="p" /><O y={-58} r={23} f="p" />{hat === 0 ? <O y={-84} r={12} f="p" /> : hat === 1 ? <P d="M-19 -68L-22 -98L-6 -80Q0 -82 6 -80L22 -98L19 -68Z" f="p" /> : <P d="M-30 -66H30V-72H18V-100H-18V-72H-30Z" f="p" />}
  </g>
);
export const PasTerrible = () => {
  const Coq = GUEST_HEADS.coq;
  return (
    <>
      <P d="M-10 -120H310V262H-10Z" f="#5c1250" /><P d={bars(-10, -120, 320, 400, 30, 12)} f="#46093c" /><P d="M110 -120H190L262 262H38Z" f="#ffe9c0" o={0.24} /><P d="M124 -120H176L232 262H68Z" f="#ffe9c0" o={0.3} />
      <S d="M-10 190H310V262H-10Z" f="#8a1c73" sh={0} /><O x={150} y={196} r={86} ry={13} f="#ffe9c0" /><P d="M-10 190H310V192H-10Z" f="h" />
      <At x={150} y={206} s={0.44}>
        <Folk skin="a" top="h" low="y" low2="p" hair="bald" legs l={[[-50, -204], [-78, -238]]} r={[[50, -210], [30, -238]]} lh="open" rh="hold"><At y={-276} s={1.18} r={-8}><Coq /></At><P d="M20 -246L34 -238L30 -232L16 -240Z" f="n" /><O x={17} y={-246} r={8} f="k" sh={1} /></Folk>
        <P d="M46 -232Q70 -190 60 -120Q52 -40 120 -6L118 0Q46 -34 54 -120Q62 -186 42 -230Z" f="n" />
      </At>
      <P d={NOTE} t="translate(206 58) rotate(24)" f="b" /><P d={NOTE} t="translate(236 88) rotate(-34)" f="z" /><P d={NOTE} t="translate(84 70) rotate(-28)" f="b" /><P d={NOTE} t="translate(56 104) rotate(40)" f="z" /><P d={NOTE} t="translate(226 128) rotate(80)" f="b" />
      {/* An opinion that has been thrown */}
      <g transform="translate(228 190)"><P d="M-22 6Q-14 -6 0 -4Q18 -8 24 5Q10 12 0 8Q-12 12 -22 6Z" f="r" /><O y={-4} r={9} f="h" /><P d="M-6 -11L0 -7L6 -11L4 -5H-4Z" f="md" /></g>
      <Clip d="M-10 -120H310V262H-10Z"><Jury x={40} note="4" hat={0} /><Jury x={136} note="5" hat={1} /><Jury x={232} note="4" hat={2} /></Clip>
    </>
  );
};
