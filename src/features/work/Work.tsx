"use client";

import React from "react";
import { workProjects } from "@/data/work";
import { WorkShowcase } from "./WorkShowcase";

export function Work() {
  return (
    <section
      id="work"
      className="relative z-10 w-full bg-[#09090b] border-t border-white/10 text-white"
    >
      {/* Immersive WebGL Reels Project Showcase Carousel */}
      <WorkShowcase projects={workProjects} />
    </section>
  );
}

export default Work;
