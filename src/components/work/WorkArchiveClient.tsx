"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CASE_STUDIES, CaseStudy } from "@/data/saltData";
import { useScramble } from "@/hooks/useScramble";
import { BlockReveal } from "@/components/motion/BlockReveal";
import { AnimatedButton } from "@/components/motion/AnimatedButton";

const VERTICALS = [
  "ALL",
  ...Array.from(new Set(CASE_STUDIES.map((c) => c.vertical))),
];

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
  const darkTextOnHover = project.accentColor !== "#ec1078";

  return (
    <div
      className="group relative border-b border-[#11100f]/18"
      onMouseEnter={trigger}
    >
      {/* Signature Full-Width Left-Origin Official SALT Color Wipe */}
      <div
        aria-hidden="true"
        style={{ backgroundColor: project.accentColor }}
        className={`pointer-events-none absolute inset-0 origin-left transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
          isOpen ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
        }`}
      />

      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={`archive-panel-${project.slug}`}
        onClick={onToggle}
        onFocus={trigger}
        className={`relative z-10 grid w-full grid-cols-12 items-center gap-4 px-4 py-7 text-left transition-colors duration-300 cursor-pointer sm:px-6 lg:px-8 lg:py-9 ${
          darkTextOnHover
            ? "text-[#11100f]"
            : isOpen
              ? "text-[#f7f4ed]"
              : "text-[#11100f] group-hover:text-[#f7f4ed]"
        }`}
      >
        <span className="col-span-2 sm:col-span-1 font-mono text-xs tracking-[0.2em] opacity-70">
          {project.index}
        </span>

        <span className="col-span-10 sm:col-span-6 lg:col-span-5 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.035em] transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-x-2">
          {display}
        </span>

        <span className="hidden sm:block sm:col-span-3 lg:col-span-4 font-mono text-[10px] uppercase tracking-[0.2em] opacity-80">
          {project.vertical} · {project.industry}
        </span>

        <span className="hidden sm:flex sm:col-span-2 items-center justify-end gap-4 font-mono text-xs uppercase tracking-[0.18em]">
          <span>{project.year}</span>
          <span className="font-bold">{isOpen ? "−" : "+"}</span>
        </span>
      </button>

      {/* Expandable Inline Print Proof Sheet (Sharp 0px Edges, Carbon Ink) */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={`archive-panel-${project.slug}`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
            className="relative z-10 overflow-hidden bg-[#11100f] text-[#f7f4ed]"
          >
            <div className="grid grid-cols-1 gap-8 px-5 py-9 sm:px-8 lg:grid-cols-12 lg:items-center lg:gap-12 lg:px-10 lg:py-12">
              <div className="lg:col-span-6">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#1b1917]">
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

                {/* Sharp Asset Index Switcher */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    {project.gallery.map((item, idx) => (
                      <button
                        key={item.caption}
                        type="button"
                        onClick={() => setAssetIdx(idx)}
                        aria-pressed={assetIdx === idx}
                        style={
                          assetIdx === idx
                            ? {
                                backgroundColor: project.accentColor,
                                color:
                                  project.accentColor === "#ec1078"
                                    ? "#f7f4ed"
                                    : "#11100f",
                              }
                            : undefined
                        }
                        className={`min-h-[32px] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors cursor-pointer ${
                          assetIdx === idx
                            ? "font-semibold"
                            : "border border-[#f7f4ed]/25 text-[#f7f4ed]/70 hover:border-[#f7f4ed]"
                        }`}
                      >
                        Plate 0{idx + 1}
                      </button>
                    ))}
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#c0b498]">
                    {project.duration}
                  </span>
                </div>
              </div>

              <div className="lg:col-span-6 flex flex-col justify-between gap-7">
                <div>
                  <p
                    style={{ color: project.accentColor }}
                    className="font-mono text-[10px] uppercase tracking-[0.24em]"
                  >
                    {project.client} · {project.scope}
                  </p>
                  <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#f7f4ed]/85">
                    {project.summary}
                  </p>

                  <div className="mt-7 grid grid-cols-3 gap-4 border-t border-[#f7f4ed]/15 pt-5">
                    {project.results.map((metric) => (
                      <div key={metric.label}>
                        <p
                          style={{ color: metric.color }}
                          className="font-display text-xl sm:text-3xl font-bold tracking-[-0.03em]"
                        >
                          {metric.prefix ?? ""}
                          {metric.value.toFixed(metric.decimals ?? 0)}
                          {metric.suffix}
                        </p>
                        <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.12em] text-[#f7f4ed]/60">
                          {metric.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <AnimatedButton
                    label="READ CASE MONOGRAPH"
                    href={`/work/${project.slug}`}
                    className="border border-[#f7f4ed] text-[#f7f4ed] px-7 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.2em]"
                    hoverClassName="bg-[#ec1078] text-[#f7f4ed]"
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
  const [selectedVertical, setSelectedVertical] = useState("ALL");
  const [openSlug, setOpenSlug] = useState<string | null>("adidas-vibes-pbks");

  const filtered =
    selectedVertical === "ALL"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((c) => c.vertical === selectedVertical);

  return (
    <div className="bg-[#f7f4ed] pt-32 pb-28 sm:pt-36 lg:pt-44 lg:pb-36 text-[#11100f] paper-texture">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div className="mb-10 grid grid-cols-1 gap-6 pb-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-4 font-mono text-[11px] uppercase tracking-[0.24em] text-[#5a554e]">
            COMPLETE ARCHIVE · {CASE_STUDIES.length} REAL OUTCOMES
          </div>
          <div className="lg:col-span-8">
            <BlockReveal
              animateOnScroll={false}
              blockColor="#ec1078"
              stagger={0.14}
            >
              <h1 className="font-display text-5xl sm:text-6xl lg:text-[4.5rem] font-bold leading-[0.95] tracking-[-0.04em] text-[#11100f]">
                Case studies built on{" "}
                <span className="font-serif italic font-normal text-[#c40b63]">
                  culture
                </span>{" "}
                and measurable lift.
              </h1>
            </BlockReveal>
          </div>
        </div>

        {/* Bare Underline Vertical Filter Bar */}
        <div
          role="group"
          aria-label="Filter archive by vertical"
          className="mb-10 flex items-center gap-6 overflow-x-auto border-y border-[#11100f]/18 py-3.5 no-scrollbar"
        >
          {VERTICALS.map((vertical) => {
            const active = selectedVertical === vertical;
            return (
              <button
                key={vertical}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedVertical(vertical)}
                className={`relative shrink-0 min-h-[32px] pb-1 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors cursor-pointer ${
                  active
                    ? "font-semibold text-[#11100f]"
                    : "text-[#5a554e] hover:text-[#11100f]"
                }`}
              >
                {vertical}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-[#ec1078]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Numbered Interactive Exhibition Catalogue Index */}
        <div className="border-t border-[#11100f]/18">
          {filtered.map((project) => (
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
