"use client";

import { KeyboardEvent, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check, Plus } from "lucide-react";
import { SERVICES, ServiceItem } from "@/data/saltData";
import { useScramble } from "@/hooks/useScramble";
import { BlockReveal } from "@/components/motion/BlockReveal";
import { AnimatedButton } from "@/components/motion/AnimatedButton";
import { useBriefMix } from "@/components/context/BriefMixContext";

interface DisciplineTabButtonProps {
  service: ServiceItem;
  isSelected: boolean;
  isInMix: boolean;
  onSelect: () => void;
  onKeyDown: (e: KeyboardEvent<HTMLButtonElement>) => void;
  buttonRef: (el: HTMLButtonElement | null) => void;
}

function DisciplineTabButton({
  service,
  isSelected,
  isInMix,
  onSelect,
  onKeyDown,
  buttonRef,
}: DisciplineTabButtonProps) {
  const { display, trigger } = useScramble(service.title);

  return (
    <button
      ref={buttonRef}
      id={`discipline-tab-${service.id}`}
      type="button"
      role="tab"
      aria-selected={isSelected}
      tabIndex={isSelected ? 0 : -1}
      onClick={(e) => {
        onSelect();
        if (window.innerWidth < 1024) {
          e.currentTarget.scrollIntoView({
            block: "nearest",
            inline: "nearest",
            behavior: "smooth",
          });
        }
      }}
      onMouseEnter={trigger}
      onFocus={trigger}
      onKeyDown={onKeyDown}
      style={
        isSelected
          ? { borderColor: `${service.accentColor}99` }
          : undefined
      }
      className={`group relative flex shrink-0 snap-start items-center justify-between gap-2.5 lg:w-full lg:gap-4 rounded-full lg:rounded-2xl border px-4 py-2.5 lg:px-5 lg:py-4 text-left transition-colors duration-300 cursor-pointer min-h-[44px] ${
        isSelected
          ? "bg-[#1b1917] text-[#f7f4ee] lg:bg-[#131211]"
          : "border-[#f7f4ee]/16 bg-[#131211] text-[#f7f4ee]/75 lg:border-[#f7f4ee]/10 lg:bg-transparent lg:text-[#f7f4ee]/65 hover:border-[#f7f4ee]/35 lg:hover:bg-[#131211]/60 hover:text-[#f7f4ee]"
      }`}
    >
      {/* Active Left Accent Bar on Desktop with Official Logo Discipline Color */}
      {isSelected && (
        <motion.span
          layoutId="active-discipline-indicator"
          aria-hidden="true"
          style={{ backgroundColor: service.accentColor }}
          transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
          className="hidden lg:block absolute inset-y-2.5 left-0 w-1 rounded-r-full"
        />
      )}

      <div className="flex items-baseline gap-2 lg:gap-4">
        <span
          style={{
            color: isSelected ? service.accentColor : "rgba(192,180,152,0.65)",
          }}
          className="font-mono text-[11px] lg:text-xs tracking-[0.16em] lg:tracking-[0.2em]"
        >
          {service.index}
        </span>
        <div>
          <span className="block font-mono text-xs font-semibold uppercase tracking-[0.12em] lg:hidden">
            {service.shortTitle}
          </span>
          <span className="hidden lg:block font-display text-[1.45rem] xl:text-[1.6rem] font-bold leading-tight tracking-[-0.03em]">
            {display}
          </span>
          <span className="mt-0.5 hidden lg:block line-clamp-1 font-mono text-[9.5px] uppercase tracking-[0.12em] text-[#f7f4ee]/45">
            {service.tagline}
          </span>
        </div>
      </div>

      {isInMix && (
        <>
          <span
            aria-hidden="true"
            style={{ backgroundColor: service.accentColor }}
            className="lg:hidden h-2 w-2 shrink-0 rounded-full"
          />
          <span
            style={{
              borderColor: `${service.accentColor}66`,
              color: service.accentColor,
            }}
            className="hidden lg:inline-block shrink-0 rounded-full border bg-[#0b0a0a]/60 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.16em]"
          >
            IN MIX
          </span>
        </>
      )}
    </button>
  );
}

