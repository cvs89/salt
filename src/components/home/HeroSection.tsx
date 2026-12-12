"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, MotionValue, useScroll, useTransform } from "motion/react";
import { Pause, Play } from "lucide-react";
import { AGENCY_SIGNALS } from "@/data/saltData";
import { BlockReveal } from "@/components/motion/BlockReveal";
import { AnimatedButton } from "@/components/motion/AnimatedButton";
import { ScrambleLink } from "@/components/motion/ScrambleLink";

const HERO_PLATES = [
  {
    id: "team",
    code: "01",
    label: "#NOTWITHOUTUS",
    caption: "SALT WORLDWIDE CREATIVE LEADS · MUMBAI",
    accent: "#a0cc38",
    src: "/images/hero-salt.png",
    alt: "SALT Worldwide team portrait with #NOTWITHOUTUS graphic on halftone lime backdrop",
  },
  {
    id: "adidas",
    code: "02",
    label: "ADIDAS × PBKS",
    caption: "8.07M+ REACH · COTY FRAGRANCE",
    accent: "#ec1078",
    src: "/images/creds/adidas-pbks-1.jpg",
    alt: "Adidas Vibes x Punjab Kings Official Fragrance Partner player campaign creatives",
  },
  {
    id: "montra",
    code: "03",
    label: "MONTRA EV",
    caption: "NAYA RAASTA · 250+ DEALERS",
    accent: "#34c4f4",
    src: "/images/creds/montra-electric.jpg",
    alt: "Montra Electric Naya Raasta campaign showcasing five commercial electric vehicles",
  },
  {
    id: "canon",
    code: "04",
    label: "CANON PIXMA",
    caption: "24.16M IMPRESSIONS · ₹0.82 CPC",
    accent: "#fcb040",
    src: "/images/creds/canon-pixma.jpg",
    alt: "Canon PIXMA 'What Is Weird?' UGC performance marketing campaign",
  },
];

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

interface HeroBlindRectProps {
  index: number;
  total: number;
  scrollYProgress: MotionValue<number>;
}

/**
 * Signature horizontal Venetian blind shutter closing bottom-to-top on scroll.
 */
