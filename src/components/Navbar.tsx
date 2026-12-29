"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export function Navbar() {
  const [activeId, setActiveId] = useState<string>("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { scrollYProgress } = useScroll();
  const progressScaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = PORTFOLIO_DATA.navigation.map((n) => n.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5, 0.75],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    if (mobileOpen) {
      window.addEventListener("keydown", handleKey);
    }
    return () => window.removeEventListener("keydown", handleKey);
  }, [mobileOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 h-[72px] transition-colors duration-200 ${
        scrolled || mobileOpen
          ? "border-b border-[#252D3A] bg-[#090B10]/92 backdrop-blur-md"
          : "border-b border-transparent bg-[#090B10]/40 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        {/* Brand monogram */}
        <a
          href="#home"
          className="group flex items-center gap-3 rounded-md py-1"
          aria-label="Mrinmoy Mukherjee — back to top"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-md border border-[#252D3A] bg-[#151B25] font-mono text-xs font-semibold text-[#F4F6FA] transition-colors group-hover:border-[#69A7FF] group-hover:text-[#69A7FF]">
            {PORTFOLIO_DATA.profile.shortName}
          </span>
          <span className="hidden flex-col sm:flex">
            <span className="font-display text-sm font-semibold tracking-tight text-[#F4F6FA]">
              {PORTFOLIO_DATA.profile.name}
            </span>
            <span className="font-mono text-[10px] tracking-[0.14em] text-[#9AA5B5] uppercase">
              Signal / Systems
            </span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {PORTFOLIO_DATA.navigation.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? "true" : undefined}
                    className={`relative rounded-md px-3 py-2 font-mono text-[11px] tracking-[0.12em] transition-colors ${
                      isActive
                        ? "text-[#F4F6FA]"
                        : "text-[#9AA5B5] hover:text-[#F4F6FA]"
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="activeNavIndicator"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute inset-x-3 -bottom-px h-[2px] rounded-full bg-[#69A7FF]"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Status badge (desktop) */}
        <div className="hidden items-center gap-2 rounded-full border border-[#252D3A] bg-[#10141C] px-3 py-1.5 lg:flex">
          <span
            className="animate-signal-pulse h-2 w-2 rounded-full bg-[#8BE09A]"
            aria-hidden="true"
          />
          <span className="font-mono text-[10px] tracking-[0.1em] text-[#9AA5B5] uppercase">
            Open to Internships
          </span>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[#252D3A] bg-[#151B25] text-[#F4F6FA] transition-colors hover:border-[#69A7FF] lg:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Scroll progress indicator */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progressScaleX }}
        className="h-[1px] origin-left bg-gradient-to-r from-[#69A7FF] via-[#64D8D0] to-[#8BE09A]"
      />

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="border-b border-[#252D3A] bg-[#090B10] px-5 py-5 lg:hidden"
          >
            <ul className="flex flex-col gap-1">
              {PORTFOLIO_DATA.navigation.map((item, idx) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={() => setMobileOpen(false)}
                      aria-current={isActive ? "true" : undefined}
                      className={`flex items-center justify-between rounded-lg px-3 py-3 font-mono text-xs tracking-[0.14em] transition-colors ${
                        isActive
                          ? "border border-[#252D3A] bg-[#151B25] text-[#69A7FF]"
                          : "text-[#9AA5B5] hover:bg-[#10141C] hover:text-[#F4F6FA]"
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="text-[10px] text-[#768295]">
                        0{idx}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
            <div className="mt-4 flex items-center gap-2 border-t border-[#252D3A] pt-4">
              <span
                className="animate-signal-pulse h-2 w-2 rounded-full bg-[#8BE09A]"
                aria-hidden="true"
              />
              <span className="font-mono text-[11px] tracking-[0.08em] text-[#9AA5B5]">
                Open to SWE / ML Internships · Kolkata, India
              </span>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
