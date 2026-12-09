"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { CaseStudy } from "@/data/saltData";
import { useScramble } from "@/hooks/useScramble";
import { useSwipeStep } from "@/hooks/useSwipeStep";
import { BlockReveal } from "@/components/motion/BlockReveal";
import { VerticalStripReveal } from "@/components/motion/VerticalStripReveal";
import { CountUpMetric } from "@/components/motion/CountUpMetric";
import { ScrambleLink } from "@/components/motion/ScrambleLink";

interface CaseStudyClientProps {
  project: CaseStudy;
  nextProject: CaseStudy;
}

export function CaseStudyClient({ project, nextProject }: CaseStudyClientProps) {
  const heroMediaRef = useRef<HTMLDivElement>(null);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const { display: nextTitle, trigger: triggerNext } = useScramble(
    nextProject.title
  );

  const { scrollYProgress } = useScroll({
    target: heroMediaRef,
    offset: ["start end", "end start"],
  });
  const heroImageY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  const handleNextSlide = () =>
    setGalleryIndex((prev) => Math.min(project.gallery.length - 1, prev + 1));
  const handlePrevSlide = () =>
    setGalleryIndex((prev) => Math.max(0, prev - 1));

  const swipeHandlers = useSwipeStep({
    onNext: handleNextSlide,
    onPrev: handlePrevSlide,
  });

  return (
    <article className="bg-[#fafaf8] pt-28 sm:pt-32 lg:pt-36">
      {/* 1. Hero Split Section (Page 2 Block 1: ← ALL WORK, Title, Copy + Visual) */}
      <section className="mx-auto max-w-[1440px] px-5 pb-16 sm:px-8 lg:px-12 lg:pb-24">
        <div className="mb-8">
          <ScrambleLink
            href="/work"
            label="← ALL WORK"
            className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#0a0a0b]"
          />
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[#0a0a0b]/60">
              <span
                aria-hidden="true"
                style={{ backgroundColor: project.accentColor }}
                className="h-2 w-2 rounded-full"
              />
              CASE STUDY {project.index} / {project.year}
            </span>

            <BlockReveal
              animateOnScroll={false}
              blockColor={project.accentColor}
              stagger={0.14}
              className="mt-4"
            >
              <h1 className="font-display text-5xl sm:text-6xl lg:text-[4.25rem] font-bold uppercase leading-[0.94] tracking-[-0.04em] text-[#0a0a0b]">
                {project.title}
              </h1>
            </BlockReveal>

            <p className="mt-7 text-base sm:text-lg leading-relaxed text-[#0a0a0b]/80">
              {project.summary}
            </p>
            <p className="mt-4 font-mono text-xs uppercase tracking-[0.18em] text-[#0a0a0b]/55">
              CLIENT — {project.client}
            </p>
          </div>

          <div
            ref={heroMediaRef}
            className="lg:col-span-7 overflow-hidden bg-[#0a0a0b]"
          >
            <motion.div
              style={{ y: heroImageY }}
              className="scale-110 will-change-transform"
            >
              <img
                src={project.heroImage}
                alt={project.heroAlt}
                className="aspect-[16/11] w-full object-cover"
              />
            </motion.div>
          </div>
        </div>

        {/* 2. Metadata Strip (Page 2 Block 2: INDUSTRY / SCOPE / DURATION) */}
        <dl className="mt-14 grid grid-cols-1 gap-6 border-y border-[#0a0a0b]/18 py-7 sm:grid-cols-3 lg:mt-20">
          <div>
            <dt className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-[#0a0a0b]/55">
              INDUSTRY
            </dt>
            <dd className="mt-2 font-display text-lg sm:text-xl font-semibold text-[#0a0a0b]">
              {project.industry}
            </dd>
          </div>
          <div>
            <dt className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-[#0a0a0b]/55">
              SCOPE
            </dt>
            <dd className="mt-2 font-display text-lg sm:text-xl font-semibold text-[#0a0a0b]">
              {project.scope}
            </dd>
          </div>
          <div>
            <dt className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-[#0a0a0b]/55">
              DURATION
            </dt>
            <dd className="mt-2 font-display text-lg sm:text-xl font-semibold text-[#0a0a0b]">
              {project.duration}
            </dd>
          </div>
        </dl>
      </section>

      {/* 3. THE CHALLENGE (Page 2 Block 3: Title + Animated Lime Bar + Editorial Copy) */}
      <section className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <h2 className="font-display text-4xl sm:text-5xl font-bold uppercase tracking-[-0.035em] text-[#0a0a0b]">
              THE CHALLENGE
            </h2>
            <motion.div
              aria-hidden="true"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
              className="mt-4 h-3 w-44 origin-left bg-[#9fc93d]"
            />
          </div>

          <div className="lg:col-span-7">
            <BlockReveal blockColor="#0a0a0b" stagger={0.12}>
              <p className="text-lg sm:text-xl lg:text-2xl leading-relaxed text-[#0a0a0b]/85">
                {project.challenge}
              </p>
            </BlockReveal>
          </div>
        </div>
      </section>

      {/* 4. OUR APPROACH (Page 2 Block 4: Full-Bleed Obsidian Band + #fdb951 Gold Title + Strip Reveal) */}
      <section className="bg-[#0a0a0b] py-20 sm:py-28 text-white">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-white/50">
                STRATEGIC EXECUTION
              </p>
              <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold uppercase tracking-[-0.035em] text-[#fdb951]">
                OUR APPROACH
              </h2>
            </div>

            <div className="lg:col-span-7">
              <BlockReveal blockColor="#fdb951" stagger={0.12}>
                <p className="text-lg sm:text-xl lg:text-2xl leading-relaxed text-white/85">
                  {project.approach}
                </p>
              </BlockReveal>
            </div>
          </div>

          {/* Signature Vertical Strip Reveal Visual Showcase */}
          <div className="mt-14 overflow-hidden border border-white/15">
            <VerticalStripReveal
              src={project.gallery[0]?.src ?? project.heroImage}
              alt={project.gallery[0]?.alt ?? project.heroAlt}
              className="aspect-[16/8] w-full"
            />
          </div>
        </div>
      </section>

      {/* 5. 3-Image Gallery (Page 2 Block 5: 3-Up Architectural Grid + Interactive Carousel) */}
      <section className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#0a0a0b]/55">
              CAMPAIGN FRAMES
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#0a0a0b]">
              Visual System In The Wild
            </h2>
          </div>

          <div className="flex items-center gap-3 md:hidden font-mono text-xs uppercase tracking-[0.18em]">
            <button
              type="button"
              onClick={handlePrevSlide}
              disabled={galleryIndex === 0}
              aria-label="Previous frame"
              className="inline-flex h-10 w-10 items-center justify-center border border-[#0a0a0b]/25 transition-opacity disabled:opacity-30 cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNextSlide}
              disabled={galleryIndex === project.gallery.length - 1}
              aria-label="Next frame"
              className="inline-flex h-10 w-10 items-center justify-center border border-[#0a0a0b]/25 transition-opacity disabled:opacity-30 cursor-pointer"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Desktop 3-Column Grid */}
        <div className="hidden md:grid md:grid-cols-3 md:gap-6 lg:gap-8">
          {project.gallery.map((frame) => (
            <figure
              key={frame.caption}
              className="group overflow-hidden scroll-entry-rise"
            >
              <div className="overflow-hidden bg-[#0a0a0b]">
                <img
                  src={frame.src}
                  alt={frame.alt}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-105"
                />
              </div>
              <figcaption className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#0a0a0b]/65">
                {frame.caption}
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Mobile Swipe Track */}
        <div className="md:hidden overflow-hidden touch-pan-y" {...swipeHandlers}>
          <div
            className="flex transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]"
            style={{ transform: `translateX(-${galleryIndex * 100}%)` }}
          >
            {project.gallery.map((frame) => (
              <figure key={frame.caption} className="w-full shrink-0 pr-1">
                <div className="overflow-hidden bg-[#0a0a0b]">
                  <img
                    src={frame.src}
                    alt={frame.alt}
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
                <figcaption className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#0a0a0b]/65">
                  {frame.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 6. RESULTS (Page 2 Block 6: Bold 2.5x Pink / 31% Lime / 4x Cyan Animated Counters) */}
      <section className="border-t border-[#0a0a0b]/15 bg-[#fafaf8] py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <BlockReveal blockColor="#0a0a0b" stagger={0.14}>
            <h2 className="font-display text-5xl sm:text-6xl font-bold uppercase tracking-[-0.04em] text-[#0a0a0b]">
              RESULTS
            </h2>
          </BlockReveal>

          <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-3 lg:gap-12">
            {project.results.map((metric) => (
              <div
                key={metric.label}
                className="border-t-2 border-[#0a0a0b]/12 pt-7"
              >
                <CountUpMetric
                  value={metric.value}
                  prefix={metric.prefix}
                  suffix={metric.suffix}
                  decimals={metric.decimals}
                  color={metric.color}
                />
                <h3 className="mt-4 font-display text-xl font-bold tracking-[-0.02em] text-[#0a0a0b]">
                  {metric.label}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#0a0a0b]/75">
                  {metric.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Next Case Study Wipe Banner */}
      <section className="border-t border-[#0a0a0b]/18">
        <Link
          href={`/work/${nextProject.slug}`}
          onMouseEnter={triggerNext}
          onFocus={triggerNext}
          className="group relative block overflow-hidden bg-[#fafaf8]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 origin-left scale-x-0 bg-[#0a0a0b] transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-x-100"
          />
          <div className="relative z-10 mx-auto flex max-w-[1440px] flex-col gap-4 px-5 py-16 transition-colors duration-500 group-hover:text-white sm:flex-row sm:items-end sm:justify-between sm:px-8 lg:px-12 lg:py-20">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] opacity-60">
                NEXT CASE STUDY · {nextProject.index}
              </p>
              <p className="mt-2 font-display text-4xl sm:text-6xl font-bold uppercase tracking-[-0.04em] transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-x-3">
                {nextTitle}
              </p>
            </div>
            <span className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-[#0a0a0b] group-hover:text-[#9fc93d]">
              <span>READ CASE STUDY</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </div>
        </Link>
      </section>
    </article>
  );
}
