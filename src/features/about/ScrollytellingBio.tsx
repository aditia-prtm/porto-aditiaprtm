"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { cn } from "@/lib/cn";

interface ScrollytellingBioProps {
  paragraphs: string[];
  className?: string;
}

function ScrollyWord({
  children,
  progress,
  range,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.18, 1]);

  return (
    <span className="relative inline-block mr-[0.28em] my-[0.04em]">
      {/* Dimmed ghost word underneath */}
      <span className="text-zinc-600 select-none opacity-40">
        {children}
      </span>
      {/* Luminous solid white word as scroll advances */}
      <motion.span
        style={{ opacity }}
        className="absolute inset-0 text-white font-normal"
      >
        {children}
      </motion.span>
    </span>
  );
}

export function ScrollytellingBio({
  paragraphs,
  className,
}: ScrollytellingBioProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  // Unified scroll progress across the ENTIRE bio text sequence (top to bottom continuously)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.82", "end 0.35"],
  });

  const parsedParagraphs = paragraphs.map((p) => p.split(" "));
  const totalWords = parsedParagraphs.reduce(
    (acc, words) => acc + words.length,
    0
  );

  if (prefersReducedMotion) {
    return (
      <div className={cn("space-y-8", className)}>
        {paragraphs.map((p, i) => (
          <p
            key={i}
            className={cn(
              "leading-relaxed text-zinc-300",
              i === 0 ? "text-lg sm:text-xl font-normal" : "text-base sm:text-lg"
            )}
          >
            {p}
          </p>
        ))}
      </div>
    );
  }

  let runningWordIndex = 0;

  return (
    <div ref={containerRef} className={cn("space-y-8", className)}>
      {parsedParagraphs.map((words, pIdx) => {
        const paragraphStartIndex = runningWordIndex;
        runningWordIndex += words.length;

        return (
          <p
            key={pIdx}
            className={cn(
              "leading-relaxed flex flex-wrap",
              pIdx === 0 ? "text-lg sm:text-xl font-normal" : "text-base sm:text-lg"
            )}
          >
            {words.map((word, wIdx) => {
              const globalIdx = paragraphStartIndex + wIdx;
              const start = globalIdx / totalWords;
              const end = Math.min(start + 2.2 / totalWords, 1);

              return (
                <ScrollyWord
                  key={wIdx}
                  progress={scrollYProgress}
                  range={[start, end]}
                >
                  {word}
                </ScrollyWord>
              );
            })}
          </p>
        );
      })}
    </div>
  );
}

export default ScrollytellingBio;
