"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CASE_STUDIES, CaseStudy } from "@/data/saltData";
import { useScramble } from "@/hooks/useScramble";
import { BlockReveal } from "@/components/motion/BlockReveal";
import { AnimatedButton } from "@/components/motion/AnimatedButton";

function ArchiveRow({
  project,
  isOpen,
  onToggle,
}: {
  project: CaseStudy;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const { display, trigger } = useScramble(project.title);
  const [assetIdx, setAssetIdx] = useState(0);

  return (
    <div
      className="group relative border-b border-[#0a0a0b]/18"
      onMouseEnter={trigger}
    >
      {/* RDA /work Signature ScaleX Left-Origin Lime Wipe */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 origin-left bg-[#9fc93d] transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
          isOpen ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
        }`}
      />

      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={`archive-panel-${project.slug}`}
        onClick={onToggle}
        onFocus={trigger}
        className="relative z-10 grid w-full grid-cols-12 items-center gap-4 px-4 py-7 text-left text-[#0a0a0b] cursor-pointer sm:px-6 lg:px-8 lg:py-9"
      >
        <span className="col-span-2 sm:col-span-1 font-mono text-xs tracking-[0.2em] opacity-65">
          {project.index}
        </span>

        <span className="col-span-10 sm:col-span-6 lg:col-span-5 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.035em] transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-x-2">
          {display}
        </span>

        <span className="hidden sm:block sm:col-span-3 lg:col-span-4 font-mono text-[11px] uppercase tracking-[0.18em] opacity-75">
          {project.category}
        </span>

        <span className="hidden sm:flex sm:col-span-2 items-center justify-end gap-4 font-mono text-xs uppercase tracking-[0.18em]">
          <span>{project.year}</span>
          <span className="font-bold">{isOpen ? "−" : "+"}</span>
        </span>
      </button>

      {/* Expandable Inline Preview + Asset Switcher matching RDA /work */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={`archive-panel-${project.slug}`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
            className="relative z-10 overflow-hidden bg-[#0a0a0b] text-[#fafaf8]"
          >
            <div className="grid grid-cols-1 gap-8 px-5 py-8 sm:px-8 lg:grid-cols-12 lg:items-center lg:gap-10 lg:px-10 lg:py-12">
              <div className="lg:col-span-6">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#131c2a]">
                  <motion.img
                    key={project.gallery[assetIdx]?.src}
                    src={project.gallery[assetIdx]?.src ?? project.heroImage}
                    alt={project.gallery[assetIdx]?.alt ?? project.heroAlt}
                    initial={{ opacity: 0.4, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
                    className="h-full w-full object-cover"
                  />
                </div>

                {/* Asset Switcher Buttons */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    {project.gallery.map((item, idx) => (
                      <button
                        key={item.caption}
                        type="button"
                        onClick={() => setAssetIdx(idx)}
                        aria-pressed={assetIdx === idx}
                        className={`px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors cursor-pointer ${
                          assetIdx === idx
                            ? "bg-[#9fc93d] text-[#0a0a0b] font-semibold"
                            : "border border-white/25 text-white/75 hover:border-white"
                        }`}
                      >
                        Asset 0{idx + 1}
                      </button>
                    ))}
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/60">
                    {project.industry}
                  </span>
                </div>
              </div>

              <div className="lg:col-span-6 flex flex-col justify-between gap-6">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#9fc93d]">
                    {project.client} · {project.scope}
                  </p>
                  <p className="mt-4 text-base sm:text-lg leading-relaxed text-white/85">
                    {project.summary}
                  </p>

                  <div className="mt-6 grid grid-cols-3 gap-4 border-t border-white/15 pt-5">
                    {project.results.map((metric) => (
                      <div key={metric.label}>
                        <p
                          style={{ color: metric.color }}
                          className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em]"
                        >
                          {metric.value.toFixed(metric.decimals ?? 0)}
                          {metric.suffix}
                        </p>
                        <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white/65">
                          {metric.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <AnimatedButton
                    label="VIEW CASE STUDY"
                    href={`/work/${project.slug}`}
                    className="border border-white text-white px-7 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.18em]"
                    hoverClassName="bg-[#9fc93d] text-[#0a0a0b]"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function WorkArchiveClient() {
  const [openSlug, setOpenSlug] = useState<string | null>("punjab-sind");

  return (
    <div className="bg-[#fafaf8] pt-32 pb-28 sm:pt-36 lg:pt-44 lg:pb-36">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-14 grid grid-cols-1 gap-6 border-b border-[#0a0a0b]/18 pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-4 font-mono text-[11px] uppercase tracking-[0.24em] text-[#0a0a0b]/60">
            SELECTED ARCHIVE · 2025—2026
          </div>
          <div className="lg:col-span-8">
            <BlockReveal animateOnScroll={false} blockColor="#9fc93d" stagger={0.14}>
              <h1 className="font-display text-5xl sm:text-6xl lg:text-[4.5rem] font-bold leading-[0.95] tracking-[-0.04em] text-[#0a0a0b]">
                Case studies built on culture and measurable lift.
              </h1>
            </BlockReveal>
          </div>
        </div>

        {/* Numbered Interactive Project Index */}
        <div className="border-t border-[#0a0a0b]/18">
          {CASE_STUDIES.map((project) => (
            <ArchiveRow
              key={project.slug}
              project={project}
              isOpen={openSlug === project.slug}
              onToggle={() =>
                setOpenSlug((prev) =>
                  prev === project.slug ? null : project.slug
                )
              }
            />
          ))}
        </div>
      </div>
    </div>
  );
}
