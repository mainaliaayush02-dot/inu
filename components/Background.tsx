export default function Background() {
  return (
    <div className="fixed inset-0 -z-10 grain vignette">
      <div
        className="hidden sm:block absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url(/bg/scene-wide.png)" }}
      />
      <div
        className="sm:hidden absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url(/bg/scene-tall.png)" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/10 to-black/70" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
      <div className="absolute inset-0 bg-[#3a1f0f] mix-blend-color opacity-[0.08]" />
    </div>
  );
}
