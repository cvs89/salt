"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

/**
 * Full-width pre-footer editorial video band reusing the existing showreel
 * asset and poster. Muted, inline, looping, pauses offscreen and on hidden
 * tabs, exposes an accessible play/pause toggle, and respects prefers-reduced-motion.
 */
export function PreFooterVideoSection() {
  const containerRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [isTabVisible, setIsTabVisible] = useState(true);
  const [userIntent, setUserIntent] = useState<"auto" | "playing" | "paused">(
    "auto"
  );
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
      if (e.matches) {
        setUserIntent("auto");
      }
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const onVisibility = () => {
      setIsTabVisible(document.visibilityState === "visible");
    };
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        setIsInView(Boolean(entry?.isIntersecting));
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const shouldPlay =
    isInView &&
    isTabVisible &&
    (userIntent === "playing" ||
      (userIntent === "auto" && !prefersReducedMotion));

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (shouldPlay) {
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          setIsPlaying(false);
        });
      }
    } else {
      video.pause();
    }
  }, [shouldPlay]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      setUserIntent("playing");
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          setIsPlaying(false);
        });
      }
    } else {
      setUserIntent("paused");
      video.pause();
    }
  };

  return (
    <section
      ref={containerRef}
      aria-label="SALT Worldwide Showreel Preview"
      className="relative w-full overflow-hidden border-t border-[#11100f]/14 bg-[#0a0a0a]"
    >
      <div className="relative h-[50svh] min-h-[300px] max-h-[780px] w-full sm:h-[62svh] lg:h-[74svh]">
        <video
          ref={videoRef}
          src="/videos/salt-showreel.mp4"
          poster="/videos/salt-showreel-poster.jpg"
          muted
          loop
          playsInline
          preload="metadata"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          aria-label="SALT Worldwide agency showreel"
          className="h-full w-full object-cover"
        />

        {/* Subtle bottom scrim for high-contrast control legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/65 to-transparent"
        />

        {/* Minimal Editorial Caption & Accessible Play/Pause Control */}
        <div className="absolute inset-x-0 bottom-5 sm:bottom-8 z-10 mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-14">
          <div className="inline-flex items-center gap-2.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.22em] text-[#f8f7f4]/90">
            <span
              aria-hidden="true"
              className="inline-block h-2 w-2 bg-[#ec1078]"
            />
            <span>SALT WORLDWIDE · SHOWREEL</span>
          </div>

          <button
            type="button"
            onClick={togglePlay}
            aria-pressed={isPlaying}
            aria-label={
              isPlaying
                ? "Pause pre-footer showreel video"
                : "Play pre-footer showreel video"
            }
            className="inline-flex min-h-[40px] items-center gap-2 border border-white/25 bg-black/55 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#f8f7f4] backdrop-blur-sm transition-[color,background-color,border-color,transform] duration-200 hover:border-white hover:bg-black/80 active:scale-[0.97] cursor-pointer"
          >
            {isPlaying ? (
              <>
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                <span>PAUSE REEL</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                <span>PLAY REEL</span>
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
