"use client";

import { useEffect, useRef, useState } from "react";
import { Maximize, Minimize, Pause, Play, RotateCcw, Volume2, VolumeX } from "lucide-react";

type YTPlayer = {
  playVideo(): void;
  pauseVideo(): void;
  seekTo(seconds: number, allowSeekAhead: boolean): void;
  getCurrentTime(): number;
  getDuration(): number;
  mute(): void;
  unMute(): void;
  destroy(): void;
  getIframe(): HTMLIFrameElement;
};

type YTNamespace = {
  Player: new (
    element: HTMLElement,
    options: {
      videoId: string;
      playerVars: Record<string, string | number>;
      events: {
        onReady: () => void;
        onStateChange: (event: { data: number }) => void;
      };
    }
  ) => YTPlayer;
};

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

const STATE_ENDED = 0;
const STATE_PLAYING = 1;
const STATE_PAUSED = 2;

let apiPromise: Promise<YTNamespace> | null = null;

function loadYouTubeApi(): Promise<YTNamespace> {
  if (window.YT?.Player) {
    return Promise.resolve(window.YT);
  }

  if (!apiPromise) {
    apiPromise = new Promise((resolve) => {
      const previous = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        previous?.();
        resolve(window.YT as YTNamespace);
      };

      const script = document.createElement("script");
      script.src = "https://www.youtube.com/iframe_api";
      script.async = true;
      document.head.appendChild(script);
    });
  }

  return apiPromise;
}

