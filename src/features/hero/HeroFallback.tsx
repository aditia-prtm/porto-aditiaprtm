import React from "react";

export function HeroFallback() {
  return (
    <div
      className="relative w-full h-full bg-[#111113] overflow-hidden"
      aria-hidden="true"
    >
      {/* Fluid monochromatic gradient blobs mimicking reference smoke drapery */}
      <div
        className="absolute -top-[15%] right-[5%] w-[75vw] h-[75vw] rounded-full blur-[140px] opacity-75"
        style={{
          background:
            "radial-gradient(circle, rgba(122, 121, 116, 0.40) 0%, rgba(71, 71, 70, 0.20) 45%, transparent 70%)",
        }}
      />
      <div
        className="absolute top-[30%] -right-[5%] w-[65vw] h-[65vw] rounded-full blur-[160px] opacity-65"
        style={{
          background:
            "radial-gradient(circle, rgba(100, 99, 95, 0.35) 0%, rgba(31, 31, 32, 0.25) 55%, transparent 75%)",
        }}
      />
      <div
        className="absolute -bottom-[20%] left-[10%] w-[60vw] h-[60vw] rounded-full blur-[130px] opacity-80"
        style={{
          background:
            "radial-gradient(circle, rgba(31, 31, 32, 0.5) 0%, rgba(17, 17, 19, 0.9) 60%, transparent 80%)",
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
