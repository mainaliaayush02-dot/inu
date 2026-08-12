"use client";

import { useRef } from "react";
import { usePlayer } from "./PlayerProvider";
import { formatTime, parseDuration } from "@/lib/format";
import Vinyl from "./Vinyl";

export default function DesktopPlayer() {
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
    <div className="hidden sm:flex fixed bottom-6 left-1/2 -translate-x-1/2 z-30 w-[min(560px,90vw)]">
      <div className="w-full flex items-center gap-4 rounded-full border border-white/10 bg-gradient-to-b from-white/[0.15] to-white/[0.055] backdrop-blur-3xl backdrop-saturate-[1.7] px-4 py-3 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
        <Vinyl artwork={currentSong.artwork} spinning={isPlaying} size={56} />

        <div className="min-w-0 flex-1">
          <div className="flex items-baseline justify-between gap-2">
            <button
              onClick={openDetails}
              className="min-w-0 text-left group"
              title="Song details"
            >
              <p className="truncate font-display text-[15px] text-white/95 group-hover:text-[var(--color-gold)] transition-colors">
                {currentSong.title}
              </p>
              <p className="truncate text-xs text-white/60">{currentSong.artist}</p>
            </button>
            <span className="shrink-0 font-mono text-[11px] text-white/50 tabular-nums">
              {formatTime(currentTime)} / {formatTime(total)}
            </span>
          </div>

          <div
            ref={barRef}
            onClick={handleSeek}
            className="mt-2 h-1.5 w-full rounded-full bg-white/15 cursor-pointer overflow-hidden"
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-[var(--color-gold)] to-[var(--color-rose-bright)]"
              style={{ width: `${pct}%` }}
            />
          </div>

          {!embeddable ? (
            <a
              href={currentSong.youtubeUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-1 inline-block font-hand text-sm text-[var(--color-gold)] hover:underline"
            >
              This song is available on YouTube — Listen on YouTube ↗
            </a>
          ) : null}
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            onClick={prev}
            aria-label="Previous"
            className="p-2 rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors"
          >
            <PrevIcon />
          </button>
          <button
            onClick={togglePlay}
            disabled={!embeddable}
            aria-label={isPlaying ? "Pause" : "Play"}
            className="p-3 rounded-full bg-[var(--color-rose)] text-white shadow-[0_6px_16px_rgba(138,47,44,0.55)] hover:bg-[var(--color-rose-bright)] transition-colors disabled:opacity-40"
          >
            {isPlaying ? <PauseIcon /> : <PlayIcon />}
          </button>
          <button
            onClick={next}
            aria-label="Next"
            className="p-2 rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors"
          >
            <NextIcon />
          </button>
        </div>
      </div>
    </div>
  );
}

function PlayIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}
function PauseIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M6 5h4v14H6zM14 5h4v14h-4z" />
    </svg>
  );
}
function PrevIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M6 6h2v12H6zm3.5 6 9-6v12z" />
    </svg>
  );
}
function NextIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M16 6h2v12h-2zM6 6l9 6-9 6z" />
    </svg>
  );
}