function formatTime(seconds: number) {
  const total = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${mins}:${String(secs).padStart(2, "0")}`;
}

type YouTubePlayerProps = {
  videoId: string;
  title: string;
  /** Image shown until the first play, so YouTube's own title bar stays hidden. */
  poster?: string | null;
  startSeconds?: number;
  autoplay?: boolean;
  /** Called about twice a second while the video is playing. */
  onTime?: (seconds: number, duration: number) => void;
  onEnded?: (duration: number) => void;
};

export function YouTubePlayer({
  videoId,
  title,
  poster,
  startSeconds = 0,
  autoplay = false,
  onTime,
  onEnded,
}: YouTubePlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mountRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YTPlayer | null>(null);
  const onTimeRef = useRef(onTime);
  const onEndedRef = useRef(onEnded);
  const playingRef = useRef(false);

  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [ended, setEnded] = useState(false);
  const [muted, setMuted] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    onTimeRef.current = onTime;
    onEndedRef.current = onEnded;
  }, [onTime, onEnded]);

  useEffect(() => {
    let cancelled = false;
    let timer: number | undefined;
    const mount = mountRef.current;

    loadYouTubeApi().then((YT) => {
      if (cancelled || !mount) return;

      const target = document.createElement("div");
      mount.appendChild(target);

      const player = new YT.Player(target, {
        videoId,
        playerVars: {
          controls: 0,
          disablekb: 1,
          fs: 0,
          rel: 0,
          modestbranding: 1,
          iv_load_policy: 3,
          cc_load_policy: 0,
          playsinline: 1,
          start: Math.floor(startSeconds),
          autoplay: autoplay ? 1 : 0,
          origin: window.location.origin,
        },
        events: {
          onReady: () => {
            if (cancelled) return;
            playerRef.current = player;
            const iframe = player.getIframe();
            iframe.style.width = "100%";
            iframe.style.height = "100%";
            iframe.style.pointerEvents = "none";
            iframe.setAttribute("title", title);
            setDuration(player.getDuration());
            setReady(true);
          },
          onStateChange: (event) => {
            if (cancelled) return;
            const isPlaying = event.data === STATE_PLAYING;
            playingRef.current = isPlaying;
            setPlaying(isPlaying);

            if (isPlaying) {
              setStarted(true);
              setEnded(false);
            }
            if (event.data === STATE_PAUSED) {
              setStarted(true);
            }
            if (event.data === STATE_ENDED) {
              setEnded(true);
              const total = player.getDuration();
              setCurrent(total);
              onEndedRef.current?.(total);
            }
          },
        },
      });

      timer = window.setInterval(() => {
        const active = playerRef.current;
        if (!active) return;

        const total = active.getDuration();
        const now = active.getCurrentTime();
        if (total > 0) setDuration(total);
        setCurrent(now);

        if (playingRef.current) {
          onTimeRef.current?.(now, total);
        }
      }, 500);
    });

    return () => {
      cancelled = true;
      window.clearInterval(timer);
      playerRef.current?.destroy();
      playerRef.current = null;
      playingRef.current = false;
      mount?.replaceChildren();
    };
    // The player is created once per video; start position and autoplay only matter at creation.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [videoId]);

  useEffect(() => {
    function onFullscreenChange() {
      setFullscreen(document.fullscreenElement === containerRef.current);
    }
    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", onFullscreenChange);
  }, []);

  function togglePlay() {
    const player = playerRef.current;
    if (!player) return;

    if (ended) {
      player.seekTo(0, true);
      player.playVideo();
      return;
    }

    if (playingRef.current) {
      player.pauseVideo();
    } else {
      player.playVideo();
    }
  }

  function onSeek(value: number) {
    playerRef.current?.seekTo(value, true);
    setCurrent(value);
    setEnded(false);
  }

  function toggleMute() {
    const player = playerRef.current;
    if (!player) return;
    if (muted) {
      player.unMute();
    } else {
      player.mute();
    }
    setMuted(!muted);
  }

  function toggleFullscreen() {
    const container = containerRef.current;
    if (!container) return;
    if (document.fullscreenElement) {
      void document.exitFullscreen();
    } else {
      void container.requestFullscreen();
    }
  }

  const showCover = !started || ended;

  return (
    <div ref={containerRef} className="relative h-full w-full select-none overflow-hidden bg-black">
      <div ref={mountRef} className="absolute inset-0 [&>iframe]:h-full [&>iframe]:w-full" />

      {/* Sits above the iframe so none of YouTube's own buttons, menus or links can be reached. */}
      <div
        className="absolute inset-0"
        onClick={togglePlay}
        onContextMenu={(event) => event.preventDefault()}
        role="button"
        tabIndex={-1}
        aria-label={playing ? "Pause video" : "Play video"}
      />

      {showCover ? (
        <div
          className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black bg-cover bg-center"
          style={poster ? { backgroundImage: `url(${poster})` } : undefined}
        >
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#f0492e] text-[#ffffff] shadow-lg">
            {ended ? <RotateCcw className="h-7 w-7" /> : <Play className="h-7 w-7 translate-x-0.5" />}
          </span>
        </div>
      ) : null}

      <div className="absolute inset-x-0 bottom-0 flex items-center gap-3 bg-gradient-to-t from-black/80 to-transparent px-3 pb-2 pt-8 text-[#ffffff]">
        <button
          type="button"
          onClick={togglePlay}
          disabled={!ready}
          className="cursor-pointer rounded p-1 hover:bg-white/15 disabled:opacity-50"
          aria-label={playing ? "Pause" : "Play"}
        >
          {playing ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
        </button>

        <span className="w-24 shrink-0 text-xs tabular-nums">
          {formatTime(current)} / {formatTime(duration)}
        </span>

        <input
          type="range"
          min={0}
          max={Math.max(duration, 1)}
          step={1}
          value={Math.min(current, Math.max(duration, 1))}
          onChange={(event) => onSeek(Number(event.target.value))}
          disabled={!ready}
          aria-label="Seek"
          className="h-1 flex-1 cursor-pointer accent-[#f0492e]"
        />

        <button
          type="button"
          onClick={toggleMute}
          disabled={!ready}
          className="cursor-pointer rounded p-1 hover:bg-white/15 disabled:opacity-50"
          aria-label={muted ? "Unmute" : "Mute"}
        >
          {muted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
        </button>

        <button
          type="button"
          onClick={toggleFullscreen}
          className="cursor-pointer rounded p-1 hover:bg-white/15"
          aria-label={fullscreen ? "Exit full screen" : "Full screen"}
        >
          {fullscreen ? <Minimize className="h-5 w-5" /> : <Maximize className="h-5 w-5" />}
        </button>
      </div>
    </div>
  );
}
