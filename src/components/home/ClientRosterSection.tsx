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

/**
 * Curated 12-tile arrangements reusing the 8 verified light-on-dark logo assets (repeating 4).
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

const COLUMN_ACCENTS = ["#ec1078", "#34c4f4", "#fcb040", "#a0cc38"] as const;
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
      className="relative scroll-mt-[76px] overflow-x-clip border-t border-[#11100f]/12 bg-[#f4efe6] py-20 sm:py-28 lg:py-32 text-[#11100f]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        {/* Asymmetric Section Header */}
        <Reveal className="mb-12 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-4 space-y-2.5">
            <p className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-[#524d46]">
              <span aria-hidden="true" className="h-2 w-2 bg-[#c40b63]" />
              <span>03 / 60+ BRANDS &amp; PARTNERS</span>
            </p>
            <p className="text-sm leading-relaxed text-[#524d46] max-w-xs">
              Category leaders &amp; high-growth challengers across India &amp;
              MENA.
            </p>
          </div>

          <div className="lg:col-span-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase leading-[0.96] tracking-[-0.015em] text-[#11100f]">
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
                className="inline-flex min-h-[40px] shrink-0 self-start sm:self-end items-center gap-2 border border-[#11100f] bg-[#11100f] px-4 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#f4efe6] transition-colors hover:border-[#c40b63] hover:bg-[#c40b63] active:scale-[0.98] cursor-pointer"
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

        {/* Contrasting Dark Studio Logo Vault — Exact 12 Slots: 4x3 Desktop, 2x6 Mobile */}
        <Reveal delay={0.08}>
          <div className="bg-[#11100f] p-2 sm:p-2.5 shadow-[0_24px_56px_rgba(17,16,15,0.18)]">
            <div
              aria-hidden="true"
              className="salt-spectrum-bar mb-2 h-[3px] w-full"
            />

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
              className="grid grid-cols-2 border-t border-l border-[#f4efe6]/12 bg-[#11100f] md:grid-cols-4"
            >
              {currentWave.map((logoIdx, slotIdx) => {
                const client = TIER1_CLIENTS[logoIdx] ?? TIER1_CLIENTS[0];
                const col = slotIdx % 4;
                const row = Math.floor(slotIdx / 4);
                const staggerDelay = col * 0.055 + row * 0.075;
                const accent = COLUMN_ACCENTS[col] ?? "#ec1078";

                return (
                  <div
                    key={slotIdx}
                    className="group relative h-32 sm:h-36 lg:h-40 overflow-hidden border-r border-b border-[#f4efe6]/12 bg-[#141210] transition-colors duration-300 hover:bg-[#1c1a17]"
                  >
                    {/* Official S·A·L·T column accent hairline on hover */}
                    <span
                      aria-hidden="true"
                      style={{ backgroundColor: accent }}
                      className="pointer-events-none absolute top-0 left-0 h-[2.5px] w-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-full"
                    />

                    {/* Subtle Architectural Slot Index */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-2.5 left-3 text-[9px] font-bold tracking-[0.2em] text-[#f4efe6]/24"
                    >
                      {String(slotIdx + 1).padStart(2, "0")}
                    </span>

                    {prefersReducedMotion ? (
                      <div className="absolute inset-0 flex items-center justify-center px-6 sm:px-8">
                        <img
                          src={client.logo}
                          alt={client.name}
                          loading="eager"
                          className="max-h-10 sm:max-h-12 w-auto max-w-[144px] object-contain opacity-92"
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
                            src={client.logo}
                            alt={client.name}
                            loading="eager"
                            className="max-h-10 sm:max-h-12 w-auto max-w-[144px] object-contain opacity-90 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06] group-hover:opacity-100"
                          />
                        </motion.div>
                      </AnimatePresence>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Asymmetric Editorial Sector Brand Directory */}
        <Reveal delay={0.14} className="mt-14 pt-6">
          <div className="grid grid-cols-1 gap-8 border-t border-[#11100f]/16 pt-10 lg:grid-cols-12 lg:items-start">
            {/* Left: Sector Filter Column */}
            <div className="lg:col-span-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#524d46]">
                BRAND DIRECTORY BY SECTOR
              </p>

              <div
                role="group"
                aria-label="Filter client roster by sector"
                className="mt-5 flex flex-wrap gap-2 lg:flex-col lg:gap-2.5"
              >
                {CLIENT_SECTORS.map((item, idx) => {
                  const active = idx === activeSector;
                  return (
                    <button
                      key={item.sector}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setActiveSector(idx)}
                      className={`group flex min-h-[42px] items-center justify-between gap-3 border px-4 py-2 text-left text-[11px] font-bold uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                        active
                          ? "border-[#11100f] bg-[#11100f] text-[#f4efe6]"
                          : "border-[#11100f]/18 bg-[#f8f7f4] text-[#11100f] hover:border-[#11100f]"
                      }`}
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <span
                          aria-hidden="true"
                          style={{ backgroundColor: item.accentColor }}
                          className="h-2.5 w-2.5 shrink-0"
                        />
                        <span>{item.sector}</span>
                      </span>
                      <span
                        className={`text-[10px] tabular-nums ${
                          active ? "text-[#c0b498]" : "text-[#524d46]"
                        }`}
                      >
                        {String(item.brands.length).padStart(2, "0")}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right: Active Sector Brand Ledger Panel */}
            <div className="lg:col-span-8">
              <div className="relative border border-[#11100f]/14 bg-[#f8f7f4] p-6 sm:p-8">
                <span
                  aria-hidden="true"
                  style={{ backgroundColor: currentSector.accentColor }}
                  className="absolute top-0 left-0 right-0 h-[3px]"
                />

                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#11100f]/12 pb-4">
                  <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-[-0.01em] text-[#11100f]">
                    {currentSector.sector}
                  </h3>
                  <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#524d46]">
                    {currentSector.brands.length} BRANDS
                  </span>
                </div>

                <ul className="mt-6 flex flex-wrap gap-2.5">
                  {currentSector.brands.map((brand) => (
                    <li
                      key={brand}
                      className="border border-[#11100f]/14 bg-[#f4efe6] px-3.5 py-2 text-sm sm:text-base font-bold tracking-[-0.005em] text-[#11100f] transition-colors hover:border-[#c40b63] hover:text-[#c40b63]"
                    >
                      {brand}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
