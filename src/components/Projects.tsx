import React from "react";
import { ArrowUpRight, Lock, Check } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";
import { Reveal } from "./Reveal";
import { TrainTrackerVisual } from "./TrainTrackerVisual";
import { DocConverterVisual } from "./DocConverterVisual";
import { GitHubIcon } from "./BrandIcons";

export function Projects() {
  const { projects } = PORTFOLIO_DATA;

  return (
    <section
      id="projects"
      className="relative border-t border-[#252D3A] py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          kicker={projects.kicker}
          heading={projects.heading}
          intro={projects.intro}
          align="split"
        />

        <div className="space-y-10 md:space-y-14">
          {projects.items.map((project, idx) => {
            const isEven = idx % 2 === 1;
            const accentColor = idx === 0 ? "#64D8D0" : "#69A7FF";

            return (
              <Reveal key={project.id} delay={0.06}>
                <article className="overflow-hidden rounded-3xl border border-[#252D3A] bg-[#151B25] p-6 transition-colors duration-200 hover:border-[#323C4E] sm:p-8 lg:p-10">
                  <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
                    {/* Text / Details Column */}
                    <div
                      className={`flex flex-col justify-between lg:col-span-6 ${
                        isEven ? "lg:order-2" : "lg:order-1"
                      }`}
                    >
                      <div>
                        {/* Index & Category */}
                        <div className="mb-4 flex flex-wrap items-center gap-3">
                          <span
                            className="rounded-md border border-[#252D3A] bg-[#10141C] px-2.5 py-1 font-mono text-xs font-semibold"
                            style={{ color: accentColor }}
                          >
                            PROJECT {project.index}
                          </span>
                          <span className="font-mono text-[11px] tracking-[0.1em] text-[#9AA5B5] uppercase">
                            {project.category}
                          </span>
                        </div>

                        {/* Title & Description */}
                        <h3 className="font-display text-2xl font-semibold tracking-tight text-[#F4F6FA] sm:text-3xl">
                          {project.title}
                        </h3>
                        <p className="mt-4 max-w-[60ch] text-[15px] leading-relaxed text-[#9AA5B5] sm:text-base">
                          {project.description}
                        </p>

                        {/* Technology Stack */}
                        <div className="mt-6">
                          <h4 className="mb-2.5 font-mono text-[10px] tracking-[0.14em] text-[#768295] uppercase">
                            Technology Stack
                          </h4>
                          <ul className="flex flex-wrap gap-2">
                            {project.technologies.map((tech) => (
                              <li
                                key={tech}
                                className="rounded-md border border-[#252D3A] bg-[#10141C] px-2.5 py-1 font-mono text-xs text-[#F4F6FA]"
                              >
                                {tech}
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Key Features */}
                        <div className="mt-6">
                          <h4 className="mb-3 font-mono text-[10px] tracking-[0.14em] text-[#768295] uppercase">
                            Key Features
                          </h4>
                          <ul className="grid gap-2 sm:grid-cols-2">
                            {project.features.map((feature) => (
                              <li
                                key={feature}
                                className="flex items-start gap-2 text-sm text-[#9AA5B5]"
                              >
                                <Check
                                  className="mt-0.5 h-4 w-4 shrink-0 text-[#8BE09A]"
                                  aria-hidden="true"
                                />
                                <span className="text-[#F4F6FA]/90">
                                  {feature}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Resume-reported Outcomes (Project 02) */}
                        {project.reportedOutcomes && (
                          <div className="mt-7 rounded-xl border border-[#252D3A] bg-[#10141C] p-4">
                            <div className="mb-3 flex items-center justify-between">
                              <span className="font-mono text-[10px] tracking-[0.14em] text-[#64D8D0] uppercase">
                                Reported Outcomes
                              </span>
                              <span className="font-mono text-[10px] text-[#768295]">
                                Per resume
                              </span>
                            </div>
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                              {project.reportedOutcomes.map((metric) => (
                                <div key={metric.label}>
                                  <div className="font-display text-2xl font-semibold text-[#F4F6FA]">
                                    {metric.value}
                                  </div>
                                  <div className="mt-0.5 text-xs leading-snug text-[#9AA5B5]">
                                    {metric.label}
                                  </div>
                                </div>
                              ))}
                            </div>
                            {project.outcomesDisclaimer && (
                              <p className="mt-3 border-t border-[#252D3A] pt-2.5 text-[11px] text-[#768295]">
                                {project.outcomesDisclaimer}
                              </p>
                            )}
                          </div>
                        )}
                      </div>

                      {/* Honest Repository / Demo Link Row */}
                      <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[#252D3A] pt-5">
                        {project.githubUrl ? (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-lg border border-[#252D3A] bg-[#10141C] px-4 py-2 font-mono text-xs text-[#F4F6FA] transition-colors hover:border-[#69A7FF] hover:text-[#69A7FF]"
                          >
                            <GitHubIcon className="h-3.5 w-3.5" />
                            Repository
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        ) : (
                          <span
                            aria-disabled="true"
                            title="Repository URL not yet provided — configure in src/data/portfolio.ts"
                            className="inline-flex items-center gap-2 rounded-lg border border-dashed border-[#252D3A] bg-[#10141C]/60 px-3.5 py-2 font-mono text-[11px] text-[#9AA5B5]"
                          >
                            <GitHubIcon className="h-3.5 w-3.5 opacity-75" />
                            Repository URL pending
                          </span>
                        )}

                        {project.liveUrl ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-lg bg-[#69A7FF] px-4 py-2 font-mono text-xs font-semibold text-[#090B10] transition-colors hover:bg-[#82B7FF]"
                          >
                            Live Demo
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        ) : (
                          <span
                            aria-disabled="true"
                            title="Live demo URL not yet provided — configure in src/data/portfolio.ts"
                            className="inline-flex items-center gap-2 rounded-lg border border-dashed border-[#252D3A] bg-[#10141C]/60 px-3.5 py-2 font-mono text-[11px] text-[#768295]"
                          >
                            <Lock className="h-3 w-3" aria-hidden="true" />
                            Live demo link not published
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Visual Column */}
                    <div
                      className={`lg:col-span-6 ${
                        isEven ? "lg:order-1" : "lg:order-2"
                      }`}
                    >
                      {project.visualType === "train-tracker" ? (
                        <TrainTrackerVisual />
                      ) : (
                        <DocConverterVisual />
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
