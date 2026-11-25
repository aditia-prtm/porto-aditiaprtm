"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useLenis } from "lenis/react";
import { FiX, FiMenu, FiGithub, FiLinkedin, FiInstagram, FiMail } from "react-icons/fi";
import { portfolio } from "@/data/portfolio";
import { STUDIO_EASE } from "@/components/ui/Motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const ROLL_DURATION = 0.55;
const STAGGER = 0.035;

const SOCIAL_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  github: FiGithub,
  linkedin: FiLinkedin,
  instagram: FiInstagram,
  email: FiMail,
  mail: FiMail,
};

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
  onNavigate,
}: {
  href: string;
  label: string;
  prefersReducedMotion: boolean;
  onNavigate?: (e: React.MouseEvent<HTMLAnchorElement>, href: string) => void;
}) {
  if (prefersReducedMotion) {
    return (
      <Link
        href={href}
        onClick={(e) => onNavigate?.(e, href)}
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
        onClick={(e) => onNavigate?.(e, href)}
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

  const handleAnchorClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (!href.startsWith("#")) return;
    e.preventDefault();
    const target = document.querySelector(href) as HTMLElement | null;
    if (!target) return;

    if (mobileMenuOpen) {
      setMobileMenuOpen(false);
      // Let Lenis restart after menu closes before scrolling
      requestAnimationFrame(() => {
        lenis?.start();
        lenis?.scrollTo(target, { duration: 1.2 });
      });
    } else if (lenis) {
      lenis.scrollTo(target, { duration: 1.2 });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <motion.header
        initial={prefersReducedMotion ? false : { y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.85, delay: 1.2, ease: STUDIO_EASE }}
        className="fixed top-0 left-0 right-0 z-50 w-full px-6 sm:px-12 py-6 sm:py-8 flex items-center justify-between pointer-events-auto mix-blend-difference"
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
              onNavigate={handleAnchorClick}
            />
          ))}
        </nav>

        {/* Right availability indicator / Mobile Burger Toggle */}
        <div className="flex items-center gap-3">
          <Link
            href="#contact"
            onClick={(e) => handleAnchorClick(e, "#contact")}
            className="hidden sm:inline-flex items-center gap-2 text-[11px] font-medium tracking-widest uppercase text-zinc-300 hover:text-white transition-colors"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
            <span>Available</span>
          </Link>

          {/* Mobile menu burger button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="md:hidden flex items-center justify-center w-10 h-10 rounded-full bg-white/5 border border-white/10 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 cursor-pointer hover:bg-white/10 transition-colors"
            aria-expanded={mobileMenuOpen}
            aria-label="Open navigation menu"
          >
            <FiMenu className="w-5 h-5 text-white" aria-hidden="true" />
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
                <FiX className="w-8 h-8" />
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
                      onClick={(e) => handleAnchorClick(e, item.href)}
                      className="group inline-flex items-center text-4xl sm:text-5xl font-light tracking-tight text-white hover:text-zinc-400 transition-colors"
                    >
                      <span>{item.label}</span>
                    </Link>
                  </motion.div>
                </div>
              ))}
            </nav>

            {/* Bottom Social Icons */}
            <div className="px-6 sm:px-12 pb-10 sm:pb-12 pt-6">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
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
                className="flex items-center justify-between"
              >
                <div className="flex items-center gap-3 sm:gap-4">
                  {portfolio.socials.map((social) => {
                    const Icon = SOCIAL_ICONS[social.name.toLowerCase()] || FiMail;
                    const isMail = social.url.startsWith("mailto:");
                    return (
                      <a
                        key={social.name}
                        href={social.url}
                        target={isMail ? undefined : "_blank"}
                        rel={isMail ? undefined : "noopener noreferrer"}
                        aria-label={social.name}
                        className="flex items-center justify-center w-11 h-11 rounded-full bg-white/5 border border-white/10 text-zinc-300 hover:text-white hover:bg-white/15 hover:border-white/30 active:scale-95 transition-all duration-200"
                      >
                        <Icon className="w-5 h-5" />
                      </a>
                    );
                  })}
                </div>

                <span className="text-xs tracking-widest text-zinc-500 uppercase hidden sm:block">
                  {portfolio.profile.location}
                </span>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Navbar;
