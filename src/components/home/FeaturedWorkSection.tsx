"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CASE_STUDIES, CaseStudy } from "@/data/saltData";
import { useScramble } from "@/hooks/useScramble";
import { useSwipeStep } from "@/hooks/useSwipeStep";
import { BlockReveal } from "@/components/motion/BlockReveal";
import { AnimatedButton } from "@/components/motion/AnimatedButton";

function WorkCard({ project }: { project: CaseStudy }) {
  const { display, trigger } = useScramble(project.title);

  return (
    <Link
      href={`/work/${project.slug}`}
      onMouseEnter={trigger}
      onFocus={trigger}
      className="group block scroll-entry-rise"
    >
      <div className="relative aspect-[4/4.3] w-full overflow-hidden bg-[#0a0a0b]">
        <img
          src={project.heroImage}
          alt={project.heroAlt}
          className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-105"
        />
        {/* Crisp top index badge */}
        <div className="absolute top-4 left-4 flex items-center gap-2 bg-[#0a0a0b]/85 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-white backdrop-blur-sm">
          <span
            aria-hidden="true"
            style={{ backgroundColor: project.accentColor }}
            className="h-1.5 w-1.5 rounded-full"
          />
          <span>{project.index}</span>
          <span className="opacity-50">/</span>
          <span>{project.industry}</span>
        </div>

        {/* Bottom hover corner arrow */}
        <div
          aria-hidden="true"
          className="absolute right-4 bottom-4 flex h-10 w-10 items-center justify-center bg-[#fafaf8] text-[#0a0a0b] opacity-0 translate-y-2 transition-all duration-300 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:opacity-100 group-hover:translate-y-0"
        >
          <ArrowUpRight className="h-4 w-4" />
        </div>
      </div>

      <div className="mt-5 flex items-baseline justify-between gap-4">
        <h3 className="font-display text-2xl sm:text-[1.75rem] font-bold leading-tight tracking-[-0.03em] text-[#0a0a0b] transition-all duration-300 group-hover:translate-x-1 group-hover:underline underline-offset-4">
          {display}
        </h3>
        <span className="shrink-0 font-mono text-[11px] uppercase tracking-[0.18em] text-[#0a0a0b]/55">
          {project.year}
        </span>
      </div>
      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#0a0a0b]/70">
        {project.summary}
      </p>
    </Link>
  );
}

export function FeaturedWorkSection() {
  const featured = CASE_STUDIES.slice(0, 3);
  const [slideIndex, setSlideIndex] = useState(0);

  const handleNext = () =>
    setSlideIndex((prev) => Math.min(featured.length - 1, prev + 1));
  const handlePrev = () => setSlideIndex((prev) => Math.max(0, prev - 1));

  const swipeHandlers = useSwipeStep({
    onNext: handleNext,
    onPrev: handlePrev,
  });

  return (
    <section className="relative bg-[#fafaf8] py-24 sm:py-32 lg:py-36">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="mb-14 flex flex-col gap-6 border-b border-[#0a0a0b]/15 pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#0a0a0b]/60">
              04 / SELECTED WORK
            </p>
            <BlockReveal blockColor="#f44b94" stagger={0.14} className="mt-3">
              <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold leading-[1.02] tracking-[-0.04em] text-[#0a0a0b]">
                Work built to command attention.
              </h2>
            </BlockReveal>
          </div>

          <div className="flex items-center gap-4">
            <AnimatedButton
              label="ALL PROJECTS (04)"
              href="/work"
              className="border border-[#0a0a0b] text-[#0a0a0b] px-6 py-3 font-mono text-xs font-medium uppercase tracking-[0.18em]"
              hoverClassName="bg-[#0a0a0b] text-[#fafaf8]"
            />
          </div>
        </div>

        {/* Desktop 3-Column Editorial Grid */}
        <div className="hidden md:grid md:grid-cols-3 md:gap-8 lg:gap-10">
          {featured.map((project) => (
            <WorkCard key={project.slug} project={project} />
          ))}
        </div>

        {/* Mobile Touch-Swipeable Carousel Track matching RDA horizontal slide physics */}
        <div className="md:hidden">
          <div
            className="overflow-hidden touch-pan-y"
            {...swipeHandlers}
          >
            <div
              className="flex transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]"
              style={{ transform: `translateX(-${slideIndex * 100}%)` }}
            >
              {featured.map((project) => (
                <div key={project.slug} className="w-full shrink-0 pr-1">
                  <WorkCard project={project} />
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between">
            <div className="flex items-center gap-2">
              {featured.map((project, idx) => (
                <button
                  key={project.slug}
                  type="button"
                  aria-label={`Show project ${idx + 1}: ${project.title}`}
                  onClick={() => setSlideIndex(idx)}
                  className={`h-2 transition-all duration-300 cursor-pointer ${
                    slideIndex === idx
                      ? "w-8 bg-[#0a0a0b]"
                      : "w-2 bg-[#0a0a0b]/25"
                  }`}
                />
              ))}
            </div>
            <div className="flex items-center gap-4 font-mono text-xs uppercase tracking-[0.18em]">
              <button
                type="button"
                disabled={slideIndex === 0}
                onClick={handlePrev}
                className="transition-opacity disabled:opacity-30 hover:opacity-60 cursor-pointer disabled:cursor-default"
              >
                Prev
              </button>
              <button
                type="button"
                disabled={slideIndex === featured.length - 1}
                onClick={handleNext}
                className="transition-opacity disabled:opacity-30 hover:opacity-60 cursor-pointer disabled:cursor-default"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
