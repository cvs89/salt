"use client";

import { useEffect, useRef, useState } from "react";
import { motion, MotionValue, useScroll, useTransform } from "motion/react";
import { ScrambleLink } from "@/components/motion/ScrambleLink";

interface HeroBlindRectProps {
  index: number;
  total: number;
  scrollYProgress: MotionValue<number>;
}

/**
 * Single SVG clipPath horizontal strip closing bottom-to-top on scroll,
 * matching researchdesignagency.com's #hero-strips venetian blind shutter.
 */
function HeroBlindRect({
  index,
  total,
  scrollYProgress,
}: HeroBlindRectProps) {
  const stripHeight = 1 / total;
  const baseY = index * stripHeight;
  const midY = baseY + stripHeight / 2;

  // Staggered bottom-to-top closing window between 5% and 38% hero scroll
  const start = 0.05 + ((total - 1 - index) / total) * 0.2;
  const end = start + 0.13;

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
  const [stripCount, setStripCount] = useState(22);

  useEffect(() => {
    const update = () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setStripCount(0);
        return;
      }
      if (window.innerWidth < 640) {
        setStripCount(0);
        return;
      }
      setStripCount(
        Math.min(28, Math.max(18, Math.ceil(window.innerHeight / 36)))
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

  const mediaScale = useTransform(scrollYProgress, [0, 0.6], [1, 1.06]);

  return (
    <section
      ref={sectionRef}
      aria-label="SALT Worldwide Hero"
      className="relative w-full bg-[#fafaf8] pt-[72px]"
    >
      {/* Inline SVG ClipPath Definition for Venetian Blind Shutter */}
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

      {/* Clipped Hero Visual Stage — unobstructed #NOTWITHOUTUS banner */}
      <div
        className="relative w-full overflow-hidden bg-[#a8e016]"
        style={
          stripCount > 0
            ? { clipPath: "url(#hero-strips)" }
            : undefined
        }
      >
        {/* Clean Full-Bleed #NOTWITHOUTUS Visual with zero text overlap */}
        <div className="relative aspect-[16/9] max-h-[78svh] w-full overflow-hidden bg-[#a8e016]">
          <motion.div
            style={{ scale: mediaScale }}
            className="h-full w-full will-change-transform"
          >
            <img
              src="/images/hero-salt.png"
              alt="SALT Worldwide team portrait with #NOTWITHOUTUS graphic on halftone lime backdrop"
              className="h-full w-full object-cover object-center"
            />
          </motion.div>
        </div>

        {/* Dedicated Editorial Headline Strip below the portrait so zero watermarks or faces are covered */}
        <div className="bg-[#0a0a0b] text-white">
          <div className="mx-auto flex max-w-[1440px] flex-col gap-4 px-5 py-6 sm:px-8 md:flex-row md:items-end md:justify-between lg:px-12 lg:py-7">
            <div>
              <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase tracking-[0.24em] text-[#9fc93d]">
                <span className="inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#9fc93d]" />
                  CREATIVE &amp; CULTURE AGENCY
                </span>
                <span className="text-white/35">/</span>
                <span className="text-white/70">MUMBAI · GLOBAL · 2026</span>
              </div>
              <h1 className="mt-2 font-display text-2xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.02] tracking-[-0.035em] text-white">
                Culture, strategy &amp; media mixed to move markets.
              </h1>
            </div>

            <div className="shrink-0 font-mono text-xs uppercase tracking-[0.2em] text-white/90">
              <ScrambleLink
                href="#about"
                label="SCROLL TO EXPLORE ↓"
                className="whitespace-nowrap text-[#9fc93d]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
