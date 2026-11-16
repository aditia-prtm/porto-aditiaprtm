"use client";

import React, { useState, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { portfolio } from "@/data/portfolio";
import { ProjectCard } from "./ProjectCard";
import { Container } from "@/components/ui/Container";
import { TextReveal, FadeUp, STUDIO_EASE } from "@/components/ui/Motion";

export function Work() {
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const sectionRef = useRef<HTMLElement>(null);

  // Dynamic shadow trigger: only appears when the user actually begins scrolling down over Hero
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "start start"],
  });

  // At top of page (scrollYProgress = 0), shadow opacity is 0 (completely invisible).
  // As the user scrolls, it fades in smoothly to blend the top edge over the hero.
  const shadowOpacity = useTransform(scrollYProgress, [0, 0.12], [0, 1]);

  const categories = React.useMemo(() => {
    const set = new Set(portfolio.projects.map((p) => p.category));
    return ["All", ...Array.from(set)];
  }, []);

  const filteredProjects =
    activeFilter === "All"
      ? portfolio.projects
      : portfolio.projects.filter((p) => p.category === activeFilter);

  return (
    <section
      ref={sectionRef}
      id="work"
      className="relative z-10 w-full min-h-screen py-24 sm:py-32 bg-[#09090b] text-white"
    >
      {/* 1. Dynamic upward shadow: completely 0% opacity when resting on Hero, fades in during scroll */}
      <motion.div
        style={{ opacity: shadowOpacity }}
        className="pointer-events-none absolute -top-16 sm:-top-24 inset-x-0 h-16 sm:h-24 bg-gradient-to-t from-[#09090b] via-[#09090b]/70 to-transparent"
        aria-hidden="true"
      />

      {/* 2. Soft subtle downward blend inside the top of Work */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-16 sm:h-24 bg-gradient-to-b from-[#09090b] to-transparent"
        aria-hidden="true"
      />

      <Container size="xl">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 sm:mb-20">
          <div>
            <FadeUp delay={0.05} className="flex items-center gap-3 mb-4">
              <span className="text-xs font-mono tracking-widest text-zinc-400 uppercase">
                01 / Selected Work
              </span>
              <span className="w-8 h-px bg-white/30" />
            </FadeUp>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white leading-tight">
              <TextReveal delay={0.1} className="block">Crafted digital interfaces</TextReveal>
              <TextReveal delay={0.2} className="block">&amp; creative systems.</TextReveal>
            </h2>
          </div>

          <FadeUp delay={0.25} className="max-w-md text-sm sm:text-base text-zinc-400 font-normal leading-relaxed">
            A curated index of production applications, event platforms, and web development projects with an emphasis on craftsmanship, reliability, and smooth user experiences.
          </FadeUp>
        </div>

        {/* Filter Pills */}
        <FadeUp delay={0.3} className="flex flex-wrap items-center gap-2 mb-12 border-b border-white/10 pb-6">
          {categories.map((category) => {
            const isActive = activeFilter === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveFilter(category)}
                className={`text-xs font-medium px-4 py-2 rounded-full transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 ${
                  isActive
                    ? "bg-white text-zinc-950 font-semibold shadow-sm"
                    : "bg-white/5 text-zinc-400 hover:text-white hover:bg-white/10 border border-white/5"
                }`}
              >
                {category}
              </button>
            );
          })}
        </FadeUp>

        {/* Projects Grid with AnimatePresence */}
        {filteredProjects.length === 0 ? (
          <div className="py-20 text-center rounded-2xl border border-white/5 bg-zinc-900/20 text-zinc-500 font-mono text-sm">
            No projects found in this category.
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, idx) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.94, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94, y: 16 }}
                  transition={{ duration: 0.4, ease: STUDIO_EASE }}
                  className="h-full"
                >
                  <ProjectCard
                    project={project}
                    index={idx}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </Container>
    </section>
  );
}

export default Work;
