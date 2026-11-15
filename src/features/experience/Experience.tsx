import React from "react";
import { Container } from "@/components/ui/Container";
import { Timeline } from "./Timeline";
import { TextReveal, FadeUp } from "@/components/ui/Motion";

export function Experience() {
  return (
    <section
      id="experience"
      className="relative z-10 w-full py-24 sm:py-32 bg-[#09090b] border-t border-white/10 text-white"
    >
      <Container size="lg">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 sm:mb-20">
          <div>
            <FadeUp delay={0.05} className="flex items-center gap-3 mb-4">
              <span className="text-xs font-mono tracking-widest text-zinc-400 uppercase">
                03 / Experience &amp; Journey
              </span>
              <span className="w-8 h-px bg-white/30" />
            </FadeUp>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white leading-tight">
              <TextReveal delay={0.1} className="block">Work history,</TextReveal>
              <TextReveal delay={0.2} className="block">roles &amp; milestones.</TextReveal>
            </h2>
          </div>

          <FadeUp delay={0.25} className="max-w-md text-sm sm:text-base text-zinc-400 font-normal leading-relaxed">
            A track record of contributions in modern frontend development, campus technology initiatives, and building digital solutions for student organizations and events.
          </FadeUp>
        </div>

        {/* Experience Timeline */}
        <div className="max-w-4xl">
          <Timeline />
        </div>
      </Container>
    </section>
  );
}

export default Experience;
