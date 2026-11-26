"use client";

import React, { useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
  AnimatePresence,
} from "framer-motion";
import { portfolio } from "@/data/portfolio";
import { Container } from "@/components/ui/Container";
import { TextReveal, FadeUp, HairlineDivider, STUDIO_EASE } from "@/components/ui/Motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { FiCheck } from "react-icons/fi";
import { AchievementsList } from "./AchievementsList";

export function Experience() {
  const { experience = [], achievements = [] } = portfolio;
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = usePrefersReducedMotion();

  const totalMilestones = experience.length;

  // Scrollytelling scroll tracking: tracks progress across the sticky track
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Scale line fill so it reaches each milestone dot right as that milestone activates
  const lastThreshold =
    totalMilestones > 1 ? (totalMilestones - 1) / totalMilestones : 1;
  const progressLineScale = useTransform(
    scrollYProgress,
    [0, lastThreshold],
    [0, 1]
  );

  // Reactive index update proportional to the total number of milestones
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (totalMilestones <= 1) {
      setActiveIndex(0);
      return;
    }
    const nextIndex = Math.min(
      Math.floor(latest * totalMilestones),
      totalMilestones - 1
    );
    setActiveIndex(nextIndex);
  });

  const scrollToMilestone = (idx: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const scrollableDistance = Math.max(
      containerRef.current.offsetHeight - window.innerHeight,
      0
    );
    const targetProgress = totalMilestones > 1 ? idx / totalMilestones : 0;
    const targetScrollY =
      window.scrollY + rect.top + targetProgress * scrollableDistance;
    window.scrollTo({ top: targetScrollY, behavior: "smooth" });
  };

  if (totalMilestones === 0) return null;

  const currentItem = experience[activeIndex] || experience[0];

  return (
    <section
      id="experience"
      className="relative z-10 w-full bg-[#09090b] text-white"
    >
      <HairlineDivider />
      {/* Dynamic Scroll Track: 100vh per milestone for sticky scrollytelling */}
      <div
        ref={containerRef}
        className="relative w-full"
        style={{ height: `${totalMilestones * 100}vh` }}
      >
        {/* Sticky Viewport Container - top-anchored so header position never shifts */}
        <div className="sticky top-16 sm:top-20 h-[calc(100dvh-4rem)] sm:h-[calc(100dvh-5rem)] flex flex-col justify-start pt-6 sm:pt-10 md:pt-14 pb-4 overflow-hidden">
          <Container size="xl" className="w-full">
            {/* Section Header - flex-shrink-0 and statically anchored */}
            <div className="flex-shrink-0 mb-6 sm:mb-8 md:mb-12">
              <FadeUp delay={0.05} className="flex items-center gap-3 mb-2 sm:mb-3">
                <span className="text-xs font-sans tracking-widest text-zinc-400 uppercase">
                  Experience &amp; Journey
                </span>
              </FadeUp>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white leading-tight">
                <TextReveal delay={0.1} className="block">
                  Work history, roles &amp; milestones.
                </TextReveal>
              </h2>
            </div>

            {/* Main Scrollytelling Layout: Side-by-Side top-aligned to avoid any vertical jitter */}
            <div className="flex items-start gap-6 sm:gap-10 md:gap-16 lg:gap-24 w-full">
              {/* Left Column: Progress Rail with Dynamic Dots & Lines */}
              <div className="w-14 sm:w-16 md:w-64 lg:w-72 shrink-0 flex flex-col pt-1">
                <div className="text-[10px] sm:text-xs font-medium uppercase tracking-widest text-zinc-500 mb-4 hidden md:block">
                  Timeline Progress
                </div>

                <div
                  className="relative flex flex-col justify-between py-1"
                  style={{
                    height: `${Math.max(totalMilestones * 110, 240)}px`,
                  }}
                >
                  {/* Background Track Line */}
                  <div
                    className="absolute left-[11px] sm:left-[13px] md:left-[13px] top-3.5 bottom-3.5 w-[2px] bg-white/10"
                    aria-hidden="true"
                  />

                  {/* Animated Foreground Progress Fill Line */}
                  <motion.div
                    style={{
                      scaleY: prefersReducedMotion ? 1 : progressLineScale,
                      originY: 0,
                    }}
                    className="absolute left-[11px] sm:left-[13px] md:left-[13px] top-3.5 bottom-3.5 w-[2px] bg-white"
                    aria-hidden="true"
                  />

                  {/* Dynamic Milestones mapped from portfolio.experience */}
                  {experience.map((item, idx) => {
                    const isActive = activeIndex === idx;
                    return (
                      <button
                        key={`${item.company}-${idx}`}
                        type="button"
                        onClick={() => scrollToMilestone(idx)}
                        className="relative flex items-center gap-2.5 sm:gap-3.5 text-left group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded-lg p-0.5 z-10"
                        aria-label={`View Milestone ${idx + 1}: ${item.company}`}
                      >
                        <div
                          className={`relative z-10 w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center transition-all duration-300 shrink-0 ${
                            isActive
                              ? "bg-zinc-950 border-2 border-white shadow-[0_0_12px_rgba(255,255,255,0.4)]"
                              : "bg-zinc-900 border border-white/20 group-hover:border-white/40"
                          }`}
                        >
                          <span
                            className={`w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full transition-all duration-300 ${
                              isActive
                                ? "bg-white scale-110"
                                : "bg-zinc-600 group-hover:bg-zinc-400"
                            }`}
                          />
                        </div>
                        {/* Desktop full info */}
                        <div className="hidden md:block min-w-0">
                          <div
                            className={`text-sm lg:text-base font-semibold truncate transition-colors duration-200 ${
                              isActive
                                ? "text-white"
                                : "text-zinc-500 group-hover:text-zinc-300"
                            }`}
                          >
                            {item.company}
                          </div>
                          <div className="text-xs font-mono text-zinc-400 mt-0.5 truncate">
                            {item.period ? item.period : ""}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right Column: Clean Editorial Content (Top-anchored, In-place Swap) */}
              <div className="flex-1 min-w-0 pt-1">
                <div className="flex items-center relative min-h-[280px] sm:min-h-[320px]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${currentItem.company}-${activeIndex}`}
                      initial={
                        prefersReducedMotion
                          ? false
                          : { opacity: 0, y: 18, clipPath: "inset(10% 0% 0% 0%)" }
                      }
                      animate={{ opacity: 1, y: 0, clipPath: "inset(0% 0% 0% 0%)" }}
                      exit={
                        prefersReducedMotion
                          ? undefined
                          : { opacity: 0, y: -16, clipPath: "inset(0% 0% 10% 0%)" }
                      }
                      transition={{ duration: 0.42, ease: STUDIO_EASE }}
                      className="w-full will-change-transform"
                    >
                      {/* Role Title & Organization directly at the top */}
                      <div className="mb-3 sm:mb-5">
                        <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold text-white tracking-tight leading-tight">
                          {currentItem.role}
                        </h3>
                        <p className="text-sm sm:text-base md:text-lg text-zinc-400 mt-1.5 font-medium">
                          @ {currentItem.company}
                        </p>
                      </div>

                      {/* Summary */}
                      <p className="text-sm sm:text-base md:text-lg text-zinc-300 leading-relaxed mb-5 sm:mb-6 max-w-3xl">
                        {currentItem.summary}
                      </p>

                      {/* Highlights */}
                      {currentItem.highlights && currentItem.highlights.length > 0 && (
                        <div className="pt-4 sm:pt-5 border-t border-white/10 max-w-3xl">
                          <div className="text-[11px] sm:text-xs font-medium tracking-widest text-zinc-400 uppercase mb-3 sm:mb-3.5">
                            Key Contributions &amp; Achievements
                          </div>
                          <ul className="space-y-2 sm:space-y-2.5">
                            {currentItem.highlights.map((highlight, hIdx) => (
                              <li
                                key={hIdx}
                                className="text-xs sm:text-sm md:text-base text-zinc-300 flex items-start gap-3 leading-relaxed"
                              >
                                <FiCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                                <span>{highlight}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </Container>
        </div>
      </div>

      {/* Editorial Honors & Certifications Ledger */}
      <AchievementsList items={achievements} />
    </section>
  );
}

export default Experience;
