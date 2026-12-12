"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowLeft, ArrowRight, Expand, X } from "lucide-react";
import { CaseStudy } from "@/data/saltData";
import { useScramble } from "@/hooks/useScramble";
import { useSwipeStep } from "@/hooks/useSwipeStep";
import { BlockReveal } from "@/components/motion/BlockReveal";
import { VerticalStripReveal } from "@/components/motion/VerticalStripReveal";
import { CountUpMetric } from "@/components/motion/CountUpMetric";
import { ScrambleLink } from "@/components/motion/ScrambleLink";
import { AnimatedButton } from "@/components/motion/AnimatedButton";
import { useBriefMix } from "@/components/context/BriefMixContext";

interface CaseStudyClientProps {
  project: CaseStudy;
  nextProject: CaseStudy;
}

export function CaseStudyClient({ project, nextProject }: CaseStudyClientProps) {
  const heroMediaRef = useRef<HTMLDivElement>(null);
  const lightboxRef = useRef<HTMLDialogElement>(null);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const { addDisciplineAndScroll } = useBriefMix();
  const { display: nextTitle, trigger: triggerNext } = useScramble(
    nextProject.title
  );

  const { scrollYProgress } = useScroll({
    target: heroMediaRef,
    offset: ["start end", "end start"],
  });
  const heroImageY = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);

  const handleNextSlide = () =>
    setGalleryIndex((prev) => Math.min(project.gallery.length - 1, prev + 1));
  const handlePrevSlide = () =>
    setGalleryIndex((prev) => Math.max(0, prev - 1));

  const swipeHandlers = useSwipeStep({
    onNext: handleNextSlide,
    onPrev: handlePrevSlide,
  });

  useEffect(() => {
    const dialog = lightboxRef.current;
    if (!dialog) return;

    if (lightboxIdx !== null) {
      if (!dialog.open) dialog.showModal();
      document.body.style.overflow = "hidden";
    } else {
      if (dialog.open) dialog.close();
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [lightboxIdx]);

  const activeLightbox =
    lightboxIdx !== null ? project.gallery[lightboxIdx] : null;
  const darkHoverOnNext = nextProject.accentColor !== "#ec1078";

  return (
    <article className="bg-[#f7f4ed] pt-28 sm:pt-32 lg:pt-36 text-[#11100f] paper-texture">
      {/* 1. Unboxed Editorial Monograph Opening */}
      <section className="mx-auto max-w-[1440px] px-5 pb-16 sm:px-8 lg:px-14 lg:pb-24">
        <div className="mb-8 flex items-center justify-between">
          <ScrambleLink
            href="/work"
            label="← ALL WORK"
            className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#11100f]"
          />
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#5a554e]">
            CASE MONOGRAPH {project.index} / {project.year}
          </span>
        </div>

        <div className="stitch-rule mb-12" aria-hidden="true" />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[#5a554e]">
              <span
                aria-hidden="true"
                style={{ backgroundColor: project.accentColor }}
                className="h-2 w-2"
              />
              {project.vertical} · {project.category}
            </span>

            <BlockReveal
              animateOnScroll={false}
              blockColor={project.accentColor}
              stagger={0.14}
              className="mt-4"
            >
              <h1 className="font-display text-[clamp(2.25rem,8vw,4.5rem)] font-bold uppercase leading-[0.94] tracking-[-0.04em] break-words text-[#11100f]">
                {project.title}
              </h1>
            </BlockReveal>

            <p className="mt-7 text-base sm:text-lg leading-relaxed text-[#11100f]/80">
              {project.summary}
            </p>
            <p className="mt-5 font-mono text-xs uppercase tracking-[0.2em] text-[#5a554e]">
              CLIENT — {project.client}
            </p>
          </div>

          <div
            ref={heroMediaRef}
            className="lg:col-span-7 overflow-hidden bg-[#11100f]"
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

        {/* 2. Bare Hairline Metadata Ledger (INDUSTRY / SCOPE / DURATION) */}
        <dl className="mt-14 grid grid-cols-1 divide-y divide-[#11100f]/15 border-y border-[#11100f]/18 sm:grid-cols-3 sm:divide-y-0 sm:divide-x lg:mt-20">
          <div className="py-6 sm:pr-6">
            <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-[#5a554e]">
              INDUSTRY
            </dt>
            <dd className="mt-2 font-display text-lg sm:text-xl font-semibold text-[#11100f]">
              {project.industry}
            </dd>
          </div>
          <div className="py-6 sm:px-6">
            <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-[#5a554e]">
              SCOPE
            </dt>
            <dd className="mt-2 font-display text-lg sm:text-xl font-semibold text-[#11100f]">
              {project.scope}
            </dd>
          </div>
          <div className="py-6 sm:pl-6">
            <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-[#5a554e]">
              DURATION
            </dt>
            <dd className="mt-2 font-display text-lg sm:text-xl font-semibold text-[#11100f]">
              {project.duration}
            </dd>
          </div>
        </dl>
      </section>

      {/* 3. THE CHALLENGE — 01 / THE UNSALTED TRUTH */}
      <section className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-14 lg:py-24">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#c40b63]">
              01 / THE UNSALTED TRUTH
            </p>
            <h2 className="mt-2 font-display text-4xl sm:text-5xl font-bold uppercase tracking-[-0.035em] text-[#11100f]">
              THE CHALLENGE
            </h2>
            <motion.div
              aria-hidden="true"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
              style={{ backgroundColor: project.accentColor }}
              className="mt-4 h-2 w-40 origin-left"
            />
          </div>

          <div className="lg:col-span-7">
            <BlockReveal blockColor="#11100f" stagger={0.12}>
              <p className="text-lg sm:text-xl lg:text-2xl leading-relaxed text-[#11100f]/85">
                {project.challenge}
              </p>
            </BlockReveal>
          </div>
        </div>
      </section>

      {/* 4. OUR APPROACH — 02 / WHAT WE DID (Full-Bleed Carbon Ink Sheet + Strip Reveal) */}
      <section className="bg-[#11100f] py-20 sm:py-28 text-[#f7f4ed]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#34c4f4]">
                02 / WHAT WE DID
              </p>
              <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold uppercase tracking-[-0.035em] text-[#fcb040]">
                OUR APPROACH
              </h2>
            </div>

            <div className="lg:col-span-7">
              <BlockReveal blockColor="#fcb040" stagger={0.12}>
                <p className="text-lg sm:text-xl lg:text-2xl leading-relaxed text-[#f7f4ed]/85">
                  {project.approach}
                </p>
              </BlockReveal>
            </div>
          </div>

          {/* Unframed Full-Edge VerticalStripReveal */}
          <div className="mt-14 overflow-hidden border border-[#f7f4ed]/15">
            <VerticalStripReveal
              src={project.gallery[0]?.src ?? project.heroImage}
              alt={project.gallery[0]?.alt ?? project.heroAlt}
              className="aspect-[16/8] w-full"
            />
          </div>
        </div>
      </section>

      {/* 5. CAMPAIGN FRAMES — Unframed 3-Up Filmstrip + Sharp Fullscreen Lightbox */}
      <section className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-14 lg:py-28">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#5a554e]">
              03 / CAMPAIGN FRAMES
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#11100f]">
              Visual System{" "}
              <span className="font-serif italic font-normal text-[#c40b63]">
                In The Wild
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-2 md:hidden font-mono text-xs uppercase tracking-[0.18em]">
            <button
              type="button"
              onClick={handlePrevSlide}
              disabled={galleryIndex === 0}
              aria-label="Previous frame"
              className="inline-flex h-10 w-10 items-center justify-center border border-[#11100f]/25 transition-opacity disabled:opacity-30 cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNextSlide}
              disabled={galleryIndex === project.gallery.length - 1}
              aria-label="Next frame"
              className="inline-flex h-10 w-10 items-center justify-center border border-[#11100f]/25 transition-opacity disabled:opacity-30 cursor-pointer"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Desktop 3-Column Sharp Plates */}
        <div className="hidden md:grid md:grid-cols-3 md:gap-6 lg:gap-8">
          {project.gallery.map((frame, idx) => (
            <figure
              key={frame.caption}
              className="group overflow-hidden scroll-entry-rise"
            >
              <button
                type="button"
                onClick={() => setLightboxIdx(idx)}
                aria-label={`Inspect frame ${idx + 1}: ${frame.caption}`}
                className="relative block w-full overflow-hidden bg-[#11100f] cursor-pointer text-left"
              >
                <img
                  src={frame.src}
                  alt={frame.alt}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-105"
                />
                <span
                  aria-hidden="true"
                  className="absolute right-3 bottom-3 inline-flex h-8 w-8 items-center justify-center bg-[#f7f4ed] text-[#11100f] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                >
                  <Expand className="h-3.5 w-3.5" />
                </span>
              </button>
              <figcaption className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#5a554e]">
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
            {project.gallery.map((frame, idx) => (
              <figure key={frame.caption} className="w-full shrink-0 pr-1">
                <button
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  aria-label={`Inspect frame ${idx + 1}: ${frame.caption}`}
                  className="relative block w-full overflow-hidden bg-[#11100f] cursor-pointer text-left"
                >
                  <img
                    src={frame.src}
                    alt={frame.alt}
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute right-3 bottom-3 inline-flex h-8 w-8 items-center justify-center bg-[#f7f4ed] text-[#11100f]"
                  >
                    <Expand className="h-3.5 w-3.5" />
                  </span>
                </button>
                <figcaption className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#5a554e]">
                  {frame.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 6. RESULTS — AFTER A TOUCH OF SALT (Hairline Print Ledger on Warm Stone) */}
      <section className="border-t border-[#11100f]/15 bg-[#ede7db] py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#c40b63]">
                AFTER A TOUCH OF SALT
              </p>
              <BlockReveal blockColor="#11100f" stagger={0.14} className="mt-2">
                <h2 className="font-display text-5xl sm:text-6xl font-bold uppercase tracking-[-0.04em] text-[#11100f]">
                  RESULTS
                </h2>
              </BlockReveal>
              <p className="mt-4 font-serif italic text-xl sm:text-2xl text-[#11100f]/80">
                {project.touchOfSalt}
              </p>
            </div>

            <AnimatedButton
              label="BUILD SOMETHING LIKE THIS"
              onClick={() =>
                addDisciplineAndScroll(
                  project.vertical,
                  `Inspired by ${project.title} (${project.scope}) — let's discuss a campaign.`
                )
              }
              className="shrink-0 border border-[#11100f] bg-[#11100f] text-[#f7f4ed] px-7 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.2em]"
              hoverClassName="bg-[#ec1078] text-[#f7f4ed]"
            />
          </div>

          <div className="mt-14 grid grid-cols-1 divide-y divide-[#11100f]/18 border-y border-[#11100f]/18 md:grid-cols-3 md:divide-y-0 md:divide-x">
            {project.results.map((metric) => (
              <div
                key={metric.label}
                className="py-8 md:px-8 md:first:pl-0 md:last:pr-0"
              >
                <CountUpMetric
                  value={metric.value}
                  prefix={metric.prefix}
                  suffix={metric.suffix}
                  decimals={metric.decimals}
                  color={metric.color === "#c0b498" ? "#11100f" : metric.color}
                />
                <h3 className="mt-4 font-display text-xl font-bold tracking-[-0.02em] text-[#11100f]">
                  {metric.label}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#5a554e]">
                  {metric.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Next Case Study Full-Width Wipe Banner */}
      <section className="border-t border-[#11100f]/18 bg-[#f7f4ed]">
        <Link
          href={`/work/${nextProject.slug}`}
          onMouseEnter={triggerNext}
          onFocus={triggerNext}
          className="group relative block overflow-hidden"
        >
          <div
            aria-hidden="true"
            style={{ backgroundColor: nextProject.accentColor }}
            className="pointer-events-none absolute inset-0 origin-left scale-x-0 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-x-100"
          />
          <div
            className={`relative z-10 mx-auto flex max-w-[1440px] flex-col gap-4 px-5 py-16 transition-colors duration-500 sm:flex-row sm:items-end sm:justify-between sm:px-8 lg:px-14 lg:py-22 ${
              darkHoverOnNext
                ? "text-[#11100f]"
                : "text-[#11100f] group-hover:text-[#f7f4ed]"
            }`}
          >
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] opacity-65">
                NEXT CASE STUDY · {nextProject.index}
              </p>
              <p className="mt-2 font-display text-[clamp(2rem,8vw,4.25rem)] font-bold uppercase tracking-[-0.04em] break-words transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-x-3">
                {nextTitle}
              </p>
            </div>
            <span className="inline-flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.2em]">
              <span>READ MONOGRAPH</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </div>
        </Link>
      </section>

      {/* Sharp-Corner Archival Lightbox <dialog> */}
      <dialog
        ref={lightboxRef}
        aria-label={activeLightbox?.caption ?? "Campaign frame lightbox"}
        onCancel={(e) => {
          e.preventDefault();
          setLightboxIdx(null);
        }}
        onClick={(e) => {
          if (e.target === lightboxRef.current) {
            setLightboxIdx(null);
          }
        }}
        className="editorial-dialog w-full"
      >
        {activeLightbox && lightboxIdx !== null && (
          <div className="border border-[#f7f4ed]/20 bg-[#11100f] p-4 sm:p-6 text-[#f7f4ed]">
            <div className="mb-4 flex items-center justify-between gap-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#c0b498]">
                {activeLightbox.caption}
              </span>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close lightbox"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-[#f7f4ed]/25 text-[#f7f4ed] hover:bg-[#ec1078] hover:border-[#ec1078] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="overflow-hidden bg-[#000000]">
              <img
                src={activeLightbox.src}
                alt={activeLightbox.alt}
                className="max-h-[68dvh] w-full object-contain"
              />
            </div>

            <div className="mt-4 flex items-center justify-between">
              <button
                type="button"
                onClick={() =>
                  setLightboxIdx(
                    (lightboxIdx - 1 + project.gallery.length) %
                      project.gallery.length
                  )
                }
                className="inline-flex min-h-[36px] items-center gap-2 border border-[#f7f4ed]/25 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#f7f4ed] hover:border-[#ec1078] cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Previous</span>
              </button>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#c0b498]">
                0{lightboxIdx + 1} / 0{project.gallery.length}
              </span>
              <button
                type="button"
                onClick={() =>
                  setLightboxIdx((lightboxIdx + 1) % project.gallery.length)
                }
                className="inline-flex min-h-[36px] items-center gap-2 border border-[#f7f4ed]/25 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#f7f4ed] hover:border-[#ec1078] cursor-pointer"
              >
                <span>Next</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </article>
  );
}
