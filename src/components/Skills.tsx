import React from "react";
import {
  Braces,
  BrainCircuit,
  Cpu,
  Database,
  TerminalSquare,
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";
import { Reveal } from "./Reveal";

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  languages: Braces,
  "data-ml": BrainCircuit,
  "cs-fundamentals": Cpu,
  databases: Database,
  tools: TerminalSquare,
};

const ACCENT_MAP = {
  blue: {
    dot: "bg-[#69A7FF]",
    text: "text-[#69A7FF]",
    chipHover: "hover:border-[#69A7FF]/60 hover:text-[#F4F6FA]",
    cardHover: "hover:border-[#69A7FF]/45",
  },
  cyan: {
    dot: "bg-[#64D8D0]",
    text: "text-[#64D8D0]",
    chipHover: "hover:border-[#64D8D0]/60 hover:text-[#F4F6FA]",
    cardHover: "hover:border-[#64D8D0]/45",
  },
  green: {
    dot: "bg-[#8BE09A]",
    text: "text-[#8BE09A]",
    chipHover: "hover:border-[#8BE09A]/60 hover:text-[#F4F6FA]",
    cardHover: "hover:border-[#8BE09A]/45",
  },
} as const;

export function Skills() {
  const { skills } = PORTFOLIO_DATA;

  return (
    <section
      id="skills"
      className="relative border-t border-[#252D3A] py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          kicker={skills.kicker}
          heading={skills.heading}
          intro={skills.intro}
          align="split"
        />

        {/* Bento-inspired structured skill grid */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {skills.categories.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.id] ?? Braces;
            const accent = ACCENT_MAP[category.accent];
            // Balanced 6-column row layout: 3 + 3 on row 1? Let's do:
            // languages (2), data-ml (2), databases (2), cs-fundamentals (3), tools (3)
            const spanClass =
              category.id === "cs-fundamentals" || category.id === "tools"
                ? "lg:col-span-3"
                : "lg:col-span-2";

            return (
              <Reveal
                key={category.id}
                delay={idx * 0.05}
                className={`${spanClass} ${
                  category.id === "tools" ? "md:col-span-2 lg:col-span-3" : ""
                }`}
              >
                <article
                  className={`flex h-full flex-col rounded-2xl border border-[#252D3A] bg-[#151B25] p-6 transition-colors duration-200 ${accent.cardHover}`}
                >
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <Icon
                        className={`h-4 w-4 ${accent.text}`}
                        aria-hidden="true"
                      />
                      <span
                        className={`font-mono text-[11px] tracking-[0.14em] ${accent.text}`}
                      >
                        {category.index}
                      </span>
                    </div>
                    <span className="font-mono text-[10px] tracking-[0.1em] text-[#768295] uppercase">
                      {category.skills.length} items
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-semibold text-[#F4F6FA]">
                    {category.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#9AA5B5]">
                    {category.description}
                  </p>

                  <ul className="mt-6 flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <li
                        key={skill}
                        className={`inline-flex items-center gap-2 rounded-lg border border-[#252D3A] bg-[#10141C] px-3 py-1.5 font-mono text-xs text-[#F4F6FA]/90 transition-colors duration-150 ${accent.chipHover}`}
                      >
                        <span
                          aria-hidden="true"
                          className={`h-1.5 w-1.5 rounded-full ${accent.dot}`}
                        />
                        {skill}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
