"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";

export type YouTubePlayerHandle = {
  play: () => void;
  pause: () => void;
  seekTo: (seconds: number) => void;
  loadVideo: (videoId: string, autoplay?: boolean) => void;
};

type Props = {
  videoId: string;
  onReady?: () => void;
  onDuration?: (seconds: number) => void;
  onTime?: (seconds: number) => void;
  onPlayState?: (playing: boolean) => void;
  onEnded?: () => void;
  onUnembeddable?: () => void;
  className?: string;
};

type YTStateChangeEvent = { data: number };

type YTPlayerOptions = {
  videoId: string;
  playerVars?: Record<string, number>;
  events?: {
    onReady?: () => void;
    onStateChange?: (event: YTStateChangeEvent) => void;
    onError?: () => void;
  };
};

type YTPlayerInstance = {
  playVideo: () => void;
  pauseVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
  loadVideoById: (id: string) => void;
  cueVideoById: (id: string) => void;
  getDuration: () => number;
  getCurrentTime: () => number;
};

declare global {
  interface Window {
    YT: {
      Player: new (el: HTMLElement, opts: YTPlayerOptions) => YTPlayerInstance;
      PlayerState: { PLAYING: number; PAUSED: number; ENDED: number };
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

let apiPromise: Promise<void> | null = null;
function loadYouTubeAPI(): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  if (window.YT && window.YT.Player) return Promise.resolve();
  if (apiPromise) return apiPromise;
  apiPromise = new Promise((resolve) => {
    const previous = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      previous?.();
      resolve();
    };
    const tag = document.createElement("script");
    tag.src = "https://www.youtube.com/iframe_api";
    document.body.appendChild(tag);
  });
  return apiPromise;
}

const YouTubePlayer = forwardRef<YouTubePlayerHandle, Props>(function YouTubePlayer(
  { videoId, onReady, onDuration, onTime, onPlayState, onEnded, onUnembeddable, className },
  ref
) {
  const containerRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YTPlayerInstance | null>(null);
  const rafRef = useRef<number>(0);
  const initialVideoIdRef = useRef(videoId);

  useImperativeHandle(ref, () => ({
    play: () => playerRef.current?.playVideo?.(),
    pause: () => playerRef.current?.pauseVideo?.(),
    seekTo: (seconds: number) => playerRef.current?.seekTo?.(seconds, true),
    loadVideo: (id: string, autoplay = true) => {
      if (!playerRef.current) return;
      if (autoplay) playerRef.current.loadVideoById(id);
      else playerRef.current.cueVideoById(id);
    },
  }));

  useEffect(() => {
    let cancelled = false;
    loadYouTubeAPI().then(() => {
      if (cancelled || !containerRef.current || playerRef.current) return;
      playerRef.current = new window.YT.Player(containerRef.current, {
        videoId: initialVideoIdRef.current,
        playerVars: { rel: 0, modestbranding: 1, playsinline: 1 },
        events: {
          onReady: () => {
            onReady?.();
            const d = playerRef.current?.getDuration();
            if (d) onDuration?.(d);
          },
          onStateChange: (e: YTStateChangeEvent) => {
            const YT = window.YT;
            if (e.data === YT.PlayerState.PLAYING) {
              onPlayState?.(true);
              const d = playerRef.current?.getDuration();
              if (d) onDuration?.(d);
            } else if (e.data === YT.PlayerState.PAUSED) {
              onPlayState?.(false);
            } else if (e.data === YT.PlayerState.ENDED) {
              onPlayState?.(false);
              onEnded?.();
            }
          },
          onError: () => {
            onUnembeddable?.();
          },
        },
      });
    });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    function tick() {
      if (playerRef.current?.getCurrentTime) {
        onTime?.(playerRef.current.getCurrentTime());
      }
      rafRef.current = requestAnimationFrame(tick);
    }
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [onTime]);

  return <div ref={containerRef} className={className} />;
});

export default YouTubePlayer;
