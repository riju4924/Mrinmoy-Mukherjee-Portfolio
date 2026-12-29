import React from "react";
import { Reveal } from "./Reveal";

interface SectionHeaderProps {
  kicker: string;
  heading: string;
  intro?: string;
  align?: "left" | "split";
}

export function SectionHeader({
  kicker,
  heading,
  intro,
  align = "left",
}: SectionHeaderProps) {
  if (align === "split" && intro) {
    return (
      <Reveal className="mb-12 border-b border-[#252D3A] pb-8 md:mb-16">
        <div className="mb-3 flex items-center gap-3">
          <span className="h-px w-6 bg-[#69A7FF]" aria-hidden="true" />
          <span className="font-mono text-xs tracking-[0.16em] text-[#69A7FF] uppercase">
            {kicker}
          </span>
        </div>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="font-display text-balance text-3xl font-semibold tracking-tight text-[#F4F6FA] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.08]">
            {heading}
          </h2>
          <p className="max-w-md text-sm leading-relaxed text-[#9AA5B5] sm:text-[15px]">
            {intro}
          </p>
        </div>
      </Reveal>
    );
  }

  return (
    <Reveal className="mb-12 border-b border-[#252D3A] pb-8 md:mb-14">
      <div className="mb-3 flex items-center gap-3">
        <span className="h-px w-6 bg-[#69A7FF]" aria-hidden="true" />
        <span className="font-mono text-xs tracking-[0.16em] text-[#69A7FF] uppercase">
          {kicker}
        </span>
      </div>
      <h2 className="font-display text-balance text-3xl font-semibold tracking-tight text-[#F4F6FA] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.08]">
        {heading}
      </h2>
      {intro && (
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#9AA5B5] sm:text-base">
          {intro}
        </p>
      )}
    </Reveal>
  );
}
