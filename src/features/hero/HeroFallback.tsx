import React from "react";

export function HeroFallback() {
  return (
    <div
      className="relative w-full h-full bg-[#0d0d0d] overflow-hidden"
      aria-hidden="true"
    >
      {/* Fluid monochromatic gradient blobs */}
      <div
        className="absolute -top-[15%] right-[5%] w-[75vw] h-[75vw] rounded-full blur-[140px] opacity-75"
        style={{
          background:
            "radial-gradient(circle, rgba(107, 107, 107, 0.35) 0%, rgba(61, 61, 61, 0.20) 45%, transparent 70%)",
        }}
      />
      <div
        className="absolute top-[30%] -right-[5%] w-[65vw] h-[65vw] rounded-full blur-[160px] opacity-65"
        style={{
          background:
            "radial-gradient(circle, rgba(80, 80, 80, 0.30) 0%, rgba(31, 31, 31, 0.20) 55%, transparent 75%)",
        }}
      />
      <div
        className="absolute -bottom-[20%] left-[10%] w-[60vw] h-[60vw] rounded-full blur-[130px] opacity-80"
        style={{
          background:
            "radial-gradient(circle, rgba(31, 31, 31, 0.45) 0%, rgba(13, 13, 13, 0.85) 60%, transparent 80%)",
        }}
      />

      {/* SVG film grain overlay */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.08] pointer-events-none">
        <filter id="fallback-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.80"
            numOctaves="4"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#fallback-grain)" />
      </svg>
    </div>
  );
}
