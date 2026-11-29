"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { portfolio } from "@/data/portfolio";
import { HeroBackground } from "./HeroBackground";
import { Hero3DObject } from "./Hero3DObject";
import { Button } from "@/components/ui/Button";
import { Magnetic } from "@/components/ui/Magnetic";
import { STUDIO_EASE } from "@/components/ui/Motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export function Hero() {
  const { hero } = portfolio;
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

  // Track window scrollY against Hero's height directly to avoid sticky offsetTop re-measurement jitter
  const { scrollY } = useScroll();
  const scrollYProgress = useTransform(scrollY, [0, heroHeight], [0, 1], { clamp: true });

  // Parallax effects: hero recedes gracefully into depth as Work slides over it
  const parallaxScale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);
  const parallaxOpacity = useTransform(scrollYProgress, [0, 0.75, 0.98], [1, 0.75, 0]);
  const parallaxY = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);

  // Completely hide hero once covered so it cannot bleed through any subsequent sections
  const heroVisibility = useTransform(scrollYProgress, (pos) => (pos >= 0.98 ? "hidden" : "visible"));

  return (
    <motion.section
      ref={heroRef}
      id="hero"
      aria-label="Hero Section"
      style={{
        visibility: prefersReducedMotion ? undefined : heroVisibility,
      }}
      className="sticky top-0 z-0 h-[100dvh] w-full flex flex-col justify-between overflow-hidden text-white select-none px-6 sm:px-12 md:px-16 lg:px-20 py-8 sm:py-12 bg-transparent box-border"
    >
      {/* Background WebGL / Fallback Canvas */}
      <HeroBackground />

      {/* Spacer for Top Navbar */}
      <div className="h-16 w-full shrink-0" aria-hidden="true" />

      {/* Main Content Area: with Parallax Depth Wrapper */}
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
        className="relative z-10 my-auto pt-4 sm:pt-8 pb-6 sm:pb-10 w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center origin-center will-change-transform transform-gpu"
      >
        {/* Left Column: Heading, Bio, CTAs */}
        <div className="w-full lg:col-span-7 flex flex-col justify-center">
          {/* Editorial Headline */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white leading-[1.05] mb-6 sm:mb-8 text-balance">
            {Array.isArray(hero.heading) ? (
              <>
                <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
                  <motion.span
                    initial={prefersReducedMotion ? false : { y: "115%", rotate: 1.2 }}
                    animate={{ y: "0%", rotate: 0 }}
                    transition={{ duration: 0.9, delay: 1.15, ease: STUDIO_EASE }}
                    className="block origin-top-left"
                  >
                    {hero.heading[0]}
                  </motion.span>
                </span>
                <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
                  <motion.span
                    initial={prefersReducedMotion ? false : { y: "115%", rotate: 1.2 }}
                    animate={{ y: "0%", rotate: 0 }}
                    transition={{ duration: 0.9, delay: 1.28, ease: STUDIO_EASE }}
                    className="block text-zinc-100 origin-top-left"
                  >
                    {hero.heading[1]}
                  </motion.span>
                </span>
              </>
            ) : (
              <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
                <motion.span
                  initial={prefersReducedMotion ? false : { y: "115%", rotate: 1.2 }}
                  animate={{ y: "0%", rotate: 0 }}
                  transition={{ duration: 0.9, delay: 1.15, ease: STUDIO_EASE }}
                  className="block origin-top-left"
                >
                  {hero.heading}
                </motion.span>
              </span>
            )}
          </h1>

          {/* Bio Paragraph */}
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 1.35, ease: STUDIO_EASE }}
            className="text-base sm:text-lg md:text-xl text-white font-normal leading-relaxed max-w-xl mb-8 sm:mb-10 text-pretty"
          >
            {hero.description}
          </motion.p>

          {/* Pill Action Buttons */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 1.48, ease: STUDIO_EASE }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto"
          >
            <Magnetic>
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
                </span>
              </Button>
            </Magnetic>

            <Magnetic>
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
                </span>
              </Button>
            </Magnetic>
          </motion.div>
        </div>

        {/* Right Column: 3D Interactive Object (Hidden on Mobile, Displayed on Desktop LG+) */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.88, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.15, delay: 1.25, ease: STUDIO_EASE }}
          className="hidden lg:flex lg:col-span-5 items-center justify-center w-full h-[380px] lg:h-[450px]"
        >
          <Hero3DObject />
        </motion.div>
      </motion.div>
    </motion.section>
  );
}

export default Hero;