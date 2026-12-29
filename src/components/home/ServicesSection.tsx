"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, Check, Plus } from "lucide-react";
import { SERVICES } from "@/data/saltData";
import { AnimatedButton } from "@/components/motion/AnimatedButton";
import { Reveal } from "@/components/motion/EditorialReveal";
import { useBriefMix } from "@/components/context/BriefMixContext";

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

const getDarkTextAccent = (hex: string) =>
  hex.toLowerCase() === "#ec1078" ? "#ff479e" : hex;

export function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = Boolean(useReducedMotion());
  const { selectedDisciplines, toggleDiscipline, addDisciplineAndScroll } =
    useBriefMix();

  const activeService = SERVICES[activeIndex] ?? SERVICES[0];
  const activeTextAccent = getDarkTextAccent(activeService.accentColor);
  const isActiveInMix = selectedDisciplines.includes(activeService.title);

  const stepActive = (delta: number) => {
    setActiveIndex((prev) => (prev + delta + SERVICES.length) % SERVICES.length);
  };

  return (
    <section
      id="services"
      className="relative scroll-mt-[76px] overflow-x-clip border-t border-[#f4efe6]/12 bg-[#0c0b0a] py-20 sm:py-28 lg:py-32 text-[#f4efe6]"
    >
      <div
        aria-hidden="true"
        className="studio-grid-bg pointer-events-none absolute inset-0 opacity-45"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        {/* Section Header + Live Mix Status */}
        <Reveal className="mb-12 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-4 space-y-3">
            <p className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-[#c0b498]">
              <span aria-hidden="true" className="h-2 w-2 bg-[#ec1078]" />
              <span>02 / 8 OFFICIAL VERTICALS</span>
            </p>
            <p className="text-sm leading-relaxed text-[#f4efe6]/68 max-w-xs">
              Select any vertical below to inspect deliverables, add it to your
              brief mix, or jump straight to a brief.
            </p>
          </div>

          <div className="lg:col-span-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase leading-[0.95] tracking-[-0.015em] text-[#f4efe6]">
              Eight specialized verticals sewn into{" "}
              <span className="text-[#ec1078]">one seamless engine.</span>
            </h2>

            {selectedDisciplines.length > 0 && (
              <a
                href="#contact"
                onClick={(e) => {
                  const target = document.querySelector("#contact");
                  if (target) {
                    e.preventDefault();
                    target.scrollIntoView({
                      behavior: prefersReducedMotion ? "auto" : "smooth",
                    });
                  }
                }}
                className="inline-flex min-h-[40px] shrink-0 self-start sm:self-end items-center gap-2 border border-[#ec1078] bg-[#c40b63]/25 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#f4efe6] transition-colors hover:bg-[#c40b63]"
              >
                <span>BRIEF MIX: {selectedDisciplines.length} SELECTED</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </Reveal>

        {/* Active Studio Spotlight Panel */}
        <Reveal delay={0.06}>
          <div className="relative border border-[#f4efe6]/16 bg-[#151311] shadow-[0_24px_60px_rgba(0,0,0,0.5)]">
            {/* Active Service Official Color-Block Bar */}
            <div
              aria-hidden="true"
              style={{ backgroundColor: activeService.accentColor }}
              className="h-[4px] w-full transition-colors duration-300"
            />

            {/* Spotlight Control Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#f4efe6]/12 px-5 py-3.5 sm:px-8 lg:px-10">
              <div className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em]">
                <span
                  style={{ color: activeTextAccent }}
                  className="tabular-nums"
                >
                  VERTICAL {activeService.index} / 0{SERVICES.length}
                </span>
                <span className="text-[#f4efe6]/35" aria-hidden="true">
                  ·
                </span>
                <span className="text-[#c0b498]">
                  {activeService.shortTitle}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => stepActive(-1)}
                  aria-label="Previous vertical"
                  className="inline-flex h-9 w-9 items-center justify-center border border-[#f4efe6]/22 bg-[#0c0b0a] text-[#f4efe6] transition-colors hover:border-[#f4efe6] hover:text-[#ec1078] active:scale-[0.97] cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => stepActive(1)}
                  aria-label="Next vertical"
                  className="inline-flex h-9 w-9 items-center justify-center border border-[#f4efe6]/22 bg-[#0c0b0a] text-[#f4efe6] transition-colors hover:border-[#f4efe6] hover:text-[#ec1078] active:scale-[0.97] cursor-pointer"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Active Spotlight Body */}
            <div className="p-6 sm:p-8 lg:p-10">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeService.id}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0, y: 8 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: -8 }
                  }
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.24,
                    ease: EDITORIAL_EASE,
                  }}
                  className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-12"
                >
                  {/* Left: Narrative & Actions */}
                  <div className="lg:col-span-7">
                    <div className="flex flex-wrap items-baseline gap-4">
                      <span
                        style={{ color: activeTextAccent }}
                        className="font-display text-3xl sm:text-4xl font-extrabold tracking-[0.04em]"
                      >
                        {activeService.index}
                      </span>
                      <h3 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase leading-[0.94] tracking-[-0.015em] text-[#f4efe6]">
                        {activeService.title}
                      </h3>
                    </div>

                    <p className="mt-4 text-lg sm:text-xl font-bold leading-snug text-[#c0b498]">
                      {activeService.tagline}
                    </p>

                    <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-[#f4efe6]/80">
                      {activeService.description}
                    </p>

                    <div className="mt-7 flex flex-wrap items-center gap-3.5">
                      <AnimatedButton
                        label="DISCUSS THIS VERTICAL"
                        onClick={() =>
                          addDisciplineAndScroll(
                            activeService.title,
                            `Interested in ${activeService.title}: ${activeService.tagline}`
                          )
                        }
                        className="border border-[#ec1078] bg-[#c40b63] text-[#ffffff] px-6 sm:px-7 py-3 text-[11px] font-bold uppercase tracking-[0.18em]"
                        hoverClassName="bg-[#f4efe6] text-[#11100f]"
                      />

                      <button
                        type="button"
                        aria-pressed={isActiveInMix}
                        onClick={() => toggleDiscipline(activeService.title)}
                        style={
                          isActiveInMix
                            ? {
                                borderColor: activeService.accentColor,
                                color: activeTextAccent,
                              }
                            : undefined
                        }
                        className={`inline-flex min-h-[42px] items-center gap-2 border px-5 py-2 text-[11px] font-bold uppercase tracking-[0.18em] transition-[color,border-color,background-color,transform] duration-200 active:scale-[0.98] cursor-pointer ${
                          isActiveInMix
                            ? "bg-[#f4efe6]/[0.06]"
                            : "border-[#f4efe6]/28 text-[#f4efe6]/85 hover:border-[#f4efe6] hover:text-[#ffffff]"
                        }`}
                      >
                        {isActiveInMix ? (
                          <>
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>IN BRIEF MIX</span>
                          </>
                        ) : (
                          <>
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>ADD TO MIX</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Right: Core Deliverables Matrix */}
                  <div className="lg:col-span-5 lg:border-l lg:border-[#f4efe6]/14 lg:pl-10">
                    <p
                      style={{ color: activeTextAccent }}
                      className="text-[11px] font-bold uppercase tracking-[0.22em]"
                    >
                      CORE DELIVERABLES
                    </p>

                    <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
                      {activeService.capabilities.map((cap, capIdx) => (
                        <li
                          key={cap}
                          className="flex items-start gap-3 border border-[#f4efe6]/12 bg-[#1c1a17] px-4 py-3 text-sm leading-snug text-[#f4efe6]/92"
                        >
                          <span
                            aria-hidden="true"
                            style={{ backgroundColor: activeService.accentColor }}
                            className="mt-1.5 h-2 w-2 shrink-0"
                          />
                          <span className="flex-1">{cap}</span>
                          <span
                            aria-hidden="true"
                            className="text-[10px] font-bold tracking-[0.16em] text-[#f4efe6]/35"
                          >
                            0{capIdx + 1}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </Reveal>

        {/* All 8 Verticals Kinetic Color-Block Bento Grid (Always Rendered — Zero Hidden Content Without JS) */}
        <Reveal delay={0.1} className="mt-6">
          <div
            role="list"
            aria-label="All eight SALT Worldwide service verticals"
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {SERVICES.map((service, idx) => {
              const isSelected = idx === activeIndex;
              const isInMix = selectedDisciplines.includes(service.title);

              return (
                <article
                  key={service.id}
                  role="listitem"
                  className={`group relative flex flex-col justify-between border transition-[background-color,border-color,transform] duration-300 ${
                    isSelected
                      ? "border-[#f4efe6] bg-[#f4efe6] text-[#11100f]"
                      : "border-[#f4efe6]/14 bg-[#141210] text-[#f4efe6] hover:border-[#f4efe6]/42 hover:bg-[#1a1815]"
                  }`}
                >
                  {/* Official Accent Color-Block Top Strip */}
                  <span
                    aria-hidden="true"
                    style={{ backgroundColor: service.accentColor }}
                    className={`block w-full transition-[height] duration-300 ${
                      isSelected ? "h-[5px]" : "h-[3px]"
                    }`}
                  />

                  {/* Main Card Selector Button (Valid Semantics — No Nested Interactive Controls) */}
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setActiveIndex(idx)}
                    className="flex flex-1 flex-col items-start p-5 sm:p-6 text-left cursor-pointer"
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <span
                        className={`text-xs font-bold tracking-[0.2em] ${
                          isSelected ? "text-[#c40b63]" : "text-[#c0b498]"
                        }`}
                      >
                        {service.index}
                      </span>

                      <span
                        className={`text-[10px] font-bold uppercase tracking-[0.16em] ${
                          isSelected
                            ? "text-[#524d46]"
                            : "text-[#f4efe6]/55 group-hover:text-[#f4efe6]/80"
                        }`}
                      >
                        {isSelected ? "SPOTLIGHTED" : service.shortTitle}
                      </span>
                    </div>

                    <h3
                      className={`mt-3 font-display text-2xl sm:text-[1.75rem] font-bold uppercase leading-[1.0] tracking-[-0.01em] ${
                        isSelected ? "text-[#11100f]" : "text-[#f4efe6]"
                      }`}
                    >
                      {service.title}
                    </h3>

                    <p
                      className={`mt-2.5 text-xs sm:text-[13px] font-medium leading-relaxed ${
                        isSelected ? "text-[#11100f]/80" : "text-[#f4efe6]/70"
                      }`}
                    >
                      {service.tagline}
                    </p>

                    {/* Compact Deliverables List Visible Across All 8 Cards */}
                    <ul
                      className={`mt-4 w-full space-y-1.5 border-t pt-3.5 text-xs leading-snug ${
                        isSelected
                          ? "border-[#11100f]/14 text-[#11100f]/82"
                          : "border-[#f4efe6]/10 text-[#f4efe6]/68"
                      }`}
                    >
                      {service.capabilities.map((cap) => (
                        <li key={cap} className="flex items-start gap-2">
                          <span
                            aria-hidden="true"
                            style={{ backgroundColor: service.accentColor }}
                            className="mt-1.5 h-1.5 w-1.5 shrink-0"
                          />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </button>

                  {/* Independent Bottom Action Row: Mix Toggle & Direct Brief Preselect */}
                  <div
                    className={`flex items-center justify-between gap-2 border-t px-5 py-3 ${
                      isSelected
                        ? "border-[#11100f]/14 bg-[#ebe4d8]"
                        : "border-[#f4efe6]/10 bg-[#100f0d]"
                    }`}
                  >
                    <button
                      type="button"
                      aria-pressed={isInMix}
                      onClick={() => toggleDiscipline(service.title)}
                      className={`inline-flex min-h-[34px] items-center gap-1.5 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                        isInMix
                          ? isSelected
                            ? "bg-[#11100f] text-[#f4efe6]"
                            : "bg-[#c40b63] text-[#ffffff]"
                          : isSelected
                            ? "border border-[#11100f]/30 text-[#11100f] hover:bg-[#11100f] hover:text-[#f4efe6]"
                            : "border border-[#f4efe6]/22 text-[#f4efe6]/80 hover:border-[#f4efe6] hover:text-[#ffffff]"
                      }`}
                    >
                      {isInMix ? (
                        <>
                          <Check className="h-3 w-3" aria-hidden="true" />
                          <span>IN MIX</span>
                        </>
                      ) : (
                        <>
                          <Plus className="h-3 w-3" aria-hidden="true" />
                          <span>ADD MIX</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        addDisciplineAndScroll(
                          service.title,
                          `Interested in ${service.title}: ${service.tagline}`
                        )
                      }
                      className={`inline-flex min-h-[34px] items-center gap-1 text-[10px] font-bold uppercase tracking-[0.18em] transition-colors cursor-pointer ${
                        isSelected
                          ? "text-[#c40b63] hover:text-[#11100f]"
                          : "text-[#c0b498] hover:text-[#ec1078]"
                      }`}
                    >
                      <span>BRIEF</span>
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
