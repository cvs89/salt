"use client";

import { useRef, useState } from "react";
import { ArrowDown, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { AGENCY_SIGNALS } from "@/data/saltData";
import { AnimatedButton } from "@/components/motion/AnimatedButton";

const MARQUEE_TOKENS = [
  "#NOTWITHOUTUS",
  "BRAND STRATEGY",
  "PUBLIC RELATIONS",
  "SOCIAL MEDIA",
  "CONTENT PRODUCTION",
  "INFLUENCER MARKETING",
  "PERFORMANCE MARKETING",
  "OUT-OF-HOME ADVERTISING",
  "AI VIDEOS",
  "MUMBAI · BANGALORE · DUBAI",
];

export function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const [marqueePaused, setMarqueePaused] = useState(false);

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const scrollPastHero = () => {
    const el = document.getElementById("hero-intro");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      aria-label="SALT Worldwide Showreel and Overview"
      className="relative bg-[#f8f7f4] text-[#11100f]"
    >
      {/* First Fold: Full-Bleed Showreel Video (Nav Hidden Over First Fold) */}
      <div className="relative h-[100svh] min-h-[540px] w-full overflow-hidden bg-[#0a0a0a]">
        <video
          ref={videoRef}
          src="/videos/salt-showreel.mp4"
          poster="/videos/salt-showreel-poster.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-label="SALT Worldwide agency showreel"
          className="h-full w-full object-cover"
        />

        {/* Subtle bottom gradient solely to keep minimal video controls legible */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/55 to-transparent"
        />

        {/* Minimal Floating Video Controls */}
        <div className="absolute inset-x-0 bottom-6 sm:bottom-8 z-10 mx-auto flex max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-14">
          <button
            type="button"
            onClick={scrollPastHero}
            className="inline-flex min-h-[40px] items-center gap-2 border border-white/25 bg-black/45 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.2em] text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-black/75 cursor-pointer"
          >
            <span>SCROLL</span>
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? "Unmute showreel" : "Mute showreel"}
              className="inline-flex min-h-[40px] items-center gap-2 border border-white/25 bg-black/45 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.18em] text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-black/75 cursor-pointer"
            >
              {isMuted ? (
                <>
                  <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">SOUND OFF</span>
                </>
              ) : (
                <>
                  <Volume2 className="h-3.5 w-3.5 text-[#a0cc38]" aria-hidden="true" />
                  <span className="hidden sm:inline">SOUND ON</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? "Pause showreel" : "Play showreel"}
              className="inline-flex h-[40px] w-[40px] items-center justify-center border border-white/25 bg-black/45 text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-black/75 cursor-pointer"
            >
              {isPlaying ? (
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Below-the-Fold Clean Positioning Statement */}
      <div
        id="hero-intro"
        className="scroll-mt-[74px] border-b border-[#11100f]/12 bg-[#f8f7f4]"
      >
        <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-24 lg:px-14 lg:py-28">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-8 text-[11px] font-bold uppercase tracking-[0.22em] text-[#5a554e]">
            <span className="inline-flex items-center gap-2.5 text-[#11100f]">
              <span className="inline-block h-2 w-2 bg-[#ec1078]" />
              INDIA&apos;S OUTCOME COMMERCE AGENCY
            </span>
            <span className="text-[#11100f]/75">#NOTWITHOUTUS · 2026</span>
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <h1 className="font-display text-[clamp(3rem,7.2vw,6.5rem)] font-bold uppercase leading-[0.94] tracking-[-0.015em] text-[#11100f]">
                Culture, strategy &amp; media{" "}
                <span className="text-[#c40b63]">mixed to move markets.</span>
              </h1>
            </div>

            <div className="lg:col-span-4 lg:border-l lg:border-[#11100f]/14 lg:pl-10">
              <p className="text-base sm:text-lg leading-relaxed text-[#5a554e]">
                We unite brand strategy, PR, social, creators, content, OOH, AI
                videos, and performance so brands matter, enter culture, and
                earn real commercial outcomes.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-5">
                <AnimatedButton
                  label="EXPLORE WORK (10)"
                  href="/work"
                  className="border border-[#11100f] bg-[#11100f] text-[#f8f7f4] px-7 py-3.5 text-[11px] font-bold uppercase tracking-[0.18em]"
                  hoverClassName="bg-[#ec1078] text-[#f8f7f4]"
                />
                <a
                  href="#about"
                  onClick={(e) => {
                    const target = document.querySelector("#about");
                    if (target) {
                      e.preventDefault();
                      target.scrollIntoView({ behavior: "smooth" });
                    }
                  }}
                  className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#11100f] transition-colors hover:text-[#c40b63]"
                >
                  WHO WE ARE ↓
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bigger & Bolder 4-Column Outcome Metrics Ledger */}
      <div className="border-b border-[#11100f]/12 bg-[#f8f7f4]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 divide-y divide-[#11100f]/12 sm:grid-cols-2 sm:divide-x lg:grid-cols-4 lg:divide-y-0">
          {AGENCY_SIGNALS.map((signal) => (
            <div
              key={signal.label}
              className="px-6 py-12 sm:px-8 sm:py-14 lg:px-10 lg:py-16"
            >
              <p className="font-display text-6xl sm:text-7xl lg:text-[5.5rem] xl:text-[6.25rem] font-extrabold leading-[0.88] tracking-[-0.02em] tabular-nums text-[#11100f]">
                {signal.value.toFixed(signal.decimals ?? 0)}
                <span style={{ color: signal.accentColor }}>
                  {signal.suffix}
                </span>
              </p>
              <p className="mt-5 text-xs sm:text-[13px] font-bold uppercase tracking-[0.14em] text-[#11100f]">
                {signal.label}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#5a554e]">
                {signal.detail}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Clean Pauseable Discipline Ticker */}
      <div className="border-b border-[#11100f]/12 bg-[#efede8] py-3.5">
        <div className="flex items-center">
          <div className="flex-1 overflow-hidden">
            <div
              className="salt-marquee flex items-center gap-8"
              data-paused={marqueePaused ? "true" : "false"}
            >
              {[0, 1].map((dup) => (
                <div
                  key={dup}
                  aria-hidden={dup === 1}
                  className="flex shrink-0 items-center gap-8 pr-8 text-[11px] font-bold uppercase tracking-[0.22em] text-[#11100f]/80"
                >
                  {MARQUEE_TOKENS.map((token) => (
                    <span
                      key={`${dup}-${token}`}
                      className="inline-flex items-center gap-8"
                    >
                      <span
                        className={
                          token === "#NOTWITHOUTUS" ? "text-[#c40b63]" : ""
                        }
                      >
                        {token}
                      </span>
                      <span aria-hidden="true" className="text-[#11100f]/30">
                        —
                      </span>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="shrink-0 border-l border-[#11100f]/16 bg-[#efede8] px-4 sm:px-6">
            <button
              type="button"
              onClick={() => setMarqueePaused((p) => !p)}
              className="inline-flex min-h-[28px] items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#11100f] hover:text-[#c40b63] transition-colors cursor-pointer"
            >
              {marqueePaused ? (
                <>
                  <Play className="h-3 w-3" aria-hidden="true" />
                  <span>Play</span>
                </>
              ) : (
                <>
                  <Pause className="h-3 w-3" aria-hidden="true" />
                  <span>Pause</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
