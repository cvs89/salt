"use client";

import { ReactNode, useRef } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useViewportVideo } from "@/hooks/useViewportVideo";
import styles from "./ShowreelPlayer.module.css";

interface ShowreelPlayerProps {
  src?: string;
  poster?: string;
  ariaLabel?: string;
  preload?: "auto" | "metadata" | "none";
  threshold?: number;
  frameClassName?: string;
  controlsContainerClassName?: string;
  leftSlot?: ReactNode;
  /** Tap/click the reel to play or pause, without a visible pause button. */
  overlayPlayback?: boolean;
}

export function ShowreelPlayer({
  src = "/videos/salt-showreel.mp4",
  poster = "/videos/salt-showreel-poster.jpg",
  ariaLabel = "SALT Worldwide agency showreel",
  preload = "metadata",
  threshold = 0.35,
  frameClassName = "",
  controlsContainerClassName = "px-4 sm:px-6 lg:px-8",
  leftSlot,
  overlayPlayback = false,
}: ShowreelPlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const { isPlaying, isMuted, togglePlay, toggleMute, videoEventHandlers } =
    useViewportVideo({
      containerRef,
      videoRef,
      threshold,
    });

  return (
    <div ref={containerRef} className={`${styles.frame} ${frameClassName}`}>
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload={preload}
        aria-label={ariaLabel}
        className={styles.video}
        {...videoEventHandlers}
      />

      {overlayPlayback && (
        <button
          type="button"
          aria-label={isPlaying ? "Pause showreel" : "Play showreel"}
          title={isPlaying ? "Pause showreel" : "Play showreel"}
          onClick={togglePlay}
          className={styles.playbackOverlay}
        >
          {!isPlaying && (
            <span className={styles.overlayPlayIndicator}>
              <Play className="h-5 w-5" aria-hidden="true" />
            </span>
          )}
        </button>
      )}

      <div aria-hidden="true" className={styles.scrim} />

      <div className={`${styles.controlsBar} ${controlsContainerClassName}`}>
        <div className="min-w-0">{leftSlot}</div>

        <div className={styles.controlsGroup}>
          <button
            type="button"
            onClick={toggleMute}
            aria-pressed={!isMuted}
            aria-label={isMuted ? "Unmute showreel" : "Mute showreel"}
            className={styles.controlButton}
          >
            {isMuted ? (
              <>
                <VolumeX className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span className="hidden sm:inline">SOUND OFF</span>
              </>
            ) : (
              <>
                <Volume2
                  className="h-3.5 w-3.5 shrink-0 text-[#a0cc38]"
                  aria-hidden="true"
                />
                <span className="hidden sm:inline">SOUND ON</span>
              </>
            )}
          </button>

          {!overlayPlayback && (
            <button
              type="button"
              onClick={togglePlay}
              aria-pressed={isPlaying}
              aria-label={isPlaying ? "Pause showreel" : "Play showreel"}
              className={`${styles.controlButton} ${styles.iconButton}`}
            >
              {isPlaying ? (
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
