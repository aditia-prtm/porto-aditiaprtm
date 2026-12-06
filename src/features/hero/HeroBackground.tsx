"use client";

import React from "react";

export interface HeroBackgroundProps {
  className?: string;
}

export function HeroBackground({ className = "" }: HeroBackgroundProps) {
  return (
    <div
      className={`absolute inset-0 z-0 overflow-hidden pointer-events-none select-none bg-[#09090b] ${className}`}
      aria-hidden="true"
    >
      {/* Subtle monochrome studio depth gradient (never flashes white) */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_70%_45%,rgba(255,255,255,0.045),transparent_70%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(255,255,255,0.02),transparent_55%)]" />
    </div>
  );
}

export default HeroBackground;