function HeroBlindRect({
  index,
  total,
  scrollYProgress,
}: HeroBlindRectProps) {
  const stripHeight = 1 / total;
  const baseY = index * stripHeight;
  const midY = baseY + stripHeight / 2;

  const start = 0.24 + ((total - 1 - index) / total) * 0.22;
  const end = start + 0.16;

  const y = useTransform(scrollYProgress, [start, end], [baseY, midY]);
  const height = useTransform(
    scrollYProgress,
    [start, end],
    [stripHeight + 0.002, 0]
  );

  return <motion.rect x={0} width={1} y={y} height={height} />;
}

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activePlate, setActivePlate] = useState(0);
  const [marqueePaused, setMarqueePaused] = useState(false);
  const [stripCount, setStripCount] = useState(20);

  useEffect(() => {
    const update = () => {
      if (
        window.innerWidth < 640 ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        setStripCount(0);
        return;
      }
      setStripCount(
        Math.min(26, Math.max(16, Math.ceil(window.innerHeight / 40)))
      );
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const mediaScale = useTransform(scrollYProgress, [0, 0.7], [1, 1.07]);
  const current = HERO_PLATES[activePlate] ?? HERO_PLATES[0];

  return (
    <section
      ref={sectionRef}
      aria-label="SALT Worldwide Hero"
      className="relative bg-[#f7f4ed] pt-[74px] text-[#11100f] paper-texture"
    >
      {/* Inline SVG ClipPath for Venetian Blind Scroll Shutter */}
      {stripCount > 0 && (
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute h-0 w-0"
        >
          <defs>
            <clipPath id="hero-strips" clipPathUnits="objectBoundingBox">
              {Array.from({ length: stripCount }, (_, i) => (
                <HeroBlindRect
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

      {/* Unboxed Archival Monograph Opening */}
      <div className="mx-auto max-w-[1440px] px-5 pt-8 pb-10 sm:px-8 sm:pt-12 lg:px-14 lg:pt-14 lg:pb-12">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-6 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-[#5a554e]">
          <span className="inline-flex items-center gap-2.5 text-[#11100f]">
            <span className="inline-block h-1.5 w-1.5 bg-[#ec1078]" />
            FOLIO 00 / INDIA&apos;S OUTCOME COMMERCE AGENCY
          </span>
          <span className="text-[#11100f]/75">#NOTWITHOUTUS · 2026</span>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <BlockReveal
              animateOnScroll={false}
              blockColor="#11100f"
              stagger={0.12}
            >
              <h1 className="font-display text-[clamp(2.55rem,6.4vw,5.75rem)] font-bold leading-[0.94] tracking-[-0.045em] text-[#11100f]">
                Culture, strategy &amp; media{" "}
                <span className="font-serif italic font-normal text-[#c40b63]">
                  mixed to move markets.
                </span>
              </h1>
            </BlockReveal>
          </div>

          <div className="lg:col-span-4 lg:border-l lg:border-[#11100f]/15 lg:pl-8">
            <p className="text-sm sm:text-base leading-relaxed text-[#5a554e]">
              We unite brand strategy, PR, social, creators, content, OOH, AI
              videos, and performance so brands matter, enter culture, and earn
              real commercial outcomes.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <AnimatedButton
                label="EXPLORE WORK (10)"
                href="/work"
                className="border border-[#11100f] bg-[#11100f] text-[#f7f4ed] px-6 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.18em]"
                hoverClassName="bg-[#ec1078] text-[#f7f4ed]"
              />
              <ScrambleLink
                href="#about"
                label="SCROLL ↓"
                className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#11100f]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Full-Bleed Unboxed Cinema Plate with Venetian Blind Scroll Shutter */}
      <div className="relative w-full border-y border-[#11100f]/18 bg-[#11100f]">
        <div
          className="relative aspect-[16/10] sm:aspect-[16/8.6] max-h-[76svh] w-full overflow-hidden bg-[#11100f]"
          style={
            stripCount > 0 ? { clipPath: "url(#hero-strips)" } : undefined
          }
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0.3, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0.25 }}
              transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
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

        {/* Hairline Plate Index Switcher directly stitched below the image (zero rounded pills) */}
        <div className="border-t border-[#f7f4ed]/15 bg-[#11100f] text-[#f7f4ed]">
          <div className="mx-auto flex max-w-[1440px] flex-col sm:flex-row sm:items-center sm:justify-between px-5 sm:px-8 lg:px-14">
            <div
              role="group"
              aria-label="Hero showcase plates"
              className="flex items-center overflow-x-auto no-scrollbar divide-x divide-[#f7f4ed]/12"
            >
              {HERO_PLATES.map((plate, idx) => {
                const active = idx === activePlate;
                return (
                  <button
                    key={plate.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setActivePlate(idx)}
                    className={`relative shrink-0 min-h-[46px] px-4 first:pl-0 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors cursor-pointer ${
                      active
                        ? "text-[#f7f4ed]"
                        : "text-[#f7f4ed]/50 hover:text-[#f7f4ed]/85"
                    }`}
                  >
                    <span
                      style={{ color: active ? plate.accent : undefined }}
                      className="mr-2"
                    >
                      {plate.code}
                    </span>
                    <span>{plate.label}</span>
                    {active && (
                      <span
                        aria-hidden="true"
                        style={{ backgroundColor: plate.accent }}
                        className="absolute inset-x-0 bottom-0 h-[2px]"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <span className="hidden lg:inline-block py-3 font-mono text-[10px] uppercase tracking-[0.22em] text-[#c0b498]">
              {current.caption}
            </span>
          </div>
        </div>
      </div>

      {/* Unboxed 4-Column Architectural Outcome Ledger (divided only by 1px ink rules) */}
      <div className="border-b border-[#11100f]/15 bg-[#f7f4ed]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 divide-x divide-y divide-[#11100f]/12 lg:grid-cols-4 lg:divide-y-0">
          {AGENCY_SIGNALS.map((signal) => (
            <div
              key={signal.label}
              className="px-5 py-7 sm:px-8 lg:px-10 lg:py-9"
            >
              <p className="font-display text-4xl sm:text-5xl font-bold leading-none tracking-[-0.04em] text-[#11100f]">
                {signal.value.toFixed(signal.decimals ?? 0)}
                <span style={{ color: signal.accentColor }}>
                  {signal.suffix}
                </span>
              </p>
              <p className="mt-3 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-[#11100f]">
                {signal.label}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#5a554e]">
                {signal.detail}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Accessible Pauseable Archival Folio Ticker */}
      <div className="border-b border-[#11100f]/15 bg-[#ede7db] py-3">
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
                  className="flex shrink-0 items-center gap-8 pr-8 font-mono text-[11px] uppercase tracking-[0.26em] text-[#11100f]/80"
                >
                  {MARQUEE_TOKENS.map((token) => (
                    <span
                      key={`${dup}-${token}`}
                      className="inline-flex items-center gap-8"
                    >
                      <span
                        className={
                          token === "#NOTWITHOUTUS"
                            ? "font-semibold text-[#c40b63]"
                            : ""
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

          <div className="shrink-0 border-l border-[#11100f]/18 bg-[#ede7db] px-4 sm:px-6">
            <button
              type="button"
              onClick={() => setMarqueePaused((p) => !p)}
              className="inline-flex min-h-[28px] items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#11100f] hover:text-[#c40b63] transition-colors cursor-pointer"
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
