"use client";

import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export function ScrollProgress() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  if (prefersReducedMotion) return null;

  return (
    <motion.div
      style={{ scaleX, transformOrigin: "0%" }}
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-[60] h-[2px] bg-gradient-to-r from-zinc-500 via-white to-zinc-200 pointer-events-none"
    />
  );
}

export default ScrollProgress;
