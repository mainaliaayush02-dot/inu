type Props = {
  artwork?: string;
  spinning: boolean;
  size?: number;
};

export default function Vinyl({ artwork, spinning, size = 64 }: Props) {
  return (
    <div
      className="relative shrink-0"
      style={{ width: size, height: size }}
    >
      <div
        className={`absolute inset-0 rounded-full bg-black shadow-[0_4px_14px_rgba(0,0,0,0.55)] ${
          spinning ? "vinyl-spin" : "vinyl-spin vinyl-paused"
        }`}
        style={{
          backgroundImage: artwork ? `url(${artwork})` : undefined,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 rounded-full ring-2 ring-black/40" />
        <div className="absolute inset-[35%] rounded-full bg-[var(--color-brown-deep)] border border-black/50" />
        <div className="absolute inset-[46%] rounded-full bg-[var(--color-paper)]" />
      </div>
    </div>
  );
}
