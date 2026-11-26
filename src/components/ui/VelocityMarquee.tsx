"use client";

import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useVelocity,
  useSpring,
  useTransform,
  useMotionValue,
  useAnimationFrame,
} from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { cn } from "@/lib/cn";

function wrap(min: number, max: number, v: number): number {
  const rangeSize = max - min;
  return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min;
}

export interface VelocityMarqueeProps {
  children: React.ReactNode;
  /** Percentage of half-track per second. Negative = left, positive = right. */
  baseVelocity?: number;
  /** Pause playback (e.g. while hovering/selecting an item). */
  isPaused?: boolean;
  /** Skew angle bounds in degrees at high scroll velocity. */
  skewDeg?: number;
  className?: string;
  trackClassName?: string;
}

/**
 * Infinite horizontal marquee whose speed, direction, and skew react to scroll velocity.
 */
export function VelocityMarquee({
  children,
  baseVelocity = -3.2,
  isPaused = false,
  skewDeg = 3.5,
  className = "",
  trackClassName = "",
}: VelocityMarqueeProps) {
  const prefersReducedMotion = usePrefersReducedMotion();

  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 4], {
    clamp: false,
  });
  const skewX = useTransform(
    smoothVelocity,
    [-1500, 0, 1500],
    [-skewDeg, 0, skewDeg]
  );

  const directionFactor = useRef<number>(1);

  useAnimationFrame((_, delta) => {
    if (prefersReducedMotion || isPaused) return;

    let moveBy = directionFactor.current * baseVelocity * (delta / 1000);

    const vel = velocityFactor.get();
    if (vel < 0) {
      directionFactor.current = -1;
    } else if (vel > 0) {
      directionFactor.current = 1;
    }

    moveBy += directionFactor.current * moveBy * Math.abs(vel);
    baseX.set(wrap(-50, 0, baseX.get() + moveBy));
  });

  const x = useTransform(baseX, (v) => `${v}%`);

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div
      className={cn(
        "relative flex overflow-hidden select-none [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]",
        className
      )}
    >
      <motion.div
        style={{ x, skewX }}
        className={cn("flex w-max will-change-transform", trackClassName)}
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div aria-hidden="true" className="flex shrink-0 items-center">
          {children}
        </div>
      </motion.div>
    </div>
  );
}

export default VelocityMarquee;
