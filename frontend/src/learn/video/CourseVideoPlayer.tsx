// The video player of a course: an encrypted stream (hls.js), our own controls,
// and two rules. The video waits at the end of a lesson whose quiz is not done
// (videoFlow.ts). And it is watched in order: until the end was reached once, the
// learner can go back but not further than what they have seen.
import { useCallback, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react';
import {
  CaretRightFilled, CompressOutlined, CrownFilled, ExpandOutlined, FullscreenExitOutlined, FullscreenOutlined, LockFilled, LockOutlined, PauseOutlined,
  ReloadOutlined, SoundOutlined,
} from '@ant-design/icons';
import type Hls from 'hls.js';
import { apiUrl } from '../account/api';
import type { Tier } from '../access';
import { mediaUrl } from '../mediaUrl';
import type { Lang } from '../types';
import { formatVideoTime, partAt, type CourseVideo, type VideoPart } from './courseVideos';
import { STOP_MARGIN, stopAhead, stopBefore, type QuizStop } from './videoFlow';
import { VIDEO } from './videoCopy';

interface Cue { start: number; end: number; text: string }

const vttSeconds = (stamp: string) => stamp.trim().replace(',', '.').split(':').reduce((acc, x) => acc * 60 + Number(x), 0);

function parseVtt(raw: string): Cue[] {
  return raw.replace(/\r\n/g, '\n').split(/\n{2,}/).flatMap(block => {
    const lines = block.split('\n').map(l => l.trim()).filter(Boolean);
    const at = lines.findIndex(l => l.includes('-->'));
    if (at < 0) return [];
    const [start, end] = lines[at].split('-->').map(x => vttSeconds(x.trim().split(' ')[0]));
    const text = lines.slice(at + 1).join(' ');
    return end > start && text ? [{ start, end, text }] : [];
  });
}

/** What the page can ask of the player. */
export interface VideoHandle {
  /** Plays, from `sec` when given. */
  play: (sec?: number) => void;
  pause: () => void;
  /** Goes to `sec` and plays; a part that was not reached yet stays closed, and the player says why. */
  open: (sec: number) => void;
  /** Where the video is; undefined before it was started. */
  position: () => number | undefined;
  isFullscreen: () => boolean;
  setFullscreen: (on: boolean) => void;
}

interface Props {
  ref?: React.Ref<VideoHandle>;
  lang: Lang;
  title: string;
  video: CourseVideo;
  partTitle: (part: VideoPart) => string;
  /** The quizzes still to do, in the order of the video. */
  open: QuizStop[];
  /** A levelled course: each learner goes straight to their level. */
  levelled: boolean;
  /** Where the video starts again. */
  startSec: number;
  /** The place kept for the learner is still on its way: a click on « play » waits for it. */
  waiting: boolean;
  /** The furthest second watched so far. */
  reached: number;
  /** The end was reached once: the learner moves freely. */
  free: boolean;
  /** A quiz or a dialog is open: the video waits. */
  held: boolean;
  lockedTier?: Tier;
  onUnlock: (tier: Tier) => void;
  /** The end of a lesson whose quiz is not done. */
  onStop: (stop: QuizStop) => void;
  onTime: (sec: number) => void;
  onPlaying: (playing: boolean, sec: number) => void;
  onEnded: () => void;
  wide: boolean;
  onWide: () => void;
  /** The element that fills the screen, for the dialogs; null when the page is visible. */
  onFullscreen: (el: HTMLElement | null) => void;
}

/** Faster than normal only for a video already watched. */
const SPEEDS = [0.75, 1, 1.25, 1.5];
const FIRST_SPEEDS = [0.75, 1];
/** How long a click waits for the saved place, when the connection is slow. */
const PATIENCE = 6000;

type WebkitElement = HTMLElement & { webkitRequestFullscreen?: () => void };
type WebkitDocument = Document & { webkitFullscreenElement?: Element; webkitExitFullscreen?: () => void };
const fullscreenElement = () => document.fullscreenElement ?? (document as WebkitDocument).webkitFullscreenElement ?? null;

export function CourseVideoPlayer({
  ref, lang, title, video, partTitle, open, levelled, startSec, waiting, reached, free, held, lockedTier, onUnlock, onStop, onTime, onPlaying, onEnded, wide, onWide, onFullscreen,
}: Props) {
  const t = VIDEO[lang];
  const { streamId, courseId } = video;
  const stageRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);
  const hideTimer = useRef(0);
  const stopTimer = useRef(0);
  const reloads = useRef(0);
  const noteTimer = useRef(0);
  /** The furthest second watched, up to date while it plays. */
  const far = useRef(0);
  far.current = Math.max(far.current, reached);
  /** Where the stream opens, and whether it plays at once. */
  const begin = useRef({ sec: 0, play: true });

  const [started, setStarted] = useState(false);
  /** Asked to play before the saved place was known; `sec`: a place asked from the plan. */
  const [queued, setQueued] = useState<{ sec?: number } | null>(null);
  const [epoch, setEpoch] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<'network' | 'browser' | null>(null);
  const [denied, setDenied] = useState<Tier | null>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(video.durationSec);
  const [buffered, setBuffered] = useState(0);
  const [volume, setVolume] = useState(1);
  const [muted, setMuted] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [captionsOn, setCaptionsOn] = useState(false);
  const [cues, setCues] = useState<Cue[] | null>(null);
  /** 'screen': the browser's full screen; 'page': over the page, where the browser has none (iPhone). */
  const [full, setFull] = useState<'screen' | 'page' | null>(null);
  const [dockOn, setDockOn] = useState(true);
  const [hover, setHover] = useState<number | null>(null);
  const [drag, setDrag] = useState<number | null>(null);
  const [note, setNote] = useState(false);

  const tier = lockedTier ?? denied ?? undefined;
  // The stream's callbacks outlive a render: they read the latest values here.
  const live = useRef({ open, levelled, held, speed, tier, startSec, waiting, free, onUnlock, onStop, onEnded, onFullscreen });
  live.current = { open, levelled, held, speed, tier, startSec, waiting, free, onUnlock, onStop, onEnded, onFullscreen };

  const showDock = useCallback(() => {
    window.clearTimeout(hideTimer.current);
    setDockOn(true);
    hideTimer.current = window.setTimeout(() => { if (videoRef.current && !videoRef.current.paused) setDockOn(false); }, 2600);
  }, []);
  useEffect(() => () => { window.clearTimeout(hideTimer.current); window.clearTimeout(stopTimer.current); window.clearTimeout(noteTimer.current); }, []);

  /** « Watch in order », for a few seconds. */
  const sayInOrder = useCallback(() => {
    window.clearTimeout(noteTimer.current);
    setNote(true);
    noteTimer.current = window.setTimeout(() => setNote(false), 4200);
  }, []);

  /** Waits at the end of a lesson, and says so. */
  const waitAt = useCallback((stop: QuizStop) => {
    const el = videoRef.current;
    if (!el) return;
    el.pause();
    const sec = Math.max(0, stop.sec - STOP_MARGIN);
    if (Math.abs(el.currentTime - sec) > 0.1) el.currentTime = sec;
    setTime(sec);
    setDockOn(true);
    live.current.onStop(stop);
  }, []);

  /** True when a quiz holds the video here. */
  const checkStop = useCallback((): boolean => {
    const el = videoRef.current;
    if (!el) return false;
    const stop = stopAhead(live.current.open, el.currentTime, live.current.levelled);
    if (!stop) return false;
    const left = stop.sec - STOP_MARGIN - el.currentTime;
    if (left <= 0.02) { waitAt(stop); return true; }
    // The browser reports the time four times a second: the last stretch has its own timer.
    window.clearTimeout(stopTimer.current);
    if (left < 0.6 && !el.paused) stopTimer.current = window.setTimeout(() => { if (!el.paused) checkStop(); }, (left / el.playbackRate) * 1000);
    return false;
  }, [waitAt]);

  const tryPlay = useCallback(() => {
    const el = videoRef.current;
    if (!el || live.current.held || checkStop()) return;
    // Refused when the browser wants a click first: the big play button is there.
    el.play().catch(() => setPlaying(false));
  }, [checkStop]);

  const start = useCallback((sec: number) => {
    if (live.current.tier) { live.current.onUnlock(live.current.tier); return; }
    setQueued(null);
    far.current = Math.max(far.current, sec);
    begin.current = { sec, play: true };
    setTime(sec);
    setStarted(true);
    showDock();
  }, [showDock]);

  /** The first « play »: from where the learner stopped, as soon as that is known. */
  const startSaved = useCallback(() => {
    if (live.current.waiting && !live.current.tier) setQueued({}); else start(live.current.startSec);
  }, [start]);

  /** True when the video that is already open moved there. */
  const goTo = useCallback((sec: number): boolean => {
    if (live.current.tier) { live.current.onUnlock(live.current.tier); return false; }
    if (!started && live.current.waiting) { setQueued({ sec }); return false; }
    const target = Math.max(0, Math.min(sec, video.durationSec - 0.5));
    const el = videoRef.current;
    const now = started && el ? el.currentTime : live.current.startSec;
    // In a levelled course, a learner goes straight to the start of their level.
    if (live.current.levelled && video.parts.some(p => Math.abs(p.startSec - target) < 0.5)) far.current = Math.max(far.current, target);
    if (!live.current.free && target > far.current + 0.5) {
      // Waiting at a quiz: that is what opens the rest. Otherwise the video has to be watched first.
      const stop = stopAhead(live.current.open, now, live.current.levelled);
      if (!stop || now < stop.sec - STOP_MARGIN - 0.5) sayInOrder();
      else if (started) waitAt(stop);
      else start(now);
      return false;
    }
    const quiz = stopBefore(live.current.open, target, live.current.levelled);
    if (!started || !el) { start(quiz ? quiz.sec - STOP_MARGIN : target); return false; }
    if (quiz) { waitAt(quiz); return false; }
    el.currentTime = target;
    setTime(target);
    showDock();
    return true;
  }, [started, start, waitAt, sayInOrder, showDock, video]);

  const skip = useCallback((delta: number) => {
    const el = videoRef.current;
    if (!el || !started) return;
    const to = el.currentTime + delta;
    // Forward as far as it was watched.
    goTo(delta > 0 && !live.current.free && far.current - el.currentTime > 1 ? Math.min(to, far.current) : to);
  }, [started, goTo]);

  const toggle = useCallback(() => {
    if (!started) { startSaved(); return; }
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) tryPlay(); else el.pause();
    showDock();
  }, [started, startSaved, tryPlay, showDock]);

  // The saved place is here, or takes too long: the click is answered.
  const answer = () => {
    if (!queued) return;
    live.current.waiting = false;
    setQueued(null);
    if (queued.sec === undefined) startSaved(); else goTo(queued.sec);
  };
  const answerRef = useRef(answer);
  answerRef.current = answer;
  useEffect(() => {
    if (!queued) return;
    if (!waiting) { answerRef.current(); return; }
    const timer = window.setTimeout(() => answerRef.current(), PATIENCE);
    return () => window.clearTimeout(timer);
  }, [queued, waiting]);

  // ── Full screen ──
  const setFullscreen = useCallback((on: boolean) => {
    const stage = stageRef.current as WebkitElement | null;
    if (!stage) return;
    if (on) {
      const ask = stage.requestFullscreen ?? stage.webkitRequestFullscreen;
      if (!ask) { setFull('page'); return; }
      Promise.resolve(ask.call(stage)).then(
        // On a phone, a video is watched lying down. A computer has nothing to turn.
        () => { (screen.orientation as ScreenOrientation & { lock?: (o: string) => Promise<void> })?.lock?.('landscape').catch(() => {}); },
        // Refused (a page inside another one, for example): the video fills the window.
        () => setFull('page'),
      );
      return;
    }
    setFull(f => (f === 'page' ? null : f));
    if (fullscreenElement()) Promise.resolve((document.exitFullscreen ?? (document as WebkitDocument).webkitExitFullscreen)?.call(document)).catch(() => {});
  }, []);
  useEffect(() => {
    const onChange = () => {
      const on = !!stageRef.current && fullscreenElement() === stageRef.current;
      setFull(f => (on ? 'screen' : f === 'screen' ? null : f));
      live.current.onFullscreen(on ? stageRef.current : null);
    };
    document.addEventListener('fullscreenchange', onChange);
    document.addEventListener('webkitfullscreenchange', onChange);
    return () => { document.removeEventListener('fullscreenchange', onChange); document.removeEventListener('webkitfullscreenchange', onChange); };
  }, []);
  useEffect(() => {
    if (full !== 'page') return;
    const before = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = before; };
  }, [full]);

  useImperativeHandle(ref, () => ({
    play: (sec) => {
      if (!started) { if (sec === undefined) startSaved(); else start(sec); return; }
      const el = videoRef.current;
      if (!el) return;
      if (sec !== undefined) { el.currentTime = sec; setTime(sec); }
      tryPlay();
      showDock();
    },
    pause: () => { setQueued(null); videoRef.current?.pause(); },
    open: (sec) => { if (goTo(sec)) tryPlay(); },
    position: () => (started ? videoRef.current?.currentTime : undefined),
    isFullscreen: () => full !== null,
    setFullscreen,
  }), [started, start, startSaved, goTo, tryPlay, showDock, full, setFullscreen]);

  // A quiz or a dialog opens: the video waits behind it.
  useEffect(() => { if (held) videoRef.current?.pause(); }, [held]);
  // Access lost while watching (the administrator changed the mode): the stream closes.
  useEffect(() => { if (lockedTier) setStarted(false); }, [lockedTier]);
  // The account changed: ask the server again.
  useEffect(() => { setDenied(null); }, [lockedTier, courseId]);

  // ── The stream, opened when the learner starts it ──
  useEffect(() => {
    const el = videoRef.current;
    if (!started || !el) return;
    let gone = false;
    let hls: Hls | null = null;
    setLoading(true);
    setError(null);
    const source = apiUrl(`/learn/video/${streamId}/playlist.m3u8?course=${encodeURIComponent(courseId)}&v=${epoch}`);
    const apiOrigin = new URL(source, window.location.href).origin;
    const ready = () => {
      if (gone) return;
      setLoading(false);
      el.playbackRate = live.current.speed;
      if (begin.current.play) tryPlay();
    };
    /** Opens the stream again where it was (its pass lasts a few minutes). */
    const reopen = () => {
      reloads.current += 1;
      begin.current = { sec: el.currentTime || begin.current.sec, play: !el.paused };
      setEpoch(n => n + 1);
    };
    const onNativeError = () => { if (gone || !el.src) return; if (reloads.current < 1) reopen(); else { setLoading(false); setError('network'); } };

    (async () => {
      try {
        const { default: HlsPlayer } = await import('hls.js');
        if (gone) return;
        if (HlsPlayer.isSupported()) {
          hls = new HlsPlayer({
            maxBufferLength: 30,
            maxMaxBufferLength: 60,
            startPosition: begin.current.sec > 0 ? begin.current.sec : -1,
            // The session cookie goes to our own server only, not to the media storage.
            xhrSetup: (xhr, url) => { xhr.withCredentials = new URL(url, window.location.href).origin === apiOrigin; },
          });
          hls.on(HlsPlayer.Events.MANIFEST_PARSED, ready);
          hls.on(HlsPlayer.Events.FRAG_BUFFERED, () => { reloads.current = 0; });
          hls.on(HlsPlayer.Events.ERROR, (_e, data) => {
            if (!data.fatal || gone) return;
            const status = data.response?.code;
            const refused = status === 401 || status === 403;
            if (refused && String(data.details).includes('manifest')) {
              const needs: Tier = status === 401 ? 'free' : 'premium';
              setLoading(false);
              setDenied(needs);
              setStarted(false);
              live.current.onUnlock(needs);
              return;
            }
            if (reloads.current < 1) {
              if (data.type === HlsPlayer.ErrorTypes.MEDIA_ERROR) { reloads.current += 1; hls?.recoverMediaError(); return; }
              if (refused) { reopen(); return; }
            }
            setLoading(false);
            setError('network');
          });
          hls.loadSource(source);
          hls.attachMedia(el);
        } else if (el.canPlayType('application/vnd.apple.mpegurl')) {
          // Older iPhones play the stream themselves.
          el.crossOrigin = 'use-credentials';
          el.src = source;
          el.addEventListener('error', onNativeError);
          el.addEventListener('loadedmetadata', () => { if (!gone && begin.current.sec > 0) el.currentTime = begin.current.sec; ready(); }, { once: true });
        } else {
          setLoading(false);
          setError('browser');
        }
      } catch {
        if (!gone) { setLoading(false); setError('network'); }
      }
    })();
    return () => {
      gone = true;
      hls?.destroy();
      el.removeEventListener('error', onNativeError);
      if (el.src && !hls) { el.removeAttribute('src'); el.load(); }
    };
  }, [started, epoch, courseId, streamId, tryPlay]);

  // ── Captions, loaded the first time they are asked for ──
  useEffect(() => {
    if (!captionsOn || cues) return;
    let gone = false;
    fetch(apiUrl(`/learn/video/${streamId}/captions.vtt?course=${encodeURIComponent(courseId)}`), { credentials: 'include' })
      .then(r => (r.ok ? r.text() : ''))
      .then(raw => { if (!gone) setCues(parseVtt(raw)); })
      .catch(() => { /* the video plays without them */ });
    return () => { gone = true; };
  }, [captionsOn, cues, streamId, courseId]);
  const cue = captionsOn ? cues?.find(c => time >= c.start && time <= c.end)?.text : undefined;

  const changeVolume = (v: number) => {
    const el = videoRef.current;
    setVolume(v);
    setMuted(v === 0);
    if (el) { el.volume = v; el.muted = v === 0; }
    showDock();
  };
  const toggleMute = () => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = !el.muted;
    setMuted(el.muted);
    showDock();
  };
  const nextSpeed = () => {
    const speeds = free ? SPEEDS : FIRST_SPEEDS;
    const s = speeds[(speeds.indexOf(speed) + 1) % speeds.length];
    setSpeed(s);
    if (videoRef.current) videoRef.current.playbackRate = s;
    showDock();
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (held || e.ctrlKey || e.metaKey || e.altKey) return;
    const on = e.target as HTMLElement;
    // Space on a button presses the button; arrows on the volume change the volume.
    if (e.key === ' ' && on.tagName === 'BUTTON') return;
    if (on.tagName === 'INPUT') return;
    const act: Record<string, () => void> = {
      ' ': toggle, k: toggle, arrowleft: () => skip(-10), j: () => skip(-10), arrowright: () => skip(10), l: () => skip(10),
      m: toggleMute, c: () => setCaptionsOn(v => !v), f: () => setFullscreen(full === null), ...(full === 'page' ? { escape: () => setFullscreen(false) } : {}),
    };
    const run = act[e.key.toLowerCase()];
    if (!run) return;
    e.preventDefault();
    run();
  };

  // ── Timeline: hover to see the part, click or drag to go there ──
  const secAt = (clientX: number) => {
    const box = barRef.current?.getBoundingClientRect();
    if (!box?.width) return 0;
    return Math.max(0, Math.min(1, (clientX - box.left) / box.width)) * duration;
  };
  /** Where the open part of the video ends. */
  const edge = free ? Infinity : Math.max(far.current, time);
  const shown = drag === null ? time : Math.min(drag, edge);
  const tip = drag ?? hover;
  const stopSecs = useMemo(() => new Set(open.map(s => s.sec)), [open]);
  const quizEnds = useMemo(() => {
    const last = new Map<string, number>();
    for (const p of video.parts) if (p.lessonId) last.set(p.lessonId, p.endSec);
    return new Set(last.values());
  }, [video]);
  const idle = started && !playing && !loading && !held && !error;

  return (
    <div
      ref={stageRef}
      className={`cvp-stage${full ? ' is-full' : ''}${full === 'page' ? ' is-page' : ''}${!playing || dockOn || drag !== null ? ' is-dock-on' : ''}`}
      tabIndex={0}
      role="region"
      aria-label={t.player(title)}
      onPointerMove={showDock}
      onMouseLeave={() => { if (playing) setDockOn(false); }}
      onKeyDown={onKeyDown}
      onContextMenu={e => e.preventDefault()}
    >
      <video
        ref={videoRef}
        className="cvp-video"
        playsInline
        preload="none"
        disablePictureInPicture
        disableRemotePlayback
        controlsList="nodownload noplaybackrate noremoteplayback"
        onLoadedMetadata={e => { const d = e.currentTarget.duration; if (Number.isFinite(d) && d > 0) setDuration(d); }}
        onSeeking={e => {
          // Media keys and headphones can also ask to jump: never further than what was watched.
          const el = e.currentTarget;
          if (!live.current.free && el.currentTime > far.current + 1) { el.currentTime = far.current; sayInOrder(); }
        }}
        onWaiting={() => setLoading(true)}
        onCanPlay={() => setLoading(false)}
        onPlay={e => {
          // Also reached by the keyboard's or the phone's own play button.
          if (live.current.held) e.currentTarget.pause(); else checkStop();
        }}
        onPlaying={e => { setLoading(false); setPlaying(true); onPlaying(true, e.currentTarget.currentTime); showDock(); }}
        onPause={e => { setPlaying(false); setDockOn(true); onPlaying(false, e.currentTarget.currentTime); }}
        onTimeUpdate={e => {
          const el = e.currentTarget;
          if (!el.seeking && !el.paused) far.current = Math.max(far.current, el.currentTime);
          if (!el.paused && checkStop()) return;
          setTime(el.currentTime);
          if (el.buffered.length) setBuffered(el.buffered.end(el.buffered.length - 1));
          // Before the first pictures arrive, the time says 0, not where the learner was.
          if (!el.seeking && el.readyState >= 2) onTime(el.currentTime);
        }}
        onEnded={e => {
          setPlaying(false);
          setDockOn(true);
          const stop = stopAhead(live.current.open, e.currentTarget.currentTime - 1, live.current.levelled);
          if (stop) waitAt(stop); else live.current.onEnded();
        }}
      />

      {started && <div className="cvp-scrim" onClick={toggle} onDoubleClick={() => setFullscreen(full === null)} aria-hidden />}
      <p className={`cvp-note${note ? ' is-on' : ''}`} role="status">{note && <><LockFilled aria-hidden /> {t.inOrder}</>}</p>
      {cue && <p className="cvp-captions" lang="en"><span>{cue}</span></p>}

      {!started && (
        <button type="button" className="cvp-poster" onClick={toggle}>
          <img src={mediaUrl(`/learn/video/hls/${streamId}/poster.jpg`)} alt="" draggable={false} decoding="async" />
          {!queued && <span className="cvp-bigplay" aria-hidden>{tier === 'premium' ? <CrownFilled /> : tier ? <LockOutlined /> : <CaretRightFilled />}</span>}
          <span className="cvp-poster-copy">
            <strong>{tier === 'premium' ? t.unlockPremium : tier ? t.unlockFree : startSec > 0 ? t.posterResume(formatVideoTime(startSec)) : t.posterPlay(formatVideoTime(video.durationSec))}</strong>
            <small>{t.posterMeta(video.parts.length)}</small>
          </span>
        </button>
      )}
      {idle && <button type="button" className="cvp-bigplay is-btn" onClick={toggle} aria-label={t.play}><CaretRightFilled /></button>}
      {(started ? loading && !error : !!queued) && <div className="cvp-loader" role="status" aria-label={t.buffering}><span className="cvp-spinner" /></div>}
      {error && (
        <div className="cvp-error" role="alert">
          <p>{error === 'browser' ? t.errorBrowser : t.errorNetwork}</p>
          {error === 'network' && (
            <button type="button" className="lp-btn lp-btn-light" onClick={() => { reloads.current = 0; begin.current = { sec: videoRef.current?.currentTime || begin.current.sec, play: true }; setEpoch(n => n + 1); }}>
              <ReloadOutlined /> {t.retry}
            </button>
          )}
        </div>
      )}

      {started && !error && (
        <div className="cvp-dock">
          <div
            ref={barRef}
            className="cvp-bar"
            role="slider"
            tabIndex={0}
            aria-label={t.timeline}
            aria-valuemin={0}
            aria-valuemax={Math.round(duration)}
            aria-valuenow={Math.round(shown)}
            aria-valuetext={`${formatVideoTime(shown)} · ${partTitle(partAt(video, shown))}`}
            onPointerDown={e => { if (e.button !== 0) return; e.currentTarget.setPointerCapture(e.pointerId); setDrag(secAt(e.clientX)); }}
            onPointerMove={e => { const s = secAt(e.clientX); if (drag !== null) setDrag(s); else if (e.pointerType === 'mouse') setHover(s); }}
            onPointerUp={e => { if (drag === null) return; setDrag(null); setHover(null); goTo(secAt(e.clientX)); }}
            onPointerCancel={() => setDrag(null)}
            onPointerLeave={() => setHover(null)}
          >
            {tip !== null && (
              <p className="cvp-tip" style={{ left: `${Math.max(12, Math.min(88, (tip / duration) * 100))}%` }}>
                {tip > edge + 0.5 && <LockFilled aria-hidden />}<b>{formatVideoTime(tip)}</b><span>{partTitle(partAt(video, tip))}</span>
              </p>
            )}
            <div className="cvp-segs" aria-hidden>
              {video.parts.map(p => {
                const span = p.endSec - p.startSec;
                const fill = (sec: number) => `scaleX(${Math.max(0, Math.min(1, (sec - p.startSec) / span))})`;
                return (
                  <span key={p.id} className={`cvp-seg${p.startSec > edge ? ' is-locked' : ''}`} style={{ flexGrow: span }}>
                    <i className="is-buf" style={{ transform: fill(free ? buffered : edge) }} />
                    <i className="is-fill" style={{ transform: fill(shown) }} />
                    {quizEnds.has(p.endSec) && <em className={stopSecs.has(p.endSec) ? '' : 'is-done'} />}
                  </span>
                );
              })}
            </div>
            <span className="cvp-thumb" style={{ left: `${Math.min(100, (shown / duration) * 100)}%` }} aria-hidden />
          </div>
          <div className="cvp-controls">
            <button type="button" className="cvp-btn is-play" onClick={toggle} aria-label={playing ? t.pause : t.play}>{playing ? <PauseOutlined /> : <CaretRightFilled />}</button>
            <button type="button" className="cvp-btn is-skip" onClick={() => skip(-10)} aria-label={t.back10} title={t.back10}>−10</button>
            <button type="button" className={`cvp-btn is-skip${edge - time > 1 ? '' : ' is-shut'}`} aria-disabled={edge - time <= 1} onClick={() => skip(10)} aria-label={t.forward10} title={t.forward10}>+10</button>
            <span className="cvp-vol">
              <button type="button" className={`cvp-btn${muted ? ' is-off' : ''}`} onClick={toggleMute} aria-label={muted ? t.unmute : t.mute}><SoundOutlined /></button>
              <input type="range" min={0} max={1} step={0.05} value={muted ? 0 : volume} aria-label={t.volume} onChange={e => changeVolume(Number(e.target.value))} />
            </span>
            <span className="cvp-time">{formatVideoTime(shown)} / {formatVideoTime(duration)}</span>
            <span className="cvp-gap" />
            <button type="button" className={`cvp-btn is-text${captionsOn ? ' is-on' : ''}`} onClick={() => setCaptionsOn(v => !v)} aria-pressed={captionsOn} aria-label={t.captions} title={t.captions}>CC</button>
            <button type="button" className="cvp-btn is-text" onClick={nextSpeed} aria-label={`${t.speed}: ${speed}×`} title={t.speed}>{speed}×</button>
            {!full && <button type="button" className="cvp-btn is-wide" onClick={onWide} aria-pressed={wide} aria-label={wide ? t.normal : t.wide} title={wide ? t.normal : t.wide}>{wide ? <CompressOutlined /> : <ExpandOutlined />}</button>}
            <button type="button" className="cvp-btn" onClick={() => setFullscreen(full === null)} aria-label={full ? t.exitFullscreen : t.fullscreen} title={full ? t.exitFullscreen : t.fullscreen}>{full ? <FullscreenExitOutlined /> : <FullscreenOutlined />}</button>
          </div>
        </div>
      )}
    </div>
  );
}
