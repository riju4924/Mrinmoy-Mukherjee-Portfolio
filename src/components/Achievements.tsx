import React from "react";
import { Award, BadgeCheck, Calendar } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";
import { Reveal } from "./Reveal";

export function Achievements() {
  const { milestones } = PORTFOLIO_DATA;

  return (
    <section
      id="milestones"
      className="relative border-t border-[#252D3A] py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeader kicker={milestones.kicker} heading={milestones.heading} />

        <div className="grid gap-5 md:grid-cols-2">
          {milestones.items.map((item, idx) => {
            const isCyan = item.accent === "cyan";
            const accentHex = isCyan ? "#64D8D0" : "#8BE09A";
            const Icon = item.type === "Achievement" ? Award : BadgeCheck;

            return (
              <Reveal key={item.id} delay={idx * 0.06}>
                <article className="flex h-full flex-col rounded-2xl border border-[#252D3A] bg-[#151B25] p-6 transition-colors duration-200 hover:border-[#323C4E] sm:p-7">
                  <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <div
                        className="flex h-10 w-10 items-center justify-center rounded-lg border bg-[#10141C]"
                        style={{
                          borderColor: `${accentHex}44`,
                          color: accentHex,
                        }}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span
                        className="font-mono text-[11px] tracking-[0.14em] uppercase"
                        style={{ color: accentHex }}
                      >
                        {item.type}
                      </span>
                    </div>

                    {item.date && (
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#9AA5B5]">
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        {item.date}
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-xl font-semibold text-[#F4F6FA]">
                    {item.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-[#69A7FF]">
                    {item.issuer}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#9AA5B5]">
                    {item.description}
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
