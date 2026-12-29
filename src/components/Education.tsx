import React from "react";
import { BookOpen, Calendar, GraduationCap, MapPin } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";
import { Reveal } from "./Reveal";

export function Education() {
  const { education } = PORTFOLIO_DATA;
  const item = education.primary;

  return (
    <section
      id="education"
      className="relative border-t border-[#252D3A] bg-[#10141C]/65 py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeader kicker={education.kicker} heading={education.heading} />

        <Reveal>
          <article className="overflow-hidden rounded-3xl border border-[#252D3A] bg-[#151B25] p-6 sm:p-8 lg:p-10">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
              {/* Left: Institution & Degree */}
              <div className="lg:col-span-7">
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#69A7FF]/30 bg-[#69A7FF]/10 text-[#69A7FF]">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-[11px] tracking-[0.14em] text-[#69A7FF] uppercase">
                    Undergraduate Degree
                  </span>
                </div>

                <h3 className="font-display text-2xl font-semibold tracking-tight text-[#F4F6FA] sm:text-3xl">
                  {item.institution}
                </h3>
                <p className="mt-2 text-lg font-medium text-[#F4F6FA]/90">
                  {item.degree} — {item.field}
                </p>

                <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2.5 font-mono text-xs text-[#9AA5B5]">
                  <span className="inline-flex items-center gap-2">
                    <Calendar
                      className="h-3.5 w-3.5 text-[#64D8D0]"
                      aria-hidden="true"
                    />
                    {item.duration}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <MapPin
                      className="h-3.5 w-3.5 text-[#64D8D0]"
                      aria-hidden="true"
                    />
                    {item.location}
                  </span>
                </div>
              </div>

              {/* Right: Cumulative CGPA Highlight Panel */}
              <div className="rounded-2xl border border-[#252D3A] bg-[#10141C] p-6 lg:col-span-5">
                <div className="flex items-center justify-between border-b border-[#252D3A] pb-3">
                  <span className="font-mono text-[10px] tracking-[0.14em] text-[#9AA5B5] uppercase">
                    Cumulative CGPA
                  </span>
                  <span className="font-mono text-[10px] text-[#8BE09A]">
                    ACADEMIC RECORD
                  </span>
                </div>
                <div className="mt-4 flex items-baseline gap-2">
                  <span className="font-display text-4xl font-bold tracking-tight text-[#F4F6FA] sm:text-5xl">
                    8.93
                  </span>
                  <span className="font-mono text-lg text-[#9AA5B5]">/ 10</span>
                </div>
                <p className="mt-2 font-mono text-xs text-[#9AA5B5]">
                  B.Tech in {item.field}
                </p>
              </div>
            </div>

            {/* Relevant Coursework */}
            <div className="mt-8 border-t border-[#252D3A] pt-7">
              <div className="mb-4 flex items-center gap-2">
                <BookOpen
                  className="h-4 w-4 text-[#64D8D0]"
                  aria-hidden="true"
                />
                <h4 className="font-mono text-[11px] tracking-[0.14em] text-[#9AA5B5] uppercase">
                  Relevant Coursework
                </h4>
              </div>
              <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {item.coursework.map((course, idx) => (
                  <li
                    key={course}
                    className="flex items-center gap-3 rounded-xl border border-[#252D3A] bg-[#10141C] px-4 py-3 text-sm text-[#F4F6FA]"
                  >
                    <span className="font-mono text-[11px] text-[#69A7FF]">
                      0{idx + 1}
                    </span>
                    <span>{course}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
