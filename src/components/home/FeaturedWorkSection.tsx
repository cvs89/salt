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

function LeadEditorialSpread({ project }: { project: CaseStudy }) {
  const { display, trigger } = useScramble(project.title);

  return (
    <Link
      href={`/work/${project.slug}`}
      onMouseEnter={trigger}
      onFocus={trigger}
      className="group grid grid-cols-1 gap-8 border-b border-[#11100f]/18 pb-14 lg:grid-cols-12 lg:items-center lg:gap-12"
    >
      {/* Raw Sharp-Edged Full-Bleed Plate */}
      <div className="relative aspect-[16/10] overflow-hidden bg-[#11100f] lg:col-span-7">
        <img
          src={project.heroImage}
          alt={project.heroAlt}
          className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-105"
        />
        <div className="absolute top-4 left-4 bg-[#11100f]/90 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#f7f4ed]">
          <span
            style={{ color: project.accentColor }}
            className="mr-2 font-semibold"
          >
            {project.index}
          </span>
          {project.vertical}
        </div>
      </div>

      {/* Open Unboxed Typographic Spec Sheet Directly on Paper */}
      <div className="lg:col-span-5 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-[#5a554e]">
            <span>{project.client}</span>
            <span>{project.year}</span>
          </div>

          <h3 className="mt-4 font-display text-4xl sm:text-5xl font-bold leading-[0.96] tracking-[-0.04em] text-[#11100f] transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-x-2">
            {display}
          </h3>

          <p className="mt-5 text-base leading-relaxed text-[#11100f]/75">
            {project.summary}
          </p>

          <div className="mt-8 grid grid-cols-2 gap-6 border-t border-[#11100f]/15 pt-6">
            {project.results.slice(0, 2).map((metric) => (
              <div key={metric.label}>
                <p className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.04em] text-[#11100f]">
                  {metric.prefix ?? ""}
                  {metric.value.toFixed(metric.decimals ?? 0)}
                  <span style={{ color: metric.color }}>{metric.suffix}</span>
                </p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#5a554e]">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#11100f] group-hover:text-[#c40b63] transition-colors">
          <span>READ CASE MONOGRAPH</span>
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </div>
    </Link>
  );
}

function ZinePlate({
  project,
  spanClass,
  aspectClass,
  offsetClass = "",
}: {
  project: CaseStudy;
  spanClass: string;
  aspectClass: string;
  offsetClass?: string;
}) {
  const { display, trigger } = useScramble(project.title);
  const topMetric = project.results[0];

  return (
    <Link
      href={`/work/${project.slug}`}
      onMouseEnter={trigger}
      onFocus={trigger}
      className={`group block scroll-entry-rise ${spanClass} ${offsetClass}`}
    >
      {/* Sharp Borderless Print Image */}
      <div className={`relative w-full overflow-hidden bg-[#11100f] ${aspectClass}`}>
        <img
          src={project.heroImage}
          alt={project.heroAlt}
          className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-105"
        />
        <div className="absolute right-3.5 bottom-3.5 flex h-9 w-9 items-center justify-center bg-[#f7f4ed] text-[#11100f] opacity-0 translate-y-2 transition-all duration-300 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:opacity-100 group-hover:translate-y-0">
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </div>
      </div>

      {/* Bare Archival Marginalia Beneath Plate */}
      <div className="mt-4 flex items-center justify-between border-b border-[#11100f]/15 pb-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#5a554e]">
        <span>
          <span
            style={{ color: project.accentColor }}
            className="mr-2 font-semibold"
          >
            {project.index}
          </span>
          {project.vertical}
        </span>
        {topMetric && (
          <span className="font-semibold text-[#11100f]">
            {topMetric.prefix ?? ""}
            {topMetric.value.toFixed(topMetric.decimals ?? 0)}
            {topMetric.suffix} {topMetric.label}
          </span>
        )}
      </div>

      <div className="mt-3.5 flex items-baseline justify-between gap-4">
        <h3 className="font-display text-2xl sm:text-3xl font-bold leading-tight tracking-[-0.03em] text-[#11100f] transition-transform duration-300 group-hover:translate-x-1.5 group-hover:text-[#c40b63]">
          {display}
        </h3>
        <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.18em] text-[#5a554e]">
          {project.year}
        </span>
      </div>

      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#5a554e]">
        {project.summary}
      </p>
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

  // Hand-staggered editorial column rhythms (7/5 then 5/7)
  const layoutPattern = [
    { span: "md:col-span-7", aspect: "aspect-[16/10]", offset: "" },
    { span: "md:col-span-5", aspect: "aspect-[4/4.2]", offset: "md:mt-16" },
    { span: "md:col-span-5", aspect: "aspect-[4/4.2]", offset: "" },
    { span: "md:col-span-7", aspect: "aspect-[16/10]", offset: "md:mt-14" },
    { span: "md:col-span-6", aspect: "aspect-[16/10]", offset: "" },
    { span: "md:col-span-6", aspect: "aspect-[16/10]", offset: "md:mt-10" },
  ];

  return (
    <section className="relative bg-[#f7f4ed] py-24 sm:py-32 lg:py-36 text-[#11100f] paper-texture">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        {/* Header */}
        <div className="mb-10 flex flex-col gap-6 pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#5a554e]">
              05 / SELECTED WORK · REAL OUTCOMES
            </p>
            <BlockReveal blockColor="#ec1078" stagger={0.14} className="mt-3">
              <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-bold leading-[1.0] tracking-[-0.04em] text-[#11100f]">
                Work built to{" "}
                <span className="font-serif italic font-normal text-[#c40b63]">
                  command
                </span>{" "}
                attention.
              </h2>
            </BlockReveal>
          </div>

          <AnimatedButton
            label={`ALL PROJECTS (${CASE_STUDIES.length})`}
            href="/work"
            className="border border-[#11100f] text-[#11100f] px-7 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.2em]"
            hoverClassName="bg-[#11100f] text-[#f7f4ed]"
          />
        </div>

        {/* Bare Underline Filter Bar (Zero Pill Buttons!) */}
        <div
          role="group"
          aria-label="Filter case studies by vertical"
          className="mb-14 flex items-center gap-6 overflow-x-auto border-y border-[#11100f]/15 py-3.5 no-scrollbar"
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

        {/* Desktop Asymmetric Hand-Composed Editorial Spread */}
        <motion.div
          key={selectedVertical}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="hidden md:block space-y-16"
        >
          {leadProject && <LeadEditorialSpread project={leadProject} />}

          {secondaryProjects.length > 0 && (
            <div className="grid grid-cols-1 gap-y-16 md:grid-cols-12 md:gap-x-10 lg:gap-x-14">
              {secondaryProjects.map((project, idx) => {
                const pat = layoutPattern[idx % layoutPattern.length];
                return (
                  <ZinePlate
                    key={project.slug}
                    project={project}
                    spanClass={pat.span}
                    aspectClass={pat.aspect}
                    offsetClass={pat.offset}
                  />
                );
              })}
            </div>
          )}
        </motion.div>

        {/* Mobile Touch-Swipeable Unboxed Plate Track */}
        <div className="md:hidden">
          <div className="overflow-hidden touch-pan-y" {...swipeHandlers}>
            <div
              className="flex transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]"
              style={{ transform: `translateX(-${slideIndex * 100}%)` }}
            >
              {visibleProjects.map((project) => (
                <div key={project.slug} className="w-full shrink-0 pr-1">
                  <ZinePlate
                    project={project}
                    spanClass="w-full"
                    aspectClass="aspect-[4/3.6]"
                  />
                </div>
              ))}
            </div>
          </div>

          {visibleProjects.length > 1 && (
            <div className="mt-7 flex items-center justify-between border-t border-[#11100f]/15 pt-4">
              <div className="flex items-center gap-1.5">
                {visibleProjects.map((project, idx) => (
                  <button
                    key={project.slug}
                    type="button"
                    aria-label={`Show project ${idx + 1}: ${project.title}`}
                    onClick={() => setSlideIndex(idx)}
                    className={`h-1.5 transition-all duration-300 cursor-pointer ${
                      slideIndex === idx
                        ? "w-7 bg-[#ec1078]"
                        : "w-2 bg-[#11100f]/25"
                    }`}
                  />
                ))}
              </div>
              <div className="flex items-center gap-4 font-mono text-xs uppercase tracking-[0.2em]">
                <button
                  type="button"
                  disabled={slideIndex === 0}
                  onClick={handlePrev}
                  className="min-h-[32px] px-1 transition-opacity disabled:opacity-30 cursor-pointer disabled:cursor-default"
                >
                  Prev
                </button>
                <button
                  type="button"
                  disabled={slideIndex === visibleProjects.length - 1}
                  onClick={handleNext}
                  className="min-h-[32px] px-1 transition-opacity disabled:opacity-30 cursor-pointer disabled:cursor-default"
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
