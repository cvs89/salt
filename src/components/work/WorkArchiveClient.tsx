"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CASE_STUDIES, CaseStudy } from "@/data/saltData";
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
  const [assetIdx, setAssetIdx] = useState(0);
  const darkTextOnHover = project.accentColor !== "#ec1078";

  return (
    <div className="group relative border-b border-[#11100f]/14">
      <div
        aria-hidden="true"
        style={{ backgroundColor: project.accentColor }}
        className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0 group-hover:opacity-100"
        }`}
      />

      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={`archive-panel-${project.slug}`}
        onClick={onToggle}
        className={`relative z-10 grid w-full grid-cols-12 items-center gap-4 px-4 py-7 text-left transition-colors duration-300 cursor-pointer sm:px-6 lg:px-8 lg:py-9 ${
          darkTextOnHover
            ? "text-[#11100f]"
            : isOpen
              ? "text-[#f8f7f4]"
              : "text-[#11100f] group-hover:text-[#f8f7f4]"
        }`}
      >
        <span className="col-span-2 sm:col-span-1 text-xs font-bold tracking-[0.2em] opacity-70">
          {project.index}
        </span>

        <span className="col-span-10 sm:col-span-6 lg:col-span-5 font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-[-0.01em]">
          {project.title}
        </span>

        <span className="hidden sm:block sm:col-span-3 lg:col-span-4 text-[11px] font-bold uppercase tracking-[0.16em] opacity-80">
          {project.vertical} · {project.industry}
        </span>

        <span className="hidden sm:flex sm:col-span-2 items-center justify-end gap-4 text-xs font-bold uppercase tracking-[0.18em]">
          <span>{project.year}</span>
          <span>{isOpen ? "−" : "+"}</span>
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={`archive-panel-${project.slug}`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 overflow-hidden bg-[#11100f] text-[#f8f7f4]"
          >
            <div className="grid grid-cols-1 gap-8 px-5 py-9 sm:px-8 lg:grid-cols-12 lg:items-center lg:gap-12 lg:px-10 lg:py-12">
              <div className="lg:col-span-6">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#1b1917]">
                  <img
                    key={project.gallery[assetIdx]?.src}
                    src={project.gallery[assetIdx]?.src ?? project.heroImage}
                    alt={project.gallery[assetIdx]?.alt ?? project.heroAlt}
                    className="h-full w-full object-cover"
                  />
                </div>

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
                                    ? "#f8f7f4"
                                    : "#11100f",
                              }
                            : undefined
                        }
                        className={`min-h-[32px] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] transition-colors cursor-pointer ${
                          assetIdx === idx
                            ? ""
                            : "border border-[#f8f7f4]/25 text-[#f8f7f4]/75 hover:border-[#f8f7f4]"
                        }`}
                      >
                        Frame 0{idx + 1}
                      </button>
                    ))}
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#c0b498]">
                    {project.duration}
                  </span>
                </div>
              </div>

              <div className="lg:col-span-6 flex flex-col justify-between gap-7">
                <div>
                  <p
                    style={{ color: project.accentColor }}
                    className="text-[11px] font-bold uppercase tracking-[0.2em]"
                  >
                    {project.client} · {project.scope}
                  </p>
                  <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#f8f7f4]/85">
                    {project.summary}
                  </p>

                  <div className="mt-7 grid grid-cols-3 gap-4 border-t border-[#f8f7f4]/15 pt-5">
                    {project.results.map((metric) => (
                      <div key={metric.label}>
                        <p
                          style={{ color: metric.color }}
                          className="font-display text-2xl sm:text-4xl font-bold tracking-[-0.02em]"
                        >
                          {metric.prefix ?? ""}
                          {metric.value.toFixed(metric.decimals ?? 0)}
                          {metric.suffix}
                        </p>
                        <p className="mt-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#f8f7f4]/65">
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
                    className="border border-[#f8f7f4] text-[#f8f7f4] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.18em]"
                    hoverClassName="bg-[#ec1078] text-[#f8f7f4]"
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
    <div className="bg-[#f8f7f4] pt-32 pb-28 sm:pt-36 lg:pt-40 lg:pb-36 text-[#11100f]">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div className="mb-12 grid grid-cols-1 gap-6 pb-4 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-4 text-[11px] font-bold uppercase tracking-[0.22em] text-[#5a554e]">
            COMPLETE ARCHIVE · {CASE_STUDIES.length} REAL OUTCOMES
          </div>
          <div className="lg:col-span-8">
            <h1 className="font-display text-5xl sm:text-6xl lg:text-[4.75rem] font-bold uppercase leading-[0.94] tracking-[-0.015em] text-[#11100f]">
              Case studies built on{" "}
              <span className="text-[#c40b63]">culture</span> and measurable
              lift.
            </h1>
          </div>
        </div>

        {/* Clean Underline Vertical Filter Bar */}
        <div
          role="group"
          aria-label="Filter archive by vertical"
          className="mb-10 flex items-center gap-7 overflow-x-auto border-y border-[#11100f]/14 py-4 no-scrollbar"
        >
          {VERTICALS.map((vertical) => {
            const active = selectedVertical === vertical;
            return (
              <button
                key={vertical}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedVertical(vertical)}
                className={`relative shrink-0 min-h-[32px] pb-1 text-[11px] font-bold uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                  active
                    ? "text-[#11100f]"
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

        {/* Numbered Interactive Case Studies Index */}
        <div className="border-t border-[#11100f]/14">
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
