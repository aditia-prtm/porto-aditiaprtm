import React from "react";

export function HeroFallback() {
  return (
    <div
      className="relative w-full h-full bg-[#09090b] overflow-hidden"
      aria-hidden="true"
    >
      {/* Fluid monochromatic gradient blobs mimicking satin folds */}
      <div
        className="absolute -top-[20%] -right-[15%] w-[85vw] h-[85vw] rounded-full blur-[130px] opacity-70"
        style={{
          background:
            "radial-gradient(circle, rgba(161, 161, 170, 0.35) 0%, rgba(63, 63, 70, 0.15) 50%, transparent 75%)",
        }}
      />
      <div
        className="absolute top-[35%] -right-[10%] w-[65vw] h-[65vw] rounded-full blur-[150px] opacity-60"
        style={{
          background:
            "radial-gradient(circle, rgba(212, 212, 216, 0.28) 0%, rgba(39, 39, 42, 0.2) 60%, transparent 80%)",
        }}
      />
      <div
        className="absolute -bottom-[20%] -left-[10%] w-[70vw] h-[70vw] rounded-full blur-[110px] opacity-80"
        style={{
          background:
            "radial-gradient(circle, rgba(39, 39, 42, 0.5) 0%, rgba(9, 9, 11, 0.9) 60%, transparent 80%)",
        }}
      />

      {/* SVG film grain overlay */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.06] pointer-events-none">
        <filter id="fallback-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.75"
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

