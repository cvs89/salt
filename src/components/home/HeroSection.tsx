"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, MotionValue, useScroll, useTransform } from "motion/react";
import { Pause, Play } from "lucide-react";
import { AGENCY_SIGNALS } from "@/data/saltData";
import { BlockReveal } from "@/components/motion/BlockReveal";
import { AnimatedButton } from "@/components/motion/AnimatedButton";
import { ScrambleLink } from "@/components/motion/ScrambleLink";

const HERO_FRAMES = [
  {
    id: "team",
    label: "01 · #NOTWITHOUTUS",
    caption: "SALT WORLDWIDE CREATIVE LEADS",
    accent: "#a0cc38",
    src: "/images/hero-salt.png",
    alt: "SALT Worldwide team portrait with #NOTWITHOUTUS graphic on halftone lime backdrop",
  },
  {
    id: "adidas",
    label: "02 · ADIDAS × PBKS",
    caption: "8.07M+ REACH · COTY FRAGRANCE",
    accent: "#ec1078",
    src: "/images/creds/adidas-pbks-1.jpg",
    alt: "Adidas Vibes x Punjab Kings Official Fragrance Partner player campaign creatives",
  },
  {
    id: "montra",
    label: "03 · MONTRA EV",
    caption: "NAYA RAASTA · 250+ DEALERS",
    accent: "#34c4f4",
    src: "/images/creds/montra-electric.jpg",
    alt: "Montra Electric Naya Raasta campaign showcasing five commercial electric vehicles",
  },
  {
    id: "canon",
    label: "04 · CANON PIXMA",
    caption: "24.16M IMPRESSIONS · ₹0.82 CPC",
    accent: "#fcb040",
    src: "/images/creds/canon-pixma.jpg",
    alt: "Canon PIXMA 'What Is Weird?' UGC performance marketing campaign",
  },
];

const MARQUEE_TOKENS = [
  { text: "#NOTWITHOUTUS", color: "#ec1078" },
  { text: "BRAND STRATEGY", color: "#f7f4ee" },
  { text: "PUBLIC RELATIONS", color: "#34c4f4" },
  { text: "SOCIAL MEDIA", color: "#fcb040" },
  { text: "CONTENT PRODUCTION", color: "#a0cc38" },
  { text: "INFLUENCER MARKETING", color: "#c0b498" },
  { text: "PERFORMANCE MARKETING", color: "#ec1078" },
  { text: "OOH ADVERTISING", color: "#34c4f4" },
  { text: "AI VIDEOS", color: "#fcb040" },
  { text: "MUMBAI · BANGALORE · DUBAI", color: "#c0b498" },
];

interface HeroShutterStripProps {
  index: number;
  total: number;
  scrollYProgress: MotionValue<number>;
}

