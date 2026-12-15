import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircleFilled,
  CompressOutlined,
  CrownFilled,
  ExpandOutlined,
  FullscreenExitOutlined,
  FullscreenOutlined,
  LockOutlined,
  PauseOutlined,
  PlayCircleFilled,
  ReloadOutlined,
  SoundOutlined,
} from '@ant-design/icons';
import type Hls from 'hls.js';
import { apiUrl } from '../account/api';
import type { Tier } from '../access';
import { MEDIA_BASE, mediaUrl } from '../mediaUrl';
import type { Lang } from '../types';
import {
  chapterAtTime,
  formatVideoTime,
  pickText,
  type CourseVideoChapter,
  type CourseVideoMeta,
} from './courseVideos';

interface VttCue {
  start: number;
  end: number;
  text: string;
}

function parseVttTime(stamp: string): number {
  const parts = stamp.trim().replace(',', '.').split(':');
  if (parts.length === 3) {
    return Number(parts[0]) * 3600 + Number(parts[1]) * 60 + Number(parts[2]);
  }
  if (parts.length === 2) {
    return Number(parts[0]) * 60 + Number(parts[1]);
  }
  return Number(stamp) || 0;
}

function parseVtt(raw: string): VttCue[] {
  const blocks = raw.replace(/\r\n/g, '\n').split(/\n{2,}/);
  const cues: VttCue[] = [];
  for (const block of blocks) {
    const lines = block.split('\n').map((l) => l.trim()).filter(Boolean);
    const timeIdx = lines.findIndex((l) => l.includes('-->'));
    if (timeIdx < 0) continue;
    const [a, b] = lines[timeIdx].split('-->').map((s) => s.trim().split(' ')[0]);
    const start = parseVttTime(a);
    const end = parseVttTime(b);
    const text = lines.slice(timeIdx + 1).join(' ').trim();
    if (Number.isFinite(start) && Number.isFinite(end) && end > start && text) {
      cues.push({ start, end, text });
    }
  }
  return cues;
}

export interface SeekRequest {
  sec: number;
  seq: number;
  autoplay?: boolean;
}

export interface CheckpointPrompt {
  chapter: CourseVideoChapter;
  quizCount: number;
  onStartQuiz: () => void;
  onContinue: () => void;
}

interface Props {
  courseId: string;
  courseTitle: string;
  video: CourseVideoMeta;
  lang: Lang;
  watermarkText: string;
  activeChapterId: string;
  lessonQuizStatus?: Record<string, { best?: number; quizCount: number }>;
  seekRequest?: SeekRequest | null;
  locked?: { tier: Tier; onUnlock: () => void };
  onAccessDenied?: (needed: Tier) => void;
  forcePause?: boolean;
  checkpoint?: CheckpointPrompt | null;
  toastBanner?: { label: string; cta: string; onClick: () => void } | null;
  endedOverlay?: React.ReactNode;
  cinemaMode: boolean;
  onToggleCinema: () => void;
  onTimeUpdate: (sec: number, dur: number) => void;
  onPlayingChange: (playing: boolean) => void;
  onEnded: () => void;
  onChapterChange: (chapter: CourseVideoChapter) => void;
}

const SPEEDS = [0.75, 1, 1.25, 1.5] as const;
const WATERMARK_SLOTS = ['top-right', 'bottom-right', 'top-left', 'bottom-left'] as const;

