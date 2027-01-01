// Who speaks, and where. The voice is a dark ribbon that goes past them; the coin starts it.
import { cast, type Place } from '../art/cast';
import { Picture } from '../art/kit';
import type { Voice } from '../../../types';
import { Coin, cx, Wave, type Player } from '../ui';

export function Stage({ player: x, voices, place, text, talks, locked, label }: { player: Player; voices: Voice[]; place: Place; text: string; /** Who is talking; -2: each in turn. */ talks: number; locked?: boolean; label?: string }) {
  const on = x.at >= 0;
  return (
    <div className={cx('eq-player eq-stage eq-wide', on && 'is-on', voices.length === 2 && 'is-two', voices.length > 2 && 'is-three')} ref={x.box}>
      <Picture box="0 0 300 84" wavy draw={cast(voices, place, on ? talks : -1, true)} />
      <Wave text={text} wide={voices.length === 2 ? 240 : voices.length > 2 ? 90 : 300} high={56} />
      <Coin on={on} onClick={on ? x.stop : x.play} disabled={!x.can || !!locked} label={label ?? (on ? 'Stop' : 'Listen')} />
    </div>
  );
}
