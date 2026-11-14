import React from "react";
import { portfolio } from "@/data/portfolio";
import { StaggerGroup, StaggerItem } from "@/components/ui/Motion";

export function Skills() {
  const { skills } = portfolio;

  return (
    <StaggerGroup stagger={0.1} className="grid grid-cols-1 sm:grid-cols-2 gap-8">
      {skills.map((group) => (
        <StaggerItem
          key={group.category}
          className="rounded-xl border border-white/10 bg-zinc-900/30 p-6 space-y-4 hover:border-white/20 transition-colors"
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h4 className="text-sm font-semibold text-white tracking-tight">
              {group.category}
            </h4>
            <span className="text-[10px] font-mono text-zinc-400">
              {group.items.length} TECHNOLOGIES
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {group.items.map((skill) => (
              <span
                key={skill}
                className="inline-flex items-center text-xs font-mono px-3 py-1.5 rounded-lg bg-white/5 text-zinc-300 border border-white/5 hover:border-white/20 hover:text-white transition-colors"
              >
                {skill}
              </span>
            ))}
          </div>
        </StaggerItem>
      ))}
    </StaggerGroup>
  );
}

export default Skills;
