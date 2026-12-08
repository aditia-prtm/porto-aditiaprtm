"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { portfolio } from "@/data/portfolio";
import { HeroBackground } from "./HeroBackground";
import { Hero3DObject } from "./Hero3DObject";
import { Button } from "@/components/ui/Button";
import { Magnetic } from "@/components/ui/Magnetic";
import { STUDIO_EASE } from "@/components/ui/Motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export function Hero() {
  const { hero, profile } = portfolio;
  const prefersReducedMotion = usePrefersReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const [heroHeight, setHeroHeight] = useState(800);

  useEffect(() => {
    const updateHeight = () => {
      setHeroHeight(heroRef.current?.offsetHeight || window.innerHeight);
    };
    updateHeight();
    window.addEventListener("resize", updateHeight);
    return () => window.removeEventListener("resize", updateHeight);
  }, []);

  const { scrollY } = useScroll();
  const scrollYProgress = useTransform(scrollY, [0, heroHeight], [0, 1], {
    clamp: true,
  });

  const parallaxScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  const parallaxOpacity = useTransform(
    scrollYProgress,
    [0, 0.72, 0.98],
    [1, 0.7, 0]
  );
  const parallaxY = useTransform(scrollYProgress, [0, 1], ["0%", "6%"]);
  const scrollCueOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const heroVisibility = useTransform(scrollYProgress, (pos) =>
    pos >= 0.98 ? "hidden" : "visible"
  );

  const headingLines = Array.isArray(hero.heading)
    ? hero.heading
    : hero.heading.split(" ");
  const firstLine = headingLines[0] ?? hero.heading;
  const secondLine = headingLines.slice(1).join(" ");

  return (
    <motion.section
      ref={heroRef}
      id="hero"
      aria-label="Hero Section"
      style={{
        backgroundColor: "#09090b",
        visibility: prefersReducedMotion ? undefined : heroVisibility,
      }}
      className="sticky top-0 z-0 min-h-[100dvh] lg:h-[100dvh] w-full overflow-hidden text-white select-none px-6 sm:px-10 md:px-14 lg:px-20 pt-6 pb-10 sm:py-12 bg-[#09090b] box-border flex flex-col justify-between"
    >
      {/* Layer 0: Interactive WebGL Satin Smoke Background */}
      <HeroBackground />

      {/* Subtle left-side scrim for crisp typography contrast */}
      <div
        className="absolute inset-0 z-[2] pointer-events-none bg-gradient-to-r from-[#09090b]/55 via-[#09090b]/15 to-transparent"
        aria-hidden="true"
      />

      {/* Top Spacer for Fixed Navbar */}
      <div className="relative z-10 h-14 sm:h-16 w-full shrink-0" aria-hidden="true" />

      {/* Balanced 6 / 6 Editorial Grid */}
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : {
                scale: parallaxScale,
                opacity: parallaxOpacity,
                y: parallaxY,
              }
        }
        className="relative z-10 my-auto w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-12 origin-center will-change-transform transform-gpu"
      >
        {/* Left Column: Typography, Bio & CTAs */}
        <div className="relative z-10 lg:col-span-6 flex flex-col items-start">
          {/* Role & Location */}
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 1.05, ease: STUDIO_EASE }}
            className="text-xs sm:text-sm text-zinc-400 tracking-wide mb-4 sm:mb-6"
          >
            {profile.role}, {profile.location}
          </motion.p>

          {/* Monumental Display Name */}
          <h1 className="flex flex-col text-5xl sm:text-7xl lg:text-8xl xl:text-[length:6.25rem] font-semibold tracking-[-0.04em] leading-[0.92] text-white mb-6 sm:mb-8">
            <span className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
              <motion.span
                initial={
                  prefersReducedMotion
                    ? false
                    : { y: "112%", rotate: 1 }
                }
                animate={{ y: "0%", rotate: 0 }}
                transition={{
                  duration: 0.95,
                  delay: 1.1,
                  ease: STUDIO_EASE,
                }}
                className="block origin-top-left"
              >
                {firstLine}
              </motion.span>
            </span>

            {secondLine && (
              <span className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
                <motion.span
                  initial={
                    prefersReducedMotion
                      ? false
                      : { y: "112%", rotate: 1 }
                  }
                  animate={{ y: "0%", rotate: 0 }}
                  transition={{
                    duration: 0.95,
                    delay: 1.2,
                    ease: STUDIO_EASE,
                  }}
                  className="block text-zinc-300 origin-top-left"
                >
                  {secondLine}
                </motion.span>
              </span>
            )}
          </h1>

          {/* Concise Bio */}
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 1.3, ease: STUDIO_EASE }}
            className="text-sm sm:text-base text-zinc-300 font-normal leading-relaxed max-w-md mb-8 text-pretty"
          >
            {hero.description}
          </motion.p>

          {/* Clear CTA Hierarchy */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 1.4, ease: STUDIO_EASE }}
            className="flex flex-wrap items-center gap-6"
          >
            <Magnetic>
              <Button
                href={hero.primaryCta.href}
                variant="primary"
                size="lg"
                className="text-sm sm:text-base font-semibold"
              >
                {hero.primaryCta.label}
              </Button>
            </Magnetic>

            <Magnetic>
              <Link
                href={hero.secondaryCta.href}
                className="editorial-link text-sm sm:text-base font-medium text-zinc-200 hover:text-white min-h-[44px] px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded-sm"
              >
                {hero.secondaryCta.label}
              </Link>
            </Magnetic>
          </motion.div>
        </div>

        {/* Right Column: Centered 3D Kinetic Compute Matrix (Top-right asymmetric backdrop on mobile, right column on desktop) */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 1.0, ease: STUDIO_EASE }}
          className="absolute -top-28 -right-24 sm:-top-32 sm:-right-20 z-0 pointer-events-none flex items-center justify-center w-[360px] h-[360px] sm:w-[440px] sm:h-[440px] lg:relative lg:top-auto lg:right-auto lg:z-auto lg:pointer-events-auto lg:col-span-6 lg:w-full lg:h-[520px]"
        >
          <Hero3DObject className="w-full h-full opacity-75 sm:opacity-80 lg:opacity-100" />
        </motion.div>
      </motion.div>

      {/* Bottom Center Scroll Indicator */}
      <motion.div
        style={prefersReducedMotion ? undefined : { opacity: scrollCueOpacity }}
        className="relative z-10 w-full shrink-0 flex justify-center pt-2"
      >
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 1.55, ease: STUDIO_EASE }}
        >
          <Magnetic>
            <motion.button
              type="button"
              aria-label="Scroll to about section"
              whileHover={prefersReducedMotion ? undefined : { scale: 1.06 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
              transition={{ duration: 0.25, ease: STUDIO_EASE }}
              onClick={() => {
                const nextSection = document.getElementById("about");
                if (nextSection) {
                  nextSection.scrollIntoView({
                    behavior: prefersReducedMotion ? "auto" : "smooth",
                  });
                } else {
                  window.scrollBy({
                    top: window.innerHeight,
                    behavior: prefersReducedMotion ? "auto" : "smooth",
                  });
                }
              }}
              className="group relative flex items-center justify-center w-11 h-11 rounded-full border border-white/15 bg-white/[0.03] backdrop-blur-md cursor-pointer transition-colors hover:border-white/35 hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
            >
              <motion.svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                className="w-5 h-5 text-zinc-400 group-hover:text-white transition-colors"
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { y: [-2, 2.5, -2] }
                }
                transition={{
                  duration: 2.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <path
                  d="M6 9l6 6 6-6"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </motion.svg>
            </motion.button>
          </Magnetic>
        </motion.div>
      </motion.div>
    </motion.section>
  );
}

export default Hero;
