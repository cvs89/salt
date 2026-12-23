"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Expand, X } from "lucide-react";
import { CaseStudy } from "@/data/saltData";
import { useSwipeStep } from "@/hooks/useSwipeStep";
import { CountUpMetric } from "@/components/motion/CountUpMetric";
import { AnimatedButton } from "@/components/motion/AnimatedButton";
import { useBriefMix } from "@/components/context/BriefMixContext";

interface CaseStudyClientProps {
  project: CaseStudy;
  nextProject: CaseStudy;
}

export function CaseStudyClient({ project, nextProject }: CaseStudyClientProps) {
  const lightboxRef = useRef<HTMLDialogElement>(null);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const { addDisciplineAndScroll } = useBriefMix();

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
    <article className="bg-[#f8f7f4] pt-28 sm:pt-32 lg:pt-36 text-[#11100f]">
      {/* 1. Opening Overview */}
      <section className="mx-auto max-w-[1440px] px-5 pb-16 sm:px-8 lg:px-14 lg:pb-24">
        <div className="mb-8 flex items-center justify-between">
          <Link
            href="/work"
            className="text-xs font-bold uppercase tracking-[0.2em] text-[#11100f] transition-colors hover:text-[#c40b63]"
          >
            ← ALL WORK
          </Link>
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#5a554e]">
            CASE STUDY {project.index} / {project.year}
          </span>
        </div>

        <div className="stitch-rule mb-12" aria-hidden="true" />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#5a554e]">
              <span
                aria-hidden="true"
                style={{ backgroundColor: project.accentColor }}
                className="h-2 w-2"
              />
              {project.vertical} · {project.category}
            </span>

            <h1 className="mt-4 font-display text-[clamp(2.6rem,7vw,5rem)] font-bold uppercase leading-[0.94] tracking-[-0.015em] break-words text-[#11100f]">
              {project.title}
            </h1>

            <p className="mt-7 text-base sm:text-lg leading-relaxed text-[#11100f]/80">
              {project.summary}
            </p>
            <p className="mt-5 text-xs font-bold uppercase tracking-[0.18em] text-[#5a554e]">
              CLIENT — {project.client}
            </p>
          </div>

          <div className="lg:col-span-7 overflow-hidden bg-[#11100f]">
            <img
              src={project.heroImage}
              alt={project.heroAlt}
              className="aspect-[16/11] w-full object-cover"
            />
          </div>
        </div>

        {/* 2. Metadata Ledger */}
        <dl className="mt-14 grid grid-cols-1 divide-y divide-[#11100f]/14 border-y border-[#11100f]/14 sm:grid-cols-3 sm:divide-y-0 sm:divide-x lg:mt-20">
          <div className="py-6 sm:pr-6">
            <dt className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#5a554e]">
              INDUSTRY
            </dt>
            <dd className="mt-2 text-lg sm:text-xl font-bold text-[#11100f]">
              {project.industry}
            </dd>
          </div>
          <div className="py-6 sm:px-6">
            <dt className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#5a554e]">
              SCOPE
            </dt>
            <dd className="mt-2 text-lg sm:text-xl font-bold text-[#11100f]">
              {project.scope}
            </dd>
          </div>
          <div className="py-6 sm:pl-6">
            <dt className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#5a554e]">
              DURATION
            </dt>
            <dd className="mt-2 text-lg sm:text-xl font-bold text-[#11100f]">
              {project.duration}
            </dd>
          </div>
        </dl>
      </section>

      {/* 3. THE CHALLENGE */}
      <section className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-14 lg:py-24">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#c40b63]">
              01 / THE UNSALTED TRUTH
            </p>
            <h2 className="mt-2 font-display text-4xl sm:text-5xl font-bold uppercase tracking-[-0.015em] text-[#11100f]">
              THE CHALLENGE
            </h2>
            <div
              aria-hidden="true"
              style={{ backgroundColor: project.accentColor }}
              className="mt-4 h-1.5 w-32"
            />
          </div>

          <div className="lg:col-span-7">
            <p className="text-lg sm:text-xl lg:text-2xl leading-relaxed text-[#11100f]/85">
              {project.challenge}
            </p>
          </div>
        </div>
      </section>

      {/* 4. OUR APPROACH */}
      <section className="bg-[#11100f] py-20 sm:py-28 text-[#f8f7f4]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#34c4f4]">
                02 / WHAT WE DID
              </p>
              <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold uppercase tracking-[-0.015em] text-[#fcb040]">
                OUR APPROACH
              </h2>
            </div>

            <div className="lg:col-span-7">
              <p className="text-lg sm:text-xl lg:text-2xl leading-relaxed text-[#f8f7f4]/85">
                {project.approach}
              </p>
            </div>
          </div>

          <div className="mt-14 overflow-hidden border border-[#f8f7f4]/15">
            <img
              src={project.gallery[0]?.src ?? project.heroImage}
              alt={project.gallery[0]?.alt ?? project.heroAlt}
              className="aspect-[16/8] w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 5. CAMPAIGN FRAMES */}
      <section className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-14 lg:py-28">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#5a554e]">
              03 / CAMPAIGN FRAMES
            </p>
            <h2 className="mt-2 font-display text-4xl sm:text-5xl font-bold uppercase tracking-[-0.015em] text-[#11100f]">
              Visual System <span className="text-[#c40b63]">In The Wild</span>
            </h2>
          </div>

          <div className="flex items-center gap-2 md:hidden text-xs font-bold uppercase tracking-[0.18em]">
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

        {/* Desktop 3-Column Plates */}
        <div className="hidden md:grid md:grid-cols-3 md:gap-6 lg:gap-8">
          {project.gallery.map((frame, idx) => (
            <figure key={frame.caption} className="group overflow-hidden">
              <button
                type="button"
                onClick={() => setLightboxIdx(idx)}
                aria-label={`Inspect frame ${idx + 1}: ${frame.caption}`}
                className="relative block w-full overflow-hidden bg-[#11100f] cursor-pointer text-left"
              >
                <img
                  src={frame.src}
                  alt={frame.alt}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                />
                <span
                  aria-hidden="true"
                  className="absolute right-3 bottom-3 inline-flex h-8 w-8 items-center justify-center bg-[#f8f7f4] text-[#11100f] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                >
                  <Expand className="h-3.5 w-3.5" />
                </span>
              </button>
              <figcaption className="mt-3 text-[11px] font-bold uppercase tracking-[0.14em] text-[#5a554e]">
                {frame.caption}
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Mobile Swipe Track */}
        <div
          className="md:hidden overflow-hidden touch-pan-y"
          {...swipeHandlers}
        >
          <div
            className="flex transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]"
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
                    className="absolute right-3 bottom-3 inline-flex h-8 w-8 items-center justify-center bg-[#f8f7f4] text-[#11100f]"
                  >
                    <Expand className="h-3.5 w-3.5" />
                  </span>
                </button>
                <figcaption className="mt-3 text-[11px] font-bold uppercase tracking-[0.14em] text-[#5a554e]">
                  {frame.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 6. RESULTS */}
      <section className="border-t border-[#11100f]/14 bg-[#efede8] py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#c40b63]">
                AFTER A TOUCH OF SALT
              </p>
              <h2 className="mt-2 font-display text-5xl sm:text-6xl font-bold uppercase tracking-[-0.015em] text-[#11100f]">
                RESULTS
              </h2>
              <p className="mt-4 text-xl sm:text-2xl font-bold text-[#11100f]/80">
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
              className="shrink-0 border border-[#11100f] bg-[#11100f] text-[#f8f7f4] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.18em]"
              hoverClassName="bg-[#ec1078] text-[#f8f7f4]"
            />
          </div>

          <div className="mt-14 grid grid-cols-1 divide-y divide-[#11100f]/14 border-y border-[#11100f]/14 md:grid-cols-3 md:divide-y-0 md:divide-x">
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
                <h3 className="mt-4 text-lg font-bold tracking-[-0.01em] text-[#11100f]">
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

      {/* 7. Next Case Study Banner */}
      <section className="border-t border-[#11100f]/14 bg-[#f8f7f4]">
        <Link
          href={`/work/${nextProject.slug}`}
          className="group relative block overflow-hidden"
        >
          <div
            aria-hidden="true"
            style={{ backgroundColor: nextProject.accentColor }}
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
          <div
            className={`relative z-10 mx-auto flex max-w-[1440px] flex-col gap-4 px-5 py-16 transition-colors duration-300 sm:flex-row sm:items-end sm:justify-between sm:px-8 lg:px-14 lg:py-20 ${
              darkHoverOnNext
                ? "text-[#11100f]"
                : "text-[#11100f] group-hover:text-[#f8f7f4]"
            }`}
          >
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] opacity-65">
                NEXT CASE STUDY · {nextProject.index}
              </p>
              <p className="mt-2 font-display text-[clamp(2.25rem,7vw,4.5rem)] font-bold uppercase tracking-[-0.015em] break-words">
                {nextProject.title}
              </p>
            </div>
            <span className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em]">
              <span>VIEW CASE STUDY</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </div>
        </Link>
      </section>

      {/* Lightbox <dialog> */}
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
          <div className="border border-[#f8f7f4]/20 bg-[#11100f] p-4 sm:p-6 text-[#f8f7f4]">
            <div className="mb-4 flex items-center justify-between gap-4">
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#c0b498]">
                {activeLightbox.caption}
              </span>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close lightbox"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-[#f8f7f4]/25 text-[#f8f7f4] hover:bg-[#ec1078] hover:border-[#ec1078] cursor-pointer"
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
                className="inline-flex min-h-[36px] items-center gap-2 border border-[#f8f7f4]/25 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#f8f7f4] hover:border-[#ec1078] cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Previous</span>
              </button>
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#c0b498]">
                0{lightboxIdx + 1} / 0{project.gallery.length}
              </span>
              <button
                type="button"
                onClick={() =>
                  setLightboxIdx((lightboxIdx + 1) % project.gallery.length)
                }
                className="inline-flex min-h-[36px] items-center gap-2 border border-[#f8f7f4]/25 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#f8f7f4] hover:border-[#ec1078] cursor-pointer"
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
