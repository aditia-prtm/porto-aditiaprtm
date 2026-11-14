import React from "react";
import { portfolio } from "@/data/portfolio";
import { Container } from "@/components/ui/Container";
import { ServiceCard } from "./ServiceCard";
import { TextReveal, FadeUp, StaggerGroup } from "@/components/ui/Motion";

export function Services() {
  const { services } = portfolio;

  return (
    <section
      id="services"
      className="relative z-10 w-full py-24 sm:py-32 bg-zinc-950/95 border-t border-white/10 text-white"
    >
      <Container size="lg">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 sm:mb-20">
          <div>
            <FadeUp delay={0.05} className="flex items-center gap-3 mb-4">
              <span className="text-xs font-mono tracking-widest text-zinc-400 uppercase">
                03 / Services &amp; Capabilities
              </span>
              <span className="w-8 h-px bg-white/30" />
            </FadeUp>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white leading-tight">
              <TextReveal delay={0.1} className="block">High-impact solutions</TextReveal>
              <TextReveal delay={0.2} className="block">tailored for the modern web.</TextReveal>
            </h2>
          </div>

          <FadeUp delay={0.25} className="max-w-md text-sm sm:text-base text-zinc-400 font-normal leading-relaxed">
            From modern responsive interfaces to full-stack integrations and interactive map services, I craft web solutions engineered for performance, clean architecture, and intuitive user experiences.
          </FadeUp>
        </div>

        {/* 4-Card Grid with Stagger */}
        <StaggerGroup stagger={0.1} className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}

export default Services;
