"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, LayoutGrid, List } from "lucide-react";
import { CASE_STUDIES, CaseStudy } from "@/data/saltData";
import { useScramble } from "@/hooks/useScramble";
import { BlockReveal } from "@/components/motion/BlockReveal";
import { AnimatedButton } from "@/components/motion/AnimatedButton";

const VERTICALS = [
  "ALL",
  ...Array.from(new Set(CASE_STUDIES.map((c) => c.vertical))),
];

function ArchiveShowcaseCard({ project }: { project: CaseStudy }) {
  const { display, trigger } = useScramble(project.title);
  const [assetIdx, setAssetIdx] = useState(0);
  const activeFrame = project.gallery[assetIdx] ?? {
    src: project.heroImage,
    alt: project.heroAlt,
    caption: project.category,
  };

  return (
    <article
      onMouseEnter={trigger}
      className="group overflow-hidden rounded-[2rem] border border-[#f7f4ee]/12 bg-[#131211] p-4 sm:p-6 transition-colors duration-400 hover:border-[#f7f4ee]/30 scroll-entry-rise"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
        {/* Visual Stage + Inline Multi-Asset Switcher */}
        <div className="lg:col-span-7">
          <Link
            href={`/work/${project.slug}`}
            className="block relative aspect-[16/10] w-full overflow-hidden rounded-[1.35rem] bg-[#1b1917]"
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={activeFrame.src}
                src={activeFrame.src}
                alt={activeFrame.alt}
                initial={{ opacity: 0.35, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.25 }}
                transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
                className="h-full w-full object-cover"
              />
            </AnimatePresence>

            <div className="absolute top-4 left-4 flex items-center gap-2 rounded-full bg-[#0b0a0a]/85 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#f7f4ee] backdrop-blur-md">
              <span
                style={{ backgroundColor: project.accentColor }}
                className="h-1.5 w-1.5 rounded-full"
              />
              <span>{project.index}</span>
              <span className="opacity-45">/</span>
              <span className="text-[#c0b498]">{project.industry}</span>
            </div>
          </Link>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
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
                              ? "#f7f4ee"
                              : "#0b0a0a",
                        }
                      : undefined
                  }
                  className={`min-h-[32px] rounded-full px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors cursor-pointer ${
                    assetIdx === idx
                      ? "font-semibold"
                      : "border border-[#f7f4ee]/16 text-[#f7f4ee]/65 hover:border-[#f7f4ee]/45 hover:text-[#f7f4ee]"
                  }`}
                >
                  Asset 0{idx + 1}
                </button>
              ))}
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#f7f4ee]/50">
              {project.year} · {project.duration}
            </span>
          </div>
        </div>

        {/* Project Editorial Spec & KPI Summary */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-6">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#c0b498]">
              {project.client} · {project.category}
            </p>

            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold leading-[1.02] tracking-[-0.04em] text-[#f7f4ee]">
              <Link
                href={`/work/${project.slug}`}
                onFocus={trigger}
                className="transition-colors hover:text-[#ec1078]"
              >
                {display}
              </Link>
            </h2>

            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#f7f4ee]/72">
              {project.summary}
            </p>

            <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-[#f7f4ee]/50">
              SCOPE: {project.scope}
            </p>

            <div className="mt-6 grid grid-cols-3 gap-3 sm:gap-4 border-t border-[#f7f4ee]/12 pt-5">
              {project.results.map((metric) => (
                <div key={metric.label}>
                  <p
                    style={{ color: metric.color }}
                    className="font-display text-xl sm:text-3xl font-extrabold tracking-[-0.03em]"
                  >
                    {metric.prefix ?? ""}
                    {metric.value.toFixed(metric.decimals ?? 0)}
                    {metric.suffix}
                  </p>
                  <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.1em] sm:tracking-[0.14em] text-[#f7f4ee]/55">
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
              className="rounded-full bg-[#f7f4ee] text-[#0b0a0a] px-7 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.18em]"
              hoverClassName="bg-[#ec1078] text-[#f7f4ee]"
            />
          </div>
        </div>
      </div>
    </article>
  );
}

function ArchiveIndexRow({
  project,
  isOpen,
  onToggle,
}: {
  project: CaseStudy;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const { display, trigger } = useScramble(project.title);
  const darkTextOnHover = project.accentColor !== "#ec1078";

  return (
    <div
      className="group relative border-b border-[#f7f4ee]/12"
      onMouseEnter={trigger}
    >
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
        aria-controls={`archive-index-${project.slug}`}
        onClick={onToggle}
        onFocus={trigger}
        className={`relative z-10 grid w-full grid-cols-12 items-center gap-4 px-4 py-6 text-left transition-colors duration-300 cursor-pointer sm:px-6 ${
          darkTextOnHover
            ? isOpen
              ? "text-[#0b0a0a]"
              : "text-[#f7f4ee] group-hover:text-[#0b0a0a]"
            : "text-[#f7f4ee]"
        }`}
      >
        <span className="col-span-2 sm:col-span-1 font-mono text-xs tracking-[0.2em] opacity-75">
          {project.index}
        </span>
        <span className="col-span-10 sm:col-span-5 font-display text-2xl sm:text-4xl font-extrabold tracking-[-0.035em] transition-transform duration-500 group-hover:translate-x-2">
          {display}
        </span>
        <span className="hidden sm:block sm:col-span-4 font-mono text-[11px] uppercase tracking-[0.18em] opacity-85">
          {project.category}
        </span>
        <span className="hidden sm:flex sm:col-span-2 items-center justify-end gap-4 font-mono text-xs uppercase tracking-[0.18em]">
          <span>{project.year}</span>
          <span className="font-bold">{isOpen ? "−" : "+"}</span>
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={`archive-index-${project.slug}`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
            className="relative z-10 overflow-hidden bg-[#131211] text-[#f7f4ee]"
          >
            <div className="flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
              <p className="max-w-2xl text-sm sm:text-base leading-relaxed text-[#f7f4ee]/80">
                {project.summary}
              </p>
              <Link
                href={`/work/${project.slug}`}
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#f7f4ee] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#0b0a0a] transition-colors hover:bg-[#ec1078] hover:text-[#f7f4ee]"
              >
                <span>OPEN CASE STUDY</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function WorkArchiveClient() {
  const [selectedVertical, setSelectedVertical] = useState("ALL");
  const [viewMode, setViewMode] = useState<"editorial" | "index">("editorial");
  const [openSlug, setOpenSlug] = useState<string | null>("adidas-vibes-pbks");

  const filtered =
    selectedVertical === "ALL"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((c) => c.vertical === selectedVertical);

  return (
    <div className="bg-[#0b0a0a] pt-32 pb-28 sm:pt-36 lg:pt-44 lg:pb-36 text-[#f7f4ee] atelier-grain">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="mb-12 grid grid-cols-1 gap-6 border-b border-[#f7f4ee]/14 pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-4 font-mono text-[11px] uppercase tracking-[0.26em] text-[#ec1078]">
            SELECTED ARCHIVE · 10 REAL OUTCOMES
          </div>
          <div className="lg:col-span-8">
            <BlockReveal
              animateOnScroll={false}
              blockColor="#ec1078"
              stagger={0.14}
            >
              <h1 className="font-display text-5xl sm:text-6xl lg:text-[4.5rem] font-extrabold leading-[0.95] tracking-[-0.045em] text-[#f7f4ee]">
                Case studies built on{" "}
                <span className="font-serif italic font-normal text-[#c0b498]">
                  culture
                </span>{" "}
                and measurable lift.
              </h1>
            </BlockReveal>
          </div>
        </div>

        {/* Filter & View Switcher Toolbar */}
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="group"
            aria-label="Filter archive by vertical"
            className="flex flex-wrap items-center gap-2"
          >
            {VERTICALS.map((vertical) => {
              const active = selectedVertical === vertical;
              return (
                <button
                  key={vertical}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedVertical(vertical)}
                  className={`min-h-[36px] rounded-full border px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors cursor-pointer ${
                    active
                      ? "border-[#ec1078] bg-[#ec1078] text-[#f7f4ee] font-semibold"
                      : "border-[#f7f4ee]/16 text-[#f7f4ee]/65 hover:border-[#f7f4ee]/45 hover:text-[#f7f4ee]"
                  }`}
                >
                  {vertical}
                </button>
              );
            })}
          </div>

          <div
            role="group"
            aria-label="Archive layout mode"
            className="inline-flex self-start rounded-full border border-[#f7f4ee]/16 bg-[#131211] p-1 font-mono text-[10px] uppercase tracking-[0.16em]"
          >
            <button
              type="button"
              aria-pressed={viewMode === "editorial"}
              onClick={() => setViewMode("editorial")}
              className={`inline-flex min-h-[32px] items-center gap-1.5 rounded-full px-3.5 py-1 transition-colors cursor-pointer ${
                viewMode === "editorial"
                  ? "bg-[#f7f4ee] text-[#0b0a0a] font-semibold"
                  : "text-[#f7f4ee]/65 hover:text-[#f7f4ee]"
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Showcase</span>
            </button>
            <button
              type="button"
              aria-pressed={viewMode === "index"}
              onClick={() => setViewMode("index")}
              className={`inline-flex min-h-[32px] items-center gap-1.5 rounded-full px-3.5 py-1 transition-colors cursor-pointer ${
                viewMode === "index"
                  ? "bg-[#f7f4ee] text-[#0b0a0a] font-semibold"
                  : "text-[#f7f4ee]/65 hover:text-[#f7f4ee]"
              }`}
            >
              <List className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Index</span>
            </button>
          </div>
        </div>

        {/* Archive Content */}
        {viewMode === "editorial" ? (
          <div className="space-y-8">
            {filtered.map((project) => (
              <ArchiveShowcaseCard key={project.slug} project={project} />
            ))}
          </div>
        ) : (
          <div className="border-t border-[#f7f4ee]/14">
            {filtered.map((project) => (
              <ArchiveIndexRow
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
        )}
      </div>
    </div>
  );
}
