"use client";

import { KeyboardEvent, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Plus } from "lucide-react";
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
      className={`group relative flex shrink-0 snap-start items-center justify-between gap-2.5 lg:w-full lg:gap-4 rounded-full lg:rounded-2xl border px-4 py-2.5 lg:px-6 lg:py-6 text-left transition-colors duration-300 cursor-pointer min-h-[44px] ${
        isSelected
          ? "border-[#ff4d2e] bg-[#ff4d2e] text-[#0b0a0a] lg:border-[#ff4d2e]/60 lg:bg-[#141211] lg:text-[#f7f3ec]"
          : "border-[#f7f3ec]/16 bg-[#141211] text-[#f7f3ec]/75 lg:border-[#f7f3ec]/10 lg:bg-transparent lg:text-[#f7f3ec]/65 hover:border-[#f7f3ec]/35 lg:hover:bg-[#141211]/60 hover:text-[#f7f3ec]"
      }`}
    >
      {/* Active Left Accent Bar on Desktop with Framer layoutId morph */}
      {isSelected && (
        <motion.span
          layoutId="active-discipline-indicator"
          aria-hidden="true"
          transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
          className="hidden lg:block absolute inset-y-3 left-0 w-1 rounded-r-full bg-[#ff4d2e]"
        />
      )}

      <div className="flex items-baseline gap-2 lg:gap-5">
        <span
          className={`font-mono text-[11px] lg:text-xs tracking-[0.16em] lg:tracking-[0.22em] ${
            isSelected
              ? "text-[#0b0a0a]/80 lg:text-[#ff4d2e]"
              : "text-[#d9c5a3]/70 lg:text-[#d9c5a3]/50"
          }`}
        >
          {service.index}
        </span>
        <div>
          <span className="block font-mono text-xs font-semibold uppercase tracking-[0.12em] lg:font-display lg:text-[2.15rem] lg:font-bold lg:normal-case lg:leading-none lg:tracking-[-0.03em]">
            {display}
          </span>
          <span className="mt-1.5 hidden lg:block font-mono text-[10px] uppercase tracking-[0.14em] text-[#f7f3ec]/50">
            {service.tagline}
          </span>
        </div>
      </div>

      {isInMix && (
        <>
          <span
            aria-hidden="true"
            className={`lg:hidden h-1.5 w-1.5 shrink-0 rounded-full ${
              isSelected ? "bg-[#0b0a0a]" : "bg-[#d9c5a3]"
            }`}
          />
          <span className="hidden lg:inline-block shrink-0 rounded-full border border-[#d9c5a3]/30 bg-[#d9c5a3]/10 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-[#d9c5a3]">
            IN MIX
          </span>
        </>
      )}
    </button>
  );
}

export function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState(1); // Strategy default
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
      className="relative overflow-hidden bg-[#0b0a0a] py-24 sm:py-32 lg:py-40 text-[#f7f3ec]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="mb-14 grid grid-cols-1 gap-6 border-b border-[#f7f3ec]/12 pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-4 font-mono text-[11px] uppercase tracking-[0.26em] text-[#ff4d2e]">
            02 / CAPABILITIES
          </div>
          <div className="lg:col-span-8">
            <BlockReveal blockColor="#ff4d2e" stagger={0.14}>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[3.35rem] font-extrabold leading-[1.03] tracking-[-0.04em] text-[#f7f3ec]">
                Five disciplines engineered to move in{" "}
                <span className="font-serif italic font-normal text-[#d9c5a3]">
                  lockstep.
                </span>
              </h2>
            </BlockReveal>
          </div>
        </div>

        {/* Interactive Split Studio Console — Horizontal Scroll Tabs on Mobile, Sticky Split Console on Desktop */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-10">
          {/* Accessible Discipline Selector: Single-Row Scroll Strip on < lg, Sticky Split List on >= lg */}
          <div
            role="tablist"
            aria-label="SALT Worldwide Disciplines"
            className="lg:col-span-5 flex flex-row gap-2.5 overflow-x-auto pb-2 no-scrollbar snap-x lg:flex-col lg:gap-3 lg:overflow-visible lg:pb-0"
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

          {/* Right: Live Visual Stage & Deliverables Specification Panel */}
          <div
            role="tabpanel"
            aria-labelledby={`discipline-tab-${activeService.id}`}
            className="lg:col-span-7 lg:sticky lg:top-24"
          >
            <div className="overflow-hidden rounded-[2rem] border border-[#f7f3ec]/14 bg-[#141211]">
              {/* Cross-fading Discipline Visual Header */}
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#1c1917]">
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

                <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-[#0b0a0a]/90 via-[#0b0a0a]/45 to-transparent px-6 py-4 font-mono text-[10px] uppercase tracking-[0.22em] text-[#f7f3ec]">
                  <span>
                    {activeService.index} / {activeService.title}
                  </span>
                  <span className="text-[#ff4d2e]">SALT STUDIO</span>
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
                    <p className="font-serif italic text-2xl sm:text-3xl text-[#d9c5a3]">
                      {activeService.tagline}
                    </p>

                    <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#f7f3ec]/78">
                      {activeService.description}
                    </p>

                    <div className="mt-8 border-t border-[#f7f3ec]/12 pt-6">
                      <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#ff4d2e]">
                        CORE DELIVERABLES
                      </p>
                      <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {activeService.capabilities.map((cap) => (
                          <li
                            key={cap}
                            className="flex items-center gap-3 rounded-xl border border-[#f7f3ec]/10 bg-[#0b0a0a]/60 px-4 py-3 text-sm text-[#f7f3ec]/88"
                          >
                            <span
                              aria-hidden="true"
                              className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff4d2e]"
                            />
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Interactive Brief Mix Actions */}
                    <div className="mt-8 flex flex-wrap items-center gap-4">
                      <AnimatedButton
                        label="DISCUSS THIS DISCIPLINE"
                        onClick={() =>
                          addDisciplineAndScroll(
                            activeService.title,
                            `Interested in ${activeService.title}: ${activeService.tagline}`
                          )
                        }
                        className="rounded-full bg-[#f7f3ec] text-[#0b0a0a] px-7 py-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em]"
                        hoverClassName="bg-[#ff4d2e] text-[#0b0a0a]"
                      />

                      <button
                        type="button"
                        aria-pressed={isInMix}
                        onClick={() => toggleDiscipline(activeService.title)}
                        className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                          isInMix
                            ? "border-[#d9c5a3] bg-[#d9c5a3]/15 text-[#d9c5a3]"
                            : "border-[#f7f3ec]/20 text-[#f7f3ec]/75 hover:border-[#f7f3ec]/50 hover:text-[#f7f3ec]"
                        }`}
                      >
                        {isInMix ? (
                          <>
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>ADDED TO BRIEF MIX</span>
                          </>
                        ) : (
                          <>
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>ADD TO BRIEF MIX</span>
                          </>
                        )}
                      </button>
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
