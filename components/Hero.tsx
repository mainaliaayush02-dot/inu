export default function Hero() {
  return (
    <header className="relative z-10 pt-6 sm:pt-7 px-5 sm:px-8">
      <div className="hidden sm:flex items-center justify-between text-[var(--color-paper)]/90">
        <span className="font-display text-xl tracking-wide">
          inu <span className="text-[var(--color-rose-bright)]">❤</span>
        </span>
        <span className="font-hand text-lg text-[var(--color-paper)]/80">
          15 songs · one little story
        </span>
        <span className="font-hand text-lg text-[var(--color-paper)]/80">
          made with love
        </span>
      </div>

      <div className="sm:hidden flex items-center justify-between text-[var(--color-paper)]/90">
        <span className="font-display text-lg">
          inu <span className="text-[var(--color-rose-bright)]">❤</span>
        </span>
        <span className="font-hand text-base text-[var(--color-paper)]/75">
          made with love
        </span>
      </div>

      <div className="mt-6 sm:mt-10 max-w-xl -mx-3 px-4 py-4 sm:-mx-4 sm:px-6 sm:py-5 rounded-2xl bg-gradient-to-br from-black/45 via-black/30 to-transparent backdrop-blur-[2px]">
        <h1 className="font-display italic text-3xl sm:text-5xl leading-tight text-[var(--color-paper)] drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
          15 songs.
          <br />
          One little story.
        </h1>
        <p className="mt-3 font-hand text-xl sm:text-2xl text-[var(--color-paper)]/90 drop-shadow-[0_1px_6px_rgba(0,0,0,0.8)]">
          Some songs just feel like memories.
        </p>
        <p className="mt-1 text-sm sm:text-base tracking-[0.3em] uppercase text-[var(--color-paper)]/70 drop-shadow-[0_1px_6px_rgba(0,0,0,0.8)]">
          Press play.
        </p>
      </div>
    </header>
  );
}
