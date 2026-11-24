"use client";

import React from "react";
import { workProjects } from "@/data/work";
import { WorkShowcase } from "./WorkShowcase";
import { HairlineDivider } from "@/components/ui/Motion";

export function Work() {
  return (
    <section
      id="work"
      className="relative z-10 w-full bg-[#09090b] text-white"
    >
      <HairlineDivider />
      {/* Immersive WebGL Reels Project Showcase Carousel */}
      <WorkShowcase projects={workProjects} />
    </section>
  );
}

export default Work;
