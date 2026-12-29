import React from "react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export function Footer() {
  const { profile, navigation } = PORTFOLIO_DATA;

  return (
    <footer className="border-t border-[#252D3A] bg-[#10141C] py-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-10">
        <div>
          <p className="font-display text-sm font-semibold text-[#F4F6FA]">
            {profile.name}
          </p>
          <p className="mt-1 font-mono text-[11px] text-[#9AA5B5]">
            {profile.location} · Built with Next.js, TypeScript &amp; Tailwind CSS
          </p>
        </div>

        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {navigation.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="font-mono text-[10px] tracking-[0.14em] text-[#9AA5B5] uppercase transition-colors hover:text-[#69A7FF]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <p className="font-mono text-[11px] text-[#768295]">
          © {new Date().getFullYear()} {profile.name}
        </p>
      </div>
    </footer>
  );
}
