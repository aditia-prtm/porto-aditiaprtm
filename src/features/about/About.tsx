import React from "react";
import { portfolio } from "@/data/portfolio";
import { Container } from "@/components/ui/Container";
import { Timeline } from "./Timeline";
import { Skills } from "./Skills";

export function About() {
  const { profile, about } = portfolio;

  return (
    <section
      id="about"
      className="relative z-10 w-full py-24 sm:py-32 bg-zinc-950 border-t border-white/10 text-white"
    >
      <Container size="lg">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 sm:mb-20">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xs font-mono tracking-widest text-zinc-400 uppercase">
                02 / About &amp; Experience
              </span>
              <span className="w-8 h-px bg-white/30" />
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white leading-tight">
              Driven by curiosity, <br className="hidden sm:inline" />
              grounded in engineering.
            </h2>
          </div>

          <div className="flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-zinc-300 w-fit">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>{profile.availability}</span>
          </div>
        </div>

        {/* Bio & Philosophy Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 mb-20">
          <div className="lg:col-span-7 space-y-6 text-base sm:text-lg text-zinc-300 font-normal leading-relaxed">
            {about.paragraphs.map((p, idx) => (
              <p
                key={idx}
                className={idx === 0 ? "" : "text-zinc-400 text-sm sm:text-base"}
              >
                {p}
              </p>
            ))}
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between p-6 sm:p-8 rounded-2xl border border-white/10 bg-zinc-900/30">
            <div className="space-y-4">
              <div className="text-xs font-mono tracking-widest text-zinc-400 uppercase">
                Core Philosophy
              </div>
              <blockquote className="text-lg font-medium text-white italic leading-snug">
                &ldquo;{about.philosophy.quote}&rdquo;
              </blockquote>
            </div>

            <div className="pt-6 border-t border-white/10 grid grid-cols-2 gap-4 text-xs font-mono">
              {about.stats.map((stat) => (
                <div key={stat.label}>
                  <span className="text-zinc-400 block">{stat.label}</span>
                  <span className="text-white text-base font-semibold">
                    {stat.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Experience Timeline */}
        <div className="mb-20">
          <div className="flex items-center gap-3 mb-10">
            <h3 className="text-xl sm:text-2xl font-semibold text-white tracking-tight">
              Work History &amp; Milestones
            </h3>
            <span className="w-12 h-px bg-white/20" />
          </div>
          <Timeline />
        </div>

        {/* Skills & Technologies */}
        <div>
          <div className="flex items-center gap-3 mb-10">
            <h3 className="text-xl sm:text-2xl font-semibold text-white tracking-tight">
              Capabilities &amp; Tech Stack
            </h3>
            <span className="w-12 h-px bg-white/20" />
          </div>
          <Skills />
        </div>
      </Container>
    </section>
  );
}

export default About;

