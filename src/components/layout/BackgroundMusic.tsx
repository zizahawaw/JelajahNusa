import { useCallback, useEffect, useRef, useState } from 'react';
import { Music, Volume2, VolumeX } from 'lucide-react';

const VIDEO_ID = 'ls4yDTaFihQ';
const DEFAULT_VOLUME = 45;
const YT_SCRIPT_SRC = 'https://www.youtube.com/iframe_api';

interface YTPlayerEvent {
  target: YTPlayer;
  data?: number;
}

interface YTPlayerOptions {
  width?: string | number;
  height?: string | number;
  videoId: string;
  playerVars?: Record<string, string | number>;
  events?: {
    onReady?: (event: YTPlayerEvent) => void;
    onStateChange?: (event: YTPlayerEvent) => void;
    onError?: (event: YTPlayerEvent) => void;
  };
}

interface YTPlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  mute: () => void;
  unMute: () => void;
  isMuted: () => boolean;
  setVolume: (volume: number) => void;
  getPlayerState: () => number;
  getIframe?: () => HTMLIFrameElement;
  destroy: () => void;
}

interface YTNamespace {
  Player: new (element: HTMLElement | string, options: YTPlayerOptions) => YTPlayer;
  PlayerState?: {
    ENDED: number;
    PLAYING: number;
    PAUSED: number;
    BUFFERING: number;
  };
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let ytApiPromise: Promise<YTNamespace> | null = null;

function loadYouTubeIframeApi(): Promise<YTNamespace> {
  if (window.YT?.Player) {
    return Promise.resolve(window.YT);
  }
  if (ytApiPromise) {
    return ytApiPromise;
  }

  ytApiPromise = new Promise<YTNamespace>((resolve) => {
    const prevCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (typeof prevCallback === 'function') {
        prevCallback();
      }
      if (window.YT?.Player) {
        resolve(window.YT);
      }
    };

    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="${YT_SCRIPT_SRC}"]`
    );
    if (!existing) {
      const script = document.createElement('script');
      script.src = YT_SCRIPT_SRC;
      script.async = true;
      document.head.appendChild(script);
    }
  });

  return ytApiPromise;
}

export function BackgroundMusic() {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<YTPlayer | null>(null);
  const readyRef = useRef(false);
  const userMutedRef = useRef(false);
  const unlockedRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [needsGesture, setNeedsGesture] = useState(false);
  const [hasError, setHasError] = useState(false);

  const playUnmuted = useCallback(() => {
    const player = playerRef.current;
    if (!player || !readyRef.current) return false;
    try {
      player.unMute();
      player.setVolume(DEFAULT_VOLUME);
      player.playVideo();
      unlockedRef.current = true;
      userMutedRef.current = false;
      setIsPlaying(true);
      setNeedsGesture(false);
      return true;
    } catch {
      return false;
    }
  }, []);

  useEffect(() => {
    let mounted = true;
    let checkTimer: number | undefined;
    let removeGestureListeners: (() => void) | undefined;

    const detachGestures = () => {
      if (removeGestureListeners) {
        removeGestureListeners();
        removeGestureListeners = undefined;
      }
    };

    const attachGestureFallback = () => {
      if (removeGestureListeners) return;
      const handleFirstGesture = () => {
        if (!mounted || userMutedRef.current || unlockedRef.current) {
          detachGestures();
          return;
        }
        if (playUnmuted()) {
          detachGestures();
        }
      };

      const opts: AddEventListenerOptions = { capture: true, passive: true };
      window.addEventListener('pointerdown', handleFirstGesture, opts);
      window.addEventListener('keydown', handleFirstGesture, opts);
      window.addEventListener('touchstart', handleFirstGesture, opts);
      window.addEventListener('click', handleFirstGesture, opts);

      removeGestureListeners = () => {
        window.removeEventListener('pointerdown', handleFirstGesture, opts);
        window.removeEventListener('keydown', handleFirstGesture, opts);
        window.removeEventListener('touchstart', handleFirstGesture, opts);
        window.removeEventListener('click', handleFirstGesture, opts);
      };
    };

    void loadYouTubeIframeApi().then((YT) => {
      if (!mounted || !hostRef.current) return;

      const mountNode = document.createElement('div');
      hostRef.current.innerHTML = '';
      hostRef.current.appendChild(mountNode);

      const player = new YT.Player(mountNode, {
        width: 200,
        height: 200,
        videoId: VIDEO_ID,
        playerVars: {
          autoplay: 1,
          loop: 1,
          playlist: VIDEO_ID,
          controls: 0,
          disablekb: 1,
          fs: 0,
          modestbranding: 1,
          playsinline: 1,
          rel: 0,
          origin: window.location.origin,
        },
        events: {
          onReady: (event) => {
            if (!mounted) return;
            readyRef.current = true;

            try {
              const iframe = event.target.getIframe?.();
              if (iframe) {
                iframe.setAttribute('allow', 'autoplay; encrypted-media');
                iframe.setAttribute('title', 'Musik latar JelajahNusa');
                iframe.setAttribute('tabindex', '-1');
              }
            } catch {
              // ignore iframe attr error
            }

            try {
              event.target.setVolume(DEFAULT_VOLUME);
              event.target.unMute();
              event.target.playVideo();
            } catch {
              // browser may require gesture
            }

            checkTimer = window.setTimeout(() => {
              if (!mounted || userMutedRef.current) return;
              try {
                const state = event.target.getPlayerState();
                const muted = event.target.isMuted();
                if ((state === 1 || state === 3) && !muted) {
                  unlockedRef.current = true;
                  setIsPlaying(true);
                  setNeedsGesture(false);
                } else {
                  setNeedsGesture(true);
                  setIsPlaying(false);
                  event.target.mute();
                  event.target.playVideo();
                  attachGestureFallback();
                }
              } catch {
                setNeedsGesture(true);
                attachGestureFallback();
              }
            }, 700);
          },
          onStateChange: (event) => {
            if (!mounted) return;
            if (event.data === 0) {
              try {
                event.target.playVideo();
              } catch {
                // ignore
              }
              return;
            }
            if (event.data === 1) {
              try {
                if (!event.target.isMuted() && !userMutedRef.current) {
                  unlockedRef.current = true;
                  setIsPlaying(true);
                  setNeedsGesture(false);
                  detachGestures();
                }
              } catch {
                // ignore
              }
            }
          },
          onError: (event) => {
            if (!mounted) return;
            console.warn('YouTube background music error code:', event.data);
            setHasError(true);
            setIsPlaying(false);
            setNeedsGesture(false);
            detachGestures();
          },
        },
      });

      playerRef.current = player;
    });

    return () => {
      mounted = false;
      readyRef.current = false;
      if (checkTimer !== undefined) {
        window.clearTimeout(checkTimer);
      }
      detachGestures();
      if (playerRef.current) {
        try {
          playerRef.current.destroy();
        } catch {
          // ignore destroy error
        }
        playerRef.current = null;
      }
    };
  }, [playUnmuted]);

  const handleToggle = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    const player = playerRef.current;
    if (!player || !readyRef.current || hasError) return;

    if (isPlaying && !needsGesture) {
      userMutedRef.current = true;
      setIsPlaying(false);
      setNeedsGesture(false);
      try {
        player.mute();
        player.pauseVideo();
      } catch {
        // ignore
      }
    } else {
      playUnmuted();
    }
  };

  if (hasError) {
    return null;
  }

  return (
    <>
      <div
        ref={hostRef}
        aria-hidden="true"
        className="pointer-events-none fixed bottom-0 left-0 -z-50 h-[200px] w-[200px] overflow-hidden opacity-0"
      />

      <button
        type="button"
        onClick={handleToggle}
        aria-label={
          isPlaying && !needsGesture
            ? 'Matikan musik latar'
            : 'Putar musik latar'
        }
        title={
          isPlaying && !needsGesture
            ? 'Musik latar aktif — klik untuk mematikan'
            : 'Klik untuk memutar musik latar ceria'
        }
        className={`fixed right-4 bottom-4 z-40 inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-white px-4 py-2 text-xs font-extrabold shadow-[0_8px_18px_rgba(74,57,36,0.18)] transition-all hover:-translate-y-0.5 active:translate-y-0 sm:right-5 sm:bottom-5 sm:text-sm ${
          needsGesture
            ? 'animate-pulse bg-[#FF6B2C] text-white'
            : isPlaying
              ? 'bg-[#FFF4D6] text-[#8C4D00] hover:bg-[#FFE69A]'
              : 'bg-white/95 text-[#62584D] hover:border-[#FF6B2C] hover:text-[#FF6B2C]'
        }`}
      >
        {needsGesture ? (
          <>
            <Music className="h-4 w-4" />
            <span>Putar Musik</span>
          </>
        ) : isPlaying ? (
          <>
            <Volume2 className="h-4 w-4 text-[#FF6B2C]" />
            <span>Musik</span>
          </>
        ) : (
          <>
            <VolumeX className="h-4 w-4" />
            <span>Musik Mati</span>
          </>
        )}
      </button>
    </>
  );
}
