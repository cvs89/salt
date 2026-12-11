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
  const heroStageRef = useRef<HTMLDivElement>(null);
  const lightboxRef = useRef<HTMLDialogElement>(null);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const { addDisciplineAndScroll } = useBriefMix();
  const { display: nextTitle, trigger: triggerNext } = useScramble(
    nextProject.title
  );

  const { scrollYProgress } = useScroll({
    target: heroStageRef,
    offset: ["start start", "end start"],
  });
  const heroBgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const heroBgScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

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
    <article className="bg-[#0b0a0a] text-[#f7f4ee]">
      {/* 1. Full-Bleed Cinema Cover Hero */}
      <section
        ref={heroStageRef}
        className="relative min-h-[86svh] overflow-hidden pt-28 pb-14 sm:pt-32 lg:pt-36 lg:pb-20 flex flex-col justify-between"
      >
        {/* Parallax Backdrop Image */}
        <motion.div
          aria-hidden="true"
          style={{ y: heroBgY, scale: heroBgScale }}
          className="pointer-events-none absolute inset-0 will-change-transform"
        >
          <img
            src={project.heroImage}
            alt=""
            className="h-full w-full object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b0a0a] via-[#0b0a0a]/65 to-[#0b0a0a]/80" />
        </motion.div>

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <ScrambleLink
            href="/work"
            label="← ALL WORK"
            className="inline-flex items-center gap-2 rounded-full border border-[#f7f4ee]/20 bg-[#0b0a0a]/60 px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#f7f4ee] backdrop-blur-md no-underline hover:border-[#ec1078] hover:text-[#ec1078]"
          />
        </div>

        <div className="relative z-10 mx-auto mt-16 w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-4xl">
            <span className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.26em] text-[#c0b498]">
              <span
                aria-hidden="true"
                style={{ backgroundColor: project.accentColor }}
                className="h-2 w-2 rounded-full"
              />
              CASE STUDY {project.index} / {project.year} · {project.category}
            </span>

            <BlockReveal
              animateOnScroll={false}
              blockColor={project.accentColor}
              stagger={0.14}
              className="mt-4"
            >
              <h1 className="font-display text-[clamp(2.15rem,9.5vw,5.5rem)] font-extrabold uppercase leading-[0.94] tracking-[-0.045em] break-words text-[#f7f4ee]">
                {project.title}
              </h1>
            </BlockReveal>

            <p className="mt-6 max-w-2xl text-lg sm:text-xl leading-relaxed text-[#f7f4ee]/82">
              {project.summary}
            </p>
            <p className="mt-4 font-mono text-xs uppercase tracking-[0.2em] text-[#c0b498]">
              CLIENT — {project.client}
            </p>
          </div>

          {/* 2. Floating Glass Metadata Ribbon (INDUSTRY / SCOPE / DURATION) */}
          <dl className="mt-14 grid grid-cols-1 gap-6 rounded-[1.75rem] border border-[#f7f4ee]/14 bg-[#131211]/85 p-6 backdrop-blur-md sm:grid-cols-3 sm:p-8">
            <div>
              <dt
                style={{ color: project.accentColor }}
                className="font-mono text-[10px] font-semibold uppercase tracking-[0.24em]"
              >
                INDUSTRY
              </dt>
              <dd className="mt-2 font-display text-lg sm:text-xl font-bold text-[#f7f4ee]">
                {project.industry}
              </dd>
            </div>
            <div>
              <dt
                style={{ color: project.accentColor }}
                className="font-mono text-[10px] font-semibold uppercase tracking-[0.24em]"
              >
                SCOPE
              </dt>
              <dd className="mt-2 font-display text-lg sm:text-xl font-bold text-[#f7f4ee]">
                {project.scope}
              </dd>
            </div>
            <div>
              <dt
                style={{ color: project.accentColor }}
                className="font-mono text-[10px] font-semibold uppercase tracking-[0.24em]"
              >
                DURATION
              </dt>
              <dd className="mt-2 font-display text-lg sm:text-xl font-bold text-[#f7f4ee]">
                {project.duration}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* 3. THE CHALLENGE — Warm Mineral Stone Chapter */}
      <section className="bg-[#f4f0e8] py-20 sm:py-28 lg:py-32 text-[#0b0a0a]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#c40b63]">
                01 / THE UNSALTED TRUTH
              </p>
              <h2 className="mt-3 font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-[-0.04em] text-[#0b0a0a]">
                THE CHALLENGE
              </h2>
              <motion.div
                aria-hidden="true"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
                style={{ backgroundColor: project.accentColor }}
                className="mt-5 h-1.5 w-36 origin-left"
              />
            </div>

            <div className="lg:col-span-7">
              <BlockReveal blockColor="#0b0a0a" stagger={0.12}>
                <p className="text-xl sm:text-2xl lg:text-[1.65rem] leading-[1.5] text-[#0b0a0a]/85">
                  {project.challenge}
                </p>
              </BlockReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 4. OUR APPROACH — Deep Obsidian Chapter + VerticalStripReveal Cinema Stage */}
      <section className="bg-[#0b0a0a] py-24 sm:py-32 text-[#f7f4ee]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#34c4f4]">
                02 / WHAT WE DID
              </p>
              <h2 className="mt-3 font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-[-0.04em] text-[#fcb040]">
                OUR APPROACH
              </h2>
            </div>

            <div className="lg:col-span-7">
              <BlockReveal blockColor="#fcb040" stagger={0.12}>
                <p className="text-xl sm:text-2xl lg:text-[1.65rem] leading-[1.5] text-[#f7f4ee]/85">
                  {project.approach}
                </p>
              </BlockReveal>
            </div>
          </div>

          <div className="mt-16 overflow-hidden rounded-[2rem] border border-[#f7f4ee]/14 bg-[#131211] p-3">
            <div className="overflow-hidden rounded-[1.4rem]">
              <VerticalStripReveal
                src={project.gallery[0]?.src ?? project.heroImage}
                alt={project.gallery[0]?.alt ?? project.heroAlt}
                className="aspect-[16/8] w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. CAMPAIGN FRAMES — Warm Mineral Stone + Interactive Fullscreen Lightbox */}
      <section className="bg-[#f4f0e8] py-20 sm:py-28 lg:py-32 text-[#0b0a0a]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="mb-12 flex items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#c40b63]">
                CAMPAIGN FRAMES
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.035em] text-[#0b0a0a]">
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
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0b0a0a]/25 transition-opacity disabled:opacity-30 cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleNextSlide}
                disabled={galleryIndex === project.gallery.length - 1}
                aria-label="Next frame"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0b0a0a]/25 transition-opacity disabled:opacity-30 cursor-pointer"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Desktop 3-Up Interactive Lightbox Cards */}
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
                  className="relative block w-full overflow-hidden rounded-[1.5rem] bg-[#0b0a0a] cursor-pointer text-left"
                >
                  <img
                    src={frame.src}
                    alt={frame.alt}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-105"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute right-3.5 bottom-3.5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#0b0a0a]/80 text-[#f7f4ee] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  >
                    <Expand className="h-4 w-4" />
                  </span>
                </button>
                <figcaption className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#0b0a0a]/70">
                  {frame.caption}
                </figcaption>
              </figure>
            ))}
          </div>

          {/* Mobile Swipe Track (tappable to open fullscreen lightbox) */}
          <div
            className="md:hidden overflow-hidden touch-pan-y"
            {...swipeHandlers}
          >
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
                    className="relative block w-full overflow-hidden rounded-[1.5rem] bg-[#0b0a0a] cursor-pointer text-left"
                  >
                    <img
                      src={frame.src}
                      alt={frame.alt}
                      className="aspect-[4/3] w-full object-cover"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute right-3 bottom-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#0b0a0a]/80 text-[#f7f4ee]"
                    >
                      <Expand className="h-3.5 w-3.5" />
                    </span>
                  </button>
                  <figcaption className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#0b0a0a]/70">
                    {frame.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. RESULTS — Dark Luxury KPI Architecture in Official Logo Colors */}
      <section className="border-t border-[#f7f4ee]/10 bg-[#131211] py-24 sm:py-32 text-[#f7f4ee]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#a0cc38]">
                AFTER A TOUCH OF SALT
              </p>
              <BlockReveal blockColor="#a0cc38" stagger={0.14} className="mt-3">
                <h2 className="font-display text-5xl sm:text-6xl font-extrabold uppercase tracking-[-0.045em] text-[#f7f4ee]">
                  RESULTS
                </h2>
              </BlockReveal>
              <p className="mt-4 font-serif italic text-xl sm:text-2xl text-[#c0b498]">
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
              className="shrink-0 rounded-full bg-[#ec1078] text-[#f7f4ee] px-7 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.18em]"
              hoverClassName="bg-[#f7f4ee] text-[#0b0a0a]"
            />
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
            {project.results.map((metric) => (
              <div
                key={metric.label}
                className="relative overflow-hidden rounded-[1.75rem] border border-[#f7f4ee]/12 bg-[#0b0a0a] p-7 sm:p-9"
              >
                <div
                  aria-hidden="true"
                  style={{ backgroundColor: metric.color }}
                  className="absolute inset-x-0 top-0 h-[2px] opacity-80"
                />
                <CountUpMetric
                  value={metric.value}
                  prefix={metric.prefix}
                  suffix={metric.suffix}
                  decimals={metric.decimals}
                  color={metric.color}
                />
                <h3 className="mt-5 font-display text-xl font-bold tracking-[-0.02em] text-[#f7f4ee]">
                  {metric.label}
                </h3>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#f7f4ee]/70">
                  {metric.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Next Case Study Cinema Portal */}
      <section className="border-t border-[#f7f4ee]/12 bg-[#0b0a0a]">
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
            className={`relative z-10 mx-auto flex max-w-[1440px] flex-col gap-6 px-5 py-16 transition-colors duration-500 sm:flex-row sm:items-end sm:justify-between sm:px-8 lg:px-12 lg:py-24 ${
              darkHoverOnNext
                ? "group-hover:text-[#0b0a0a]"
                : "group-hover:text-[#f7f4ee]"
            }`}
          >
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#c0b498] group-hover:text-current group-hover:opacity-80">
                NEXT CASE STUDY · {nextProject.index}
              </p>
              <p className="mt-3 font-display text-[clamp(2rem,9vw,4.5rem)] font-extrabold uppercase tracking-[-0.045em] break-words transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-x-3">
                {nextTitle}
              </p>
            </div>
            <span
              style={{ color: nextProject.accentColor }}
              className="inline-flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] group-hover:text-current"
            >
              <span>READ CASE STUDY</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </div>
        </Link>
      </section>

      {/* Native Accessible Lightbox <dialog> */}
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
        className="atelier-dialog w-full"
      >
        {activeLightbox && lightboxIdx !== null && (
          <div className="rounded-[2rem] border border-[#f7f4ee]/18 bg-[#131211] p-4 sm:p-6 text-[#f7f4ee] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.95)]">
            <div className="mb-4 flex items-center justify-between gap-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#c0b498]">
                {activeLightbox.caption}
              </span>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close lightbox"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#f7f4ee]/20 text-[#f7f4ee] hover:border-[#ec1078] hover:bg-[#ec1078] hover:text-[#f7f4ee] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="overflow-hidden rounded-[1.25rem] bg-[#0b0a0a]">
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
                className="inline-flex min-h-[38px] items-center gap-2 rounded-full border border-[#f7f4ee]/18 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#f7f4ee] hover:border-[#ec1078] cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Previous</span>
              </button>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#f7f4ee]/55">
                0{lightboxIdx + 1} / 0{project.gallery.length}
              </span>
              <button
                type="button"
                onClick={() =>
                  setLightboxIdx((lightboxIdx + 1) % project.gallery.length)
                }
                className="inline-flex min-h-[38px] items-center gap-2 rounded-full border border-[#f7f4ee]/18 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#f7f4ee] hover:border-[#ec1078] cursor-pointer"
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
