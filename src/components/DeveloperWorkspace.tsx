"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { Activity, Terminal, Cpu, FileCode2 } from "lucide-react";

interface CodeLine {
  num: number;
  tokens: Array<{ text: string; color: string }>;
}

const PYTHON_LINES: CodeLine[] = [
  {
    num: 1,
    tokens: [
      { text: "from ", color: "#69A7FF" },
      { text: "sklearn.pipeline ", color: "#F4F6FA" },
      { text: "import ", color: "#69A7FF" },
      { text: "make_pipeline", color: "#64D8D0" },
    ],
  },
  {
    num: 2,
    tokens: [
      { text: "import ", color: "#69A7FF" },
      { text: "pandas ", color: "#F4F6FA" },
      { text: "as ", color: "#69A7FF" },
      { text: "pd", color: "#64D8D0" },
    ],
  },
  { num: 3, tokens: [{ text: "", color: "#F4F6FA" }] },
  {
    num: 4,
    tokens: [
      { text: "# Engineer profile configuration", color: "#768295" },
    ],
  },
  {
    num: 5,
    tokens: [
      { text: "def ", color: "#69A7FF" },
      { text: "build_solution", color: "#64D8D0" },
      { text: "(problem: ", color: "#F4F6FA" },
      { text: "str", color: "#8BE09A" },
      { text: ") -> ", color: "#F4F6FA" },
      { text: "dict", color: "#8BE09A" },
      { text: ":", color: "#F4F6FA" },
    ],
  },
  {
    num: 6,
    tokens: [
      { text: "    stack = [", color: "#F4F6FA" },
      { text: '"Python"', color: "#8BE09A" },
      { text: ", ", color: "#F4F6FA" },
      { text: '"SQL"', color: "#8BE09A" },
      { text: ", ", color: "#F4F6FA" },
      { text: '"Linux"', color: "#8BE09A" },
      { text: "]", color: "#F4F6FA" },
    ],
  },
  {
    num: 7,
    tokens: [
      { text: "    ui = ", color: "#F4F6FA" },
      { text: '"Streamlit"', color: "#8BE09A" },
    ],
  },
  {
    num: 8,
    tokens: [
      { text: "    return ", color: "#69A7FF" },
      { text: "{", color: "#F4F6FA" },
      { text: '"focus"', color: "#8BE09A" },
      { text: ": problem, ", color: "#F4F6FA" },
      { text: '"ready"', color: "#8BE09A" },
      { text: ": ", color: "#F4F6FA" },
      { text: "True", color: "#69A7FF" },
      { text: "}", color: "#F4F6FA" },
    ],
  },
];

const TERMINAL_ENTRIES = [
  {
    prompt: "mrinmoy@ubuntu:~$",
    cmd: "uname -s && python3 --version",
    out: "Linux · Python 3.x",
  },
  {
    prompt: "mrinmoy@ubuntu:~$",
    cmd: "htop | df -h | ping -c 1 gateway",
    out: "CLI toolkit: top, htop, ps, df, ping, netstat, ifconfig",
  },
  {
    prompt: "mrinmoy@ubuntu:~$",
    cmd: "cat status.txt",
    out: "focus=SWE/ML internships  location=Kolkata,IN",
  },
];

