"use client";

import React, { useState } from "react";

export interface Project {
  id: string;
  title: string;
  category: string;
  year: string;
  description: string;
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured?: boolean;
  accentGradient: string;
  previewGraphic: "shader" | "analytics" | "editorial" | "ai";
}

export const PROJECTS: Project[] = [
  {
    id: "aetheria",
    title: "Aetheria Design System",
    category: "Creative Engineering",
    year: "2024",
    description:
      "High-performance WebGL-infused component toolkit and design system built for fluid spatial storytelling and reactive web applications.",
    tags: ["Next.js", "Three.js", "GLSL", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://example.com/aetheria",
    githubUrl: "https://github.com/example/aetheria",
    featured: true,
    accentGradient: "from-zinc-800 via-zinc-900 to-black",
    previewGraphic: "shader",
  },
  {
    id: "nova-terminal",
    title: "Nova Financial Terminal",
    category: "Web Application",
    year: "2024",
    description:
      "Real-time asset intelligence workspace engineered with sub-millisecond data updates, kinetic charts, and keyboard-first command palettes.",
    tags: ["React 19", "TypeScript", "WebSockets", "Canvas API", "Tailwind CSS"],
    liveUrl: "https://example.com/nova-terminal",
    githubUrl: "https://github.com/example/nova-terminal",
    featured: true,
    accentGradient: "from-zinc-900 via-neutral-900 to-black",
    previewGraphic: "analytics",
  },
  {
    id: "monolith-studio",
    title: "Monolith Architecture",
    category: "Art Direction & Development",
    year: "2023",
    description:
      "Immersive editorial portfolio showcasing avant-garde architectural works with momentum scrolling, dynamic light maps, and micro-interactions.",
    tags: ["Next.js", "Lenis", "Framer Motion", "Tailwind CSS"],
    liveUrl: "https://example.com/monolith",
    githubUrl: "https://github.com/example/monolith",
    accentGradient: "from-neutral-950 via-zinc-900 to-black",
    previewGraphic: "editorial",
  },
  {
    id: "scribe-engine",
    title: "Scribe AI Workspace",
    category: "Product Design & Engineering",
    year: "2023",
    description:
      "Distraction-free generative markdown canvas pairing contextual LLM latency streaming with an ultra-minimalist dark mode layout.",
    tags: ["Next.js", "TypeScript", "FastAPI", "Tailwind CSS", "OpenAI"],
    liveUrl: "https://example.com/scribe",
    githubUrl: "https://github.com/example/scribe",
    accentGradient: "from-zinc-900 via-zinc-950 to-black",
    previewGraphic: "ai",
  },
];

function GraphicPreview({ type }: { type: Project["previewGraphic"] }) {
  if (type === "shader") {
    return (
      <div className="relative w-full h-full flex items-center justify-center overflow-hidden bg-zinc-950/60 p-6">
        {/* Subtle grid and geometric wireframe */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.2) 1px, transparent 0)",
            backgroundSize: "24px 24px",
          }}
        />
        <div className="relative w-48 h-32 rounded-lg border border-white/20 bg-gradient-to-tr from-zinc-900/90 to-zinc-800/40 p-3 shadow-2xl backdrop-blur-sm flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-white/40" />
              <span className="w-2 h-2 rounded-full bg-white/20" />
              <span className="w-2 h-2 rounded-full bg-white/10" />
            </div>
            <span className="text-[10px] font-mono text-zinc-400">shader.frag</span>
          </div>
          <div className="space-y-1.5 py-1">
            <div className="h-1.5 w-3/4 rounded bg-white/30" />
            <div className="h-1.5 w-1/2 rounded bg-white/15" />
            <div className="h-1.5 w-5/6 rounded bg-white/20" />
          </div>
          <div className="flex items-center justify-between text-[9px] font-mono text-zinc-500 pt-1 border-t border-white/5">
            <span>60.0 FPS</span>
            <span>4.2ms GL</span>
          </div>
        </div>
      </div>
    );
  }

  if (type === "analytics") {
    return (
      <div className="relative w-full h-full flex items-center justify-center overflow-hidden bg-zinc-950/60 p-6">
        <div className="relative w-48 h-32 rounded-lg border border-white/20 bg-gradient-to-tr from-zinc-900/90 to-zinc-800/40 p-3 shadow-2xl backdrop-blur-sm flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-[10px] font-mono text-zinc-300">STREAM // ACTIVE</span>
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          </div>
          {/* Simulated chart bars */}
          <div className="flex items-end justify-between h-12 gap-1.5 px-1 py-1">
            {[40, 65, 30, 85, 55, 95, 70, 80].map((h, i) => (
              <div
                key={i}
                className="w-full bg-zinc-400/30 rounded-t transition-all group-hover:bg-white/60"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
          <div className="flex items-center justify-between text-[9px] font-mono text-zinc-400 pt-1 border-t border-white/5">
            <span>LATENCY: 0.8ms</span>
            <span className="text-zinc-300 font-semibold">+18.4%</span>
          </div>
        </div>
      </div>
    );
  }

  if (type === "editorial") {
    return (
      <div className="relative w-full h-full flex items-center justify-center overflow-hidden bg-zinc-950/60 p-6">
        <div className="relative w-48 h-32 rounded-lg border border-white/20 bg-zinc-900/90 p-4 shadow-2xl backdrop-blur-sm flex flex-col justify-between">
          <div className="text-[11px] font-mono tracking-widest text-zinc-400 uppercase">
            MONOLITH
          </div>
          <div className="space-y-1">
            <div className="text-xs font-medium text-white tracking-tight">
              Spatial Forms &amp; Shadow
            </div>
            <div className="text-[10px] text-zinc-400">Issue № 04 — Editorial</div>
          </div>
          <div className="h-0.5 w-12 bg-white/40" />
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden bg-zinc-950/60 p-6">
      <div className="relative w-48 h-32 rounded-lg border border-white/20 bg-zinc-900/90 p-3 shadow-2xl backdrop-blur-sm flex flex-col justify-between font-mono">
        <div className="flex items-center justify-between text-[10px] text-zinc-400 border-b border-white/10 pb-1.5">
          <span>prompt_stream</span>
          <span className="text-zinc-500">v1.4</span>
        </div>
        <p className="text-[10px] text-zinc-300 leading-tight">
          &gt; Generating synthesis...
          <br />
          <span className="text-zinc-500">Tokens: 482 / 512</span>
        </p>
        <div className="w-full bg-white/10 h-1 rounded overflow-hidden">
          <div className="bg-white/70 h-full w-4/5" />
        </div>
      </div>
    </div>
  );
}

export default function Work() {
  const [activeFilter, setActiveFilter] = useState<string>("All");

  const categories = ["All", "Creative Engineering", "Web Application", "Art Direction & Development"];

  const filteredProjects =
    activeFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <section
      id="work"
      className="relative z-10 w-full min-h-screen py-24 sm:py-32 px-6 sm:px-12 lg:px-20 bg-zinc-950/90 backdrop-blur-xl border-t border-white/10 text-white"
    >
      {/* Subtle top gradient glow */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-white/[0.04] to-transparent"
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto">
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
            A curated index of production applications, interactive web experiments,
            and design systems with an emphasis on craftsmanship and speed.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 mb-12 border-b border-white/10 pb-6">
          {categories.map((category) => {
            const isActive = activeFilter === category;
            return (
              <button
                key={category}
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
            <article
              key={project.id}
              className="group relative flex flex-col rounded-2xl border border-white/10 bg-zinc-900/40 p-6 sm:p-8 hover:border-white/30 hover:bg-zinc-900/70 transition-all duration-300 shadow-lg hover:shadow-2xl"
            >
              {/* Corner accent marker */}
              <div
                className="absolute top-4 right-4 text-[10px] font-mono text-zinc-500 group-hover:text-zinc-300 transition-colors"
                aria-hidden="true"
              >
                № 0{idx + 1}
              </div>

              {/* Graphic Mockup Preview Window */}
              <div className="relative w-full aspect-16/10 rounded-xl overflow-hidden border border-white/10 bg-gradient-to-b from-zinc-800/40 to-zinc-950/80 mb-6 group-hover:border-white/20 transition-colors">
                <GraphicPreview type={project.previewGraphic} />
              </div>

              {/* Metadata row */}
              <div className="flex items-center justify-between text-xs font-mono text-zinc-400 mb-2">
                <span>{project.category}</span>
                <span>{project.year}</span>
              </div>

              {/* Title */}
              <h3 className="text-xl sm:text-2xl font-semibold text-white tracking-tight mb-3 group-hover:text-white transition-colors">
                {project.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-zinc-400 leading-relaxed mb-6 grow">
                {project.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 mb-6">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center text-[11px] font-mono px-2.5 py-1 rounded bg-white/5 text-zinc-300 border border-white/5"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Actions */}
              <div className="flex items-center gap-4 pt-4 border-t border-white/10">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-zinc-300 transition-colors group-hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded"
                  >
                    <span>Live Demo</span>
                    <svg
                      className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M7 17L17 7M17 7H9M17 7V15"
                      />
                    </svg>
                  </a>
                )}

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded"
                  >
                    <svg
                      className="w-3.5 h-3.5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                      />
                    </svg>
                    <span>Source</span>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

