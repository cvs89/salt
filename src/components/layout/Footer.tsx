"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { Check, Copy } from "lucide-react";
import { OFFICES, SERVICES } from "@/data/saltData";
import { AnimatedButton } from "@/components/motion/AnimatedButton";
import { useBriefMix } from "@/components/context/BriefMixContext";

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
      className="relative z-10 scroll-mt-[74px] bg-[#11100f] text-[#f8f7f4]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 pt-20 pb-12 sm:px-8 sm:pt-24 sm:pb-14 lg:px-14 lg:pt-28 lg:pb-16">
        {/* Cleanly Aligned 2-Column Contact & Brief Layout */}
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-stretch lg:gap-14">
          {/* Left Column: Heading, Intro & Contact Details */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-10">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#ec1078]">
                START A CONVERSATION
              </p>
              <h2 className="mt-4 font-display text-6xl sm:text-7xl lg:text-[5.25rem] font-bold uppercase leading-[0.9] tracking-[-0.015em] text-[#f8f7f4]">
                Get in touch<span className="text-[#ec1078]">.</span>
              </h2>
              <p className="mt-6 max-w-md text-base leading-relaxed text-[#f8f7f4]/75">
                Let&apos;s create your next outcome. Whether you are launching a
                category-defining brand, scaling an omnichannel campaign, or
                hunting for the right creative mix—our team is ready to build it
                with you.
              </p>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[38px] items-center gap-2 border-b border-[#c0b498]/50 pb-1 text-xs font-bold tracking-[0.12em] text-[#c0b498] transition-colors hover:border-[#ec1078] hover:text-[#f8f7f4] cursor-pointer"
                >
                  {copied ? (
                    <Check className="h-3.5 w-3.5 text-[#a0cc38]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  <span>
                    {copied
                      ? "COPIED: hello@saltworldwide.com"
                      : "COPY hello@saltworldwide.com"}
                  </span>
                </button>
              </div>
            </div>

            {/* Clean 2x2 Contact Ledger */}
            <div className="border-t border-[#f8f7f4]/15 pt-7">
              <dl className="grid grid-cols-1 gap-x-8 gap-y-5 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#c0b498]/85">
                    Email
                  </dt>
                  <dd className="mt-1.5 font-bold text-[#f8f7f4]">
                    <a
                      href="mailto:hello@saltworldwide.com"
                      className="hover:text-[#ec1078] transition-colors"
                    >
                      hello@saltworldwide.com
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#c0b498]/85">
                    Phone
                  </dt>
                  <dd className="mt-1.5 font-bold text-[#f8f7f4]">
                    <a
                      href="tel:+912248907210"
                      className="hover:text-[#34c4f4] transition-colors"
                    >
                      +91 22 4890 7210
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#c0b498]/85">
                    Website
                  </dt>
                  <dd className="mt-1.5 font-bold text-[#f8f7f4]">
                    saltworldwide.com
                  </dd>
                </div>
                <div>
                  <dt className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#c0b498]/85">
                    Studios
                  </dt>
                  <dd className="mt-1.5 font-bold text-[#f8f7f4]">
                    {OFFICES.map((o) => o.city).join(" · ")}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Right Column: Brief Form Aligned at Exact Top Baseline */}
          <div className="lg:col-span-7 lg:border-l lg:border-[#f8f7f4]/15 lg:pl-14">
            <form onSubmit={handleSubmit} className="space-y-7">
              <fieldset>
                <legend className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#c0b498]">
                  VERTICALS IN YOUR MIX
                </legend>
                <div className="mt-4 flex flex-wrap gap-2.5">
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
                        className={`min-h-[36px] border px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                          active
                            ? ""
                            : "border-[#f8f7f4]/24 text-[#f8f7f4]/75 hover:border-[#f8f7f4]/70 hover:text-[#f8f7f4]"
                        }`}
                      >
                        {service.shortTitle}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-first-name"
                    className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#c0b498]"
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
                    className="mt-2 w-full border-b border-[#f8f7f4]/30 bg-transparent py-2.5 text-base text-[#f8f7f4] transition-colors focus:border-[#ec1078] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-last-name"
                    className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#c0b498]"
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
                    className="mt-2 w-full border-b border-[#f8f7f4]/30 bg-transparent py-2.5 text-base text-[#f8f7f4] transition-colors focus:border-[#ec1078] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#c0b498]"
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
                  className="mt-2 w-full border-b border-[#f8f7f4]/30 bg-transparent py-2.5 text-base text-[#f8f7f4] transition-colors focus:border-[#ec1078] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#c0b498]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="mt-2 w-full resize-none border-b border-[#f8f7f4]/30 bg-transparent py-2.5 text-base text-[#f8f7f4] transition-colors focus:border-[#ec1078] focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                <AnimatedButton
                  type="submit"
                  label="SUBMIT BRIEF"
                  className="w-full sm:w-auto border border-[#ec1078] bg-[#ec1078] text-[#f8f7f4] px-10 py-3.5 text-xs font-bold uppercase tracking-[0.2em]"
                  hoverClassName="bg-[#f8f7f4] text-[#11100f]"
                />

                <div
                  role="status"
                  aria-live="polite"
                  className="min-h-[1.25rem] text-xs font-bold text-[#a0cc38]"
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

        {/* Clean Bottom Colophon */}
        <div className="mt-16 pt-8 border-t border-[#f8f7f4]/15">
          <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
            <img
              src="/images/salt-logo-dark.png"
              alt="SALT Worldwide — Not Without Us!"
              width={386}
              height={284}
              className="h-18 sm:h-22 lg:h-24 w-auto object-contain self-start"
            />

            <div className="flex flex-col gap-3 sm:items-end">
              <nav
                aria-label="Footer"
                className="flex flex-wrap gap-x-7 gap-y-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#f8f7f4]/75"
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
                  href="/#brands"
                  className="hover:text-[#fcb040] transition-colors"
                >
                  Brands
                </Link>
                <Link
                  href="/work"
                  className="hover:text-[#a0cc38] transition-colors"
                >
                  Work
                </Link>
              </nav>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#c0b498]/80">
                <span>#NOTWITHOUTUS</span>
                <span>© {new Date().getFullYear()} SALT WORLDWIDE</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
