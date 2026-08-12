"use client";

import { usePlayer } from "./PlayerProvider";

export default function Playlist() {
  const { songs, currentIndex, isPlaying, playIndex } = usePlayer();

  return (
    <section className="relative z-10 px-5 sm:px-8 mt-8 sm:mt-10 pb-56 sm:pb-40">
      <div className="max-w-xl rounded-2xl border border-[var(--color-paper)]/15 bg-black/25 backdrop-blur-md shadow-[0_20px_60px_rgba(0,0,0,0.45)] overflow-hidden">
        <div className="divide-y divide-[var(--color-paper)]/10">
          {songs.map((song, i) => {
            const active = i === currentIndex;
            return (
              <button
                key={song.id}
                onClick={() => playIndex(i)}
                className={`w-full flex items-center gap-4 text-left px-4 sm:px-5 py-3 transition-colors ${
                  active
                    ? "bg-[var(--color-rose)]/20"
                    : "hover:bg-[var(--color-paper)]/5"
                }`}
              >
                <span
                  className={`font-display text-sm w-6 shrink-0 ${
                    active ? "text-[var(--color-gold)]" : "text-[var(--color-paper)]/50"
                  }`}
                >
                  {String(song.id).padStart(2, "0")}
                </span>

                <span className="flex-1 min-w-0">
                  <span
                    className={`block truncate font-display text-base sm:text-lg ${
                      active
                        ? "text-[var(--color-paper)] drop-shadow-[0_0_10px_rgba(200,162,74,0.35)]"
                        : "text-[var(--color-paper)]/85"
                    }`}
                  >
                    {song.title}
                    {song.version ? (
                      <span className="font-hand text-sm text-[var(--color-paper)]/50">
                        {" "}
                        ({song.version})
                      </span>
                    ) : null}
                  </span>
                  <span className="block truncate text-xs sm:text-sm text-[var(--color-paper)]/55">
                    {song.artist}
                  </span>
                </span>

                {active ? (
                  <span className="flex items-center gap-2 shrink-0">
                    <span className="text-[var(--color-rose-bright)] text-sm">❤</span>
                    <span className="flex items-end gap-[3px] h-3.5">
                      {[0, 1, 2].map((bar) => (
                        <span
                          key={bar}
                          className={`w-[3px] bg-[var(--color-gold)] rounded-full ${
                            isPlaying ? "eq-bar" : ""
                          }`}
                          style={{
                            height: "100%",
                            animationDelay: `${bar * 0.15}s`,
                            transform: isPlaying ? undefined : "scaleY(0.25)",
                          }}
                        />
                      ))}
                    </span>
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
