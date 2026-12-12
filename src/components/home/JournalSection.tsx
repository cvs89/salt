"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { JOURNAL_POSTS, JournalPost } from "@/data/saltData";
import { useScramble } from "@/hooks/useScramble";
import { BlockReveal } from "@/components/motion/BlockReveal";
import { useBriefMix } from "@/components/context/BriefMixContext";

interface JournalRowProps {
  post: JournalPost;
  index: number;
  isOpen: boolean;
  onToggle: () => void;
  onDiscuss: () => void;
}

/**
 * Tactile alternating full-width left-origin wipe field notes — zero popup modals or boxed cards.
 */
function JournalRow({
  post,
  index,
  isOpen,
  onToggle,
  onDiscuss,
}: JournalRowProps) {
  const { display, trigger } = useScramble(post.title);
  const isEven = index % 2 === 0;

  return (
    <article
      className="group relative border-b border-[#11100f]/18"
      onMouseEnter={trigger}
    >
      {/* Alternating Left-Origin ScaleX Wipe (Even = Carbon Ink #11100f, Odd = Crisp Paper #f7f4ed) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 origin-left transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
          isEven ? "bg-[#11100f]" : "bg-[#f7f4ed]"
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
              ? "text-[#f7f4ed]"
              : "text-[#11100f] group-hover:text-[#f7f4ed]"
            : "text-[#11100f]"
        }`}
      >
        <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em] opacity-75 lg:col-span-3">
          <span
            aria-hidden="true"
            style={{ backgroundColor: post.accentColor }}
            className="h-1.5 w-1.5 shrink-0"
          />
          <span>{post.date}</span>
          <span>/</span>
          <span>{post.category}</span>
        </div>

        <h3 className="font-display text-xl sm:text-2xl lg:text-[1.75rem] font-bold leading-snug tracking-[-0.025em] transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-x-2 lg:col-span-7">
          {display}
        </h3>

        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] opacity-75 lg:col-span-2 lg:justify-end lg:gap-4">
          <span>{post.readTime}</span>
          <span className="text-sm">{isOpen ? "−" : "+"}</span>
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
              className={`grid grid-cols-1 gap-8 px-4 pb-10 pt-2 sm:px-6 lg:grid-cols-12 lg:px-8 lg:pb-12 ${
                isEven ? "text-[#f7f4ed]/85" : "text-[#11100f]/85"
              }`}
            >
              <div className="lg:col-span-5 lg:col-start-4">
                <p className="font-serif italic text-xl sm:text-2xl leading-relaxed">
                  {post.excerpt}
                </p>
                <button
                  type="button"
                  onClick={onDiscuss}
                  className={`mt-6 inline-flex items-center gap-2 border-b pb-1 font-mono text-[10px] uppercase tracking-[0.22em] transition-colors cursor-pointer ${
                    isEven
                      ? "border-[#c0b498] text-[#c0b498] hover:border-[#ec1078] hover:text-[#ec1078]"
                      : "border-[#11100f] text-[#11100f] hover:border-[#c40b63] hover:text-[#c40b63]"
                  }`}
                >
                  <span>DISCUSS THIS TOPIC WITH US</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
              <div className="lg:col-span-4">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.24em] opacity-70">
                  KEY TAKEAWAYS
                </p>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed">
                  {post.takeaways.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        style={{ color: post.accentColor }}
                      >
                        —
                      </span>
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
  const [openId, setOpenId] = useState<string | null>("the-right-mix");
  const { addDisciplineAndScroll } = useBriefMix();

  const mapCategoryToDiscipline = (cat: string) => {
    const normalized = cat.toLowerCase();
    if (normalized.includes("strategy")) return "Brand Strategy";
    if (normalized.includes("media")) return "Out-of-Home Advertising";
    if (normalized.includes("influencer")) return "Influencer Marketing";
    if (normalized.includes("design")) return "Content Production";
    return "Social Media";
  };

  return (
    <section
      id="blog"
      className="relative border-t border-[#11100f]/15 bg-[#ede7db] py-24 sm:py-32 text-[#11100f]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div className="mb-12 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-4 font-mono text-[11px] uppercase tracking-[0.24em] text-[#5a554e]">
            06 / JOURNAL &amp; PERSPECTIVES
          </div>
          <div className="lg:col-span-8">
            <BlockReveal blockColor="#11100f" stagger={0.14}>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.06] tracking-[-0.03em] text-[#11100f]">
                Field notes on culture, media velocity, and{" "}
                <span className="font-serif italic font-normal text-[#c40b63]">
                  brand alchemy.
                </span>
              </h2>
            </BlockReveal>
          </div>
        </div>

        <div className="border-t border-[#11100f]/18">
          {JOURNAL_POSTS.map((post, idx) => (
            <JournalRow
              key={post.id}
              post={post}
              index={idx}
              isOpen={openId === post.id}
              onToggle={() =>
                setOpenId((prev) => (prev === post.id ? null : post.id))
              }
              onDiscuss={() =>
                addDisciplineAndScroll(
                  mapCategoryToDiscipline(post.category),
                  `Following up on your field note: "${post.title}"`
                )
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}
