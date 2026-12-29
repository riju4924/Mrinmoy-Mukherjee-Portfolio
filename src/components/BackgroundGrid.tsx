import React from "react";

export function BackgroundGrid() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#090B10]"
    >
      {/* Subtle drifting engineering grid */}
      <div className="signal-grid animate-grid-drift absolute -inset-14 opacity-45" />

      {/* Top radial signal wash */}
      <div
        className="absolute inset-x-0 top-0 h-[560px]"
        style={{
          background:
            "radial-gradient(65% 55% at 72% 18%, rgba(105, 167, 255, 0.085) 0%, rgba(100, 216, 208, 0.035) 38%, rgba(9, 11, 16, 0) 72%)",
        }}
      />

      {/* Edge vignette so grid recedes cleanly behind typography */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 35%, transparent 0%, rgba(9, 11, 16, 0.55) 68%, rgba(9, 11, 16, 0.96) 100%)",
        }}
      />
    </div>
  );
}
