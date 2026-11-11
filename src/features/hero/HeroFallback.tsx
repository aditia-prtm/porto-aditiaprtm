import React from "react";

export function HeroFallback() {
  return (
    <picture className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none select-none">
      <source
        media="(max-width: 767px)"
        srcSet="/hero/walaszczyk-studio-hero.webp"
        type="image/webp"
      />
      <img
        src="/hero/placeholder-hero.webp"
        alt=""
        width={4988}
        height={1550}
        fetchPriority="high"
        decoding="async"
        loading="eager"
        className="w-full h-full object-cover object-center block"
      />
    </picture>
  );
}

export default HeroFallback;
