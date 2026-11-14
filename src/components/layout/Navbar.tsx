"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useLenis } from "lenis/react";
import { portfolio } from "@/data/portfolio";
import { STUDIO_EASE } from "@/components/ui/Motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const ROLL_DURATION = 0.55;
const STAGGER = 0.035;

// Easing for mobile full-screen curtain drop:
// Fast descent through the top ~75%, then graceful deceleration over the bottom quarter
const CURTAIN_EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Text Roll / Flip Hover link (Awwwards staple).
 * When hovered, characters slide up and out while an identical set enters smoothly from the bottom.
 */
function RollingNavLink({
  href,
  label,
  prefersReducedMotion,
}: {
  href: string;
  label: string;
  prefersReducedMotion: boolean;
}) {
  if (prefersReducedMotion) {
    return (
      <Link
        href={href}
        className="text-sm font-medium text-zinc-300 hover:text-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded-full px-2.5 py-1"
      >
        {label}
      </Link>
    );
  }

  return (
    <motion.div
      initial="initial"
      whileHover="hover"
      className="relative overflow-hidden text-sm font-medium select-none"
    >
      <Link
        href={href}
        className="block px-2.5 py-1 text-zinc-300 hover:text-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded-full"
      >
        <div className="relative overflow-hidden leading-tight">
          {/* Top Line: Slides up on hover */}
          <span className="flex">
            {label.split("").map((char, i) => (
              <motion.span
                key={i}
                variants={{
                  initial: { y: 0 },
                  hover: { y: "-100%" },
                }}
                transition={{
                  duration: ROLL_DURATION,
                  ease: STUDIO_EASE,
                  delay: STAGGER * i,
                }}
                className="inline-block"
              >
                {char === " " ? "\u00A0" : char}
              </motion.span>
            ))}
          </span>

          {/* Bottom Line: Enters from bottom on hover */}
          <span
            aria-hidden="true"
            className="absolute inset-0 flex text-white font-medium"
          >
            {label.split("").map((char, i) => (
              <motion.span
                key={i}
                variants={{
                  initial: { y: "100%" },
                  hover: { y: 0 },
                }}
                transition={{
                  duration: ROLL_DURATION,
                  ease: STUDIO_EASE,
                  delay: STAGGER * i,
                }}
                className="inline-block"
              >
                {char === " " ? "\u00A0" : char}
              </motion.span>
            ))}
          </span>
        </div>
      </Link>
    </motion.div>
  );
}

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();
  const lenis = useLenis();

  // Lock background & Lenis smooth scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      lenis?.stop();
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
    } else {
      lenis?.start();
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    }
    return () => {
      lenis?.start();
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    };
  }, [mobileMenuOpen, lenis]);

  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <>
      <motion.header
        initial={prefersReducedMotion ? false : { y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.85, ease: STUDIO_EASE }}
        className="fixed top-0 left-0 right-0 z-50 w-full px-6 sm:px-12 py-6 sm:py-8 flex items-center justify-between pointer-events-auto"
      >
        {/* Monogram / Brand */}
        <div className="flex items-center">
          <Link
            href="/"
            className="group flex items-center gap-1.5 text-2xl font-bold tracking-tight text-white hover:opacity-80 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded"
            aria-label={`${portfolio.profile.name} - Home`}
          >
            <span className="font-sans font-semibold tracking-tighter text-2xl">
              A<span className="text-zinc-500">.</span>
            </span>
          </Link>
        </div>

        {/* Centered Desktop Navigation with Text Roll Effect */}
        <nav
          aria-label="Main Navigation"
          className="hidden md:flex items-center gap-5 lg:gap-8 absolute left-1/2 -translate-x-1/2"
        >
          {portfolio.navigation.map((item) => (
            <RollingNavLink
              key={item.label}
              href={item.href}
              label={item.label}
              prefersReducedMotion={prefersReducedMotion}
            />
          ))}
        </nav>

        {/* Right editorial dash marker / Mobile Burger Toggle */}
        <div className="flex items-center gap-3">
          <div
            className="w-7 h-[2px] bg-white/70 tracking-widest hidden sm:block"
            aria-hidden="true"
          />

          {/* Mobile menu burger button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="md:hidden flex flex-col items-center justify-center w-10 h-10 rounded-full bg-white/5 border border-white/10 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 cursor-pointer hover:bg-white/10 transition-colors"
            aria-expanded={mobileMenuOpen}
            aria-label="Open navigation menu"
          >
            <span className="w-4 h-0.5 bg-white -translate-y-0.5 transition-transform" />
            <span className="w-4 h-0.5 bg-white translate-y-0.5 transition-transform" />
          </button>
        </div>
      </motion.header>

      {/* Full-Screen Mobile Navigation Overlay (Walaszczyk / Awwwards Editorial Layout) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ y: "-100%" }}
            animate={{ y: "0%" }}
            exit={{ y: "-100%" }}
            transition={{
              duration: prefersReducedMotion ? 0.2 : 0.72,
              ease: CURTAIN_EASE,
            }}
            className="md:hidden fixed inset-0 z-[100] h-[100dvh] w-full bg-[#09090b] text-white flex flex-col justify-between overflow-hidden select-none touch-none overscroll-none"
          >
            {/* Top Bar inside Menu (Logo + Close Button) */}
            <div className="w-full px-6 sm:px-12 py-6 sm:py-8 flex items-center justify-between">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="group flex items-center gap-1.5 text-2xl font-bold tracking-tight text-white hover:opacity-80 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded"
                aria-label={`${portfolio.profile.name} - Home`}
              >
                <span className="font-sans font-semibold tracking-tighter text-2xl">
                  A<span className="text-zinc-500">.</span>
                </span>
              </Link>

              {/* Close Button "X" */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center w-11 h-11 -mr-2 text-white hover:text-zinc-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 cursor-pointer"
                aria-label="Close navigation menu"
              >
                <svg
                  className="w-8 h-8"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            {/* Menu Links List (Large Editorial Typography) */}
            <nav
              aria-label="Mobile Navigation"
              className="px-6 sm:px-12 flex flex-col gap-4 sm:gap-6 my-auto"
            >
              {portfolio.navigation.map((item, index) => (
                <div key={item.label} className="overflow-hidden">
                  <motion.div
                    initial={{ y: "110%", opacity: 0 }}
                    animate={{
                      y: 0,
                      opacity: 1,
                      transition: {
                        duration: prefersReducedMotion ? 0.1 : 0.6,
                        ease: CURTAIN_EASE,
                        delay: prefersReducedMotion ? 0 : 0.24 + index * 0.07,
                      },
                    }}
                    exit={{
                      y: "100%",
                      opacity: 0,
                      transition: {
                        duration: 0.25,
                        ease: [0.7, 0, 0.84, 0],
                        delay: (portfolio.navigation.length - 1 - index) * 0.03,
                      },
                    }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="group inline-flex items-center text-4xl sm:text-5xl font-light tracking-tight text-white hover:text-zinc-400 transition-colors"
                    >
                      <span>{item.label}</span>
                    </Link>
                  </motion.div>
                </div>
              ))}
            </nav>

            {/* Bottom Contact / Location Info */}
            <div className="px-6 sm:px-12 pb-10 sm:pb-12 pt-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  transition: {
                    duration: prefersReducedMotion ? 0.1 : 0.5,
                    ease: CURTAIN_EASE,
                    delay: prefersReducedMotion ? 0 : 0.55,
                  },
                }}
                exit={{ opacity: 0, transition: { duration: 0.2 } }}
                className="flex flex-col gap-1.5 text-sm sm:text-base font-mono text-zinc-400"
              >
                <a
                  href={`mailto:${portfolio.profile.email}`}
                  className="text-zinc-200 hover:text-white transition-colors"
                >
                  {portfolio.profile.email}
                </a>
                <span>{portfolio.profile.location}</span>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Navbar;
