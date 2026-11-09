import React from "react";
import { portfolio } from "@/data/portfolio";
import { Container } from "@/components/ui/Container";
import { ServiceCard } from "./ServiceCard";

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
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xs font-mono tracking-widest text-zinc-400 uppercase">
                03 / Services &amp; Capabilities
              </span>
              <span className="w-8 h-px bg-white/30" />
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white leading-tight">
              High-impact solutions <br className="hidden sm:inline" />
              tailored for the modern web.
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base text-zinc-400 font-normal leading-relaxed">
            From modern responsive interfaces to full-stack integrations and interactive map services, I craft web solutions engineered for performance, clean architecture, and intuitive user experiences.
          </p>
        </div>

        {/* 4-Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </Container>
    </section>
  );
}

export default Services;