function HeroShutterStrip({
  index,
  total,
  scrollYProgress,
}: HeroShutterStripProps) {
  const stripWidth = 1 / total;
  const baseX = index * stripWidth;
  const midX = baseX + stripWidth / 2;

  const start = 0.25 + (index / total) * 0.28;
  const end = start + 0.22;

  const x = useTransform(scrollYProgress, [start, end], [baseX, midX]);
  const width = useTransform(
    scrollYProgress,
    [start, end],
    [stripWidth + 0.002, 0]
  );

  return <motion.rect y={0} height={1} x={x} width={width} />;
}

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeFrame, setActiveFrame] = useState(0);
  const [marqueePaused, setMarqueePaused] = useState(false);
  const [stripCount, setStripCount] = useState(14);

  useEffect(() => {
    const update = () => {
      if (
        window.innerWidth < 768 ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        setStripCount(0);
        return;
      }
      setStripCount(14);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const stageY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const mediaScale = useTransform(scrollYProgress, [0, 0.8], [1, 1.08]);

  const current = HERO_FRAMES[activeFrame] ?? HERO_FRAMES[0];

  return (
    <section
      ref={sectionRef}
      aria-label="SALT Worldwide Hero"
      className="relative overflow-hidden bg-[#0b0a0a] pt-24 sm:pt-28 lg:pt-32 text-[#f7f4ee] atelier-grain"
    >
      {/* Subtle Logo-Harmonized Ambient Auras (Magenta & Cyan) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-8%] h-[34rem] w-[34rem] rounded-full bg-[#ec1078]/14 blur-[135px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-20 left-[-10%] h-[26rem] w-[26rem] rounded-full bg-[#34c4f4]/10 blur-[130px]"
      />

      {/* Vertical Cinema Shutter SVG ClipPath on Scroll */}
      {stripCount > 0 && (
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute h-0 w-0"
        >
          <defs>
            <clipPath id="hero-vertical-shutters" clipPathUnits="objectBoundingBox">
              {Array.from({ length: stripCount }, (_, i) => (
                <HeroShutterStrip
                  key={i}
                  index={i}
                  total={stripCount}
                  scrollYProgress={scrollYProgress}
                />
              ))}
            </clipPath>
          </defs>
        </svg>
      )}

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Top Metadata Coordinates Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#f7f4ee]/12 pb-4 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em]">
          <div className="flex flex-wrap items-center gap-3 text-[#c0b498]">
            <span className="inline-flex items-center gap-2 text-[#ec1078]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#ec1078]" />
              INDIA&apos;S OUTCOME COMMERCE AGENCY
            </span>
            <span className="text-[#f7f4ee]/25">/</span>
            <span className="text-[#f7f4ee]/70">MUMBAI · BANGALORE · DUBAI</span>
          </div>
          <span className="text-[#c0b498]">#NOTWITHOUTUS</span>
        </div>

        {/* Asymmetric Split Editorial Hero */}
        <div className="grid grid-cols-1 gap-12 py-12 lg:grid-cols-12 lg:items-center lg:gap-10 lg:py-16">
          {/* Left: Monumental Typography & Positioning */}
          <div className="lg:col-span-6 xl:col-span-6">
            <BlockReveal
              animateOnScroll={false}
              blockColor="#ec1078"
              stagger={0.12}
            >
              <h1 className="font-display text-[clamp(2.5rem,5.4vw,4.85rem)] font-extrabold leading-[0.96] tracking-[-0.045em] text-[#f7f4ee]">
                Culture, strategy{" "}
                <span className="font-serif italic font-normal text-[#c0b498]">
                  &amp; media
                </span>{" "}
                mixed to move markets.
              </h1>
            </BlockReveal>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 max-w-xl text-base sm:text-lg leading-relaxed text-[#f7f4ee]/76"
            >
              We unite brand strategy, social, creators, content, PR, OOH, AI
              videos, and performance to make brands matter, become part of
              culture, and achieve the outcome they desire.
            </motion.p>

            {/* Primary CTA Row */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <AnimatedButton
                label="EXPLORE WORK (10)"
                href="/work"
                className="rounded-full bg-[#ec1078] text-[#f7f4ee] px-7 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.18em]"
                hoverClassName="bg-[#f7f4ee] text-[#0b0a0a]"
              />
              <AnimatedButton
                label="START A BRIEF"
                href="#contact"
                className="rounded-full border border-[#f7f4ee]/25 text-[#f7f4ee] px-7 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.18em]"
                hoverClassName="bg-[#fcb040] text-[#0b0a0a]"
              />
              <ScrambleLink
                href="#about"
                label="SCROLL TO EXPLORE ↓"
                className="w-full sm:w-auto sm:ml-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#c0b498] hover:text-[#34c4f4]"
              />
            </motion.div>
          </div>

          {/* Right: Sculpted Cinema Reel Stage featuring unobstructed SALT team portrait + real work */}
          <motion.div
            style={{ y: stageY }}
            className="lg:col-span-6 xl:col-span-6 will-change-transform"
          >
            <div className="rounded-[2rem] border border-[#f7f4ee]/14 bg-[#131211] p-3 sm:p-4 shadow-[0_40px_90px_-30px_rgba(0,0,0,0.85)]">
              {/* Top Filmstrip Header */}
              <div className="mb-3 flex items-center justify-between gap-2 px-1.5 sm:px-2 font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#f7f4ee]/60">
                <span className="inline-flex shrink-0 items-center gap-2">
                  <span
                    style={{ backgroundColor: current.accent }}
                    className="h-2 w-2 rounded-full transition-colors duration-300"
                  />
                  <span>REEL 0{activeFrame + 1} / 0{HERO_FRAMES.length}</span>
                </span>
                <span className="truncate text-right text-[#c0b498]">
                  {current.caption}
                </span>
              </div>

              {/* Clipped Media Aperture */}
              <div
                className="relative aspect-[16/10] w-full overflow-hidden rounded-[1.35rem] bg-[#0b0a0a]"
                style={
                  stripCount > 0
                    ? { clipPath: "url(#hero-vertical-shutters)" }
                    : undefined
                }
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    initial={{ opacity: 0.25, scale: 1.06 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.15, scale: 0.98 }}
                    transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
                    className="h-full w-full"
                  >
                    <motion.img
                      style={{ scale: mediaScale }}
                      src={current.src}
                      alt={current.alt}
                      className="h-full w-full object-cover object-center will-change-transform"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Interactive Frame Selector Pills */}
              <div
                role="group"
                aria-label="Hero showcase frames"
                className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4"
              >
                {HERO_FRAMES.map((frame, idx) => {
                  const isActive = idx === activeFrame;
                  return (
                    <button
                      key={frame.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setActiveFrame(idx)}
                      style={
                        isActive
                          ? {
                              borderColor: frame.accent,
                              backgroundColor: `${frame.accent}22`,
                            }
                          : undefined
                      }
                      className={`min-h-[38px] truncate rounded-xl border px-2.5 sm:px-3 py-2 text-left font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.08em] sm:tracking-[0.14em] transition-colors cursor-pointer ${
                        isActive
                          ? "text-[#f7f4ee]"
                          : "border-[#f7f4ee]/10 bg-[#0b0a0a]/60 text-[#f7f4ee]/55 hover:border-[#f7f4ee]/25 hover:text-[#f7f4ee]"
                      }`}
                    >
                      {frame.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Real Verified Agency Creds Signals Strip (200M+ / 175+ / 60+ / 23+) */}
        <div className="grid grid-cols-2 gap-4 border-t border-[#f7f4ee]/12 py-8 lg:grid-cols-4 lg:gap-8">
          {AGENCY_SIGNALS.map((signal) => (
            <div key={signal.label} className="group">
              <p className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.04em] text-[#f7f4ee]">
                {signal.value.toFixed(signal.decimals ?? 0)}
                <span style={{ color: signal.accentColor }}>
                  {signal.suffix}
                </span>
              </p>
              <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#c0b498]">
                {signal.label}
              </p>
              <p className="mt-1 text-xs text-[#f7f4ee]/52">{signal.detail}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Accessible Pauseable Kinetic Marquee Ribbon (WCAG 2.2.2 compliant) */}
      <div className="relative border-y border-[#f7f4ee]/12 bg-[#131211] py-3.5">
        <div className="flex items-center">
          <div className="overflow-hidden flex-1">
            <div
              className="salt-marquee flex items-center gap-8"
              data-paused={marqueePaused ? "true" : "false"}
            >
              {[0, 1].map((dup) => (
                <div
                  key={dup}
                  aria-hidden={dup === 1}
                  className="flex shrink-0 items-center gap-8 pr-8 font-mono text-xs uppercase tracking-[0.28em]"
                >
                  {MARQUEE_TOKENS.map((token) => (
                    <span
                      key={`${dup}-${token.text}`}
                      className="inline-flex items-center gap-8"
                    >
                      <span
                        style={{ color: token.color }}
                        className={
                          token.text === "#NOTWITHOUTUS"
                            ? "font-semibold"
                            : "opacity-85"
                        }
                      >
                        {token.text}
                      </span>
                      <span aria-hidden="true" className="text-[#c0b498]/35">
                        ✦
                      </span>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="shrink-0 border-l border-[#f7f4ee]/12 bg-[#131211] px-3 sm:px-5">
            <button
              type="button"
              onClick={() => setMarqueePaused((p) => !p)}
              className="inline-flex min-h-[30px] items-center gap-1.5 rounded-full border border-[#f7f4ee]/18 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#c0b498] transition-colors hover:border-[#ec1078] hover:text-[#f7f4ee] cursor-pointer"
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
