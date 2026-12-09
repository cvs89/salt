"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { JOURNAL_POSTS, JournalPost } from "@/data/saltData";
import { useScramble } from "@/hooks/useScramble";
import { BlockReveal } from "@/components/motion/BlockReveal";

interface JournalRowProps {
  post: JournalPost;
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}

/**
 * Editorial list row matching researchdesignagency.com's Latest Posts:
 * 0.5s cubic-bezier(0.76,0,0.24,1) scaleX left-origin wipe with alternating
 * hover fills: even rows = obsidian #0a0a0b (white text), odd rows = SALT lime #9fc93d (black text).
 */
function JournalRow({ post, index, isOpen, onToggle }: JournalRowProps) {
  const { display, trigger } = useScramble(post.title);
  const isEven = index % 2 === 0;

  return (
    <article
      className="group relative border-b border-[#0a0a0b]/18"
      onMouseEnter={trigger}
    >
      {/* Alternating Left-Origin ScaleX Wipe */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 origin-left transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
          isEven ? "bg-[#0a0a0b]" : "bg-[#9fc93d]"
        } ${isOpen ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`}
      />

      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={`journal-panel-${post.id}`}
        onClick={onToggle}
        onFocus={trigger}
        className={`relative z-10 grid w-full grid-cols-1 gap-3 px-4 py-7 text-left transition-colors duration-500 cursor-pointer sm:px-6 lg:grid-cols-12 lg:items-center lg:gap-6 lg:px-8 lg:py-8 ${
          isEven
            ? isOpen
              ? "text-white"
              : "text-[#0a0a0b] group-hover:text-white"
            : "text-[#0a0a0b]"
        }`}
      >
        <div className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.2em] opacity-70 lg:col-span-3">
          <span>{post.date}</span>
          <span>/</span>
          <span>{post.category}</span>
        </div>

        <h3 className="font-display text-xl sm:text-2xl lg:text-[1.75rem] font-bold leading-snug tracking-[-0.025em] transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-x-2 lg:col-span-7">
          {display}
        </h3>

        <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] opacity-75 lg:col-span-2 lg:justify-end lg:gap-4">
          <span>{post.readTime}</span>
          <span>{isOpen ? "−" : "+"}</span>
        </div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={`journal-panel-${post.id}`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
            className="relative z-10 overflow-hidden"
          >
            <div
              className={`grid grid-cols-1 gap-6 px-4 pb-8 pt-1 sm:px-6 lg:grid-cols-12 lg:px-8 lg:pb-10 ${
                isEven ? "text-white/85" : "text-[#0a0a0b]/90"
              }`}
            >
              <div className="lg:col-span-5 lg:col-start-4">
                <p className="text-base leading-relaxed">{post.excerpt}</p>
              </div>
              <div className="lg:col-span-4">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] opacity-70">
                  KEY TAKEAWAYS
                </p>
                <ul className="mt-3 space-y-2 text-sm leading-relaxed">
                  {post.takeaways.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <span aria-hidden="true">—</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
}

export function JournalSection() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section
      id="blog"
      className="relative border-t border-[#0a0a0b]/12 bg-[#fafaf8] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-12 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-4 font-mono text-[11px] uppercase tracking-[0.24em] text-[#0a0a0b]/60">
            05 / JOURNAL &amp; PERSPECTIVES
          </div>
          <div className="lg:col-span-8">
            <BlockReveal blockColor="#0a0a0b" stagger={0.14}>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.06] tracking-[-0.03em] text-[#0a0a0b]">
                Field notes on culture, media velocity, and brand alchemy.
              </h2>
            </BlockReveal>
          </div>
        </div>

        <div className="border-t border-[#0a0a0b]/18">
          {JOURNAL_POSTS.map((post, idx) => (
            <JournalRow
              key={post.id}
              post={post}
              index={idx}
              isOpen={openId === post.id}
              onToggle={() =>
                setOpenId((prev) => (prev === post.id ? null : post.id))
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}
