"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { STUDIO_EASE } from "./Motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export function Preloader() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (prefersReducedMotion) {
      setIsVisible(false);
      return;
    }

    // Lock scroll briefly during intro sequence
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const duration = 950; // ms
    const startTime = performance.now();
    let rafId: number;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic for snappy early count, smooth finish at 100
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * 100));

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setIsVisible(false);
          document.body.style.overflow = prevOverflow;
        }, 180);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      document.body.style.overflow = prevOverflow;
    };
  }, [prefersReducedMotion]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="site-preloader"
          aria-hidden="true"
          initial={{ y: "0%" }}
          exit={{
            y: "-100%",
            transition: { duration: 0.85, ease: STUDIO_EASE },
          }}
          className="fixed inset-0 z-[10000] flex flex-col justify-between bg-[#09090b] text-white px-6 sm:px-12 py-8 sm:py-12 select-none pointer-events-auto"
        >
          {/* Top Monogram & Status */}
          <div className="flex items-center justify-between">
            <span className="font-sans font-semibold tracking-tighter text-2xl">
              A<span className="text-zinc-500">.</span>
            </span>
            <span className="text-[11px] font-mono tracking-widest text-zinc-500 uppercase">
              Portfolio &apos;26
            </span>
          </div>

          {/* Center Editorial Progress Bar */}
          <div className="w-full max-w-md mx-auto flex flex-col items-center gap-3">
            <div className="w-full h-[1px] bg-white/10 overflow-hidden">
              <div
                className="h-full bg-white transition-none"
                style={{ width: `${count}%` }}
              />
            </div>
            <div className="w-full flex items-center justify-between text-[11px] font-mono tracking-widest text-zinc-400 uppercase">
              <span>Loading Experience</span>
              <span className="tabular-nums text-white">
                {String(count).padStart(2, "0")}%
              </span>
            </div>
          </div>

          {/* Bottom Oversized Counter */}
          <div className="flex items-end justify-between">
            <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest">
              Aditia Pratama
            </span>
            <span className="text-5xl sm:text-7xl font-light tracking-tighter tabular-nums leading-none text-white">
              {String(count).padStart(3, "0")}
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default Preloader;
