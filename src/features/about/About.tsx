import React from "react";
import { portfolio } from "@/data/portfolio";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { FiDownload } from "react-icons/fi";
import { Skills } from "./Skills";
import { ScrollytellingBio } from "./ScrollytellingBio";
import { TextReveal, FadeUp, ScaleReveal } from "@/components/ui/Motion";

export function About() {
  const { about } = portfolio;
  const resumeLink = portfolio.profile.resumeUrl || about.resumeUrl;
  const isExternal = resumeLink?.startsWith("http");

  return (
    <section
      id="about"
      className="relative z-10 w-full py-24 sm:py-32 bg-[#09090b] text-white"
    >
      {/* Dynamic upward shadow: blends top edge over the receding hero */}
      <div
        className="pointer-events-none absolute -top-16 sm:-top-24 inset-x-0 h-16 sm:h-24 bg-gradient-to-t from-[#09090b] via-[#09090b]/70 to-transparent"
        aria-hidden="true"
      />

      {/* Soft downward blend inside top of About */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-16 sm:h-24 bg-gradient-to-b from-[#09090b] to-transparent z-30"
        aria-hidden="true"
      />

      <Container size="xl">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 sm:mb-20">
          <div>
            <FadeUp delay={0.05} className="flex items-center gap-3 mb-4">
              <span className="text-xs font-sans tracking-widest text-zinc-400 uppercase">
                About &amp; Capabilities
              </span>
            </FadeUp>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white leading-tight">
              <TextReveal delay={0.1} className="block">Driven by curiosity,</TextReveal>
              <TextReveal delay={0.2} className="block">grounded in development.</TextReveal>
            </h2>
          </div>
        </div>

        {/* Bio & Philosophy Grid with Continuous Top-to-Bottom Scrollytelling */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 mb-20 items-start">
          {/* Left Column: Continuous top-to-bottom word-by-word illuminating paragraphs */}
          <div className="lg:col-span-7">
            <ScrollytellingBio paragraphs={about.paragraphs} />
          </div>

          {/* Right Column: Sticky Core Philosophy Card */}
          <div className="lg:col-span-5 lg:sticky lg:top-32">
            <ScaleReveal
              delay={0.2}
              className="flex flex-col justify-between p-6 sm:p-8 rounded-2xl border border-white/10 bg-zinc-900/40 backdrop-blur-md shadow-2xl"
            >
              <div className="space-y-4">
                <div className="text-xs font-mono tracking-widest text-zinc-400 uppercase">
                  Core Philosophy
                </div>
                <blockquote className="text-lg font-medium text-white italic leading-snug">
                  &ldquo;{about.philosophy.quote}&rdquo;
                </blockquote>
              </div>

              <div className="pt-6 mt-6 border-t border-white/10 grid grid-cols-2 gap-4 text-xs font-mono">
                {about.stats.map((stat) => (
                  <div key={stat.label}>
                    <span className="text-zinc-400 block">{stat.label}</span>
                    <span className="text-white text-base font-semibold">
                      {stat.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Resume Download Action */}
              {resumeLink && (
                <div className="pt-6 mt-6 border-t border-white/10">
                  <Button
                    href={resumeLink}
                    external
                    download={!isExternal}
                    variant="primary"
                    className="w-full gap-2 rounded-xl h-11 text-xs sm:text-sm font-semibold tracking-tight shadow-[0_0_20px_rgba(255,255,255,0.15)]"
                  >
                    <FiDownload className="text-sm sm:text-base" />
                    <span>Download Resume</span>
                  </Button>
                </div>
              )}
            </ScaleReveal>
          </div>
        </div>

        {/* Tech Stack Infinite Marquee */}
        <Skills />
      </Container>
    </section>
  );
}

export default About;
