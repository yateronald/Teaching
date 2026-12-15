// « How do you want to learn? » in the banner of a course that has a video:
// the video with its quizzes, or the interactive lessons. Both fill the same progress.
import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightOutlined, CaretRightFilled, EditOutlined, PlayCircleFilled } from '@ant-design/icons';
import type { Lang } from '../types';
import { VIDEO } from './videoCopy';

interface Props {
  lang: Lang;
  /** The learner pressed « Start » somewhere else: this is the next step. */
  asked: boolean;
  watch: { info: string; label: string; onClick: () => void };
  read: { info: string; label: string; to: string; state: unknown };
  /** Under the cards: the price, the level test. */
  children?: React.ReactNode;
}

export function CourseChoice({ lang, asked, watch, read, children }: Props) {
  const t = VIDEO[lang];
  const first = useRef<HTMLButtonElement | null>(null);
  useEffect(() => { if (asked) first.current?.focus({ preventScroll: true }); }, [asked]);
  return (
    <div className={`cvc${asked ? ' is-asked' : ''}`} role="group" aria-labelledby="cvc-title">
      <h2 id="cvc-title">{t.chooseTitle}</h2>
      <div className="cvc-cards">
        <button ref={first} type="button" className="cvc-card" onClick={watch.onClick}>
          <span className="cvc-ico" aria-hidden><PlayCircleFilled /></span>
          <strong>{t.watchTitle}</strong>
          <small>{watch.info}</small>
          <span className="cvc-go"><CaretRightFilled aria-hidden /> {watch.label}</span>
        </button>
        <Link to={read.to} state={read.state} className="cvc-card">
          <span className="cvc-ico" aria-hidden><EditOutlined /></span>
          <strong>{t.readTitle}</strong>
          <small>{read.info}</small>
          <span className="cvc-go">{read.label} <ArrowRightOutlined aria-hidden /></span>
        </Link>
      </div>
      <p className="cvc-foot"><span>{t.chooseNote}</span>{children}</p>
    </div>
  );
}
