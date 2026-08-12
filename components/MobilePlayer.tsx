"use client";

import { useRef } from "react";
import { usePlayer } from "./PlayerProvider";
import { formatTime, parseDuration } from "@/lib/format";
import Vinyl from "./Vinyl";

export default function MobilePlayer() {
  const {
    currentSong,
    isPlaying,
    currentTime,
    duration,
    embeddable,
    prev,
    next,
    togglePlay,
    seek,
    openDetails,
  } = usePlayer();

  const barRef = useRef<HTMLDivElement>(null);
  const total = duration || parseDuration(currentSong.duration);
  const pct = total > 0 ? Math.min(100, (currentTime / total) * 100) : 0;

  function handleSeek(e: React.MouseEvent<HTMLDivElement>) {
    if (!barRef.current || !total) return;
    const rect = barRef.current.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    seek(ratio * total);
  }

  return (
    <div
      className="sm:hidden fixed inset-x-0 bottom-0 z-30"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="mx-3 mb-3 rounded-2xl border border-white/10 bg-gradient-to-b from-[#1c120a]/90 to-[#0e0805]/95 backdrop-blur-2xl shadow-[0_-10px_40px_rgba(0,0,0,0.6)] px-4 pt-3 pb-4">
        <div className="flex justify-center mb-2">
          <span className="text-[var(--color-rose-bright)] text-base">❤</span>
        </div>

        <div className="flex items-center gap-4">
          <Vinyl artwork={currentSong.artwork} spinning={isPlaying} size={64} />

          <button onClick={openDetails} className="min-w-0 flex-1 text-left">
            <p className="truncate font-display text-base text-white/95">
              {currentSong.title}
            </p>
            <p className="truncate text-xs text-white/60">{currentSong.artist}</p>
          </button>
        </div>

        <div
          ref={barRef}
          onClick={handleSeek}
          className="mt-3 h-1.5 w-full rounded-full bg-white/15 overflow-hidden"
        >
          <div
            className="h-full rounded-full bg-gradient-to-r from-[var(--color-gold)] to-[var(--color-rose-bright)]"
            style={{ width: `${pct}%` }}
          />
        </div>
        <div className="mt-1 flex justify-between font-mono text-[10px] text-white/50 tabular-nums">
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(total)}</span>
        </div>

        {!embeddable ? (
          <a
            href={currentSong.youtubeUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-1 block text-center font-hand text-sm text-[var(--color-gold)]"
          >
            Listen on YouTube ↗
          </a>
        ) : null}

        <div className="mt-3 flex items-center justify-center gap-8">
          <button onClick={prev} aria-label="Previous" className="text-white/85 p-2">
            <PrevIcon />
          </button>
          <button
            onClick={togglePlay}
            disabled={!embeddable}
            aria-label={isPlaying ? "Pause" : "Play"}
            className="p-4 rounded-full bg-[var(--color-rose)] text-white shadow-[0_8px_20px_rgba(138,47,44,0.55)] disabled:opacity-40"
          >
            {isPlaying ? <PauseIcon /> : <PlayIcon />}
          </button>
          <button onClick={next} aria-label="Next" className="text-white/85 p-2">
            <NextIcon />
          </button>
        </div>
      </div>
    </div>
  );
}

function PlayIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}
function PauseIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M6 5h4v14H6zM14 5h4v14h-4z" />
    </svg>
  );
}
function PrevIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M6 6h2v12H6zm3.5 6 9-6v12z" />
    </svg>
  );
}
function NextIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M16 6h2v12h-2zM6 6l9 6-9 6z" />
    </svg>
  );
}
