"use client";

import React from "react";
import { motion } from "framer-motion";
import { portfolio } from "@/data/portfolio";
import { HeroBackground } from "./HeroBackground";
import { Hero3DObject } from "./Hero3DObject";
import { Button } from "@/components/ui/Button";
import { STUDIO_EASE } from "@/components/ui/Motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export function Hero() {
  const { hero } = portfolio;
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <section
      aria-label="Hero Section"
      className="relative min-h-[100dvh] w-full max-w-[100vw] flex flex-col justify-between overflow-x-hidden text-white select-none px-6 sm:px-12 md:px-16 lg:px-20 py-8 sm:py-12 bg-transparent box-border"
    >
      {/* Background WebGL / Fallback Canvas */}
      <HeroBackground />

      {/* Spacer for Top Navbar */}
      <div className="h-16 w-full" aria-hidden="true" />

      {/* Main Content Area: 2-Column Responsive Layout */}
      <div className="relative z-10 my-auto pt-8 sm:pt-14 pb-8 sm:pb-12 w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Column: Heading, Bio, CTAs */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          {/* Editorial Headline */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white leading-[1.05] mb-6 sm:mb-8 text-balance">
            <motion.span
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.15, ease: STUDIO_EASE }}
              className="block"
            >
              {hero.heading[0]}
            </motion.span>
            <motion.span
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.28, ease: STUDIO_EASE }}
              className="block text-zinc-100"
            >
              {hero.heading[1]}
            </motion.span>
          </h1>

          {/* Bio Paragraph */}
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.42, ease: STUDIO_EASE }}
            className="text-base sm:text-lg md:text-xl text-white font-normal leading-relaxed max-w-xl mb-8 sm:mb-10 text-pretty"
          >
            {hero.description}
          </motion.p>

          {/* Pill Action Buttons */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.54, ease: STUDIO_EASE }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto"
          >
            <Button
              href={hero.primaryCta.href}
              variant="primary"
              size="lg"
              className="group w-full sm:w-auto gap-2 text-sm sm:text-base font-semibold"
            >
              <span>{hero.primaryCta.label}</span>
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-200 group-hover:translate-x-1"
              >
                &rarr;
              </span>
            </Button>

            <Button
              href={hero.secondaryCta.href}
              variant="secondary"
              size="lg"
              className="group w-full sm:w-auto gap-2 text-sm sm:text-base font-medium"
            >
              <span>{hero.secondaryCta.label}</span>
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-200 group-hover:translate-x-1 text-zinc-400 group-hover:text-white"
              >
                &rarr;
              </span>
            </Button>
          </motion.div>
        </div>

        {/* Right Column: 3D Interactive Object with Graceful Scale-In */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.88, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.15, delay: 0.35, ease: STUDIO_EASE }}
          className="lg:col-span-5 flex items-center justify-center w-full h-[320px] sm:h-[380px] lg:h-[450px]"
        >
          <Hero3DObject />
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
