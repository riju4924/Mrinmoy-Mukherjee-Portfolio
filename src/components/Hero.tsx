"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, MapPin } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { DeveloperWorkspace } from "./DeveloperWorkspace";
import { SocialIcon } from "./BrandIcons";

export function Hero() {
  const { profile, socials } = PORTFOLIO_DATA;

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center pt-[88px] pb-16 md:pt-[96px] md:pb-24"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Editorial Identity */}
          <div className="min-w-0 lg:col-span-6">
            {/* Location & Identity Strip */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="mb-6 flex flex-wrap items-center gap-3"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#252D3A] bg-[#10141C] px-3 py-1 font-mono text-[11px] tracking-[0.06em] text-[#9AA5B5]">
                <MapPin className="h-3.5 w-3.5 text-[#64D8D0]" aria-hidden="true" />
                {profile.location}
              </span>
              <span className="font-mono text-[11px] tracking-[0.1em] text-[#8BE09A] uppercase">
                B.Tech CSE · 2024–2028
              </span>
            </motion.div>

            {/* Name & Professional Identity */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="mb-4"
            >
              <p className="font-display text-lg font-medium text-[#F4F6FA] sm:text-xl">
                {profile.name}
              </p>
              <p className="mt-1 font-mono text-xs leading-relaxed text-[#69A7FF] sm:text-[13px]">
                {profile.identity}
              </p>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-balance text-4xl font-bold leading-[1.03] tracking-[-0.03em] text-[#F4F6FA] sm:text-5xl lg:text-[3.75rem]"
            >
              ENGINEERING IDEAS
              <br />
              <span className="text-[#9AA5B5]">INTO</span>{" "}
              <span className="text-[#69A7FF]">REALITY.</span>
            </motion.h1>

            {/* Supporting Introduction */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-xl text-base leading-relaxed text-[#9AA5B5] sm:text-[17px]"
            >
              {profile.heroIntro}
            </motion.p>

            {/* Primary Actions */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-lg bg-[#69A7FF] px-5 py-3 font-mono text-xs font-semibold tracking-[0.08em] text-[#090B10] uppercase transition-colors hover:bg-[#82B7FF]"
              >
                View My Projects
                <ArrowUpRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
              <a
                href="#about"
                className="group inline-flex items-center gap-2 rounded-lg border border-[#252D3A] bg-[#151B25] px-5 py-3 font-mono text-xs font-medium tracking-[0.08em] text-[#F4F6FA] uppercase transition-colors hover:border-[#69A7FF]/60 hover:bg-[#1A212E]"
              >
                Explore My Journey
                <ArrowDownRight
                  className="h-4 w-4 text-[#9AA5B5] transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-[#69A7FF]"
                  aria-hidden="true"
                />
              </a>
            </motion.div>

            {/* Social Links Row (only links when verified URL is configured) */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-2.5 border-t border-[#252D3A] pt-6"
            >
              <span className="mr-1 font-mono text-[10px] tracking-[0.14em] text-[#768295] uppercase">
                Profiles:
              </span>
              {socials.map((social) => {
                if (social.url) {
                  return (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-md border border-[#252D3A] bg-[#10141C] px-3 py-1.5 font-mono text-xs text-[#F4F6FA] transition-colors hover:border-[#69A7FF] hover:text-[#69A7FF]"
                    >
                      <SocialIcon id={social.id} className="h-3.5 w-3.5" />
                      <span>{social.label}</span>
                    </a>
                  );
                }

                return (
                  <span
                    key={social.id}
                    aria-disabled="true"
                    title={`${social.label} URL not yet provided — configure in src/data/portfolio.ts`}
                    className="inline-flex items-center gap-2 rounded-md border border-dashed border-[#252D3A] bg-[#10141C]/70 px-3 py-1.5 font-mono text-xs text-[#9AA5B5]"
                  >
                    <SocialIcon id={social.id} className="h-3.5 w-3.5 opacity-80" />
                    <span>{social.label}</span>
                    <span className="text-[10px] text-[#768295]">· pending</span>
                  </span>
                );
              })}
            </motion.div>
          </div>

          {/* Right Column: Signature Interactive Developer Workspace */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0 lg:col-span-6"
          >
            <DeveloperWorkspace />
          </motion.div>
        </div>

        {/* Bottom positioning bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.38 }}
          className="mt-14 hidden items-center justify-between border-t border-[#252D3A]/80 pt-5 lg:flex"
        >
          <p className="max-w-2xl font-mono text-xs text-[#9AA5B5]">
            <span className="mr-2 text-[#64D8D0]">$</span>
            &ldquo;{profile.positioningStatement}&rdquo;
          </p>
          <a
            href="#about"
            className="font-mono text-[10px] tracking-[0.16em] text-[#768295] uppercase transition-colors hover:text-[#F4F6FA]"
          >
            Scroll to explore ↓
          </a>
        </motion.div>
      </div>
    </section>
  );
}
