"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { Check, Copy, ArrowUpRight } from "lucide-react";
import { OFFICES, SERVICES } from "@/data/saltData";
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
      className="relative overflow-hidden border-t border-[#f7f4ee]/12 bg-[#0b0a0a] text-[#f7f4ee]"
    >
      {/* Subtle architectural S·A·L·T ambient wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-48 left-1/4 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-[#ec1078]/10 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-10%] h-80 w-[36rem] rounded-full bg-[#34c4f4]/8 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 pt-20 pb-10 sm:px-8 lg:px-12 lg:pt-28">
        {/* Top Two-Column Editorial Brief Studio */}
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Editorial Headline + Direct Studio Coordinates */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-12">
            <div>
              <p className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.26em] text-[#ec1078]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#ec1078]" />
                START A CONVERSATION
              </p>

              <h2 className="mt-5 font-display text-5xl sm:text-6xl lg:text-[4.5rem] font-extrabold leading-[0.94] tracking-[-0.04em] text-[#f7f4ee]">
                Get in{" "}
                <span className="font-serif italic font-normal text-[#c0b498]">
                  touch
                </span>
                <span className="text-[#ec1078]">.</span>
              </h2>

              <p className="mt-6 max-w-md text-base leading-relaxed text-[#f7f4ee]/72">
                Let&apos;s create your next outcome. Whether you are launching a
                category-defining brand, scaling an omnichannel campaign, or
                hunting for the right creative mix—our team is ready to build it
                with you.
              </p>

              {/* Quick Copy Direct Studio Email Pill */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[42px] items-center gap-2.5 rounded-full border border-[#f7f4ee]/18 bg-[#131211] px-5 py-2 font-mono text-xs tracking-[0.12em] text-[#f7f4ee] transition-colors hover:border-[#34c4f4] cursor-pointer"
                >
                  {copied ? (
                    <Check className="h-3.5 w-3.5 text-[#a0cc38]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 text-[#c0b498]" />
                  )}
                  <span>
                    {copied ? "COPIED TO CLIPBOARD" : "hello@saltworldwide.com"}
                  </span>
                </button>
              </div>
            </div>

            {/* Structured Contact Metadata + 3 Global Studios */}
            <div className="space-y-6 border-t border-[#f7f4ee]/12 pt-8">
              <dl className="grid grid-cols-1 gap-x-6 gap-y-5 text-sm sm:grid-cols-2 sm:gap-y-6">
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#c0b498]">
                    Email
                  </dt>
                  <dd className="mt-1.5 font-medium text-[#f7f4ee]">
                    <a
                      href="mailto:hello@saltworldwide.com"
                      className="transition-colors hover:text-[#ec1078]"
                    >
                      hello@saltworldwide.com
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#c0b498]">
                    Website
                  </dt>
                  <dd className="mt-1.5 font-medium text-[#f7f4ee]">
                    saltworldwide.com
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#c0b498]">
                    Phone
                  </dt>
                  <dd className="mt-1.5 font-medium text-[#f7f4ee]">
                    <a
                      href="tel:+912248907210"
                      className="transition-colors hover:text-[#34c4f4]"
                    >
                      +91 22 4890 7210
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#c0b498]">
                    Headquarters
                  </dt>
                  <dd className="mt-1.5 font-medium text-[#f7f4ee]">
                    Bandra West, Mumbai
                  </dd>
                </div>
              </dl>

              <div className="border-t border-[#f7f4ee]/10 pt-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#c0b498]">
                  STUDIOS &amp; PRESENCE
                </p>
                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {OFFICES.map((office) => (
                    <div
                      key={office.city}
                      className="rounded-xl border border-[#f7f4ee]/10 bg-[#131211]/80 px-3.5 py-2.5"
                    >
                      <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.2em]">
                        <span className="font-semibold text-[#f7f4ee]">
                          {office.city}
                        </span>
                        <span className="text-[#a0cc38]">{office.tag}</span>
                      </div>
                      <p className="mt-1 text-[11px] text-[#f7f4ee]/60">
                        {office.region}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Dark-Atelier Project Brief Builder */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#f7f4ee]/14 bg-[#131211] p-6 sm:p-8 lg:p-10">
              <div className="mb-7 flex flex-wrap items-center justify-between gap-2 border-b border-[#f7f4ee]/10 pb-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#c0b498]">
                  PROJECT BRIEF BUILDER
                </p>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#f7f4ee]/50">
                  AVG. REPLY &lt; 24 HRS
                </span>
              </div>

              <form onSubmit={handleSubmit} className="space-y-7">
                {/* Interactive Discipline Mix Picker — each discipline lights up in its exact SALT Logo color */}
                <fieldset>
                  <legend className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#f7f4ee]/60">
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
                          style={
                            active
                              ? {
                                  backgroundColor: service.accentColor,
                                  borderColor: service.accentColor,
                                  color: service.accentInk,
                                }
                              : undefined
                          }
                          className={`min-h-[36px] rounded-full border px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] transition-all cursor-pointer ${
                            active
                              ? "font-semibold"
                              : "border-[#f7f4ee]/16 bg-[#0b0a0a]/60 text-[#f7f4ee]/75 hover:border-[#c0b498]/60 hover:text-[#f7f4ee]"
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
                  <legend className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#f7f4ee]/60">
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
                              ? "border-[#fcb040] bg-[#fcb040]/16 text-[#f7f4ee]"
                              : "border-[#f7f4ee]/12 text-[#f7f4ee]/55 hover:border-[#f7f4ee]/30 hover:text-[#f7f4ee]"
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
                      className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#c0b498]"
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
                      className="mt-2 w-full rounded-xl border border-[#f7f4ee]/14 bg-[#0b0a0a]/70 px-4 py-3 text-sm text-[#f7f4ee] transition-colors focus:border-[#ec1078] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-last-name"
                      className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#c0b498]"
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
                      className="mt-2 w-full rounded-xl border border-[#f7f4ee]/14 bg-[#0b0a0a]/70 px-4 py-3 text-sm text-[#f7f4ee] transition-colors focus:border-[#ec1078] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#c0b498]"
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
                    className="mt-2 w-full rounded-xl border border-[#f7f4ee]/14 bg-[#0b0a0a]/70 px-4 py-3 text-sm text-[#f7f4ee] transition-colors focus:border-[#ec1078] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#c0b498]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="mt-2 w-full resize-none rounded-xl border border-[#f7f4ee]/14 bg-[#0b0a0a]/70 px-4 py-3 text-sm text-[#f7f4ee] transition-colors focus:border-[#ec1078] focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
                  <AnimatedButton
                    type="submit"
                    label="SUBMIT BRIEF"
                    className="w-full sm:w-auto rounded-full bg-[#ec1078] text-[#f7f4ee] px-10 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.2em]"
                    hoverClassName="bg-[#f7f4ee] text-[#0b0a0a]"
                  />

                  <div
                    role="status"
                    aria-live="polite"
                    className="min-h-[1.25rem] font-mono text-xs text-[#a0cc38]"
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

        {/* Bottom Official SALT Worldwide Logo Showcase & Sitemap */}
        <div className="mt-20 border-t border-[#f7f4ee]/12 pt-10">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex flex-col sm:flex-row sm:items-end gap-6">
              <img
                src="/images/salt-logo-dark.png"
                alt="SALT Worldwide — Not Without Us!"
                width={386}
                height={284}
                className="h-24 sm:h-32 lg:h-36 w-auto object-contain self-start"
              />
              {/* Official 5-Color Logo Swatch Bar */}
              <div aria-hidden="true" className="flex items-center gap-2 pb-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ec1078]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#34c4f4]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#fcb040]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#c0b498]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#a0cc38]" />
              </div>
            </div>

            <div className="flex flex-col gap-5 lg:items-end">
              <nav
                aria-label="Footer"
                className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#f7f4ee]/70"
              >
                <Link
                  href="/#about"
                  className="hover:text-[#ec1078] transition-colors"
                >
                  About
                </Link>
                <Link
                  href="/#services"
                  className="hover:text-[#34c4f4] transition-colors"
                >
                  Services
                </Link>
                <Link
                  href="/work"
                  className="inline-flex items-center gap-1 hover:text-[#fcb040] transition-colors"
                >
                  Work
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </Link>
                <Link
                  href="/#blog"
                  className="hover:text-[#a0cc38] transition-colors"
                >
                  Blog
                </Link>
              </nav>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[#f7f4ee]/55">
                <span className="text-[#c0b498]">#NOTWITHOUTUS</span>
                <span>© {new Date().getFullYear()} SALT WORLDWIDE</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
