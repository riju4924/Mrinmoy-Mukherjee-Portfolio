import React from "react";
import { GraduationCap, MapPin, Target, Code2, LineChart, Server } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";
import { Reveal } from "./Reveal";

const STRENGTH_ICON = {
  blue: Code2,
  cyan: LineChart,
  green: Server,
} as const;

const ACCENT_CLASSES = {
  blue: {
    border: "hover:border-[#69A7FF]/55",
    badge: "text-[#69A7FF]",
    iconBg: "bg-[#69A7FF]/10 text-[#69A7FF] border-[#69A7FF]/25",
  },
  cyan: {
    border: "hover:border-[#64D8D0]/55",
    badge: "text-[#64D8D0]",
    iconBg: "bg-[#64D8D0]/10 text-[#64D8D0] border-[#64D8D0]/25",
  },
  green: {
    border: "hover:border-[#8BE09A]/55",
    badge: "text-[#8BE09A]",
    iconBg: "bg-[#8BE09A]/10 text-[#8BE09A] border-[#8BE09A]/25",
  },
} as const;

export function About() {
  const { about, education, profile } = PORTFOLIO_DATA;

  return (
    <section
      id="about"
      className="relative border-t border-[#252D3A] bg-[#10141C]/65 py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeader kicker={about.kicker} heading={about.heading} />

        {/* Editorial Two-Column Bio + Compact Education Summary */}
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="space-y-5 lg:col-span-7">
            {about.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className={
                  index === 0
                    ? "max-w-[64ch] text-lg leading-relaxed text-[#F4F6FA] sm:text-xl sm:leading-8"
                    : "max-w-[64ch] text-[15px] leading-7 text-[#9AA5B5] sm:text-base"
                }
              >
                {paragraph}
              </p>
            ))}
          </Reveal>

          {/* Compact Academic & Objective Panel */}
          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="rounded-2xl border border-[#252D3A] bg-[#151B25] p-6 sm:p-7">
              <div className="mb-5 flex items-center justify-between border-b border-[#252D3A] pb-4">
                <span className="font-mono text-[11px] tracking-[0.14em] text-[#64D8D0] uppercase">
                  Snapshot
                </span>
                <span className="font-mono text-[11px] text-[#768295]">
                  PROFILE.SPEC
                </span>
              </div>

              <dl className="space-y-5">
                <div className="flex items-start gap-3.5">
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#252D3A] bg-[#10141C] text-[#69A7FF]">
                    <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] tracking-[0.12em] text-[#768295] uppercase">
                      Education
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-[#F4F6FA]">
                      {education.primary.degree} — {education.primary.field}
                    </dd>
                    <dd className="text-sm text-[#9AA5B5]">
                      {education.primary.institution} · {education.primary.duration}
                    </dd>
                    <dd className="mt-1 font-mono text-xs text-[#8BE09A]">
                      CGPA: {education.primary.cgpa}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 border-t border-[#252D3A] pt-5">
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#252D3A] bg-[#10141C] text-[#64D8D0]">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] tracking-[0.12em] text-[#768295] uppercase">
                      Based In
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-[#F4F6FA]">
                      {profile.location}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 border-t border-[#252D3A] pt-5">
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#252D3A] bg-[#10141C] text-[#8BE09A]">
                    <Target className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] tracking-[0.12em] text-[#768295] uppercase">
                      Current Objective
                    </dt>
                    <dd className="mt-1 text-sm leading-relaxed text-[#F4F6FA]">
                      {profile.objective}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>
          </Reveal>
        </div>

        {/* Three Core Strengths */}
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {about.strengths.map((strength, idx) => {
            const Icon = STRENGTH_ICON[strength.accent];
            const accent = ACCENT_CLASSES[strength.accent];
            return (
              <Reveal key={strength.index} delay={idx * 0.06}>
                <article
                  className={`flex h-full flex-col rounded-2xl border border-[#252D3A] bg-[#151B25] p-6 transition-colors duration-200 ${accent.border}`}
                >
                  <div className="mb-5 flex items-center justify-between">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-lg border ${accent.iconBg}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className={`font-mono text-[10px] tracking-[0.14em] ${accent.badge}`}>
                      {strength.index} · {strength.tag}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-semibold leading-snug text-[#F4F6FA]">
                    {strength.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#9AA5B5]">
                    {strength.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
