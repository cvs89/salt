"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { JOURNAL_POSTS, JournalPost } from "@/data/saltData";
import { useScramble } from "@/hooks/useScramble";
import { BlockReveal } from "@/components/motion/BlockReveal";
import { AnimatedButton } from "@/components/motion/AnimatedButton";
import { useBriefMix } from "@/components/context/BriefMixContext";

function JournalIssueCard({
  post,
  index,
  onOpen,
}: {
  post: JournalPost;
  index: number;
  onOpen: () => void;
}) {
  const { display, trigger } = useScramble(post.title);

  return (
    <article
      onMouseEnter={trigger}
      className="group flex flex-col justify-between rounded-[1.75rem] border border-[#f7f3ec]/12 bg-[#141211] p-7 sm:p-8 transition-all duration-400 hover:border-[#ff4d2e]/50 hover:bg-[#1c1917] scroll-entry-rise"
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.22em]">
          <span className="inline-flex items-center gap-2 text-[#ff4d2e]">
            <span>ISSUE 0{index + 1}</span>
            <span className="text-[#f7f3ec]/30">/</span>
            <span className="text-[#d9c5a3]">{post.category}</span>
          </span>
          <span className="text-[#f7f3ec]/50">
            {post.date} · {post.readTime}
          </span>
        </div>

        <h3 className="mt-5 font-display text-2xl sm:text-[1.65rem] font-bold leading-[1.18] tracking-[-0.03em] text-[#f7f3ec]">
          {display}
        </h3>

        <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#f7f3ec]/70">
          {post.excerpt}
        </p>
      </div>

      <div className="mt-8 flex items-center justify-between border-t border-[#f7f3ec]/10 pt-5">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#d9c5a3]/80">
          {post.takeaways.length} KEY TAKEAWAYS
        </span>
        <button
          type="button"
          onClick={onOpen}
          onFocus={trigger}
          className="inline-flex min-h-[38px] items-center gap-2 rounded-full border border-[#f7f3ec]/20 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#f7f3ec] transition-colors group-hover:border-[#ff4d2e] group-hover:bg-[#ff4d2e] group-hover:text-[#0b0a0a] cursor-pointer"
        >
          <span>READ FIELD NOTE</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}