export function DeveloperWorkspace() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [visibleLines, setVisibleLines] = useState(
    prefersReducedMotion ? PYTHON_LINES.length : 1
  );

  // Subtle mouse-responsive tilt values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-4.5, 4.5]), {
    stiffness: 160,
    damping: 22,
  });
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [4.5, -4.5]), {
    stiffness: 160,
    damping: 22,
  });
  const floatOffsetX = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), {
    stiffness: 140,
    damping: 24,
  });
  const floatOffsetY = useSpring(useTransform(mouseY, [-0.5, 0.5], [-8, 8]), {
    stiffness: 140,
    damping: 24,
  });

  // Subtle scroll-linked parallax
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });
  const scrollYShift = useTransform(scrollYProgress, [0, 1], [0, 36]);

  useEffect(() => {
    if (prefersReducedMotion) {
      setVisibleLines(PYTHON_LINES.length);
      return;
    }

    let current = 1;
    const timer = window.setInterval(() => {
      current += 1;
      if (current >= PYTHON_LINES.length) {
        setVisibleLines(PYTHON_LINES.length);
        window.clearInterval(timer);
      } else {
        setVisibleLines(current);
      }
    }, 240);

    return () => window.clearInterval(timer);
  }, [prefersReducedMotion]);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative mx-auto w-full min-w-0 max-w-[600px] lg:max-w-none"
      style={{ perspective: 1200 }}
    >
      {/* Subtle floating programming symbols (desktop only, positioned clear of card borders) */}
      <motion.span
        aria-hidden="true"
        style={
          prefersReducedMotion
            ? undefined
            : { x: floatOffsetX, y: floatOffsetY }
        }
        className="pointer-events-none absolute -top-7 left-3 hidden select-none font-mono text-xs text-[#69A7FF]/50 md:block"
      >
        {"{ ... }"}
      </motion.span>
      <motion.span
        aria-hidden="true"
        style={
          prefersReducedMotion
            ? undefined
            : { x: floatOffsetX, y: floatOffsetY }
        }
        className="pointer-events-none absolute -top-7 right-4 hidden select-none font-mono text-xs text-[#64D8D0]/50 md:block"
      >
        {"λ -> y"}
      </motion.span>
      <motion.span
        aria-hidden="true"
        style={
          prefersReducedMotion
            ? undefined
            : { x: floatOffsetX, y: floatOffsetY }
        }
        className="pointer-events-none absolute -bottom-7 right-4 hidden select-none font-mono text-[11px] text-[#8BE09A]/45 md:block"
      >
        {"SELECT * FROM systems;"}
      </motion.span>

      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : {
                rotateX,
                rotateY,
                y: scrollYShift,
                transformStyle: "preserve-3d",
              }
        }
        className="relative min-w-0 space-y-3"
      >
        {/* Minimal System Status Strip */}
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#252D3A] bg-[#10141C] px-4 py-2.5">
          <div className="flex items-center gap-2">
            <span
              className="animate-signal-pulse h-2 w-2 rounded-full bg-[#8BE09A]"
              aria-hidden="true"
            />
            <span className="font-mono text-[11px] tracking-[0.08em] text-[#F4F6FA]">
              WORKSPACE_PREVIEW
            </span>
          </div>
          <div className="flex items-center gap-3 font-mono text-[10px] tracking-[0.1em] text-[#9AA5B5] uppercase">
            <span>Ubuntu</span>
            <span className="text-[#252D3A]">|</span>
            <span>Python</span>
            <span className="text-[#252D3A]">|</span>
            <span className="text-[#64D8D0]">SQL</span>
          </div>
        </div>

        {/* Code Editor Window */}
        <div className="w-full min-w-0 overflow-hidden rounded-2xl border border-[#252D3A] bg-[#151B25] shadow-2xl shadow-black/40">
          {/* Editor Chrome */}
          <div className="flex items-center justify-between border-b border-[#252D3A] bg-[#10141C] px-4 py-2.5">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-[#252D3A]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#252D3A]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#252D3A]" />
              </div>
              <div className="ml-2 flex items-center gap-1.5 rounded-md border border-[#252D3A] bg-[#151B25] px-2.5 py-1">
                <FileCode2
                  className="h-3 w-3 text-[#69A7FF]"
                  aria-hidden="true"
                />
                <span className="font-mono text-[11px] text-[#F4F6FA]">
                  engineer.py
                </span>
              </div>
            </div>
            <span className="font-mono text-[10px] tracking-[0.1em] text-[#768295] uppercase">
              UTF-8
            </span>
          </div>

          {/* Syntax-highlighted Python Code */}
          <div className="w-full overflow-x-auto px-3.5 py-4 font-mono text-[11px] leading-6 sm:px-5 sm:text-[13px]">
            <pre className="m-0">
              <code>
                {PYTHON_LINES.map((line, index) => {
                  const isShown = index < visibleLines;
                  const isTypingLine =
                    index === visibleLines - 1 &&
                    visibleLines < PYTHON_LINES.length;
                  return (
                    <div
                      key={line.num}
                      className={`flex transition-opacity duration-200 ${
                        isShown ? "opacity-100" : "opacity-0"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className="mr-4 inline-block w-4 shrink-0 select-none text-right text-[#768295]/70"
                      >
                        {line.num}
                      </span>
                      <span className="whitespace-pre">
                        {line.tokens.map((tok, ti) => (
                          <span key={ti} style={{ color: tok.color }}>
                            {tok.text}
                          </span>
                        ))}
                        {(isTypingLine ||
                          (index === PYTHON_LINES.length - 1 &&
                            visibleLines === PYTHON_LINES.length)) && (
                          <span
                            aria-hidden="true"
                            className="animate-terminal-cursor ml-0.5 inline-block h-[14px] w-[7px] translate-y-[2px] bg-[#69A7FF]"
                          />
                        )}
                      </span>
                    </div>
                  );
                })}
              </code>
            </pre>
          </div>
        </div>

        {/* Lower Split: Terminal + Conceptual Signal Plot */}
        <div className="grid min-w-0 gap-3 sm:grid-cols-12">
          {/* Terminal Panel */}
          <div className="min-w-0 overflow-hidden rounded-xl border border-[#252D3A] bg-[#0E1219] sm:col-span-7">
            <div className="flex items-center justify-between border-b border-[#252D3A] bg-[#10141C] px-3.5 py-2">
              <div className="flex items-center gap-1.5">
                <Terminal
                  className="h-3.5 w-3.5 text-[#8BE09A]"
                  aria-hidden="true"
                />
                <span className="font-mono text-[10px] tracking-[0.12em] text-[#9AA5B5] uppercase">
                  bash — preview
                </span>
              </div>
              <span className="font-mono text-[10px] text-[#768295]">
                cli
              </span>
            </div>
            <div className="space-y-2 px-3.5 py-3 font-mono text-[11px] leading-relaxed break-words">
              {TERMINAL_ENTRIES.map((entry, idx) => (
                <div key={idx} className="min-w-0">
                  <div className="flex flex-wrap gap-x-1.5">
                    <span className="text-[#8BE09A]">{entry.prompt}</span>
                    <span className="break-all text-[#F4F6FA] sm:break-normal">{entry.cmd}</span>
                  </div>
                  <div className="break-words text-[#9AA5B5]">{entry.out}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Minimal Data Visualization & Profile Snapshot */}
          <div className="flex min-w-0 flex-col justify-between rounded-xl border border-[#252D3A] bg-[#151B25] p-3.5 sm:col-span-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <Activity
                  className="h-3.5 w-3.5 text-[#64D8D0]"
                  aria-hidden="true"
                />
                <span className="font-mono text-[10px] tracking-[0.1em] text-[#9AA5B5] uppercase">
                  model_curve
                </span>
              </div>
              <span className="font-mono text-[9px] tracking-[0.08em] text-[#768295] uppercase">
                illustrative
              </span>
            </div>

            {/* Decorative SVG signal waveform / curve */}
            <svg
              viewBox="0 0 180 68"
              className="my-2 h-16 w-full"
              role="img"
              aria-label="Illustrative conceptual curve graphic representing machine learning workflows"
            >
              <defs>
                <linearGradient id="curveFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#64D8D0" stopOpacity="0.24" />
                  <stop offset="100%" stopColor="#64D8D0" stopOpacity="0" />
                </linearGradient>
              </defs>
              {/* Reference grid lines */}
              <line x1="0" y1="18" x2="180" y2="18" stroke="#252D3A" strokeDasharray="3 3" />
              <line x1="0" y1="38" x2="180" y2="38" stroke="#252D3A" strokeDasharray="3 3" />
              <line x1="0" y1="58" x2="180" y2="58" stroke="#252D3A" />
              {/* Conceptual forecast curve */}
              <path
                d="M0 52 C28 48, 42 36, 66 38 C90 40, 108 20, 134 22 C152 24, 164 12, 180 10 L180 58 L0 58 Z"
                fill="url(#curveFill)"
              />
              <motion.path
                d="M0 52 C28 48, 42 36, 66 38 C90 40, 108 20, 134 22 C152 24, 164 12, 180 10"
                fill="none"
                stroke="#64D8D0"
                strokeWidth="2"
                strokeLinecap="round"
                initial={prefersReducedMotion ? false : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
              />
              <circle cx="134" cy="22" r="3" fill="#090B10" stroke="#69A7FF" strokeWidth="2" />
              <circle cx="180" cy="10" r="3" fill="#8BE09A" />
            </svg>

            <div className="flex items-center justify-between border-t border-[#252D3A] pt-2.5">
              <div className="flex items-center gap-1.5 text-[#9AA5B5]">
                <Cpu className="h-3 w-3 text-[#69A7FF]" aria-hidden="true" />
                <span className="font-mono text-[10px]">TNU · CSE</span>
              </div>
              <span className="font-mono text-[10px] text-[#F4F6FA]">
                8.93 / 10
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
