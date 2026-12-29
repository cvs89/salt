"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { AGENCY_SIGNALS } from "@/data/saltData";
import { AnimatedButton } from "@/components/motion/AnimatedButton";
import { CountUpMetric } from "@/components/motion/CountUpMetric";
import { Reveal } from "@/components/motion/EditorialReveal";

export function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);

  // Keep the showreel running for normal motion preferences, but offer
  // a still poster and explicit Play control when reduced motion is requested.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      if (query.matches) video.pause();
      else void video.play().catch(() => setIsPlaying(false));
    };
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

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
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => setIsPlaying(false));
      }
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const handleAnchorScroll = (
    e: React.MouseEvent<HTMLAnchorElement>,
    selector: string
  ) => {
    const target = document.querySelector(selector);
    if (target) {
      e.preventDefault();
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      target.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
    }
  };

  return (
    <section
      aria-label="SALT Worldwide Studio Overview and Showreel"
      className="relative overflow-x-clip bg-[#0c0b0a] pt-[76px] text-[#f4efe6]"
    >
      {/* Subtle Architectural Grid + Restrained Studio Ambient Glow */}
      <div
        aria-hidden="true"
        className="studio-grid-bg pointer-events-none absolute inset-0 opacity-75"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[520px] w-[520px] rounded-full bg-[#ec1078]/[0.09] blur-[120px]"
      />

      {/* Above-the-Fold Asymmetric Split Editorial Hero */}
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 pt-8 pb-14 sm:px-8 sm:pt-11 sm:pb-18 lg:px-14 lg:pt-12 lg:pb-20">
        {/* Top Studio Ledger */}
        <div className="mb-8 sm:mb-10 flex flex-wrap items-center justify-between gap-3 border-b border-[#f4efe6]/14 pb-4 text-[11px] font-bold uppercase tracking-[0.2em]">
          <div className="inline-flex items-center gap-3 text-[#f4efe6]">
            <span aria-hidden="true" className="inline-flex items-center gap-1">
              <span className="h-2.5 w-2.5 bg-[#ec1078]" />
              <span className="h-2.5 w-2.5 bg-[#34c4f4]" />
              <span className="h-2.5 w-2.5 bg-[#fcb040]" />
              <span className="h-2.5 w-2.5 bg-[#a0cc38]" />
            </span>
            <span>INDIA&apos;S OUTCOME COMMERCE AGENCY</span>
          </div>

          <span className="text-[#c0b498]">#NOTWITHOUTUS · 2026</span>
        </div>

        {/* Main 12-Column Asymmetric Split: Left Editorial Headline, Right Contained Showreel */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-10 xl:gap-14">
          {/* Left Column: Strong Editorial Typography, Positioning & CTA */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <h1 className="font-display text-[clamp(2.85rem,7.2vw,6.75rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.02em] text-[#f4efe6]">
              <span className="block">The Right</span>
              <span className="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-2">
                <span className="inline-block bg-[#c40b63] px-3 py-0.5 text-[#ffffff] sm:px-4">
                  Mix
                </span>
                <span>Moves</span>
              </span>
              <span className="block">
                Markets<span className="text-[#ec1078]">.</span>
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg sm:text-xl font-bold leading-snug tracking-[-0.01em] text-[#c0b498]">
              Culture, strategy &amp; media mixed to move markets.
            </p>

            <p className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-[#f4efe6]/78">
              We unite brand strategy, PR, social, creators, content, OOH, AI
              videos, and performance so brands matter, enter culture, and earn
              real commercial outcomes.
            </p>

            {/* Primary & Secondary CTAs Above Fold */}
            <div className="mt-8 flex flex-wrap items-center gap-4 sm:gap-5">
              <AnimatedButton
                label="START A BRIEF"
                href="#contact"
                className="border border-[#ec1078] bg-[#c40b63] text-[#ffffff] px-7 sm:px-8 py-3.5 text-[11px] font-bold uppercase tracking-[0.2em]"
                hoverClassName="bg-[#f4efe6] text-[#11100f]"
              />

              <AnimatedButton
                label="EXPLORE 8 VERTICALS"
                href="#services"
                className="border border-[#f4efe6]/35 bg-transparent text-[#f4efe6] px-6 sm:px-7 py-3.5 text-[11px] font-bold uppercase tracking-[0.2em]"
                hoverClassName="bg-[#f4efe6] text-[#11100f]"
              />

              <a
                href="#about"
                onClick={(e) => handleAnchorScroll(e, "#about")}
                className="group inline-flex min-h-[42px] items-center gap-1.5 px-1 text-[11px] font-bold uppercase tracking-[0.2em] text-[#c0b498] transition-colors hover:text-[#f4efe6]"
              >
                <span>WHO WE ARE</span>
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-300 group-hover:translate-y-0.5"
                >
                  ↓
                </span>
              </a>
            </div>
          </div>

          {/* Right Column: Contained Cinematic Showreel Panel */}
          <div className="lg:col-span-5">
            <div className="relative border border-[#f4efe6]/18 bg-[#151311] p-2.5 sm:p-3 shadow-[0_24px_64px_rgba(0,0,0,0.65)]">
              {/* Official 4-Ink Top Spectrum Accent */}
              <div
                aria-hidden="true"
                className="salt-spectrum-bar mb-2.5 h-[3px] w-full"
              />

              {/* Studio Frame Header */}
              <div className="mb-2.5 flex items-center justify-between gap-2 px-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#c0b498]">
                <span className="inline-flex items-center gap-2 text-[#f4efe6]">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 bg-[#ec1078]"
                  />
                  <span>AGENCY SHOWREEL</span>
                </span>
                <span>8 VERTICALS · 3 CITIES</span>
              </div>

              {/* Contained Autoplaying Showreel Video Viewport */}
              <div className="relative aspect-video w-full overflow-hidden bg-[#050505]">
                <video
                  ref={videoRef}
                  src="/videos/salt-showreel.mp4"
                  poster="/videos/salt-showreel-poster.jpg"
                  muted
                  loop
                  playsInline
                  preload="auto"
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  aria-label="SALT Worldwide agency showreel"
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Docked High-Contrast Video Controls Bar */}
              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-[#f4efe6]/12 pt-2.5 px-1">
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#c0b498]">
                  SALT WORLDWIDE · REEL
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={toggleMute}
                    aria-pressed={!isMuted}
                    aria-label={isMuted ? "Unmute showreel" : "Mute showreel"}
                    className="inline-flex min-h-[38px] items-center gap-2 border border-[#f4efe6]/25 bg-[#0c0b0a] px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#f4efe6] transition-colors hover:border-[#f4efe6] hover:bg-[#1f1c19] active:scale-[0.98] cursor-pointer"
                  >
                    {isMuted ? (
                      <>
                        <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>SOUND OFF</span>
                      </>
                    ) : (
                      <>
                        <Volume2
                          className="h-3.5 w-3.5 text-[#a0cc38]"
                          aria-hidden="true"
                        />
                        <span>SOUND ON</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-pressed={isPlaying}
                    aria-label={isPlaying ? "Pause showreel" : "Play showreel"}
                    className="inline-flex h-[38px] w-[38px] items-center justify-center border border-[#f4efe6]/25 bg-[#0c0b0a] text-[#f4efe6] transition-colors hover:border-[#ec1078] hover:text-[#ec1078] active:scale-[0.98] cursor-pointer"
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

            {/* Subtle Asymmetric Studio Metadata Footnote */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#f4efe6]/60">
              <span>MUMBAI · BANGALORE · DUBAI</span>
              <span className="text-[#c0b498]">OUTCOME COMMERCE</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Dark Studio Outcome Metrics Band with Color-Block Accents & Count-Up */}
      <div className="relative z-10 border-y border-[#f4efe6]/14 bg-[#141210]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 divide-y divide-[#f4efe6]/12 sm:grid-cols-2 sm:divide-x lg:grid-cols-4 lg:divide-y-0">
          {AGENCY_SIGNALS.map((signal, idx) => (
            <Reveal
              key={signal.label}
              delay={idx * 0.06}
              className="group relative px-6 py-10 sm:px-8 sm:py-12 lg:px-10 lg:py-14 transition-colors duration-300 hover:bg-[#1b1916]"
            >
              {/* Permanent Official Ink Notch that expands full width on hover */}
              <span
                aria-hidden="true"
                style={{ backgroundColor: signal.accentColor }}
                className="pointer-events-none absolute top-0 left-0 h-[3px] w-10 transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-full"
              />

              <p className="leading-[0.88]">
                <CountUpMetric
                  value={signal.value}
                  suffix={signal.suffix}
                  decimals={signal.decimals ?? 0}
                  suffixColor={signal.accentColor}
                  className="font-display text-6xl sm:text-7xl lg:text-[5rem] xl:text-[5.75rem] font-extrabold leading-[0.88] tracking-[-0.02em] tabular-nums text-[#f4efe6]"
                />
              </p>

              <p className="mt-4 text-xs sm:text-[13px] font-bold uppercase tracking-[0.14em] text-[#f4efe6]">
                {signal.label}
              </p>

              <p className="mt-2 text-sm leading-relaxed text-[#f4efe6]/68">
                {signal.detail}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
