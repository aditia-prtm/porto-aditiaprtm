"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export function CustomCursor() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [cursorText, setCursorText] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Smooth spring physics for follower ring
  const springConfig = { damping: 28, stiffness: 280, mass: 0.5 };
  const followerX = useSpring(mouseX, springConfig);
  const followerY = useSpring(mouseY, springConfig);

  useEffect(() => {
    // Only enable on desktop/fine-pointer devices without reduced motion
    const hasFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!hasFinePointer || prefersReducedMotion) {
      setEnabled(false);
      return;
    }

    setEnabled(true);

    const onMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);

      // Check if target or ancestor has interactive cursor trigger
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const interactive = target.closest(
        'a, button, [role="button"], input, textarea, select, [data-cursor="pointer"], [data-cursor-text]'
      );

      if (interactive) {
        setHovered(true);
        const text = interactive.getAttribute("data-cursor-text");
        setCursorText(text);
      } else {
        setHovered(false);
        setCursorText(null);
      }
    };

    const onMouseLeave = () => {
      setVisible(false);
    };

    const onMouseEnter = () => {
      setVisible(true);
    };

    window.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseenter", onMouseEnter);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onMouseEnter);
    };
  }, [mouseX, mouseY, visible, prefersReducedMotion]);

  if (!enabled || !visible) return null;

  return (
    <>
      {/* 1. Precise Center Dot */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[9999] h-2 w-2 -ml-1 -mt-1 rounded-full bg-white mix-blend-difference"
        style={{
          x: mouseX,
          y: mouseY,
          opacity: cursorText ? 0 : 1,
          scale: hovered ? 0.5 : 1,
        }}
        transition={{ duration: 0.15 }}
      />

      {/* 2. Inertial Follower Ring / Badge */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[9998] flex items-center justify-center rounded-full bg-white mix-blend-difference"
        style={{
          x: followerX,
          y: followerY,
        }}
        animate={{
          width: cursorText ? 72 : hovered ? 46 : 28,
          height: cursorText ? 72 : hovered ? 46 : 28,
          marginLeft: cursorText ? -36 : hovered ? -23 : -14,
          marginTop: cursorText ? -36 : hovered ? -23 : -14,
          opacity: 1,
        }}
        transition={{
          type: "spring",
          stiffness: 350,
          damping: 25,
        }}
      >
        {cursorText && (
          <span className="text-[10px] font-sans font-bold tracking-widest text-black uppercase">
            {cursorText}
          </span>
        )}
      </motion.div>
    </>
  );
}

export default CustomCursor;
