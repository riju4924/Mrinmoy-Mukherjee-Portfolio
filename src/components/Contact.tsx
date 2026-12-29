"use client";

import React, { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  Phone,
  Terminal,
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";
import { Reveal } from "./Reveal";
import { SocialIcon } from "./BrandIcons";

export function Contact() {
  const { contact, profile, socials } = PORTFOLIO_DATA;
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback if clipboard API is unavailable
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative border-t border-[#252D3A] py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          kicker={contact.kicker}
          heading={contact.heading}
          intro={contact.supportingText}
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Primary Contact Channels */}
          <Reveal className="lg:col-span-7">
            <div className="flex h-full flex-col justify-between gap-6 rounded-3xl border border-[#252D3A] bg-[#151B25] p-6 sm:p-8">
              <div className="space-y-4">
                {/* Email Card */}
                <div className="flex flex-col gap-3 rounded-2xl border border-[#252D3A] bg-[#10141C] p-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#69A7FF]/30 bg-[#69A7FF]/10 text-[#69A7FF]">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-mono text-[10px] tracking-[0.14em] text-[#768295] uppercase">
                        Email
                      </div>
                      <a
                        href={`mailto:${profile.email}`}
                        className="mt-0.5 block break-all font-mono text-sm text-[#F4F6FA] transition-colors hover:text-[#69A7FF] sm:text-[15px]"
                      >
                        {profile.email}
                      </a>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label={copied ? "Email copied" : "Copy email address"}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#252D3A] bg-[#151B25] px-3 py-2 font-mono text-[11px] text-[#9AA5B5] transition-colors hover:border-[#69A7FF]/60 hover:text-[#F4F6FA]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#8BE09A]" aria-hidden="true" />
                          <span className="text-[#8BE09A]">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                    <a
                      href={`mailto:${profile.email}`}
                      className="inline-flex items-center gap-1 rounded-lg bg-[#69A7FF] px-3 py-2 font-mono text-[11px] font-semibold text-[#090B10] transition-colors hover:bg-[#82B7FF]"
                    >
                      Send
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                {/* Phone & Location Grid */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <a
                    href={profile.phoneHref}
                    className="group flex items-start gap-3.5 rounded-2xl border border-[#252D3A] bg-[#10141C] p-5 transition-colors hover:border-[#64D8D0]/55"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#64D8D0]/30 bg-[#64D8D0]/10 text-[#64D8D0]">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="font-mono text-[10px] tracking-[0.14em] text-[#768295] uppercase">
                        Phone
                      </div>
                      <div className="mt-0.5 font-mono text-sm text-[#F4F6FA] transition-colors group-hover:text-[#64D8D0]">
                        {profile.phone}
                      </div>
                    </div>
                  </a>

                  <div className="flex items-start gap-3.5 rounded-2xl border border-[#252D3A] bg-[#10141C] p-5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#8BE09A]/30 bg-[#8BE09A]/10 text-[#8BE09A]">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="font-mono text-[10px] tracking-[0.14em] text-[#768295] uppercase">
                        Location
                      </div>
                      <div className="mt-0.5 font-mono text-sm text-[#F4F6FA]">
                        {profile.location}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Profiles */}
              <div className="border-t border-[#252D3A] pt-5">
                <div className="mb-3 font-mono text-[10px] tracking-[0.14em] text-[#768295] uppercase">
                  Online Profiles
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {socials.map((social) => {
                    if (social.url) {
                      return (
                        <a
                          key={social.id}
                          href={social.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-lg border border-[#252D3A] bg-[#10141C] px-4 py-2 font-mono text-xs text-[#F4F6FA] transition-colors hover:border-[#69A7FF] hover:text-[#69A7FF]"
                        >
                          <SocialIcon id={social.id} className="h-4 w-4" />
                          <span>{social.label}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      );
                    }

                    return (
                      <span
                        key={social.id}
                        aria-disabled="true"
                        title={`${social.label} URL not yet provided — configure in src/data/portfolio.ts`}
                        className="inline-flex items-center gap-2 rounded-lg border border-dashed border-[#252D3A] bg-[#10141C]/60 px-3.5 py-2 font-mono text-xs text-[#9AA5B5]"
                      >
                        <SocialIcon id={social.id} className="h-4 w-4 opacity-75" />
                        <span>{social.label}</span>
                        <span className="text-[10px] text-[#768295]">
                          · URL pending
                        </span>
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Terminal-style Closing Panel */}
          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-[#252D3A] bg-[#0D1118]">
              <div className="flex items-center justify-between border-b border-[#252D3A] bg-[#10141C] px-5 py-3">
                <div className="flex items-center gap-2">
                  <Terminal
                    className="h-3.5 w-3.5 text-[#8BE09A]"
                    aria-hidden="true"
                  />
                  <span className="font-mono text-[11px] tracking-[0.1em] text-[#9AA5B5] uppercase">
                    session.close
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[#8BE09A]">
                  <span
                    className="animate-signal-pulse h-1.5 w-1.5 rounded-full bg-[#8BE09A]"
                    aria-hidden="true"
                  />
                  READY
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 font-mono text-xs leading-relaxed sm:text-[13px]">
                <div className="space-y-4">
                  <div>
                    <div className="text-[#8BE09A]">mrinmoy@kolkata:~$</div>
                    <div className="mt-1 break-words text-[#F4F6FA]">
                      {contact.closingCommand}
                    </div>
                  </div>
                  <div className="rounded-lg border border-[#252D3A] bg-[#151B25] p-3.5 text-[#64D8D0]">
                    Open to Software Engineering &amp; ML internships — Kolkata, IN
                  </div>
                  <p className="font-sans text-sm leading-relaxed text-[#9AA5B5]">
                    {contact.closingOutput}
                  </p>
                </div>

                <div className="mt-8 flex items-center gap-2 border-t border-[#252D3A] pt-4 text-[#9AA5B5]">
                  <span className="text-[#8BE09A]">$</span>
                  <span>awaiting_connection</span>
                  <span
                    aria-hidden="true"
                    className="animate-terminal-cursor inline-block h-[14px] w-[7px] bg-[#8BE09A]"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
