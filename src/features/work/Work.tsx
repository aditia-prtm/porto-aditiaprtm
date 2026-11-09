"use client";

import React, { useState } from "react";
import { portfolio } from "@/data/portfolio";
import { ProjectCard } from "./ProjectCard";
import { Container } from "@/components/ui/Container";

export function Work() {
  const [activeFilter, setActiveFilter] = useState<string>("All");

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
      id="work"
      className="relative z-10 w-full min-h-screen py-24 sm:py-32 bg-zinc-950/90 backdrop-blur-xl border-t border-white/10 text-white"
    >
      {/* Subtle top gradient glow */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-white/[0.04] to-transparent"
        aria-hidden="true"
      />

      <Container size="lg">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 sm:mb-20">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xs font-mono tracking-widest text-zinc-400 uppercase">
                01 / Selected Work
              </span>
              <span className="w-8 h-px bg-white/30" />
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white leading-tight">
              Crafted digital interfaces <br className="hidden sm:inline" />
              &amp; creative systems.
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base text-zinc-400 font-normal leading-relaxed">
            A curated index of production applications, event platforms, and web engineering projects with an emphasis on craftsmanship, reliability, and smooth user experiences.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 mb-12 border-b border-white/10 pb-6">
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
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {filteredProjects.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}

export default Work;

