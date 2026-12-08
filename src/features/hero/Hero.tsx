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
          className="absolute -top-32 -right-28 sm:-top-36 sm:-right-24 z-0 pointer-events-none flex items-center justify-center w-[420px] h-[420px] sm:w-[500px] sm:h-[500px] lg:relative lg:top-auto lg:right-auto lg:z-auto lg:pointer-events-auto lg:col-span-6 lg:w-full lg:h-[520px]"
        >
          <Hero3DObject className="w-full h-full opacity-75 sm:opacity-80 lg:opacity-100" />
        </motion.div>
      </motion.div>

      {/* Bottom Spacer for Vertical Symmetry */}
      <div className="relative z-10 h-4 sm:h-8 w-full shrink-0" aria-hidden="true" />
    </motion.section>
  );
}

export default Hero;
