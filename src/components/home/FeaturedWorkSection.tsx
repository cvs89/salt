"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CASE_STUDIES, CaseStudy } from "@/data/saltData";
import { useSwipeStep } from "@/hooks/useSwipeStep";
import { AnimatedButton } from "@/components/motion/AnimatedButton";

const VERTICAL_FILTERS = [
  "ALL",
  ...Array.from(new Set(CASE_STUDIES.map((c) => c.vertical))),
];

function LeadEditorialSpread({ project }: { project: CaseStudy }) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className="group grid grid-cols-1 gap-10 border-b border-[#11100f]/14 pb-16 lg:grid-cols-12 lg:items-center lg:gap-14"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-[#11100f] lg:col-span-7">
        <img
          src={project.heroImage}
          alt={project.heroAlt}
          className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
        />
        <div className="absolute top-4 left-4 bg-[#11100f]/90 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#f8f7f4]">
          <span style={{ color: project.accentColor }} className="mr-2">
            {project.index}
          </span>
          {project.vertical}
        </div>
      </div>

      <div className="lg:col-span-5 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.18em] text-[#5a554e]">
            <span>{project.client}</span>
            <span>{project.year}</span>
          </div>

          <h3 className="mt-4 font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold uppercase leading-[0.95] tracking-[-0.015em] text-[#11100f] transition-colors group-hover:text-[#c40b63]">
            {project.title}
          </h3>

          <p className="mt-5 text-base leading-relaxed text-[#11100f]/75">
            {project.summary}
          </p>

          <div className="mt-8 grid grid-cols-2 gap-6 border-t border-[#11100f]/14 pt-6">
            {project.results.slice(0, 2).map((metric) => (
              <div key={metric.label}>
                <p className="font-display text-4xl sm:text-5xl font-bold leading-none tracking-[-0.02em] text-[#11100f]">
                  {metric.prefix ?? ""}
                  {metric.value.toFixed(metric.decimals ?? 0)}
                  <span style={{ color: metric.color }}>{metric.suffix}</span>
                </p>
                <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#5a554e]">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#11100f] group-hover:text-[#c40b63] transition-colors">
          <span>VIEW CASE STUDY</span>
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
}: {
  project: CaseStudy;
  spanClass: string;
  aspectClass: string;
}) {
  const topMetric = project.results[0];

  return (
    <Link href={`/work/${project.slug}`} className={`group block ${spanClass}`}>
      <div
        className={`relative w-full overflow-hidden bg-[#11100f] ${aspectClass}`}
      >
        <img
          src={project.heroImage}
          alt={project.heroAlt}
          className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
        />
        <div className="absolute right-3.5 bottom-3.5 flex h-9 w-9 items-center justify-center bg-[#f8f7f4] text-[#11100f] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between border-b border-[#11100f]/14 pb-2.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#5a554e]">
        <span>
          <span style={{ color: project.accentColor }} className="mr-2">
            {project.index}
          </span>
          {project.vertical}
        </span>
        {topMetric && (
          <span className="text-[#11100f]">
            {topMetric.prefix ?? ""}
            {topMetric.value.toFixed(topMetric.decimals ?? 0)}
            {topMetric.suffix} {topMetric.label}
          </span>
        )}
      </div>

      <div className="mt-3.5 flex items-baseline justify-between gap-4">
        <h3 className="font-display text-3xl sm:text-[2.1rem] font-bold uppercase leading-tight tracking-[-0.01em] text-[#11100f] transition-colors group-hover:text-[#c40b63]">
          {project.title}
        </h3>
        <span className="shrink-0 text-[11px] font-bold uppercase tracking-[0.16em] text-[#5a554e]">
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

  return (
    <section
      id="work"
      className="relative scroll-mt-[74px] bg-[#f8f7f4] py-24 sm:py-32 lg:py-36 text-[#11100f]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        {/* Header */}
        <div className="mb-12 flex flex-col gap-6 pb-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#5a554e]">
              04 / SELECTED WORK · REAL OUTCOMES
            </p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase leading-[0.96] tracking-[-0.015em] text-[#11100f]">
              Work built to <span className="text-[#c40b63]">command</span>{" "}
              attention.
            </h2>
          </div>

          <AnimatedButton
            label={`ALL PROJECTS (${CASE_STUDIES.length})`}
            href="/work"
            className="border border-[#11100f] text-[#11100f] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.18em]"
            hoverClassName="bg-[#11100f] text-[#f8f7f4]"
          />
        </div>

        {/* Clean Underline Filter Bar */}
        <div
          role="group"
          aria-label="Filter case studies by vertical"
          className="mb-14 flex items-center gap-7 overflow-x-auto border-y border-[#11100f]/14 py-4 no-scrollbar"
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

        {/* Clean Aligned Desktop Grid */}
        <div className="hidden md:block space-y-16">
          {leadProject && <LeadEditorialSpread project={leadProject} />}

          {secondaryProjects.length > 0 && (
            <div className="grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-2 lg:gap-x-14">
              {secondaryProjects.map((project) => (
                <ZinePlate
                  key={project.slug}
                  project={project}
                  spanClass=""
                  aspectClass="aspect-[16/10]"
                />
              ))}
            </div>
          )}
        </div>

        {/* Mobile Swipe Track */}
        <div className="md:hidden">
          <div className="overflow-hidden touch-pan-y" {...swipeHandlers}>
            <div
              className="flex transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ transform: `translateX(-${slideIndex * 100}%)` }}
            >
              {visibleProjects.map((project) => (
                <div key={project.slug} className="w-full shrink-0 pr-1">
                  <ZinePlate
                    project={project}
                    spanClass="w-full"
                    aspectClass="aspect-[4/3]"
                  />
                </div>
              ))}
            </div>
          </div>

          {visibleProjects.length > 1 && (
            <div className="mt-7 flex items-center justify-between border-t border-[#11100f]/14 pt-4">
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
              <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-[0.18em]">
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
