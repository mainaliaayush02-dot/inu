import Background from "@/components/Background";
import Hero from "@/components/Hero";
import Playlist from "@/components/Playlist";
import DesktopPlayer from "@/components/DesktopPlayer";
import MobilePlayer from "@/components/MobilePlayer";
import SongDetails from "@/components/SongDetails";

export default function Home() {
  return (
    <div className="relative min-h-screen">
      <Background />
      <main className="relative z-10 min-h-screen">
        <Hero />
        <Playlist />
      </main>
      <DesktopPlayer />
      <MobilePlayer />
      <SongDetails />
    </div>
  );
}
