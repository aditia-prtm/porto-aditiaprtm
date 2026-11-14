import React from "react";
import { portfolio } from "@/data/portfolio";
import { Container } from "@/components/ui/Container";
import { Timeline } from "./Timeline";
import { Skills } from "./Skills";
import { TextReveal, FadeUp, ScaleReveal } from "@/components/ui/Motion";

export function About() {
  const { about } = portfolio;

  return (
    <section
      id="about"
      className="relative z-10 w-full py-24 sm:py-32 bg-[#09090b] border-t border-white/10 text-white"
    >
      <Container size="lg">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 sm:mb-20">
          <div>
            <FadeUp delay={0.05} className="flex items-center gap-3 mb-4">
              <span className="text-xs font-mono tracking-widest text-zinc-400 uppercase">
                02 / About &amp; Experience
              </span>
              <span className="w-8 h-px bg-white/30" />
            </FadeUp>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white leading-tight">
              <TextReveal delay={0.1} className="block">Driven by curiosity,</TextReveal>
              <TextReveal delay={0.2} className="block">grounded in engineering.</TextReveal>
            </h2>
          </div>
        </div>

        {/* Bio & Philosophy Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 mb-20">
          <div className="lg:col-span-7 space-y-6 text-base sm:text-lg text-zinc-300 font-normal leading-relaxed">
            {about.paragraphs.map((p, idx) => (
              <FadeUp
                key={idx}
                delay={0.15 + idx * 0.1}
                className={idx === 0 ? "" : "text-zinc-400 text-sm sm:text-base"}
              >
                {p}
              </FadeUp>
            ))}
          </div>

          <ScaleReveal
            delay={0.2}
            className="lg:col-span-5 flex flex-col justify-between p-6 sm:p-8 rounded-2xl border border-white/10 bg-zinc-900/30"
          >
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
          </ScaleReveal>
        </div>

        {/* Experience Timeline */}
        <div className="mb-20">
          <FadeUp delay={0.1} className="flex items-center gap-3 mb-10">
            <h3 className="text-xl sm:text-2xl font-semibold text-white tracking-tight">
              Work History &amp; Milestones
            </h3>
            <span className="w-12 h-px bg-white/20" />
          </FadeUp>
          <Timeline />
        </div>

        {/* Skills & Technologies */}
        <div>
          <FadeUp delay={0.1} className="flex items-center gap-3 mb-10">
            <h3 className="text-xl sm:text-2xl font-semibold text-white tracking-tight">
              Capabilities &amp; Tech Stack
            </h3>
            <span className="w-12 h-px bg-white/20" />
          </FadeUp>
          <Skills />
        </div>
      </Container>
    </section>
  );
}

export default About;
