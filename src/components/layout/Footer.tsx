"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { Check, Copy, ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/data/saltData";
import { AnimatedButton } from "@/components/motion/AnimatedButton";
import { useBriefMix } from "@/components/context/BriefMixContext";

const TIMELINES = ["ASAP / Sprint", "Q1–Q2 Launch", "Retainer Partner", "Exploring"];

export function Footer() {
  const {
    selectedDisciplines,
    briefNote,
    toggleDiscipline,
    setBriefNote,
  } = useBriefMix();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [timeline, setTimeline] = useState<string>("Q1–Q2 Launch");
  const [status, setStatus] = useState<"idle" | "submitted">("idle");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (briefNote) {
      setMessage((prev) => (prev ? prev : briefNote));
    }
  }, [briefNote]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("hello@saltworldwide.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!firstName.trim() || !email.trim()) return;
    setStatus("submitted");
    setFirstName("");
    setLastName("");
    setEmail("");
    setMessage("");
    setBriefNote("");
  };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-[#f7f3ec]/12 bg-[#0b0a0a] text-[#f7f3ec]"
    >
      {/* Subtle architectural vermilion top aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-48 left-1/2 h-96 w-[70rem] -translate-x-1/2 rounded-full bg-[#ff4d2e]/12 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 pt-20 pb-10 sm:px-8 lg:px-12 lg:pt-28">
        {/* Top Two-Column Editorial Brief Studio */}
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Editorial Headline + Direct Studio Coordinates */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-12">
            <div>
              <p className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.26em] text-[#ff4d2e]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#ff4d2e]" />
                START A CONVERSATION
              </p>

              <h2 className="mt-5 font-display text-5xl sm:text-6xl lg:text-[4.5rem] font-extrabold leading-[0.94] tracking-[-0.04em] text-[#f7f3ec]">
                Get in{" "}
                <span className="font-serif italic font-normal text-[#d9c5a3]">
                  touch
                </span>
                <span className="text-[#ff4d2e]">.</span>
              </h2>

              <p className="mt-6 max-w-md text-base leading-relaxed text-[#f7f3ec]/70">
                Whether you are launching a category-defining brand, scaling an
                omnichannel campaign, or hunting for the right creative mix—our
                team is ready to build it with you.
              </p>

              {/* Quick Copy Direct Studio Email Pill */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[42px] items-center gap-2.5 rounded-full border border-[#f7f3ec]/18 bg-[#141211] px-5 py-2 font-mono text-xs tracking-[0.12em] text-[#f7f3ec] transition-colors hover:border-[#ff4d2e] cursor-pointer"
                >
                  {copied ? (
                    <Check className="h-3.5 w-3.5 text-[#ff4d2e]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 text-[#d9c5a3]" />
                  )}
                  <span>
                    {copied ? "COPIED TO CLIPBOARD" : "hello@saltworldwide.com"}
                  </span>
                </button>
              </div>
            </div>

            {/* Structured Contact Metadata Grid */}
            <dl className="grid grid-cols-1 gap-x-6 gap-y-5 border-t border-[#f7f3ec]/12 pt-8 text-sm sm:grid-cols-2 sm:gap-y-6">
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#d9c5a3]/70">
                  Email
                </dt>
                <dd className="mt-1.5 font-medium text-[#f7f3ec]">
                  <a
                    href="mailto:hello@saltworldwide.com"
                    className="transition-colors hover:text-[#ff4d2e]"
                  >
                    hello@saltworldwide.com
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#d9c5a3]/70">
                  Website
                </dt>
                <dd className="mt-1.5 font-medium text-[#f7f3ec]">
                  saltworldwide.com
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#d9c5a3]/70">
                  Phone
                </dt>
                <dd className="mt-1.5 font-medium text-[#f7f3ec]">
                  <a
                    href="tel:+912248907210"
                    className="transition-colors hover:text-[#ff4d2e]"
                  >
                    +91 22 4890 7210
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#d9c5a3]/70">
                  Location
                </dt>
                <dd className="mt-1.5 font-medium text-[#f7f3ec]">
                  Bandra West, Mumbai
                </dd>
              </div>
            </dl>
          </div>

          {/* Right Column: Interactive Dark-Atelier Project Brief Builder */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#f7f3ec]/14 bg-[#141211] p-6 sm:p-8 lg:p-10">
              <div className="mb-7 flex flex-wrap items-center justify-between gap-2 border-b border-[#f7f3ec]/10 pb-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#d9c5a3]">
                  PROJECT BRIEF BUILDER
                </p>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#f7f3ec]/50">
                  AVG. REPLY &lt; 24 HRS
                </span>
              </div>

              <form onSubmit={handleSubmit} className="space-y-7">
                {/* Interactive Discipline Mix Picker */}
                <fieldset>
                  <legend className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#f7f3ec]/60">
                    SELECT YOUR DISCIPLINE MIX
                  </legend>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {SERVICES.map((service) => {
                      const active = selectedDisciplines.includes(service.title);
                      return (
                        <button
                          key={service.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => toggleDiscipline(service.title)}
                          className={`min-h-[36px] rounded-full border px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] transition-all cursor-pointer ${
                            active
                              ? "border-[#ff4d2e] bg-[#ff4d2e] text-[#0b0a0a] font-semibold"
                              : "border-[#f7f3ec]/16 bg-[#0b0a0a]/60 text-[#f7f3ec]/75 hover:border-[#d9c5a3]/60 hover:text-[#f7f3ec]"
                          }`}
                        >
                          {service.index} {service.title}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                {/* Optional Horizon Selector */}
                <fieldset>
                  <legend className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#f7f3ec]/60">
                    TARGET TIMELINE
                  </legend>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {TIMELINES.map((item) => {
                      const active = timeline === item;
                      return (
                        <button
                          key={item}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setTimeline(item)}
                          className={`min-h-[34px] rounded-full border px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                            active
                              ? "border-[#d9c5a3] bg-[#d9c5a3]/18 text-[#f7f3ec]"
                              : "border-[#f7f3ec]/12 text-[#f7f3ec]/55 hover:border-[#f7f3ec]/30 hover:text-[#f7f3ec]"
                          }`}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                {/* Standard Form Inputs (100% preserved fields) */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-first-name"
                      className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#d9c5a3]"
                    >
                      First Name *
                    </label>
                    <input
                      id="contact-first-name"
                      name="firstName"
                      type="text"
                      required
                      autoComplete="given-name"
                      value={firstName}
                      onChange={(e) => {
                        setFirstName(e.target.value);
                        if (status === "submitted") setStatus("idle");
                      }}
                      className="mt-2 w-full rounded-xl border border-[#f7f3ec]/14 bg-[#0b0a0a]/70 px-4 py-3 text-sm text-[#f7f3ec] transition-colors focus:border-[#ff4d2e] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-last-name"
                      className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#d9c5a3]"
                    >
                      Last Name
                    </label>
                    <input
                      id="contact-last-name"
                      name="lastName"
                      type="text"
                      autoComplete="family-name"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-[#f7f3ec]/14 bg-[#0b0a0a]/70 px-4 py-3 text-sm text-[#f7f3ec] transition-colors focus:border-[#ff4d2e] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#d9c5a3]"
                  >
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (status === "submitted") setStatus("idle");
                    }}
                    className="mt-2 w-full rounded-xl border border-[#f7f3ec]/14 bg-[#0b0a0a]/70 px-4 py-3 text-sm text-[#f7f3ec] transition-colors focus:border-[#ff4d2e] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#d9c5a3]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="mt-2 w-full resize-none rounded-xl border border-[#f7f3ec]/14 bg-[#0b0a0a]/70 px-4 py-3 text-sm text-[#f7f3ec] transition-colors focus:border-[#ff4d2e] focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
                  <AnimatedButton
                    type="submit"
                    label="SUBMIT BRIEF"
                    className="w-full sm:w-auto rounded-full bg-[#ff4d2e] text-[#0b0a0a] px-10 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.2em]"
                    hoverClassName="bg-[#f7f3ec] text-[#0b0a0a]"
                  />

                  <div
                    role="status"
                    aria-live="polite"
                    className="min-h-[1.25rem] font-mono text-xs text-[#d9c5a3]"
                  >
                    {status === "submitted" && (
                      <span>
                        Brief received — our producers will reply within 24 hours.
                      </span>
                    )}
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Bottom Architectural Sitemap & Monumental Wordmark */}
        <div className="mt-20 border-t border-[#f7f3ec]/12 pt-10">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="font-display text-[clamp(4.5rem,14vw,11rem)] font-extrabold leading-[0.8] tracking-[-0.06em] text-[#f7f3ec] select-none">
                SALT<span className="text-[#ff4d2e]">.</span>
              </p>
            </div>

            <div className="flex flex-col gap-5 lg:items-end">
              <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#f7f3ec]/70">
                <Link href="/#about" className="hover:text-[#ff4d2e] transition-colors">
                  About
                </Link>
                <Link href="/#services" className="hover:text-[#ff4d2e] transition-colors">
                  Services
                </Link>
                <Link href="/work" className="inline-flex items-center gap-1 hover:text-[#ff4d2e] transition-colors">
                  Work
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </Link>
                <Link href="/#blog" className="hover:text-[#ff4d2e] transition-colors">
                  Blog
                </Link>
              </nav>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[#f7f3ec]/55">
                <span className="text-[#d9c5a3]">#NOTWITHOUTUS</span>
                <span>© {new Date().getFullYear()} SALT WORLDWIDE</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
