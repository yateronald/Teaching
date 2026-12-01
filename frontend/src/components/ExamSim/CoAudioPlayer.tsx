import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Button } from 'antd';
import { LoadingOutlined, ReloadOutlined, SoundOutlined, UndoOutlined, WarningOutlined } from '@ant-design/icons';
import { useTr } from '../../utils/useTr';

interface Props {
  src?: string;
  failed?: boolean;
  onRetry?: () => void;
  label?: string;
  hotkeyEnabled?: boolean;
  compact?: boolean;
}

const fmtClock = (secs: number) => {
  if (!Number.isFinite(secs) || secs <= 0) return '0:00';
  const total = Math.floor(secs);
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
};

export default function CoAudioPlayer({
  src,
  failed,
  onRetry,
  label,
  hotkeyEnabled = false,
  compact = false,
}: Props) {
  const { tr } = useTr();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playCount, setPlayCount] = useState(0);
  const countedPlayRef = useRef(false);

  // Reset state cleanly whenever recording URL changes across questions.
  useEffect(() => {
    const el = audioRef.current;
    if (el) {
      el.pause();
      el.currentTime = 0;
    }
    setPlaying(false);
    setCurrent(0);
    setDuration(0);
    setPlayCount(0);
    countedPlayRef.current = false;
  }, [src]);

  const togglePlay = useCallback(() => {
    const el = audioRef.current;
    if (!el || !src) return;
    if (!el.paused && !el.ended) {
      el.pause();
      return;
    }
    if (el.ended) {
      el.currentTime = 0;
      countedPlayRef.current = false;
    }
    void el.play().catch(() => {
      setPlaying(false);
    });
  }, [src]);

  const rewindFive = useCallback(() => {
    const el = audioRef.current;
    if (!el || !src) return;
    const next = Math.max(0, el.currentTime - 5);
    el.currentTime = next;
    setCurrent(next);
  }, [src]);

  const toggleMute = useCallback(() => {
    const el = audioRef.current;
    if (!el) return;
    const next = !el.muted;
    el.muted = next;
    setMuted(next);
  }, []);

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    const el = audioRef.current;
    if (!el || !Number.isFinite(val)) return;
    el.currentTime = val;
    setCurrent(val);
  };

  useEffect(() => {
    if (!hotkeyEnabled || !src) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.code !== 'Space' || e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
      const target = e.target as HTMLElement | null;
      if (
        target?.closest(
          'input:not(.co-seek), textarea, select, [contenteditable], .ant-modal, .ant-drawer, .ant-image-preview-root, .xs-bar, .co-rail, .ce-rail',
        )
      ) {
        return;
      }
      e.preventDefault();
      togglePlay();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [hotkeyEnabled, src, togglePlay]);

  const pct = duration > 0 ? Math.min(100, Math.max(0, (current / duration) * 100)) : 0;

  return (
    <div
      className={`co-player${playing ? ' is-playing' : ''}${compact ? ' is-compact' : ''}`}
      onContextMenu={e => e.preventDefault()}
    >
      <div className="co-player-head">
        <span className="co-player-label">
          <SoundOutlined />
          <span>{label || tr('Audio recording', 'Enregistrement audio')}</span>
        </span>
        <span className={`co-eq${playing ? ' is-on' : ''}`} aria-hidden="true">
          <i /><i /><i /><i />
        </span>
        {src && (
          <span className="co-player-badge">
            {playCount > 0
              ? tr(`Played ${playCount}×`, `Écouté ${playCount}×`)
              : hotkeyEnabled
                ? tr('Space to play', 'Espace pour lire')
                : tr('Ready', 'Prêt')}
          </span>
        )}
      </div>

      {src ? (
        <div className="co-player-bar">
          <audio
            ref={audioRef}
            src={src}
            preload="metadata"
            controlsList="nodownload noplaybackrate"
            onLoadedMetadata={() => {
              const el = audioRef.current;
              if (el && Number.isFinite(el.duration)) setDuration(el.duration);
            }}
            onDurationChange={() => {
              const el = audioRef.current;
              if (el && Number.isFinite(el.duration)) setDuration(el.duration);
            }}
            onTimeUpdate={() => {
              const el = audioRef.current;
              if (el) setCurrent(el.currentTime);
            }}
            onPlay={() => {
              setPlaying(true);
              if (!countedPlayRef.current) {
                countedPlayRef.current = true;
                setPlayCount(c => c + 1);
              }
            }}
            onPause={() => setPlaying(false)}
            onEnded={() => {
              setPlaying(false);
              countedPlayRef.current = false;
            }}
          />

          <button
            type="button"
            className="co-play-btn"
            onClick={togglePlay}
            aria-label={playing ? tr('Pause audio', 'Mettre en pause') : tr('Play audio', 'Lire l’audio')}
          >
            {playing ? (
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                <rect x="2.2" y="1.8" width="3.2" height="10.4" rx="1" fill="currentColor" />
                <rect x="8.6" y="1.8" width="3.2" height="10.4" rx="1" fill="currentColor" />
              </svg>
            ) : (
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                <path d="M3.2 2.1c0-.6.7-1 1.2-.7l7.5 4.9c.5.3.5 1 0 1.4l-7.5 4.9c-.5.3-1.2-.1-1.2-.7V2.1Z" fill="currentColor" />
              </svg>
            )}
          </button>

          <button
            type="button"
            className="co-ctrl-btn"
            onClick={rewindFive}
            disabled={current <= 0.4}
            title={tr('Back 5 seconds', 'Reculer de 5 secondes')}
            aria-label={tr('Back 5 seconds', 'Reculer de 5 secondes')}
          >
            <UndoOutlined />
            <span>5s</span>
          </button>

          <input
            type="range"
            className="co-seek"
            min={0}
            max={duration > 0 ? duration : 100}
            step={0.1}
            value={Math.min(current, duration > 0 ? duration : 0)}
            disabled={duration <= 0}
            onChange={handleSeek}
            style={{ '--co-seek-pct': `${pct}%` } as React.CSSProperties}
            aria-label={tr('Seek audio timeline', 'Position de lecture')}
          />

          <span className="co-time" aria-label={tr('Playback time', 'Durée de lecture')}>
            {fmtClock(current)} <em>/ {fmtClock(duration)}</em>
          </span>

          <button
            type="button"
            className={`co-ctrl-btn is-icon${muted ? ' is-muted' : ''}`}
            onClick={toggleMute}
            aria-label={muted ? tr('Unmute', 'Activer le son') : tr('Mute', 'Couper le son')}
            aria-pressed={muted}
          >
            <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M2.5 6h2.7L9 2.8v10.4L5.2 10H2.5a.5.5 0 0 1-.5-.5v-3a.5.5 0 0 1 .5-.5Z"
                fill="currentColor"
              />
              {muted ? (
                <path d="M11.5 5.5l3 5m0-5l-3 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              ) : (
                <path
                  d="M11.4 5.3a4 4 0 0 1 0 5.4m1.9-7.3a6.6 6.6 0 0 1 0 9.2"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
        </div>
      ) : failed ? (
        <div className="co-player-state is-error" role="alert">
          <WarningOutlined />
          <span>{tr('This recording could not be loaded.', 'L’enregistrement n’a pas pu être chargé.')}</span>
          {onRetry && (
            <Button size="small" icon={<ReloadOutlined />} onClick={onRetry}>
              {tr('Try again', 'Réessayer')}
            </Button>
          )}
        </div>
      ) : (
        <div className="co-player-state">
          <LoadingOutlined />
          <span>{tr('Loading the recording…', 'Chargement de l’enregistrement…')}</span>
        </div>
      )}
    </div>
  );
}
