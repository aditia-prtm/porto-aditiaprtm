import React from "react";
import { portfolio } from "@/data/portfolio";
import { FadeUp } from "@/components/ui/Motion";

export function Timeline() {
  const { experience } = portfolio;

  return (
    <div className="relative border-l border-white/10 pl-6 sm:pl-8 space-y-12">
      {experience.map((item, index) => (
        <FadeUp
          key={`${item.company}-${index}`}
          delay={index * 0.12}
          className="relative group"
        >
          {/* Timeline node marker */}
          <div
            className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-3.5 h-3.5 rounded-full bg-zinc-950 border-2 border-zinc-500 group-hover:border-white group-hover:bg-white transition-colors"
            aria-hidden="true"
          />

          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
            <h4 className="text-lg font-semibold text-white tracking-tight">
              {item.role}{" "}
              <span className="text-zinc-400 font-normal">
                @ {item.company}
              </span>
            </h4>
            <span className="text-xs font-mono text-zinc-400">
              {item.period} · {item.location}
            </span>
          </div>

          {/* Summary */}
          <p className="text-sm text-zinc-400 leading-relaxed mb-4">
            {item.summary}
          </p>

          {/* Highlights */}
          <ul className="space-y-1.5">
            {item.highlights.map((highlight, hIdx) => (
              <li
                key={hIdx}
                className="text-xs text-zinc-400 flex items-start gap-2 leading-relaxed"
              >
                <span className="text-zinc-400 select-none">&bull;</span>
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </FadeUp>
      ))}
    </div>
  );
}

export default Timeline;
