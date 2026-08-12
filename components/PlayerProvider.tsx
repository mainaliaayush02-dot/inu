"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import YouTubePlayer, { YouTubePlayerHandle } from "./YouTubePlayer";
import { songs, Song } from "@/lib/songs";

type PlayerContextValue = {
  songs: Song[];
  currentIndex: number;
  currentSong: Song;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  embeddable: boolean;
  detailsOpen: boolean;
  playIndex: (i: number) => void;
  togglePlay: () => void;
  next: () => void;
  prev: () => void;
  seek: (t: number) => void;
  openDetails: () => void;
  closeDetails: () => void;
};

const PlayerContext = createContext<PlayerContextValue | null>(null);

export function usePlayer() {
  const ctx = useContext(PlayerContext);
  if (!ctx) throw new Error("usePlayer must be used within PlayerProvider");
  return ctx;
}

export function PlayerProvider({ children }: { children: React.ReactNode }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [embeddable, setEmbeddable] = useState(true);
  const [detailsOpen, setDetailsOpen] = useState(false);

  const playerRef = useRef<YouTubePlayerHandle>(null);
  const currentIndexRef = useRef(currentIndex);
  useEffect(() => {
    currentIndexRef.current = currentIndex;
  }, [currentIndex]);

  const currentSong = songs[currentIndex];

  const goTo = useCallback((i: number, autoplay: boolean) => {
    const song = songs[i];
    setCurrentIndex(i);
    setCurrentTime(0);
    setDuration(0);
    setEmbeddable(true);
    if (!song.youtubeVideoId) {
      setEmbeddable(false);
      setIsPlaying(false);
      return;
    }
    playerRef.current?.loadVideo(song.youtubeVideoId, autoplay);
    setIsPlaying(autoplay);
  }, []);

  const playIndex = useCallback((i: number) => goTo(i, true), [goTo]);

  const togglePlay = useCallback(() => {
    if (!embeddable) return;
    if (isPlaying) {
      playerRef.current?.pause();
      setIsPlaying(false);
    } else {
      playerRef.current?.play();
      setIsPlaying(true);
    }
  }, [isPlaying, embeddable]);

  const next = useCallback(() => {
    goTo((currentIndexRef.current + 1) % songs.length, true);
  }, [goTo]);

  const prev = useCallback(() => {
    goTo((currentIndexRef.current - 1 + songs.length) % songs.length, true);
  }, [goTo]);

  const seek = useCallback((t: number) => {
    playerRef.current?.seekTo(t);
    setCurrentTime(t);
  }, []);

  const value: PlayerContextValue = {
    songs,
    currentIndex,
    currentSong,
    isPlaying,
    currentTime,
    duration,
    embeddable,
    detailsOpen,
    playIndex,
    togglePlay,
    next,
    prev,
    seek,
    openDetails: () => setDetailsOpen(true),
    closeDetails: () => setDetailsOpen(false),
  };

  return (
    <PlayerContext.Provider value={value}>
      {children}
      <div
        aria-hidden
        className="fixed bottom-3 right-3 z-40 w-[132px] sm:w-[168px] aspect-video overflow-hidden rounded-lg border border-black/30 shadow-[0_8px_24px_rgba(0,0,0,0.5)] bg-black/70"
      >
        <YouTubePlayer
          ref={playerRef}
          videoId={currentSong.youtubeVideoId ?? ""}
          onDuration={setDuration}
          onTime={setCurrentTime}
          onPlayState={setIsPlaying}
          onEnded={next}
          onUnembeddable={() => {
            setEmbeddable(false);
            setIsPlaying(false);
          }}
          className="w-full h-full"
        />
      </div>
    </PlayerContext.Provider>
  );
}
