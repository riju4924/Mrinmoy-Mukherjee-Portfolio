"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeftRight,
  ArrowRight,
  CheckCircle2,
  Cpu,
  FileText,
  FileType,
} from "lucide-react";

type ConversionMode = "pdf-to-docx" | "docx-to-pdf";

export function DocConverterVisual() {
  const [mode, setMode] = useState<ConversionMode>("pdf-to-docx");

  const isPdfToDocx = mode === "pdf-to-docx";
  const sourceExt = isPdfToDocx ? "PDF" : "DOCX";
  const targetExt = isPdfToDocx ? "DOCX" : "PDF";
  const engine = isPdfToDocx ? "pdf2docx" : "docx2pdf";
  const accent = isPdfToDocx ? "#69A7FF" : "#64D8D0";

  return (
    <div className="signal-grid-fine relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#252D3A] bg-[#0D1118] p-5 sm:p-6">
      {/* Header + Interactive Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#252D3A] pb-4">
        <div className="flex items-center gap-2">
          <ArrowLeftRight
            className="h-3.5 w-3.5 text-[#69A7FF]"
            aria-hidden="true"
          />
          <span className="font-mono text-[10px] tracking-[0.14em] text-[#F4F6FA] uppercase">
            Conversion Pipeline Schematic
          </span>
        </div>

        <div
          role="group"
          aria-label="Select conversion direction"
          className="inline-flex rounded-lg border border-[#252D3A] bg-[#10141C] p-0.5"
        >
          <button
            type="button"
            onClick={() => setMode("pdf-to-docx")}
            aria-pressed={isPdfToDocx}
            className={`cursor-pointer rounded-md px-2.5 py-1 font-mono text-[10px] tracking-[0.06em] transition-colors ${
              isPdfToDocx
                ? "bg-[#69A7FF] font-semibold text-[#090B10]"
                : "text-[#9AA5B5] hover:text-[#F4F6FA]"
            }`}
          >
            PDF → DOCX
          </button>
          <button
            type="button"
            onClick={() => setMode("docx-to-pdf")}
            aria-pressed={!isPdfToDocx}
            className={`cursor-pointer rounded-md px-2.5 py-1 font-mono text-[10px] tracking-[0.06em] transition-colors ${
              !isPdfToDocx
                ? "bg-[#64D8D0] font-semibold text-[#090B10]"
                : "text-[#9AA5B5] hover:text-[#F4F6FA]"
            }`}
          >
            DOCX → PDF
          </button>
        </div>
      </div>

      {/* Document Pipeline Diagram */}
      <div className="my-8 grid grid-cols-1 items-center gap-4 sm:grid-cols-[1fr_auto_1fr_auto_1fr]">
        {/* Source File Card */}
        <motion.div
          key={`src-${mode}`}
          initial={{ opacity: 0.4, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="flex flex-col items-center rounded-xl border border-[#252D3A] bg-[#151B25] p-4 text-center"
        >
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl border border-[#252D3A] bg-[#10141C]">
            <FileText className="h-6 w-6" style={{ color: accent }} aria-hidden="true" />
          </div>
          <span className="font-mono text-xs font-semibold text-[#F4F6FA]">
            .{sourceExt.toLowerCase()}
          </span>
          <span className="mt-1 font-mono text-[10px] text-[#768295] uppercase">
            Source Input
          </span>
          {/* Miniature document lines */}
          <div aria-hidden="true" className="mt-3 w-full space-y-1.5">
            <div className="h-1 w-3/4 rounded bg-[#252D3A]" />
            <div className="h-1 w-full rounded bg-[#252D3A]" />
            <div className="h-1 w-2/3 rounded bg-[#252D3A]" />
          </div>
        </motion.div>

        <div className="hidden justify-center sm:flex" aria-hidden="true">
          <ArrowRight className="h-4 w-4 text-[#768295]" />
        </div>

        {/* Engine Node */}
        <motion.div
          key={`eng-${mode}`}
          initial={{ opacity: 0.4, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.25 }}
          className="flex flex-col items-center rounded-xl border bg-[#10141C] p-4 text-center"
          style={{ borderColor: `${accent}66` }}
        >
          <div
            className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl border bg-[#151B25]"
            style={{ borderColor: `${accent}44` }}
          >
            <Cpu className="h-6 w-6" style={{ color: accent }} aria-hidden="true" />
          </div>
          <span className="font-mono text-xs font-semibold" style={{ color: accent }}>
            {engine}
          </span>
          <span className="mt-1 font-mono text-[10px] text-[#9AA5B5] uppercase">
            Python Engine
          </span>
          <span className="mt-3 rounded border border-[#252D3A] bg-[#151B25] px-2 py-0.5 font-mono text-[9px] text-[#8BE09A]">
            Streamlit UI
          </span>
        </motion.div>

        <div className="hidden justify-center sm:flex" aria-hidden="true">
          <ArrowRight className="h-4 w-4 text-[#768295]" />
        </div>

        {/* Output File Card */}
        <motion.div
          key={`dst-${mode}`}
          initial={{ opacity: 0.4, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="flex flex-col items-center rounded-xl border border-[#252D3A] bg-[#151B25] p-4 text-center"
        >
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl border border-[#8BE09A]/30 bg-[#10141C]">
            <FileType className="h-6 w-6 text-[#8BE09A]" aria-hidden="true" />
          </div>
          <span className="font-mono text-xs font-semibold text-[#F4F6FA]">
            .{targetExt.toLowerCase()}
          </span>
          <span className="mt-1 font-mono text-[10px] text-[#768295] uppercase">
            Output File
          </span>
          <div aria-hidden="true" className="mt-3 w-full space-y-1.5">
            <div className="h-1 w-3/4 rounded bg-[#8BE09A]/30" />
            <div className="h-1 w-full rounded bg-[#8BE09A]/25" />
            <div className="h-1 w-2/3 rounded bg-[#8BE09A]/20" />
          </div>
        </motion.div>
      </div>

      {/* Stage Checklist Footer */}
      <div className="grid grid-cols-1 gap-2 border-t border-[#252D3A] pt-4 sm:grid-cols-3">
        {[
          "Upload source document",
          `Process via ${engine}`,
          `Download .${targetExt.toLowerCase()} output`,
        ].map((step) => (
          <div
            key={step}
            className="flex items-center gap-2 rounded-lg border border-[#252D3A] bg-[#151B25] px-3 py-2 font-mono text-[10px] text-[#9AA5B5]"
          >
            <CheckCircle2
              className="h-3.5 w-3.5 shrink-0 text-[#8BE09A]"
              aria-hidden="true"
            />
            <span>{step}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
