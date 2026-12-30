"use client";

import { RefObject, useCallback, useEffect, useId, useRef, useState } from "react";

type MuteListener = (activeId: string) => void;

const audioListeners = new Set<MuteListener>();

function claimExclusiveAudio(activeId: string) {
  audioListeners.forEach((listener) => listener(activeId));
}

export interface UseViewportVideoOptions {
  containerRef: RefObject<HTMLElement | null>;
  videoRef: RefObject<HTMLVideoElement | null>;
  /** Minimum fraction of container visible to count as sufficiently in view. */
  threshold?: number;
}

export interface UseViewportVideoReturn {
  isPlaying: boolean;
  isMuted: boolean;
  prefersReducedMotion: boolean;
  togglePlay: () => void;
  toggleMute: () => void;
  videoEventHandlers: {
    onPlay: () => void;
    onPlaying: () => void;
    onPause: () => void;
    onEnded: () => void;
    onVolumeChange: () => void;
  };
}

/**
 * Shared viewport- and visibility-aware video playback controller.
 * - Auto-plays muted inline while sufficiently in view (unless prefers-reduced-motion or manually paused).
 * - Pauses when scrolled out of view or when document is hidden; resumes in view unless manually paused.
 * - Coordinates across all mounted instances so audible playback never overlaps.
 * - Tracks actual HTMLMediaElement play/pause/volume events and recovers cleanly on play() rejection.
 */
export function useViewportVideo({
  containerRef,
  videoRef,
  threshold = 0.35,
}: UseViewportVideoOptions): UseViewportVideoReturn {
  const instanceId = useId();
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean | null>(
    null
  );
  const [isInView, setIsInView] = useState(false);
  const [isTabVisible, setIsTabVisible] = useState(true);
  const [userIntent, setUserIntent] = useState<"auto" | "playing" | "paused">(
    "auto"
  );
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  const reducedMotionRef = useRef(false);

  // Respect prefers-reduced-motion dynamically without triggering initial flash of motion.
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotionRef.current = mq.matches;
    setPrefersReducedMotion(mq.matches);

    const onChange = (event: MediaQueryListEvent) => {
      reducedMotionRef.current = event.matches;
      setPrefersReducedMotion(event.matches);
      if (event.matches) {
        setUserIntent("auto");
      }
    };

    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Pause when browser tab/document becomes hidden.
  useEffect(() => {
    const onVisibilityChange = () => {
      setIsTabVisible(document.visibilityState === "visible");
    };
    onVisibilityChange();
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () =>
      document.removeEventListener("visibilitychange", onVisibilityChange);
  }, []);

  // Track whether the video container is sufficiently visible in the viewport.
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        const visible = Boolean(
          entry && entry.isIntersecting && entry.intersectionRatio >= threshold
        );
        setIsInView(visible);
        if (!visible && reducedMotionRef.current) {
          setUserIntent((prev) => (prev === "playing" ? "auto" : prev));
        }
      },
      { threshold: [0, threshold, 0.5] }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [containerRef, threshold]);

  // Coordinate audio across all video instances so two reels are never audible simultaneously.
  useEffect(() => {
    const listener: MuteListener = (activeId) => {
      if (activeId === instanceId) return;
      const video = videoRef.current;
      if (video && !video.muted) {
        video.muted = true;
        setIsMuted(true);
      }
    };
    audioListeners.add(listener);
    return () => {
      audioListeners.delete(listener);
    };
  }, [instanceId, videoRef]);

  const shouldPlay =
    prefersReducedMotion !== null &&
    isInView &&
    isTabVisible &&
    (userIntent === "playing" ||
      (userIntent === "auto" && !prefersReducedMotion));

  const attemptPlay = useCallback(
    (video: HTMLVideoElement) => {
      if (!video.muted) {
        claimExclusiveAudio(instanceId);
      }
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          setIsPlaying(false);
        });
      }
    },
    [instanceId]
  );

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (shouldPlay) {
      if (video.paused) {
        attemptPlay(video);
      }
    } else if (!video.paused) {
      video.pause();
    }
  }, [shouldPlay, attemptPlay, videoRef]);

  const togglePlay = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused || video.ended) {
      setUserIntent("playing");
      attemptPlay(video);
    } else {
      setUserIntent("paused");
      video.pause();
    }
  }, [attemptPlay, videoRef]);

  const toggleMute = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    const nextMuted = !video.muted;
    if (!nextMuted) {
      claimExclusiveAudio(instanceId);
    }
    video.muted = nextMuted;
    setIsMuted(video.muted);
  }, [instanceId, videoRef]);

  const handlePlayEvent = useCallback(() => {
    const video = videoRef.current;
    if (video && !video.muted) {
      claimExclusiveAudio(instanceId);
    }
    setIsPlaying(true);
  }, [instanceId, videoRef]);

  const handlePauseEvent = useCallback(() => {
    setIsPlaying(false);
  }, []);

  const handleVolumeChange = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    setIsMuted(video.muted);
    if (!video.muted && !video.paused) {
      claimExclusiveAudio(instanceId);
    }
  }, [instanceId, videoRef]);

  return {
    isPlaying,
    isMuted,
    prefersReducedMotion: Boolean(prefersReducedMotion),
    togglePlay,
    toggleMute,
    videoEventHandlers: {
      onPlay: handlePlayEvent,
      onPlaying: handlePlayEvent,
      onPause: handlePauseEvent,
      onEnded: handlePauseEvent,
      onVolumeChange: handleVolumeChange,
    },
  };
}
