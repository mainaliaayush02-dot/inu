"use client";

import { usePlayer } from "./PlayerProvider";

export default function SongDetails() {
  const { currentSong, detailsOpen, closeDetails } = usePlayer();

  if (!detailsOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm px-3 pb-3 sm:pb-0"
      onClick={closeDetails}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full sm:w-[420px] max-h-[80vh] overflow-y-auto no-scrollbar rounded-2xl border border-[var(--color-gold)]/30 bg-gradient-to-b from-[#f3e6c6] to-[#e6d3a4] text-[var(--color-ink)] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.6)]"
      >
        <div className="flex items-start justify-between gap-4">
          <h2 className="font-display italic text-2xl">Song details</h2>
          <button
            onClick={closeDetails}
            aria-label="Close"
            className="text-[var(--color-brown)]/70 hover:text-[var(--color-brown)] text-xl leading-none"
          >
            ×
          </button>
        </div>

        <div className="mt-4 flex items-center gap-4">
          {currentSong.artwork ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={currentSong.artwork}
              alt={currentSong.title}
              className="w-16 h-16 rounded-lg object-cover border border-black/10 shadow"
            />
          ) : null}
          <div>
            <p className="font-display text-lg">
              {currentSong.title}
              {currentSong.version ? (
                <span className="font-hand text-base text-[var(--color-brown)]/70">
                  {" "}
                  ({currentSong.version})
                </span>
              ) : null}
            </p>
            <p className="text-sm text-[var(--color-brown)]/80">{currentSong.artist}</p>
          </div>
        </div>

        <dl className="mt-5 space-y-2 text-sm">
          {currentSong.movie ? (
            <Row label="Movie" value={currentSong.movie} />
          ) : null}
          {currentSong.album ? (
            <Row label="Album" value={currentSong.album} />
          ) : null}
          {currentSong.year ? (
            <Row label="Year" value={String(currentSong.year)} />
          ) : null}
        </dl>

        {currentSong.note ? (
          <p className="mt-4 font-hand text-base text-[var(--color-brown)]/80 leading-snug">
            {currentSong.note}
          </p>
        ) : null}

        <div className="mt-5 flex flex-wrap gap-2">
          {currentSong.youtubeUrl ? (
            <LinkChip href={currentSong.youtubeUrl} label="YouTube" />
          ) : null}
          {currentSong.spotifyUrl ? (
            <LinkChip href={currentSong.spotifyUrl} label="Spotify" />
          ) : null}
          {currentSong.appleMusicUrl ? (
            <LinkChip href={currentSong.appleMusicUrl} label="Apple Music" />
          ) : null}
        </div>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between border-b border-black/10 pb-1.5">
      <dt className="text-[var(--color-brown)]/60">{label}</dt>
      <dd className="font-medium">{value}</dd>
    </div>
  );
}

function LinkChip({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="px-3 py-1.5 rounded-full border border-[var(--color-brown)]/25 text-sm text-[var(--color-brown)] hover:bg-[var(--color-brown)]/10 transition-colors"
    >
      {label} ↗
    </a>
  );
}
