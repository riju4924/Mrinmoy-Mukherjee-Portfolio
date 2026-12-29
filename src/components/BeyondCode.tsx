import React from "react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { Reveal } from "./Reveal";

export function BeyondCode() {
  const { beyondCode } = PORTFOLIO_DATA;

  return (
    <section
      aria-labelledby="beyond-code-heading"
      className="relative border-t border-[#252D3A] bg-[#10141C]/65 py-16 md:py-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <div className="flex flex-col gap-4 border-b border-[#252D3A] pb-6 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="mb-2 flex items-center gap-3">
                <span className="h-px w-6 bg-[#64D8D0]" aria-hidden="true" />
                <span className="font-mono text-xs tracking-[0.16em] text-[#64D8D0] uppercase">
                  {beyondCode.kicker}
                </span>
              </div>
              <h2
                id="beyond-code-heading"
                className="font-display text-2xl font-semibold tracking-tight text-[#F4F6FA] sm:text-3xl"
              >
                {beyondCode.heading}
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#9AA5B5]">
              {beyondCode.description}
            </p>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {beyondCode.pillars.map((pillar) => (
              <div
                key={pillar.index}
                className="rounded-xl border border-[#252D3A] bg-[#151B25] p-4 transition-colors duration-200 hover:border-[#64D8D0]/45"
              >
                <span className="font-mono text-[10px] tracking-[0.14em] text-[#64D8D0]">
                  {pillar.index}
                </span>
                <h3 className="mt-2 font-display text-sm font-semibold text-[#F4F6FA]">
                  {pillar.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#9AA5B5]">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
