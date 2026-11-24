"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useLenis } from "lenis/react";
import { FiX, FiGithub, FiLinkedin, FiInstagram, FiMail } from "react-icons/fi";
import { portfolio } from "@/data/portfolio";
import { STUDIO_EASE } from "@/components/ui/Motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const SOCIAL_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  github: FiGithub,
  linkedin: FiLinkedin,
  instagram: FiInstagram,
  email: FiMail,
  mail: FiMail,
};

// Easing for full-screen curtain drop
const CURTAIN_EASE = [0.16, 1, 0.3, 1] as const;

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();
  const lenis = useLenis();

  // Lock background & Lenis smooth scroll when menu is open
  useEffect(() => {
    if (menuOpen) {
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
  }, [menuOpen, lenis]);

  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && menuOpen) {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  return (
    <>
      {/* Editorial Header (Framed Box Logo on Left, Framed MENU Button on Right) */}
      <motion.header
        initial={prefersReducedMotion ? false : { y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.85, ease: STUDIO_EASE }}
        className="fixed top-0 left-0 right-0 z-50 w-full px-5 sm:px-10 py-5 sm:py-7 flex items-center justify-between pointer-events-auto"
      >
        {/* Left: Logo Kotak Berbingkai (Framed Monogram) */}
        <Link
          href="/"
          className="flex items-center justify-center w-10 h-10 rounded-xl bg-white/[0.05] border border-white/20 text-white hover:bg-white/10 hover:border-white/35 active:scale-95 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
          aria-label={`${portfolio.profile.name} - Home`}
        >
          <span className="font-mono font-semibold text-lg tracking-tight">
            A<span className="text-zinc-500">.</span>
          </span>
        </Link>

        {/* Right: Tombol MENU Berbingkai (Framed Dotted Menu Button) */}
        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          className="flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.05] border border-white/20 text-xs font-mono tracking-widest text-white uppercase hover:bg-white/10 hover:border-white/35 active:scale-95 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
          aria-expanded={menuOpen}
          aria-label="Open navigation menu"
        >
          {/* MEJUMA styled dotted icon */}
          <span className="inline-grid grid-cols-2 gap-0.5 w-2 h-2" aria-hidden="true">
            <span className="w-0.5 h-0.5 rounded-full bg-red-400" />
            <span className="w-0.5 h-0.5 rounded-full bg-white/80" />
            <span className="w-0.5 h-0.5 rounded-full bg-white/80" />
            <span className="w-0.5 h-0.5 rounded-full bg-white/80" />
          </span>
          <span className="font-medium text-[11px] sm:text-xs">MENU</span>
        </button>
      </motion.header>

      {/* Full-Screen Editorial Navigation Overlay (About / Work / Experience / Contact inside menu) */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ y: "-100%" }}
            animate={{ y: "0%" }}
            exit={{ y: "-100%" }}
            transition={{
              duration: prefersReducedMotion ? 0.2 : 0.72,
              ease: CURTAIN_EASE,
            }}
            className="fixed inset-0 z-[100] h-[100dvh] w-full bg-[#09090b] text-white flex flex-col justify-between overflow-hidden select-none"
          >
            {/* Top Bar inside Menu (Logo + Close Button) */}
            <div className="w-full px-5 sm:px-10 py-5 sm:py-7 flex items-center justify-between">
              <Link
                href="/"
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-center w-10 h-10 rounded-xl bg-white/[0.05] border border-white/20 text-white"
                aria-label={`${portfolio.profile.name} - Home`}
              >
                <span className="font-mono font-semibold text-lg tracking-tight">
                  A<span className="text-zinc-500">.</span>
                </span>
              </Link>

              {/* Close Button "X" */}
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-center w-10 h-10 rounded-full bg-white/[0.05] border border-white/20 text-white hover:bg-white/10 hover:border-white/35 active:scale-95 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                aria-label="Close navigation menu"
              >
                <FiX className="w-5 h-5" />
              </button>
            </div>

            {/* Menu Links List (Large Editorial Typography) */}
            <nav
              aria-label="Main Navigation"
              className="px-6 sm:px-16 flex flex-col gap-4 sm:gap-7 my-auto max-w-4xl"
            >
              {portfolio.navigation.map((item, index) => (
                <div key={item.label} className="overflow-hidden py-1">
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
                      onClick={() => setMenuOpen(false)}
                      className="group inline-flex items-center gap-4 text-4xl sm:text-6xl md:text-7xl font-light tracking-tight text-white hover:text-zinc-400 transition-colors"
                    >
                      <span className="text-xs sm:text-sm font-mono text-zinc-600 group-hover:text-zinc-400 transition-colors">
                        0{index + 1}
                      </span>
                      <span>{item.label}</span>
                    </Link>
                  </motion.div>
                </div>
              ))}
            </nav>

            {/* Bottom Social Icons & Location */}
            <div className="px-6 sm:px-16 pb-8 sm:pb-10 pt-6">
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
                className="flex items-center justify-between border-t border-white/10 pt-6"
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
                        className="flex items-center justify-center w-10 h-10 rounded-full bg-white/5 border border-white/10 text-zinc-300 hover:text-white hover:bg-white/15 hover:border-white/30 active:scale-95 transition-all duration-200"
                      >
                        <Icon className="w-4 h-4" />
                      </a>
                    );
                  })}
                </div>

                <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest hidden sm:block">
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
