"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { CASE_STUDIES, CaseStudy } from "@/data/saltData";
import { useScramble } from "@/hooks/useScramble";
import { useSwipeStep } from "@/hooks/useSwipeStep";
import { BlockReveal } from "@/components/motion/BlockReveal";
import { AnimatedButton } from "@/components/motion/AnimatedButton";

const VERTICAL_FILTERS = [
  "ALL",
  ...Array.from(new Set(CASE_STUDIES.map((c) => c.vertical))),
];

function SpotlightCard({ project }: { project: CaseStudy }) {
  const { display, trigger } = useScramble(project.title);

  return (
    <Link
      href={`/work/${project.slug}`}
      onMouseEnter={trigger}
      onFocus={trigger}
      className="group grid grid-cols-1 overflow-hidden rounded-[2rem] border border-[#0b0a0a]/14 bg-[#0b0a0a] text-[#f7f4ee] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 lg:grid-cols-12"
    >
      <div className="relative aspect-[16/10] overflow-hidden lg:col-span-7 lg:aspect-auto lg:min-h-[440px]">
        <img
          src={project.heroImage}
          alt={project.heroAlt}
          className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-105"
        />
        <div className="absolute top-5 left-5 flex items-center gap-2 rounded-full bg-[#0b0a0a]/88 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#f7f4ee] backdrop-blur-md">
          <span
            style={{ backgroundColor: project.accentColor }}
            className="h-1.5 w-1.5 rounded-full"
          />
          <span>FEATURED · {project.index}</span>
          <span className="opacity-45">/</span>
          <span className="text-[#c0b498]">{project.vertical}</span>
        </div>
      </div>

      <div className="flex flex-col justify-between p-7 sm:p-9 lg:col-span-5 lg:p-11">
        <div>
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-[#c0b498]">
            <span>{project.category}</span>
            <span>{project.year}</span>
          </div>

          <h3 className="mt-4 font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold leading-[0.98] tracking-[-0.04em] text-[#f7f4ee] transition-colors group-hover:text-[#ec1078]">
            {display}
          </h3>

          <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#f7f4ee]/72">
            {project.summary}
          </p>

          {/* Top 2 Live Result Callouts in Official Logo Colors */}
          <div className="mt-7 grid grid-cols-2 gap-4 border-t border-[#f7f4ee]/12 pt-6">
            {project.results.slice(0, 2).map((metric) => (
              <div key={metric.label}>
                <p
                  style={{ color: metric.color }}
                  className="font-display text-3xl font-extrabold tracking-[-0.04em]"
                >
                  {metric.prefix ?? ""}
                  {metric.value.toFixed(metric.decimals ?? 0)}
                  {metric.suffix}
                </p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#f7f4ee]/60">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between border-t border-[#f7f4ee]/12 pt-5 font-mono text-[11px] uppercase tracking-[0.2em]">
          <span className="text-[#c0b498]">{project.client}</span>
          <span className="inline-flex items-center gap-2 text-[#f7f4ee] group-hover:text-[#ec1078]">
            <span>CASE STUDY</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}

function EditorialWorkCard({ project }: { project: CaseStudy }) {
  const { display, trigger } = useScramble(project.title);
  const topMetric = project.results[0];

  return (
    <Link
      href={`/work/${project.slug}`}
      onMouseEnter={trigger}
      onFocus={trigger}
      className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-[#0b0a0a]/12 bg-[#eae3d5]/80 p-3 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-[#0b0a0a]/30 scroll-entry-rise"
    >
      <div className="relative aspect-[4/3.4] w-full overflow-hidden rounded-[1.25rem] bg-[#0b0a0a]">
        <img
          src={project.heroImage}
          alt={project.heroAlt}
          className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-105"
        />

        <div className="absolute top-3.5 left-3.5 flex items-center gap-2 rounded-full bg-[#0b0a0a]/88 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#f7f4ee] backdrop-blur-sm">
          <span
            style={{ backgroundColor: project.accentColor }}
            className="h-1.5 w-1.5 rounded-full"
          />
          <span>{project.index}</span>
          <span className="opacity-45">/</span>
          <span>{project.vertical}</span>
        </div>

        {topMetric && (
          <div className="absolute right-3.5 bottom-3.5 rounded-full bg-[#f4f0e8]/95 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0b0a0a]">
            {topMetric.prefix ?? ""}
            {topMetric.value.toFixed(topMetric.decimals ?? 0)}
            {topMetric.suffix} {topMetric.label}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between px-3 pt-5 pb-3">
        <div>
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="font-display text-2xl font-extrabold leading-tight tracking-[-0.03em] text-[#0b0a0a] transition-colors group-hover:text-[#c40b63]">
              {display}
            </h3>
            <span className="shrink-0 font-mono text-[11px] uppercase tracking-[0.18em] text-[#0b0a0a]/55">
              {project.year}
            </span>
          </div>
          <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-[#0b0a0a]/72">
            {project.summary}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-[#0b0a0a]/12 pt-3.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#0b0a0a]/70">
          <span className="truncate pr-3">{project.client}</span>
          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0b0a0a] text-[#f7f4ee] transition-colors group-hover:bg-[#ec1078] group-hover:text-[#f7f4ee]">
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </div>
      </div>
    </Link>
  );
}

export function FeaturedWorkSection() {
  const [selectedVertical, setSelectedVertical] = useState("ALL");
  const [slideIndex, setSlideIndex] = useState(0);

  const visibleProjects =
    selectedVertical === "ALL"
      ? CASE_STUDIES.slice(0, 7)
      : CASE_STUDIES.filter((c) => c.vertical === selectedVertical);

  const leadProject = visibleProjects[0];
  const secondaryProjects = visibleProjects.slice(1);

  const handleNext = () =>
    setSlideIndex((prev) => Math.min(visibleProjects.length - 1, prev + 1));
  const handlePrev = () => setSlideIndex((prev) => Math.max(0, prev - 1));

  const swipeHandlers = useSwipeStep({
    onNext: handleNext,
    onPrev: handlePrev,
  });

  return (
    <section className="relative bg-[#f4f0e8] py-24 sm:py-32 lg:py-36 text-[#0b0a0a]">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="mb-10 flex flex-col gap-6 border-b border-[#0b0a0a]/15 pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#c40b63]">
              04 / SELECTED WORK · REAL OUTCOMES
            </p>
            <BlockReveal blockColor="#0b0a0a" stagger={0.14} className="mt-3">
              <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold leading-[1.0] tracking-[-0.04em] text-[#0b0a0a]">
                Work built to{" "}
                <span className="font-serif italic font-normal text-[#c40b63]">
                  command
                </span>{" "}
                attention.
              </h2>
            </BlockReveal>
          </div>

          <div className="flex items-center gap-4">
            <AnimatedButton
              label={`ALL PROJECTS (${CASE_STUDIES.length})`}
              href="/work"
              className="rounded-full bg-[#0b0a0a] text-[#f7f4ee] px-7 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.18em]"
              hoverClassName="bg-[#ec1078] text-[#f7f4ee]"
            />
          </div>
        </div>

        {/* Interactive Vertical Filter Pills */}
        <div
          role="group"
          aria-label="Filter case studies by vertical"
          className="mb-10 flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar"
        >
          {VERTICAL_FILTERS.map((vertical) => {
            const active = selectedVertical === vertical;
            return (
              <button
                key={vertical}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setSelectedVertical(vertical);
                  setSlideIndex(0);
                }}
                className={`shrink-0 min-h-[36px] rounded-full border px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors cursor-pointer ${
                  active
                    ? "border-[#0b0a0a] bg-[#0b0a0a] text-[#f7f4ee]"
                    : "border-[#0b0a0a]/18 bg-transparent text-[#0b0a0a]/70 hover:border-[#0b0a0a] hover:text-[#0b0a0a]"
                }`}
              >
                {vertical}
              </button>
            );
          })}
        </div>

        {/* Desktop Asymmetric Editorial Feature Layout */}
        <motion.div
          key={selectedVertical}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="hidden md:block space-y-8"
        >
          {leadProject && <SpotlightCard project={leadProject} />}

          {secondaryProjects.length > 0 && (
            <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
              {secondaryProjects.map((project) => (
                <EditorialWorkCard key={project.slug} project={project} />
              ))}
            </div>
          )}
        </motion.div>

        {/* Mobile Touch-Swipeable Carousel Track */}
        <div className="md:hidden">
          <div className="overflow-hidden touch-pan-y" {...swipeHandlers}>
            <div
              className="flex transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]"
              style={{ transform: `translateX(-${slideIndex * 100}%)` }}
            >
              {visibleProjects.map((project) => (
                <div key={project.slug} className="w-full shrink-0 pr-1">
                  <EditorialWorkCard project={project} />
                </div>
              ))}
            </div>
          </div>

          {visibleProjects.length > 1 && (
            <div className="mt-6 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                {visibleProjects.map((project, idx) => (
                  <button
                    key={project.slug}
                    type="button"
                    aria-label={`Show project ${idx + 1}: ${project.title}`}
                    onClick={() => setSlideIndex(idx)}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      slideIndex === idx
                        ? "w-7 bg-[#ec1078]"
                        : "w-2 bg-[#0b0a0a]/25"
                    }`}
                  />
                ))}
              </div>
              <div className="flex items-center gap-4 font-mono text-xs uppercase tracking-[0.18em]">
                <button
                  type="button"
                  disabled={slideIndex === 0}
                  onClick={handlePrev}
                  className="min-h-[32px] px-2 transition-opacity disabled:opacity-30 cursor-pointer disabled:cursor-default"
                >
                  Prev
                </button>
                <button
                  type="button"
                  disabled={slideIndex === visibleProjects.length - 1}
                  onClick={handleNext}
                  className="min-h-[32px] px-2 transition-opacity disabled:opacity-30 cursor-pointer disabled:cursor-default"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
