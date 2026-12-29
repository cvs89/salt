"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "motion/react";
import { Pause, Play } from "lucide-react";
import { CLIENT_SECTORS, TIER1_CLIENTS } from "@/data/saltData";
import { Reveal } from "@/components/motion/EditorialReveal";

const DARK_CLIENT_LOGOS = TIER1_CLIENTS.map((client) => ({
  ...client,
  darkLogo: client.logo.replace("/images/clients/", "/images/clients-dark/"),
}));

/**
 * Curated 12-tile arrangements reusing the 8 verified dark logo assets (repeating 4).
 * Guaranteed properties across every wave:
 * - All 12 cells populated (no empty cells)
 * - No horizontal or vertical duplicates in either 4x3 desktop or 2x6 mobile layouts
 * - Every tile transitions to a new logo on every wave step
 */
const LOGO_WAVES: readonly (readonly number[])[] = [
  [0, 1, 2, 3, 4, 5, 6, 7, 2, 0, 5, 1],
  [3, 4, 5, 6, 7, 0, 1, 2, 6, 3, 7, 4],
  [5, 6, 7, 0, 1, 2, 3, 4, 7, 5, 2, 6],
  [1, 2, 3, 4, 5, 6, 7, 0, 4, 1, 0, 3],
];

const ROTATION_INTERVAL_MS = 4200;
const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export function ClientRosterSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.12 });
  const prefersReducedMotion = useReducedMotion();

  const [activeSector, setActiveSector] = useState(0);
  const [waveIndex, setWaveIndex] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isTabVisible, setIsTabVisible] = useState(true);

  useEffect(() => {
    const onVisibility = () => {
      setIsTabVisible(document.visibilityState === "visible");
    };
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  const isAutoRotating =
    !prefersReducedMotion &&
    !userPaused &&
    !isHovered &&
    !isFocused &&
    isInView &&
    isTabVisible;

  useEffect(() => {
    if (!isAutoRotating) return;
    const timer = window.setInterval(() => {
      setWaveIndex((prev) => (prev + 1) % LOGO_WAVES.length);
    }, ROTATION_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isAutoRotating]);

  const currentWave = LOGO_WAVES[waveIndex] ?? LOGO_WAVES[0];
  const currentSector = CLIENT_SECTORS[activeSector] ?? CLIENT_SECTORS[0];

  return (
    <section
      ref={sectionRef}
      id="brands"
      aria-label="Brands That Found Their SALT"
      className="relative scroll-mt-[74px] border-y border-[#11100f]/12 bg-[#efede8] py-24 sm:py-32 lg:py-36 text-[#11100f]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        {/* Section Header */}
        <Reveal className="mb-12 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-4 text-[11px] font-bold uppercase tracking-[0.22em] text-[#5a554e]">
            03 / 60+ BRANDS &amp; PARTNERS
          </div>
          <div className="lg:col-span-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase leading-[0.98] tracking-[-0.015em] text-[#11100f]">
              Brands that found their{" "}
              <span className="text-[#c40b63]">SALT.</span>
            </h2>

            {!prefersReducedMotion && (
              <button
                type="button"
                aria-pressed={userPaused}
                aria-label={
                  userPaused
                    ? "Resume automatic brand logo rotation"
                    : "Pause automatic brand logo rotation"
                }
                onClick={() => setUserPaused((prev) => !prev)}
                className="inline-flex min-h-[38px] shrink-0 self-start sm:self-end items-center gap-2 border border-[#11100f]/25 bg-[#f8f7f4] px-4 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#11100f] transition-colors hover:border-[#11100f] hover:text-[#c40b63] active:scale-[0.98] cursor-pointer"
              >
                {userPaused ? (
                  <>
                    <Play className="h-3 w-3" aria-hidden="true" />
                    <span>Resume Logos</span>
                  </>
                ) : (
                  <>
                    <Pause className="h-3 w-3" aria-hidden="true" />
                    <span>Pause Logos</span>
                  </>
                )}
              </button>
            )}
          </div>
        </Reveal>

        {/* 12 Fixed-Size Visible Logo Tiles: 4x3 Desktop, 2x6 Mobile */}
        <Reveal delay={0.08}>
          <div
            role="region"
            aria-label="Featured partner brands showcase"
            aria-live="off"
            tabIndex={0}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onFocusCapture={() => setIsFocused(true)}
            onBlurCapture={(e) => {
              if (
                !(e.relatedTarget instanceof Node) ||
                !e.currentTarget.contains(e.relatedTarget)
              ) {
                setIsFocused(false);
              }
            }}
            className="grid grid-cols-2 border-t border-l border-[#11100f]/14 bg-[#f8f7f4] md:grid-cols-4"
          >
            {currentWave.map((logoIdx, slotIdx) => {
              const client =
                DARK_CLIENT_LOGOS[logoIdx] ?? DARK_CLIENT_LOGOS[0];
              const col = slotIdx % 4;
              const row = Math.floor(slotIdx / 4);
              const staggerDelay = col * 0.055 + row * 0.075;

              return (
                <div
                  key={slotIdx}
                  className="group relative h-32 sm:h-36 lg:h-40 overflow-hidden border-r border-b border-[#11100f]/14 bg-[#f8f7f4] transition-colors duration-300 hover:bg-white"
                >
                  {/* Subtle editorial corner hairline on hover */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 left-0 h-[2px] w-0 bg-[#ec1078] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-full"
                  />

                  {prefersReducedMotion ? (
                    <div className="absolute inset-0 flex items-center justify-center px-6 sm:px-8">
                      <img
                        src={client.darkLogo}
                        alt={client.name}
                        loading="eager"
                        className="max-h-10 sm:max-h-12 w-auto max-w-[148px] object-contain opacity-90"
                      />
                    </div>
                  ) : (
                    <AnimatePresence initial={false} mode="sync">
                      <motion.div
                        key={`${slotIdx}-${waveIndex}-${client.name}`}
                        initial={{ opacity: 0, y: 5, scale: 0.97 }}
                        animate={{
                          opacity: 1,
                          y: 0,
                          scale: 1,
                          transition: {
                            duration: 0.56,
                            delay: staggerDelay + 0.06,
                            ease: EDITORIAL_EASE,
                          },
                        }}
                        exit={{
                          opacity: 0,
                          y: -5,
                          scale: 0.97,
                          transition: {
                            duration: 0.44,
                            delay: staggerDelay,
                            ease: EDITORIAL_EASE,
                          },
                        }}
                        className="absolute inset-0 flex items-center justify-center px-6 sm:px-8"
                      >
                        <img
                          src={client.darkLogo}
                          alt={client.name}
                          loading="eager"
                          className="max-h-10 sm:max-h-12 w-auto max-w-[148px] object-contain opacity-90 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06] group-hover:opacity-100"
                        />
                      </motion.div>
                    </AnimatePresence>
                  )}
                </div>
              );
            })}
          </div>
        </Reveal>

        {/* Clean Sector Index Directory */}
        <Reveal delay={0.14} className="mt-14 pt-6">
          <div className="flex flex-col gap-5 md:flex-row md:items-baseline md:justify-between border-b border-[#11100f]/14 pb-5">
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#5a554e]">
              BRAND DIRECTORY BY SECTOR
            </span>

            <div
              role="group"
              aria-label="Filter client roster by sector"
              className="flex flex-wrap gap-x-7 gap-y-2.5"
            >
              {CLIENT_SECTORS.map((item, idx) => {
                const active = idx === activeSector;
                return (
                  <button
                    key={item.sector}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setActiveSector(idx)}
                    className={`relative min-h-[32px] pb-1.5 text-[11px] font-bold uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                      active
                        ? "text-[#11100f]"
                        : "text-[#5a554e] hover:text-[#11100f]"
                    }`}
                  >
                    {item.sector}
                    {active &&
                      (prefersReducedMotion ? (
                        <span
                          aria-hidden="true"
                          style={{ backgroundColor: item.accentColor }}
                          className="absolute inset-x-0 bottom-0 h-[2px]"
                        />
                      ) : (
                        <motion.span
                          layoutId="sector-active-underline"
                          aria-hidden="true"
                          style={{ backgroundColor: item.accentColor }}
                          transition={{
                            duration: 0.3,
                            ease: EDITORIAL_EASE,
                          }}
                          className="absolute inset-x-0 bottom-0 h-[2px]"
                        />
                      ))}
                  </button>
                );
              })}
            </div>
          </div>

          <p className="mt-7 text-lg sm:text-xl lg:text-2xl font-bold leading-relaxed tracking-[-0.01em] text-[#11100f]/88">
            {currentSector.brands.map((brand, idx) => (
              <span key={brand}>
                <span className="hover:text-[#c40b63] transition-colors">
                  {brand}
                </span>
                {idx < currentSector.brands.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="mx-3.5 text-sm font-normal text-[#11100f]/28"
                  >
                    /
                  </span>
                )}
              </span>
            ))}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
