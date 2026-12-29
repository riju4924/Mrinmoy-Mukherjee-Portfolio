"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Radio, Route, Gauge, Clock, MapPin } from "lucide-react";

interface SchematicNode {
  code: string;
  label: string;
  role: string;
  status: "passed" | "current" | "next" | "upcoming";
  note: string;
}

const SCHEMATIC_STATIONS: SchematicNode[] = [
  {
    code: "SRC",
    label: "Origin",
    role: "Departure point",
    status: "passed",
    note: "Initial route node returned in journey details.",
  },
  {
    code: "STN-02",
    label: "Stop 02",
    role: "Completed stop",
    status: "passed",
    note: "Tracked sequentially within the complete route view.",
  },
  {
    code: "CUR",
    label: "Current",
    role: "Current station",
    status: "current",
    note: "Highlighted with live running status, delay, and speed fields.",
  },
  {
    code: "NXT",
    label: "Next",
    role: "Next station",
    status: "next",
    note: "Upcoming scheduled halt surfaced beside current status.",
  },
  {
    code: "DST",
    label: "Destination",
    role: "Final station",
    status: "upcoming",
    note: "Terminal node completing the Indian Railways route summary.",
  },
];

export function TrainTrackerVisual() {
  const [selectedIndex, setSelectedIndex] = useState(2);
  const selected = SCHEMATIC_STATIONS[selectedIndex];
  const progressPercent = (selectedIndex / (SCHEMATIC_STATIONS.length - 1)) * 100;

  return (
    <div className="signal-grid-fine relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#252D3A] bg-[#0D1118] p-5 sm:p-6">
      {/* Explicit Schematic Disclaimer Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#252D3A] pb-4">
        <div className="flex items-center gap-2">
          <Radio className="h-3.5 w-3.5 text-[#64D8D0]" aria-hidden="true" />
          <span className="font-mono text-[10px] tracking-[0.14em] text-[#F4F6FA] uppercase">
            RailRadar API · Route Schematic
          </span>
        </div>
        <span className="rounded border border-[#252D3A] bg-[#151B25] px-2 py-0.5 font-mono text-[9px] tracking-[0.1em] text-[#9AA5B5] uppercase">
          Illustrative UI · Not live data
        </span>
      </div>

      {/* Data Flow Pipeline Strip */}
      <div className="mt-5 grid grid-cols-3 gap-2 font-mono text-[10px]">
        <div className="rounded-lg border border-[#252D3A] bg-[#151B25] px-3 py-2 text-center">
          <div className="text-[#768295]">INPUT</div>
          <div className="mt-0.5 text-[#F4F6FA]">train_number</div>
        </div>
        <div className="rounded-lg border border-[#69A7FF]/40 bg-[#151B25] px-3 py-2 text-center">
          <div className="text-[#69A7FF]">REQUESTS</div>
          <div className="mt-0.5 text-[#F4F6FA]">RailRadar API</div>
        </div>
        <div className="rounded-lg border border-[#64D8D0]/40 bg-[#151B25] px-3 py-2 text-center">
          <div className="text-[#64D8D0]">STREAMLIT</div>
          <div className="mt-0.5 text-[#F4F6FA]">Route UI</div>
        </div>
      </div>

      {/* Interactive Railway Route Track */}
      <div className="my-8">
        <div className="mb-3 flex items-center justify-between font-mono text-[10px] text-[#768295]">
          <span className="inline-flex items-center gap-1.5">
            <Route className="h-3.5 w-3.5 text-[#69A7FF]" aria-hidden="true" />
            Select a station marker to inspect UI fields
          </span>
          <span className="text-[#8BE09A]">
            {Math.round(progressPercent)}% route view
          </span>
        </div>

        <div className="relative px-2 py-6">
          {/* Base rail line */}
          <div
            aria-hidden="true"
            className="absolute top-1/2 right-4 left-4 h-[2px] -translate-y-1/2 bg-[#252D3A]"
          />
          {/* Progress rail line */}
          <motion.div
            aria-hidden="true"
            initial={false}
            animate={{ width: `calc(${progressPercent}% * 0.92)` }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-1/2 left-4 h-[2px] -translate-y-1/2 bg-gradient-to-r from-[#69A7FF] via-[#64D8D0] to-[#8BE09A]"
          />

          {/* Station Nodes */}
          <div
            role="tablist"
            aria-label="Illustrative railway route stations"
            className="relative flex items-center justify-between"
          >
            {SCHEMATIC_STATIONS.map((station, idx) => {
              const isSelected = idx === selectedIndex;
              const isReached = idx <= selectedIndex;
              const isCurrent = station.status === "current";

              return (
                <button
                  key={station.code}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedIndex(idx)}
                  className="group relative flex cursor-pointer flex-col items-center focus-visible:outline-offset-4"
                >
                  <span
                    className={`relative flex h-6 w-6 items-center justify-center rounded-full border-2 transition-transform duration-150 ${
                      isSelected
                        ? "scale-110 border-[#64D8D0] bg-[#090B10]"
                        : isReached
                          ? "border-[#69A7FF] bg-[#151B25]"
                          : "border-[#323C4E] bg-[#0D1118] group-hover:border-[#9AA5B5]"
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        isCurrent && isSelected
                          ? "animate-signal-pulse bg-[#8BE09A]"
                          : isSelected
                            ? "bg-[#64D8D0]"
                            : isReached
                              ? "bg-[#69A7FF]"
                              : "bg-[#323C4E]"
                      }`}
                    />
                  </span>
                  <span
                    className={`mt-2.5 font-mono text-[10px] tracking-[0.06em] transition-colors ${
                      isSelected ? "text-[#F4F6FA]" : "text-[#768295] group-hover:text-[#9AA5B5]"
                    }`}
                  >
                    {station.code}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Selected Station Detail Panel (Field Schema, not fake values) */}
      <div className="rounded-xl border border-[#252D3A] bg-[#151B25] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 text-[#64D8D0]" aria-hidden="true" />
            <span className="font-mono text-xs font-medium text-[#F4F6FA]">
              {selected.code} — {selected.role}
            </span>
          </div>
          <span className="rounded-full border border-[#252D3A] bg-[#10141C] px-2.5 py-0.5 font-mono text-[10px] text-[#8BE09A] uppercase">
            API Field View
          </span>
        </div>

        <p className="mt-2 text-xs leading-relaxed text-[#9AA5B5]">
          {selected.note}
        </p>

        <div className="mt-3.5 grid grid-cols-3 gap-2 border-t border-[#252D3A] pt-3 font-mono text-[10px]">
          <div className="flex items-center gap-1.5 text-[#9AA5B5]">
            <Clock className="h-3 w-3 text-[#69A7FF]" aria-hidden="true" />
            <span>delay: API</span>
          </div>
          <div className="flex items-center gap-1.5 text-[#9AA5B5]">
            <Gauge className="h-3 w-3 text-[#64D8D0]" aria-hidden="true" />
            <span>speed: API</span>
          </div>
          <div className="flex items-center justify-end gap-1.5 text-[#9AA5B5]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#8BE09A]" aria-hidden="true" />
            <span>status: API</span>
          </div>
        </div>
      </div>
    </div>
  );
}
