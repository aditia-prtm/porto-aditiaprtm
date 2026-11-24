"use client";

import React from "react";
import type { Project } from "@/types";
import { ProjectCard } from "./ProjectCard";
import { Container } from "@/components/ui/Container";

export interface WorkGridFallbackProps {
  projects: Project[];
}

export function WorkGridFallback({ projects }: WorkGridFallbackProps) {
  return (
    <Container size="xl" className="py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, idx) => (
          <div key={project.id} className="h-full">
            <ProjectCard project={project} index={idx} />
          </div>
        ))}
      </div>
    </Container>
  );
}

export default WorkGridFallback;