export function JournalSection() {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { addDisciplineAndScroll } = useBriefMix();

  const activePost = activeIdx !== null ? JOURNAL_POSTS[activeIdx] : null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeIdx !== null) {
      if (!dialog.open) {
        dialog.showModal();
      }
      document.body.style.overflow = "hidden";
    } else {
      if (dialog.open) {
        dialog.close();
      }
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [activeIdx]);

  const handleClose = () => setActiveIdx(null);

  const mapCategoryToDiscipline = (cat: string) => {
    const normalized = cat.toLowerCase();
    if (normalized.includes("strategy")) return "Strategy";
    if (normalized.includes("media")) return "Media";
    if (normalized.includes("influencer")) return "Influencer";
    if (normalized.includes("design")) return "Design";
    return "Content";
  };

  return (
    <section
      id="blog"
      className="relative border-t border-[#f7f3ec]/10 bg-[#0b0a0a] py-24 sm:py-32 lg:py-36 text-[#f7f3ec]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-14 grid grid-cols-1 gap-6 border-b border-[#f7f3ec]/12 pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-4 font-mono text-[11px] uppercase tracking-[0.26em] text-[#ff4d2e]">
            05 / JOURNAL &amp; PERSPECTIVES
          </div>
          <div className="lg:col-span-8">
            <BlockReveal blockColor="#d9c5a3" stagger={0.14}>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.04] tracking-[-0.035em] text-[#f7f3ec]">
                Field notes on culture, media velocity, and{" "}
                <span className="font-serif italic font-normal text-[#d9c5a3]">
                  brand alchemy.
                </span>
              </h2>
            </BlockReveal>
          </div>
        </div>

        {/* 2x2 Editorial Publication Cards (completely distinct from v1 alternating striped rows) */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {JOURNAL_POSTS.map((post, idx) => (
            <JournalIssueCard
              key={post.id}
              post={post}
              index={idx}
              onOpen={() => setActiveIdx(idx)}
            />
          ))}
        </div>
      </div>

      {/* Native Accessible Editorial Reader <dialog> with light-dismiss & smooth @starting-style */}
      <dialog
        ref={dialogRef}
        aria-labelledby={activePost ? `reader-title-${activePost.id}` : undefined}
        onCancel={(e) => {
          e.preventDefault();
          handleClose();
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            handleClose();
          }
        }}
        className="atelier-dialog w-full"
      >
        {activePost && activeIdx !== null && (
          <div className="max-h-[88dvh] overflow-y-auto rounded-[2rem] border border-[#f7f3ec]/18 bg-[#141211] p-6 sm:p-10 text-[#f7f3ec] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.9)]">
            <div className="flex items-start justify-between gap-4 border-b border-[#f7f3ec]/12 pb-5">
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#d9c5a3]">
                <span className="text-[#ff4d2e]">ISSUE 0{activeIdx + 1}</span>
                <span className="mx-2 text-[#f7f3ec]/30">/</span>
                <span>{activePost.category}</span>
                <span className="mx-2 text-[#f7f3ec]/30">·</span>
                <span>{activePost.date}</span>
                <span className="mx-2 text-[#f7f3ec]/30">·</span>
                <span>{activePost.readTime}</span>
              </div>

              <button
                type="button"
                onClick={handleClose}
                aria-label="Close field note reader"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#f7f3ec]/20 text-[#f7f3ec] transition-colors hover:border-[#ff4d2e] hover:bg-[#ff4d2e] hover:text-[#0b0a0a] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <h3
              id={`reader-title-${activePost.id}`}
              className="mt-6 font-display text-3xl sm:text-4xl font-extrabold leading-[1.08] tracking-[-0.035em] text-[#f7f3ec]"
            >
              {activePost.title}
            </h3>

            <p className="mt-5 font-serif italic text-xl sm:text-2xl leading-relaxed text-[#d9c5a3]">
              {activePost.excerpt}
            </p>

            <div className="mt-8 rounded-2xl border border-[#f7f3ec]/12 bg-[#0b0a0a]/70 p-6">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-[#ff4d2e]">
                KEY TAKEAWAYS
              </p>
              <ul className="mt-4 space-y-3.5 text-sm sm:text-base leading-relaxed text-[#f7f3ec]/85">
                {activePost.takeaways.map((point, idx) => (
                  <li key={point} className="flex items-start gap-3">
                    <span className="mt-0.5 font-mono text-xs text-[#d9c5a3]">
                      0{idx + 1}
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#f7f3ec]/12 pt-6">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIdx(
                      (activeIdx - 1 + JOURNAL_POSTS.length) %
                        JOURNAL_POSTS.length
                    )
                  }
                  className="inline-flex min-h-[38px] items-center gap-2 rounded-full border border-[#f7f3ec]/18 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#f7f3ec]/80 hover:border-[#f7f3ec] hover:text-[#f7f3ec] cursor-pointer"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Prev Note</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIdx((activeIdx + 1) % JOURNAL_POSTS.length)
                  }
                  className="inline-flex min-h-[38px] items-center gap-2 rounded-full border border-[#f7f3ec]/18 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#f7f3ec]/80 hover:border-[#f7f3ec] hover:text-[#f7f3ec] cursor-pointer"
                >
                  <span>Next Note</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              <AnimatedButton
                label="DISCUSS THIS TOPIC"
                onClick={() => {
                  const discipline = mapCategoryToDiscipline(
                    activePost.category
                  );
                  handleClose();
                  setTimeout(() => {
                    addDisciplineAndScroll(
                      discipline,
                      `Following up on your field note: "${activePost.title}"`
                    );
                  }, 150);
                }}
                className="rounded-full bg-[#ff4d2e] text-[#0b0a0a] px-6 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.18em]"
                hoverClassName="bg-[#f7f3ec] text-[#0b0a0a]"
              />
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
