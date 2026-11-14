"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { portfolio } from "@/data/portfolio";
import { STUDIO_EASE } from "@/components/ui/Motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const ROLL_DURATION = 0.55;
const STAGGER = 0.035;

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

  return (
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

      {/* Right editorial dash marker / Mobile Toggle */}
      <div className="flex items-center gap-3">
        <div
          className="w-7 h-[2px] bg-white/70 tracking-widest hidden sm:block"
          aria-hidden="true"
        />

        {/* Mobile menu toggle button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="md:hidden flex flex-col items-center justify-center w-10 h-10 rounded-full bg-white/5 border border-white/10 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 cursor-pointer"
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          <span
            className={`w-4 h-0.5 bg-white transition-transform duration-200 ${
              mobileMenuOpen ? "rotate-45 translate-y-1" : "-translate-y-0.5"
            }`}
          />
          <span
            className={`w-4 h-0.5 bg-white transition-transform duration-200 ${
              mobileMenuOpen ? "-rotate-45" : "translate-y-0.5"
            }`}
          />
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-20 mx-4 p-6 rounded-2xl bg-zinc-950/95 backdrop-blur-2xl border border-white/15 shadow-2xl flex flex-col gap-4 animate-in fade-in slide-in-from-top-4 duration-200">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-3">
            {portfolio.navigation.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-lg font-medium text-zinc-200 hover:text-white py-2 border-b border-white/5 transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="pt-2 flex items-center justify-between text-xs text-zinc-400 font-mono">
            <span>{portfolio.profile.location}</span>
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              Available
            </span>
          </div>
        </div>
      )}
    </motion.header>
  );
}

export default Navbar;