export function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState(0); // Brand Strategy default
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const { selectedDisciplines, toggleDiscipline, addDisciplineAndScroll } =
    useBriefMix();

  const activeService = SERVICES[activeIndex] ?? SERVICES[0];
  const isInMix = selectedDisciplines.includes(activeService.title);

  const handleTabKeyDown = (
    e: KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    let nextIdx: number | null = null;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      nextIdx = (idx + 1) % SERVICES.length;
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      nextIdx = (idx - 1 + SERVICES.length) % SERVICES.length;
    } else if (e.key === "Home") {
      nextIdx = 0;
    } else if (e.key === "End") {
      nextIdx = SERVICES.length - 1;
    }

    if (nextIdx !== null) {
      e.preventDefault();
      setActiveIndex(nextIdx);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#0b0a0a] py-24 sm:py-32 lg:py-40 text-[#f7f4ee]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="mb-14 grid grid-cols-1 gap-6 border-b border-[#f7f4ee]/12 pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-4 font-mono text-[11px] uppercase tracking-[0.26em] text-[#34c4f4]">
            02 / 8 OFFICIAL VERTICALS
          </div>
          <div className="lg:col-span-8">
            <BlockReveal blockColor="#34c4f4" stagger={0.14}>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[3.35rem] font-extrabold leading-[1.03] tracking-[-0.04em] text-[#f7f4ee]">
                Eight specialized verticals engineered to move in{" "}
                <span className="font-serif italic font-normal text-[#c0b498]">
                  lockstep.
                </span>
              </h2>
            </BlockReveal>
          </div>
        </div>

        {/* Interactive Split Studio Console — Horizontal Scroll Pills on Mobile, 8-Row Console on Desktop */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-10">
          {/* Accessible Discipline Selector */}
          <div
            role="tablist"
            aria-label="SALT Worldwide Verticals"
            className="lg:col-span-5 flex flex-row gap-2 overflow-x-auto pb-2 no-scrollbar snap-x lg:flex-col lg:gap-2.5 lg:overflow-visible lg:pb-0"
          >
            {SERVICES.map((service, idx) => (
              <DisciplineTabButton
                key={service.id}
                service={service}
                isSelected={idx === activeIndex}
                isInMix={selectedDisciplines.includes(service.title)}
                onSelect={() => setActiveIndex(idx)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                buttonRef={(el) => {
                  tabRefs.current[idx] = el;
                }}
              />
            ))}
          </div>

          {/* Right: Sticky Live Visual Stage & Deliverables Specification Panel */}
          <div
            role="tabpanel"
            aria-labelledby={`discipline-tab-${activeService.id}`}
            className="lg:col-span-7 lg:sticky lg:top-24"
          >
            <div className="overflow-hidden rounded-[2rem] border border-[#f7f4ee]/14 bg-[#131211]">
              {/* Cross-fading Discipline Visual Header */}
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0b0a0a]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeService.id}
                    initial={{
                      opacity: 0.25,
                      clipPath: "inset(0% 0% 100% 0%)",
                      scale: 1.06,
                    }}
                    animate={{
                      opacity: 1,
                      clipPath: "inset(0% 0% 0% 0%)",
                      scale: 1,
                    }}
                    exit={{ opacity: 0.2, scale: 0.98 }}
                    transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
                    className="h-full w-full"
                  >
                    <img
                      src={activeService.image}
                      alt={activeService.imageAlt}
                      className="h-full w-full object-cover"
                    />
                  </motion.div>
                </AnimatePresence>

                <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-[#0b0a0a]/92 via-[#0b0a0a]/50 to-transparent px-6 py-4 font-mono text-[10px] uppercase tracking-[0.22em] text-[#f7f4ee]">
                  <span>
                    {activeService.index} / {activeService.title}
                  </span>
                  <span style={{ color: activeService.accentColor }}>
                    SALT STUDIO
                  </span>
                </div>
              </div>

              {/* Specification Body */}
              <div className="p-6 sm:p-8 lg:p-10">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeService.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <p className="font-serif italic text-2xl sm:text-3xl text-[#c0b498]">
                      {activeService.tagline}
                    </p>

                    <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#f7f4ee]/78">
                      {activeService.description}
                    </p>

                    <div className="mt-8 border-t border-[#f7f4ee]/12 pt-6">
                      <p
                        style={{ color: activeService.accentColor }}
                        className="font-mono text-[10px] uppercase tracking-[0.24em]"
                      >
                        CORE DELIVERABLES
                      </p>
                      <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {activeService.capabilities.map((cap) => (
                          <li
                            key={cap}
                            className="flex items-center gap-3 rounded-xl border border-[#f7f4ee]/10 bg-[#0b0a0a]/60 px-4 py-3 text-sm text-[#f7f4ee]/88"
                          >
                            <span
                              aria-hidden="true"
                              style={{
                                backgroundColor: activeService.accentColor,
                              }}
                              className="h-1.5 w-1.5 shrink-0 rounded-full"
                            />
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Interactive Brief Mix Actions + Case Study Proof Link */}
                    <div className="mt-8 flex flex-wrap items-center gap-3.5">
                      <AnimatedButton
                        label="DISCUSS THIS VERTICAL"
                        onClick={() =>
                          addDisciplineAndScroll(
                            activeService.title,
                            `Interested in ${activeService.title}: ${activeService.tagline}`
                          )
                        }
                        className="rounded-full bg-[#f7f4ee] text-[#0b0a0a] px-6 py-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em]"
                        hoverClassName="bg-[#ec1078] text-[#f7f4ee]"
                      />

                      <button
                        type="button"
                        aria-pressed={isInMix}
                        onClick={() => toggleDiscipline(activeService.title)}
                        style={
                          isInMix
                            ? {
                                borderColor: activeService.accentColor,
                                color: activeService.accentColor,
                              }
                            : undefined
                        }
                        className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                          isInMix
                            ? "bg-[#0b0a0a]/60"
                            : "border-[#f7f4ee]/20 text-[#f7f4ee]/75 hover:border-[#f7f4ee]/50 hover:text-[#f7f4ee]"
                        }`}
                      >
                        {isInMix ? (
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

                      {activeService.featuredCaseSlug && (
                        <Link
                          href={`/work/${activeService.featuredCaseSlug}`}
                          className="ml-auto inline-flex min-h-[40px] items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#c0b498] transition-colors hover:text-[#f7f4ee]"
                        >
                          <span>PROOF CASE STUDY</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      )}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
