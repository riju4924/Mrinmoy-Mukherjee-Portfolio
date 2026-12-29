import React from "react";
import { Calendar, MapPin, Terminal, TrendingUp } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";
import { Reveal } from "./Reveal";

export function Experience() {
  const { experience } = PORTFOLIO_DATA;

  return (
    <section
      id="experience"
      className="relative border-t border-[#252D3A] bg-[#10141C]/65 py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          kicker={experience.kicker}
          heading={experience.heading}
          intro={experience.intro}
          align="split"
        />

        {/* Vertical engineering timeline */}
        <div className="relative space-y-8 before:absolute before:top-2 before:bottom-2 before:left-[15px] before:w-px before:bg-[#252D3A] md:space-y-10 md:before:left-[23px]">
          {experience.items.map((item, idx) => {
            const isGreen = item.accent === "green";
            const accentHex = isGreen ? "#8BE09A" : "#69A7FF";
            const Icon = isGreen ? Terminal : TrendingUp;

            return (
              <Reveal key={item.id} delay={idx * 0.08}>
                <div className="relative pl-12 md:pl-16">
                  {/* Timeline node */}
                  <div
                    aria-hidden="true"
                    className="absolute top-6 left-0 flex h-8 w-8 items-center justify-center rounded-full border border-[#252D3A] bg-[#151B25] md:h-12 md:w-12"
                  >
                    <Icon
                      className="h-3.5 w-3.5 md:h-5 md:w-5"
                      style={{ color: accentHex }}
                    />
                  </div>

                  {/* Experience Card */}
                  <article className="rounded-2xl border border-[#252D3A] bg-[#151B25] p-6 transition-colors duration-200 hover:border-[#323C4E] sm:p-8">
                    {/* Top Metadata Bar */}
                    <div className="flex flex-col gap-4 border-b border-[#252D3A] pb-6 lg:flex-row lg:items-start lg:justify-between">
                      <div>
                        <div className="mb-2 flex flex-wrap items-center gap-2.5">
                          <span
                            className="font-mono text-[11px] tracking-[0.14em] uppercase"
                            style={{ color: accentHex }}
                          >
                            {item.index}
                          </span>
                          <span className="text-[#252D3A]">/</span>
                          <span className="font-mono text-[11px] tracking-[0.06em] text-[#9AA5B5]">
                            {item.domain}
                          </span>
                        </div>

                        <h3 className="font-display text-xl font-semibold text-[#F4F6FA] sm:text-2xl">
                          {item.role}
                        </h3>
                        <p className="mt-1 text-base font-medium text-[#9AA5B5]">
                          {item.company}
                        </p>
                      </div>

                      <div className="flex flex-col gap-1.5 font-mono text-xs text-[#9AA5B5] lg:items-end">
                        <span className="inline-flex items-center gap-2 text-[#F4F6FA]">
                          <Calendar
                            className="h-3.5 w-3.5"
                            style={{ color: accentHex }}
                            aria-hidden="true"
                          />
                          {item.duration}
                        </span>
                        <span className="inline-flex items-center gap-2">
                          <MapPin
                            className="h-3.5 w-3.5 text-[#768295]"
                            aria-hidden="true"
                          />
                          {item.location}
                        </span>
                      </div>
                    </div>

                    {/* Summary */}
                    <p className="mt-6 max-w-3xl text-sm leading-relaxed text-[#9AA5B5] sm:text-[15px]">
                      {item.summary}
                    </p>

                    {/* Responsibilities */}
                    <ul className="mt-5 space-y-3">
                      {item.responsibilities.map((point, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-3 text-sm leading-relaxed text-[#F4F6FA]/92 sm:text-[15px]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                            style={{ backgroundColor: accentHex }}
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Optional Linux CLI command ribbon for WEBEL */}
                    {item.commands && item.commands.length > 0 && (
                      <div className="mt-6 rounded-xl border border-[#252D3A] bg-[#0E1219] px-4 py-3">
                        <div className="mb-2 flex items-center justify-between">
                          <span className="font-mono text-[10px] tracking-[0.14em] text-[#8BE09A] uppercase">
                            CLI Monitoring &amp; Network Utilities
                          </span>
                          <span className="font-mono text-[10px] text-[#768295]">
                            ubuntu-linux
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {item.commands.map((cmd) => (
                            <code
                              key={cmd}
                              className="rounded border border-[#252D3A] bg-[#151B25] px-2.5 py-1 font-mono text-xs text-[#8BE09A]"
                            >
                              $ {cmd}
                            </code>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Tags */}
                    <div className="mt-6 flex flex-wrap gap-2 border-t border-[#252D3A] pt-5">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-[#252D3A] bg-[#10141C] px-2.5 py-1 font-mono text-[11px] text-[#9AA5B5]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </article>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