export function CourseVideoPlayer({
  courseId,
  courseTitle,
  video,
  lang,
  watermarkText,
  activeChapterId,
  lessonQuizStatus,
  seekRequest,
  locked,
  onAccessDenied,
  forcePause = false,
  checkpoint,
  toastBanner,
  endedOverlay,
  cinemaMode,
  onToggleCinema,
  onTimeUpdate,
  onPlayingChange,
  onEnded,
  onChapterChange,
}: Props) {
  const fr = lang === 'fr';
  const stageRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const hlsRef = useRef<Hls | null>(null);
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const pendingSeekRef = useRef<number | null>(null);
  const hideTimerRef = useRef<number | null>(null);
  const tokenRetryRef = useRef(0);
  const lastChapterRef = useRef(activeChapterId);

  const [streamStarted, setStreamStarted] = useState(false);
  const [streamEpoch, setStreamEpoch] = useState(0);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [deniedTier, setDeniedTier] = useState<Tier | null>(null);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(video.durationSec);
  const [bufferedEnd, setBufferedEnd] = useState(0);
  const [volume, setVolume] = useState(1);
  const [muted, setMuted] = useState(false);
  const [speed, setSpeed] = useState<number>(1);
  const [captionsOn, setCaptionsOn] = useState(false);
  const [cues, setCues] = useState<VttCue[]>([]);
  const [fullscreen, setFullscreen] = useState(false);
  const [controlsVisible, setControlsVisible] = useState(true);
  const [hoverTime, setHoverTime] = useState<{ sec: number; pct: number; chapter: CourseVideoChapter } | null>(null);
  const [watermarkSlot, setWatermarkSlot] = useState(0);

  const scheduleHideControls = useCallback(() => {
    if (hideTimerRef.current) window.clearTimeout(hideTimerRef.current);
    setControlsVisible(true);
    hideTimerRef.current = window.setTimeout(() => {
      if (videoRef.current && !videoRef.current.paused) {
        setControlsVisible(false);
      }
    }, 2600);
  }, []);

  // Rotate watermark corner cleanly while video plays
  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setWatermarkSlot((n) => (n + 1) % WATERMARK_SLOTS.length);
    }, 24000);
    return () => window.clearInterval(id);
  }, [playing]);

  // Keep fullscreen state synced with browser Escape key
  useEffect(() => {
    const onFs = () => setFullscreen(document.fullscreenElement === stageRef.current);
    document.addEventListener('fullscreenchange', onFs);
    return () => document.removeEventListener('fullscreenchange', onFs);
  }, []);

  // Pause video immediately when an overlay quiz or checkpoint opens
  useEffect(() => {
    if (forcePause && videoRef.current && !videoRef.current.paused) {
      videoRef.current.pause();
    }
  }, [forcePause]);

  const streamId = video.streamId || courseId;

  // Fetch WebVTT captions once the user starts watching
  useEffect(() => {
    if (!streamStarted || cues.length > 0) return;
    let cancelled = false;
    const vttUrl = MEDIA_BASE
      ? mediaUrl(video.captionsPath || `/learn/video/hls/${streamId}/en.vtt`)
      : apiUrl(`/learn/video/${streamId}/captions.vtt`);
    fetch(vttUrl, { credentials: MEDIA_BASE ? 'omit' : 'include' })
      .then((r) => (r.ok ? r.text() : ''))
      .then((txt) => {
        if (!cancelled && txt) setCues(parseVtt(txt));
      })
      .catch(() => { /* optional captions */ });
    return () => { cancelled = true; };
  }, [streamStarted, streamId, video.captionsPath, cues.length]);

  // Attach protected AES-128 HLS stream only after playback is initiated
  useEffect(() => {
    if (!streamStarted || locked) return;
    const el = videoRef.current;
    if (!el) return;

    let destroyed = false;
    setLoading(true);
    setErrorMsg(null);

    const playlistUrl = apiUrl(`/learn/video/${streamId}/playlist.m3u8?course=${encodeURIComponent(courseId)}&v=${streamEpoch}`);
    const apiOrigin = typeof window !== 'undefined'
      ? new URL(apiUrl('/'), window.location.href).origin
      : '';

    (async () => {
      try {
        const mod = await import('hls.js');
        if (destroyed) return;
        const HlsCtor = mod.default;

        if (HlsCtor.isSupported()) {
          const hls = new HlsCtor({
            enableWorker: true,
            maxBufferLength: 30,
            maxMaxBufferLength: 60,
            xhrSetup(xhr, url) {
              try {
                xhr.withCredentials = new URL(url, window.location.href).origin === apiOrigin;
              } catch {
                xhr.withCredentials = false;
              }
            },
          });
          hlsRef.current = hls;

          hls.on(HlsCtor.Events.MANIFEST_PARSED, () => {
            if (destroyed) return;
            setLoading(false);
            tokenRetryRef.current = 0;
            const target = pendingSeekRef.current;
            if (target !== null && Number.isFinite(target)) {
              el.currentTime = Math.max(0, Math.min(target, video.durationSec));
              pendingSeekRef.current = null;
            }
            el.playbackRate = speed;
            el.play().catch(() => {});
          });

          hls.on(HlsCtor.Events.ERROR, (_evt, data) => {
            if (!data.fatal || destroyed) return;
            const status = data.response?.code;
            const details = String(data.details || '');
            if ((status === 401 || status === 403) && details.includes('manifest')) {
              const tier: Tier = status === 401 ? 'free' : 'premium';
              setLoading(false);
              setDeniedTier(tier);
              setStreamStarted(false);
              onAccessDenied?.(tier);
              return;
            }
            if ((status === 401 || status === 403) && tokenRetryRef.current < 1) {
              tokenRetryRef.current += 1;
              pendingSeekRef.current = el.currentTime || 0;
              setStreamEpoch((n) => n + 1);
              return;
            }
            if (data.type === HlsCtor.ErrorTypes.MEDIA_ERROR && tokenRetryRef.current < 1) {
              tokenRetryRef.current += 1;
              hls.recoverMediaError();
              return;
            }
            setLoading(false);
            setErrorMsg(
              fr
                ? 'Impossible de charger le flux vidéo protégé. Vérifiez votre connexion et réessayez.'
                : 'Unable to load the protected video stream. Please check your connection and try again.'
            );
          });

          hls.loadSource(playlistUrl);
          hls.attachMedia(el);
          return;
        }

        // Safari / iOS native HLS fallback
        if (el.canPlayType('application/vnd.apple.mpegurl')) {
          el.crossOrigin = 'use-credentials';
          el.src = playlistUrl;
          const onMeta = () => {
            if (destroyed) return;
            setLoading(false);
            const target = pendingSeekRef.current;
            if (target !== null && Number.isFinite(target)) {
              el.currentTime = Math.max(0, Math.min(target, video.durationSec));
              pendingSeekRef.current = null;
            }
            el.playbackRate = speed;
            el.play().catch(() => {});
          };
          el.addEventListener('loadedmetadata', onMeta, { once: true });
          return;
        }

        setLoading(false);
        setErrorMsg(fr ? 'Votre navigateur ne prend pas en charge la lecture vidéo chiffrée.' : 'Your browser does not support encrypted HLS playback.');
      } catch {
        if (!destroyed) {
          setLoading(false);
          setErrorMsg(fr ? 'Erreur de chargement du lecteur vidéo.' : 'Could not initialize the video player.');
        }
      }
    })();

    return () => {
      destroyed = true;
      if (hlsRef.current) {
        hlsRef.current.destroy();
        hlsRef.current = null;
      }
    };
    // speed synced separately below
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [streamStarted, streamEpoch, courseId, streamId, locked, fr, video.durationSec]);

  const effectiveLocked = locked || (deniedTier ? { tier: deniedTier, onUnlock: () => onAccessDenied?.(deniedTier) } : undefined);

  // Apply external seek requests (chapter clicks, hero Play button, post-quiz resume)
  useEffect(() => {
    if (!seekRequest || seekRequest.seq <= 0) return;
    if (effectiveLocked) {
      effectiveLocked.onUnlock();
      return;
    }
    if (!streamStarted) {
      pendingSeekRef.current = seekRequest.sec;
      setStreamStarted(true);
      scheduleHideControls();
      return;
    }
    const el = videoRef.current;
    if (!el) return;
    el.currentTime = Math.max(0, Math.min(seekRequest.sec, duration || video.durationSec));
    setCurrentTime(el.currentTime);
    if (seekRequest.autoplay !== false) {
      el.play().catch(() => {});
    }
    scheduleHideControls();
  }, [seekRequest, effectiveLocked, streamStarted, duration, video.durationSec, scheduleHideControls]);

  const togglePlay = useCallback(() => {
    if (effectiveLocked) {
      effectiveLocked.onUnlock();
      return;
    }
    if (!streamStarted) {
      setStreamStarted(true);
      scheduleHideControls();
      return;
    }
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => {});
    } else {
      el.pause();
    }
    scheduleHideControls();
  }, [effectiveLocked, streamStarted, scheduleHideControls]);

  const seekBy = useCallback((deltaSec: number) => {
    const el = videoRef.current;
    if (!el || !streamStarted) return;
    const maxD = Number.isFinite(el.duration) && el.duration > 0 ? el.duration : video.durationSec;
    el.currentTime = Math.max(0, Math.min(maxD, el.currentTime + deltaSec));
    setCurrentTime(el.currentTime);
    scheduleHideControls();
  }, [streamStarted, video.durationSec, scheduleHideControls]);

  const toggleMute = useCallback(() => {
    const el = videoRef.current;
    if (!el) return;
    const nextMuted = !el.muted;
    el.muted = nextMuted;
    setMuted(nextMuted);
    scheduleHideControls();
  }, [scheduleHideControls]);

  const handleVolumeChange = useCallback((val: number) => {
    const el = videoRef.current;
    setVolume(val);
    if (el) {
      el.volume = val;
      el.muted = val === 0;
    }
    setMuted(val === 0);
    scheduleHideControls();
  }, [scheduleHideControls]);

  const cycleSpeed = useCallback(() => {
    const idx = SPEEDS.indexOf(speed as (typeof SPEEDS)[number]);
    const next = SPEEDS[(idx + 1) % SPEEDS.length];
    setSpeed(next);
    if (videoRef.current) videoRef.current.playbackRate = next;
    scheduleHideControls();
  }, [speed, scheduleHideControls]);

  const toggleFullscreen = useCallback(() => {
    const stage = stageRef.current;
    if (!stage) return;
    if (document.fullscreenElement === stage) {
      document.exitFullscreen().catch(() => {});
    } else {
      stage.requestFullscreen?.().catch(() => {});
    }
    scheduleHideControls();
  }, [scheduleHideControls]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if ((e.ctrlKey || e.metaKey) && ['s', 'S', 'u', 'U'].includes(e.key)) {
      e.preventDefault();
      return;
    }
    const target = e.target as HTMLElement | null;
    if (target && ['INPUT', 'TEXTAREA', 'BUTTON'].includes(target.tagName) && e.key === ' ') return;
    switch (e.key) {
      case ' ':
      case 'k':
      case 'K':
        e.preventDefault();
        togglePlay();
        break;
      case 'ArrowLeft':
      case 'j':
      case 'J':
        e.preventDefault();
        seekBy(-10);
        break;
      case 'ArrowRight':
      case 'l':
      case 'L':
        e.preventDefault();
        seekBy(10);
        break;
      case 'm':
      case 'M':
        e.preventDefault();
        toggleMute();
        break;
      case 'c':
      case 'C':
        e.preventDefault();
        setCaptionsOn((v) => !v);
        break;
      case 'f':
      case 'F':
        e.preventDefault();
        toggleFullscreen();
        break;
    }
  };

  // Segmented timeline mouse & touch seek helpers
  const secFromClientX = (clientX: number) => {
    const bar = timelineRef.current;
    if (!bar) return 0;
    const rect = bar.getBoundingClientRect();
    const pct = Math.max(0, Math.min(1, (clientX - rect.left) / Math.max(1, rect.width)));
    const totalDur = duration || video.durationSec;
    return { pct: pct * 100, sec: pct * totalDur };
  };

  const handleTimelineMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const res = secFromClientX(e.clientX);
    if (!res) return;
    setHoverTime({ sec: res.sec, pct: res.pct, chapter: chapterAtTime(video, res.sec) });
  };

  const handleTimelineClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const res = secFromClientX(e.clientX);
    if (!res) return;
    if (effectiveLocked) {
      effectiveLocked.onUnlock();
      return;
    }
    if (!streamStarted) {
      pendingSeekRef.current = res.sec;
      setStreamStarted(true);
      return;
    }
    if (videoRef.current) {
      videoRef.current.currentTime = res.sec;
      setCurrentTime(res.sec);
      scheduleHideControls();
    }
  };

  const activeChapter = useMemo(() => chapterAtTime(video, currentTime), [video, currentTime]);
  const activeCue = useMemo(() => {
    if (!captionsOn || !cues.length) return '';
    return cues.find((c) => currentTime >= c.start && currentTime <= c.end)?.text || '';
  }, [captionsOn, cues, currentTime]);

  const effectiveDuration = duration || video.durationSec;
  const playPct = effectiveDuration > 0 ? Math.min(100, (currentTime / effectiveDuration) * 100) : 0;
  const showDock = !playing || controlsVisible || !!checkpoint || !!endedOverlay;

  return (
    <div
      ref={stageRef}
      className={`cvp-stage${cinemaMode ? ' is-cinema' : ''}${fullscreen ? ' is-fs' : ''}${showDock ? ' is-dock-on' : ''}`}
      tabIndex={0}
      role="region"
      aria-label={fr ? `Lecteur vidéo : ${courseTitle}` : `Video player: ${courseTitle}`}
      onMouseMove={scheduleHideControls}
      onMouseLeave={() => playing && setControlsVisible(false)}
      onKeyDown={handleKeyDown}
      onContextMenu={(e) => e.preventDefault()}
    >
      {/* Hidden native controls, disabled PiP/download/remote playback */}
      <video
        ref={videoRef}
        className="cvp-video"
        playsInline
        preload="none"
        disablePictureInPicture
        disableRemotePlayback
        controlsList="nodownload noplaybackrate noremoteplayback"
        onContextMenu={(e) => e.preventDefault()}
        onDragStart={(e) => e.preventDefault()}
        onLoadedMetadata={(e) => {
          const el = e.currentTarget;
          if (Number.isFinite(el.duration) && el.duration > 0) setDuration(el.duration);
        }}
        onWaiting={() => setLoading(true)}
        onPlaying={() => {
          setLoading(false);
          setPlaying(true);
          onPlayingChange(true);
          scheduleHideControls();
        }}
        onPause={() => {
          setPlaying(false);
          onPlayingChange(false);
          setControlsVisible(true);
        }}
        onTimeUpdate={(e) => {
          const el = e.currentTarget;
          const t = el.currentTime;
          const d = Number.isFinite(el.duration) && el.duration > 0 ? el.duration : video.durationSec;
          setCurrentTime(t);
          setDuration(d);
          if (el.buffered.length > 0) {
            setBufferedEnd(el.buffered.end(el.buffered.length - 1));
          }
          onTimeUpdate(t, d);
          const ch = chapterAtTime(video, t);
          if (ch.id !== lastChapterRef.current) {
            lastChapterRef.current = ch.id;
            onChapterChange(ch);
          }
        }}
        onEnded={() => {
          setPlaying(false);
          onPlayingChange(false);
          setControlsVisible(true);
          onEnded();
        }}
      />

      {/* Click-capture protection scrim */}
      <div
        className="cvp-scrim"
        onClick={togglePlay}
        onDoubleClick={toggleFullscreen}
        onContextMenu={(e) => e.preventDefault()}
        onDragStart={(e) => e.preventDefault()}
        aria-hidden
      />

      {/* Moving deterrent watermark */}
      {streamStarted && !errorMsg && (
        <div className={`cvp-watermark pos-${WATERMARK_SLOTS[watermarkSlot]}`} aria-hidden>
          <span>Learn French with Natives · {watermarkText}</span>
        </div>
      )}

      {/* Live WebVTT Captions (optional high-contrast toggle via CC) */}
      {streamStarted && activeCue && !checkpoint && !endedOverlay && (
        <div className="cvp-captions" aria-live="off">
          <span>{activeCue}</span>
        </div>
      )}

      {/* Non-blocking lesson checkpoint toast */}
      {toastBanner && !checkpoint && !endedOverlay && (
        <div className="cvp-toast" role="status">
          <span>{toastBanner.label}</span>
          <button type="button" onClick={toastBanner.onClick}>{toastBanner.cta}</button>
        </div>
      )}

      {/* Poster launch screen before first play */}
      {!streamStarted && (
        <div
          className="cvp-poster"
          onClick={togglePlay}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); togglePlay(); } }}
          aria-label={effectiveLocked
            ? (fr ? `Débloquer la vidéo du cours : ${courseTitle}` : `Unlock course video: ${courseTitle}`)
            : (fr ? `Lancer la vidéo du cours (${video.durationLabel})` : `Play course video (${video.durationLabel})`)}
        >
          <img
            src={mediaUrl(video.posterPath)}
            alt={courseTitle}
            draggable={false}
            onContextMenu={(e) => e.preventDefault()}
          />
          <div className="cvp-poster-scrim" />
          <div className="cvp-poster-center">
            <span className="cvp-poster-play" aria-hidden>
              {effectiveLocked ? (effectiveLocked.tier === 'premium' ? <CrownFilled style={{ color: '#b7791f' }} /> : <LockOutlined />) : <PlayCircleFilled />}
            </span>
            <p className="cvp-poster-cta">
              {effectiveLocked
                ? (effectiveLocked.tier === 'premium' ? (fr ? 'Débloquer avec Premium' : 'Unlock with Premium') : (fr ? 'Créer un compte gratuit pour regarder' : 'Sign in free to watch'))
                : (fr ? `Regarder la vidéo complète · ${video.durationLabel}` : `Watch complete course video · ${video.durationLabel}`)}
            </p>
            <p className="cvp-poster-meta">
              {fr
                ? `HD protégé · ${video.chapters.length} chapitres · Quiz interactifs intégrés`
                : `Protected HD · ${video.chapters.length} chapters · Synced interactive quizzes`}
            </p>
          </div>
        </div>
      )}

      {/* Buffering spinner */}
      {streamStarted && loading && !errorMsg && (
        <div className="cvp-loader" role="status" aria-label={fr ? 'Chargement' : 'Loading'}>
          <span className="cvp-spinner" />
        </div>
      )}

      {/* Error recovery */}
      {errorMsg && (
        <div className="cvp-center-card" role="alert">
          <p>{errorMsg}</p>
          <button
            type="button"
            className="lp-btn lp-btn-primary"
            onClick={() => {
              tokenRetryRef.current = 0;
              setErrorMsg(null);
              setStreamEpoch((n) => n + 1);
            }}
          >
            <ReloadOutlined /> {fr ? 'Réessayer' : 'Retry'}
          </button>
        </div>
      )}

      {/* Optional Lesson Checkpoint Overlay */}
      {checkpoint && (
        <div className="cvp-overlay-card">
          <div className="cvp-card-box">
            <span className="cvp-card-eyebrow">
              <CheckCircleFilled aria-hidden /> {fr ? `Leçon ${checkpoint.chapter.lessonNum} terminée` : `Lesson ${checkpoint.chapter.lessonNum} complete`}
            </span>
            <h3>{pickText(checkpoint.chapter.title, lang)}</h3>
            <p>
              {fr
                ? `Pratiquez ces acquis avec ${checkpoint.quizCount} exercices rapides avant de passer à la suite.`
                : `Lock this lesson in with ${checkpoint.quizCount} quick interactive exercises before continuing.`}
            </p>
            <div className="cvp-card-actions">
              <button type="button" className="lp-btn lp-btn-primary" onClick={checkpoint.onStartQuiz}>
                {fr ? `Faire le quiz (${checkpoint.quizCount})` : `Take Lesson ${checkpoint.chapter.lessonNum} Quiz (${checkpoint.quizCount})`}
              </button>
              <button type="button" className="lp-btn lp-btn-ghost" onClick={checkpoint.onContinue}>
                {fr ? 'Continuer la vidéo' : 'Continue Video'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* End-of-video completion bridge */}
      {endedOverlay && !checkpoint && (
        <div className="cvp-overlay-card">
          {endedOverlay}
        </div>
      )}

      {/* Bottom Bespoke Controls Dock */}
      {streamStarted && !errorMsg && (
        <div className="cvp-dock" onClick={(e) => e.stopPropagation()}>
          {/* Segmented Chapter Scrubber */}
          <div
            ref={timelineRef}
            className="cvp-timeline"
            role="slider"
            tabIndex={0}
            aria-label={fr ? 'Progression de la vidéo' : 'Video timeline'}
            aria-valuemin={0}
            aria-valuemax={Math.round(effectiveDuration)}
            aria-valuenow={Math.round(currentTime)}
            onMouseMove={handleTimelineMove}
            onMouseLeave={() => setHoverTime(null)}
            onClick={handleTimelineClick}
          >
            {hoverTime && (() => {
              const tipQuiz = hoverTime.chapter.lessonId ? lessonQuizStatus?.[hoverTime.chapter.lessonId] : undefined;
              return (
                <div className="cvp-hover-tip" style={{ left: `${Math.max(8, Math.min(92, hoverTime.pct))}%` }}>
                  <b>{formatVideoTime(hoverTime.sec)}</b>
                  <span>{pickText(hoverTime.chapter.title, lang)}</span>
                  {tipQuiz && tipQuiz.quizCount > 0 && (
                    <em className={tipQuiz.best !== undefined ? 'is-done' : ''}>
                      {tipQuiz.best !== undefined
                        ? `✓ ${Math.round(tipQuiz.best * 100)}%`
                        : `${fr ? 'Quiz' : 'Quiz'} · ${tipQuiz.quizCount}`}
                    </em>
                  )}
                </div>
              );
            })()}
            <div className="cvp-segments">
              {video.chapters.map((ch) => {
                const span = Math.max(0.5, ch.endSec - ch.startSec);
                const flexPct = (span / effectiveDuration) * 100;
                const fill = Math.max(0, Math.min(1, (currentTime - ch.startSec) / span));
                const buf = Math.max(0, Math.min(1, (bufferedEnd - ch.startSec) / span));
                const isActive = activeChapter.id === ch.id;
                const quizInfo = ch.kind === 'lesson' && ch.lessonId ? lessonQuizStatus?.[ch.lessonId] : undefined;
                return (
                  <div
                    key={ch.id}
                    className={`cvp-seg${isActive ? ' is-cur' : ''}${ch.kind === 'lesson' ? ' is-lesson' : ''}`}
                    style={{ width: `${flexPct}%` }}
                  >
                    <span className="cvp-seg-track">
                      <i className="cvp-seg-buf" style={{ transform: `scaleX(${buf})` }} />
                      <i className="cvp-seg-fill" style={{ transform: `scaleX(${fill})` }} />
                    </span>
                    {quizInfo && quizInfo.quizCount > 0 && (
                      <span
                        className={`cvp-seg-quiz-dot${quizInfo.best !== undefined ? ' is-done' : ''}`}
                        aria-hidden
                      />
                    )}
                  </div>
                );
              })}
            </div>
            <span className="cvp-thumb" style={{ left: `${playPct}%` }} />
          </div>

          <div className="cvp-controls">
            <div className="cvp-left">
              <button
                type="button"
                className="cvp-btn cvp-btn-play"
                onClick={togglePlay}
                aria-label={playing ? (fr ? 'Pause' : 'Pause') : (fr ? 'Lecture' : 'Play')}
              >
                {playing ? <PauseOutlined /> : <PlayCircleFilled />}
              </button>
              <button type="button" className="cvp-btn cvp-btn-skip" onClick={() => seekBy(-10)} title="-10s">
                −10s
              </button>
              <button type="button" className="cvp-btn cvp-btn-skip" onClick={() => seekBy(10)} title="+10s">
                +10s
              </button>
              <div className="cvp-vol">
                <button
                  type="button"
                  className="cvp-btn"
                  onClick={toggleMute}
                  aria-label={muted ? (fr ? 'Activer le son' : 'Unmute') : (fr ? 'Couper le son' : 'Mute')}
                >
                  <SoundOutlined />
                  {muted && <span className="cvp-mute-slash" />}
                </button>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={muted ? 0 : volume}
                  aria-label={fr ? 'Volume' : 'Volume'}
                  onChange={(e) => handleVolumeChange(Number(e.target.value))}
                />
              </div>
              <span className="cvp-time">
                {formatVideoTime(currentTime)} <i>/</i> {formatVideoTime(effectiveDuration)}
              </span>
            </div>

            <div className="cvp-right">
              <button
                type="button"
                className={`cvp-btn cvp-btn-pill${captionsOn ? ' is-active' : ''}`}
                onClick={() => setCaptionsOn((v) => !v)}
                aria-pressed={captionsOn}
                title={fr ? 'Sous-titres (C)' : 'Captions (C)'}
              >
                CC
              </button>
              <button
                type="button"
                className="cvp-btn cvp-btn-pill"
                onClick={cycleSpeed}
                title={fr ? 'Vitesse de lecture' : 'Playback speed'}
              >
                {speed}×
              </button>
              <button
                type="button"
                className="cvp-btn"
                onClick={onToggleCinema}
                title={cinemaMode ? (fr ? 'Vue standard' : 'Standard view') : (fr ? 'Mode cinéma' : 'Cinema mode')}
              >
                {cinemaMode ? <CompressOutlined /> : <ExpandOutlined />}
              </button>
              <button
                type="button"
                className="cvp-btn"
                onClick={toggleFullscreen}
                title={fr ? 'Plein écran (F)' : 'Fullscreen (F)'}
              >
                {fullscreen ? <FullscreenExitOutlined /> : <FullscreenOutlined />}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
